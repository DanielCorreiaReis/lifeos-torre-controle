// Build para auto-hospedagem em Node.
//
// O build padrão tem como alvo o Cloudflare Workers (é o que o Lovable usa no
// preview), que não roda em VPS nem enxerga o disco onde o OpenClaw guarda o
// estado. Este script força o preset `node-server` do nitro.
//
// Existe como .mjs em vez de `NITRO_PRESET=... vite build` no package.json
// porque aquela sintaxe de variável de ambiente não funciona no Windows.

import { spawn } from "node:child_process";

const filho = spawn("npx", ["vite", "build"], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, NITRO_PRESET: "node-server" },
});

filho.on("exit", (codigo) => process.exit(codigo ?? 1));
