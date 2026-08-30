# Prompt de instalação

Cole o bloco abaixo numa conversa com o agente que administra o seu OpenClaw
(no LifeOS do Daniel, o Jarvis). Ele foi escrito para ser seguido sem
supervisão: diz o que fazer, o que **não** fazer e como provar que deu certo.

Se preferir instalar você mesmo, o caminho curto é
`bash scripts/install-linux-systemd.sh` — veja o [README](../README.md).

---

```text
Instale a Torre de Controle do LifeOS neste servidor, SEM apagar nem alterar
nada do OpenClaw que já está rodando aqui.

Repositório: https://github.com/DanielCorreiaReis/lifeos-torre-controle

O que é: um painel web que lê o OpenClaw local em modo SOMENTE LEITURA e mostra
agentes, tarefas, projetos, rotinas de cron, memórias, documentos e custos. Ele
nunca escreve em ~/.openclaw.

OBJETIVOS, na ordem:

1. Verificar o ambiente: Linux, git disponível, Node.js versão 22 ou superior e
   npm. Se o Node for anterior à 22, pare e me avise em vez de atualizar o Node
   por conta própria — isso pode quebrar o OpenClaw.

2. Confirmar que existe um OpenClaw instalado: o diretório ~/.openclaw e o
   arquivo ~/.openclaw/openclaw.json. Se não existirem, pare e me avise.

3. Verificar se a porta 3021 está livre (`ss -ltnp | grep 3021`). Se estiver
   ocupada, escolha a próxima porta livre acima dela e me diga qual usou.

4. Clonar o repositório em ~/lifeos-torre-controle. Se a pasta já existir,
   apenas rode `git pull` nela.

5. Rodar o instalador: `bash scripts/install-linux-systemd.sh`
   Ele instala as dependências, compila, cria o .env a partir do .env.example e
   registra o serviço de usuário do systemd chamado `torre-de-controle`.

6. Conferir o .env gerado. HOST tem que ser 127.0.0.1 (a Torre NÃO tem
   autenticação e não pode ficar exposta na internet) e OPENCLAW_STATE_DIR tem
   que apontar para o diretório real do OpenClaw deste servidor.

7. Rodar a varredura de segurança: `npm run check:security`

8. Rodar a checagem de instalação: `npm run check`
   Ela precisa terminar com "ok:" e informar o modo. Se terminar em modo `demo`,
   a Torre não achou o OpenClaw — corrija o OPENCLAW_STATE_DIR no .env, reinicie
   o serviço e rode de novo.

9. Confirmar que o serviço sobe sozinho: `systemctl --user is-enabled
   torre-de-controle` e `loginctl enable-linger $USER`, para a Torre sobreviver
   a um reboot sem sessão aberta.

10. Me relatar, ao final:
    - a URL de acesso e a porta usada;
    - o modo (`openclaw-readonly` ou `demo`);
    - quantos agentes foram mapeados e quantos foram ocultados;
    - quais seções estão com dado real e quais ficaram em demonstração;
    - o comando de túnel SSH para eu abrir do meu computador, no formato:
      ssh -N -L 3021:127.0.0.1:3021 usuario@servidor

COMANDOS PERMITIDOS: git, node, npm, bash nos scripts do próprio repositório,
systemctl --user, journalctl --user, curl para 127.0.0.1, ss, cat, ls, mkdir,
sed apenas dentro de ~/lifeos-torre-controle.

REGRAS DE SEGURANÇA, sem exceção:
- Não escreva, mova nem apague nada dentro de ~/.openclaw. A Torre é somente
  leitura e a instalação também tem que ser.
- Não abra portas no firewall, não configure proxy reverso, não exponha a Torre
  para fora do 127.0.0.1.
- Não rode nada com sudo nem como root.
- Não altere serviços do systemd que já existem, só crie o `torre-de-controle`.
- Não instale pacotes do sistema (apt, yum). Só dependências npm do projeto.
- Não commite nem envie nada para repositório nenhum.
- Se qualquer passo falhar, PARE e me mostre a saída do erro. Não tente
  contornar por conta própria.
```

---

## Depois de instalado

A Torre fica só no `127.0.0.1`, então o acesso a partir da sua máquina é por
túnel SSH:

```bash
ssh -N -L 3021:127.0.0.1:3021 usuario@seu-servidor
```

Com o túnel aberto, abra `http://localhost:3021` no navegador.

Para atualizar depois:

```bash
cd ~/lifeos-torre-controle && git pull && bash scripts/install-linux-systemd.sh && npm run check
```
