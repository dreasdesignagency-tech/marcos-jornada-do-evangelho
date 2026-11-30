# Marcos — O Último Chamado

**Jogar agora:** https://dreasdesignagency-tech.github.io/marcos-jornada-do-evangelho/

RPG 2D narrativo **para celular deitado (paisagem)**. Prólogo na Grande Tribulação + simulação REFÚGIO dos 16 capítulos de Marcos. Documentação de design em [`docs/`](docs/).

RPG 2D em pixel art (Phaser 3 + TypeScript + React + Vite + Tailwind) pelos 16 capítulos do Evangelho de Marcos.

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173 — COM ferramentas DEV
npm run build:dev  # versão interna de testes em dist/ — COM ferramentas DEV
npm run build      # versão FINAL em dist/ — SEM ferramentas DEV (é a que se publica)
```

### Ferramentas de desenvolvimento (ENABLE_DEV_TOOLS)
A constante `__ENABLE_DEV_TOOLS__` (definida em `vite.config.ts`) é `true` em `npm run dev` e `npm run build:dev`
e `false` em `npm run build`. Na versão final o código de `src/dev/` **não entra no pacote** (não é só escondido):
sem opção "Modo desenvolvedor", sem painel, sem atalhos, sem presets, sem aceleração e sem ativação por URL ou armazenamento local.

- **Novo jogo → Modo desenvolvedor** (desligado por padrão): escolha fase, checkpoint, velocidade inicial e depuração.
- **Sessão DEV**: save próprio (`marcos-jornada-save-dev-v1`), nunca grava no progresso normal nem no ranking; é descartada ao voltar ao menu principal.
- **Painel DEV**: pelo menu de pausa ("Ferramentas DEV") ou **Alt+Q**. Atalhos: Alt+N/B próxima/anterior fase · Alt+R reiniciar fase ·
  Alt+↑/↓ velocidade · Alt+0 velocidade normal · Alt+P pausar · Alt+S avançar um passo · Alt+I informações · F8 rótulo sobre o personagem.
  (Alt+D e Alt+F foram trocados por Alt+Q e Alt+S: no Windows eles abrem a barra de endereço e o menu do navegador.)

## Controles
Teclado (padrão — personalizável em **Configurações → Controles** ou **Pausa → Controles**; salvo à parte em `marcos-controles-v1`):
W A S D / setas: andar · Shift: correr · C: agachar · Espaço: pular · E: interagir · Enter/Espaço: confirmar · I: inventário ·
M: missões · N: mapa · J: diário · P: pergaminhos · L: missão lendária · F: tela cheia · ESC: pausa (fixa).
No celular: joystick virtual e botões na tela (feito para jogar com o telefone deitado).

## Estrutura
- `src/data/chapters/chXX.ts` — um arquivo de dados por capítulo (mapa, NPCs, falas, missões, desafio, pergaminhos, mensagem final, perguntas).
- `src/data/items.ts` — itens; cada personagem entrega um item usado num capítulo seguinte (`npx tsx src/data/ledger.test.ts` confere a corrente).
- `src/data/looks.ts` — aparências dos personagens (recolorização da skin de João Marcos).
- `src/game/gfx/appearance.ts` — criador do protagonista: catálogo (corpo, 8 cabelos, 6 conjuntos, mantos, óculos, barba, calçados) e camadas modulares aplicadas sobre os 16 quadros base (valem para todas as direções e animações).
- `src/core/hero.ts` — nome/gênero do protagonista nos textos da história: `{nome}` e `{masculino|feminino}` (padrão Elias / Elisa).
- `src/game/` — motor: `scenes/WorldScene.ts` (mundo, missões, desafios, cenas, iluminação), `systems/Actor.ts`, `maps/` (mapa de referência + gerador de tilemaps), `gfx/` (recolorização e pixel art procedural).
- `src/ui/` — menus, HUD, diálogos, Mensagem do Capítulo, minijogos, diário, ranking, certificado.
- `src/core/` — estado, salvamento automático (LocalStorage), pontuação (PJ), níveis e conquistas.
- `src/audio/` — trilha e efeitos originais gerados por Web Audio.
- `public/assets/` — skin de João Marcos (`marcos_base.png` + máscara de regiões) e o cenário da Galileia.
- `tools/autotest.js` — piloto automático de testes para colar no console.

## Assets
Capítulos 1–5 usam o cenário enviado (`galileia.webp`) como camada de fundo, com colisões, água, fogo e cachoeira em camadas próprias. Os capítulos 6–16 usam tilemaps em pixel art gerados por código (provisórios): basta trocar as texturas para usar arte definitiva.

## Textos bíblicos
Baseados na tradução de João Ferreira de Almeida (edição de domínio público), com ortografia atualizada. Falas de Jesus aparecem apenas como citações com referência; demais falas são adaptações narrativas do jogo.

## Ranking
Sem servidor configurado, o ranking é local (por dispositivo). Supabase pode ser adicionado depois para ranking online.

## Publicar atualização
```bash
npm run build && cd dist && touch .nojekyll && git init -q -b gh-pages && git add -A && git commit -qm "Atualização" && git push -f https://github.com/dreasdesignagency-tech/marcos-jornada-do-evangelho.git gh-pages; rm -rf .git
```
