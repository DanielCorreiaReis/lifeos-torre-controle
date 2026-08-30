import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark" | "system";
export type ThemeResolvido = "light" | "dark";

const CHAVE = "lifeos-theme";

/** useLayoutEffect avisa no SSR; no servidor não há classe para aplicar mesmo. */
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const prefereEscuro = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

const resolver = (t: Theme): ThemeResolvido =>
  t === "system" ? (prefereEscuro() ? "dark" : "light") : t;

const aplicar = (t: Theme) => {
  document.documentElement.classList.toggle("dark", resolver(t) === "dark");
};

const lerArmazenado = (): Theme | null => {
  try {
    const v = localStorage.getItem(CHAVE);
    return v === "light" || v === "dark" || v === "system" ? v : null;
  } catch {
    return null;
  }
};

const ThemeContext = createContext<{
  theme: Theme;
  resolvedTheme: ThemeResolvido;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}>({
  theme: "system",
  resolvedTheme: "dark",
  setTheme: () => {},
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ThemeResolvido>("dark");

  // Roda antes da primeira pintura: lê a preferência e corrige a classe que o
  // script inline do __root.tsx já aplicou, sem flash de tema errado.
  useIsomorphicLayoutEffect(() => {
    const armazenado = lerArmazenado() ?? "system";
    setThemeState(armazenado);
    setResolvedTheme(resolver(armazenado));
    aplicar(armazenado);
  }, []);

  useIsomorphicLayoutEffect(() => {
    setResolvedTheme(resolver(theme));
    aplicar(theme);
  }, [theme]);

  // Em "system", acompanha a troca de tema do sistema operacional em tempo real.
  useEffect(() => {
    if (theme !== "system" || typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const aoMudar = () => {
      setResolvedTheme(mq.matches ? "dark" : "light");
      aplicar("system");
    };
    mq.addEventListener("change", aoMudar);
    return () => mq.removeEventListener("change", aoMudar);
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    try {
      localStorage.setItem(CHAVE, t);
    } catch {
      // navegador sem storage: o tema vale só para esta sessão
    }
    setThemeState(t);
  }, []);

  const toggle = useCallback(() => {
    setTheme(resolver(theme) === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
