# Revisão das missões — diagnóstico e propostas

Classificação: **H** história · **M** ensina mecânica · **E** emocional · **O** exploração opcional · **D** desafio · **R** redundante.

## Alterações já feitas (localizadas, sem mudar a história)
| Onde | Antes | Agora | Motivo |
|---|---|---|---|
| Prólogo · O abrigo (102) | "Examinar o quarto" (armário) era obrigatório | virou descoberta opcional no armário, mesmo texto | 8 objetivos seguidos de "aperte E"; o armário é E/O, não move a história |
| Arena A-17 (104) | "Registrar um objeto pessoal" + "Registrar o pingente", seguidos, no **mesmo** console | um passo só: "Registrar seus objetos pessoais" (todas as falas mantidas) | R: repetia a mesma interação |
| Marcos 6 · pães | seta mostrava o local | **pista** (Mc 6:38) → dica aos 30 s → local marcado aos 60 s | investigação curta com informação do próprio jogo |
| Marcos 11 · jumentinho | seta mostrava o local | **pista** (Mc 11:2: "à entrada da aldeia, preso") | idem |
| Marcos 11 · figueira | seta mostrava o local | **pista** (figueira à beira do caminho, fora da cidade) | idem |
| Setor Refúgio · símbolo | seta mostrava o muro | **pista** (peixe com tinta que brilha; Lia conhece os símbolos) | idem |
| Painel de missão | listava todos os objetivos | concluídos resumidos + atual + próximo; secundárias em "Opcional" | menos tarefas simultâneas na tela |
| Marcos 2 · praça do poço | — | **Guga** (easter egg opcional, não conta na porcentagem) | NPC com personalidade |

Saves antigos continuam válidos (passos removidos são ignorados; o próximo objetivo é o primeiro não concluído).

## Diagnóstico por segmento
- **101 A memória** — H/E. Bom ritmo (seguir a irmã = mecânica de seguir). Manter.
- **102 O abrigo** — H/E, mas muitos "use" seguidos. Feito: armário opcional. Proposta: o passo "Examinar o pingente" (cena) pode tocar logo depois de pegar a mochila, sem virar objetivo separado.
- **103 Setor Refúgio** — H/D (coleta + furtividade). Bom. Feito: pista do símbolo.
- **104 Arena** — H, sequência de consoles. Feito: fusão foto + pingente. Proposta: "Conhecer a máquina" e "Configurar o perfil" poderiam acontecer numa só conversa com Noé/Rute.
- **105 Caverna** — H/O, investigação pelo pingente (quente/frio). Ótimo, manter.
- **Marcos 1–16** — passos "Acompanhar…/Ouvir…" são cenas bíblicas (H): **mantidos**, não devem virar desafios. Desafios existentes (coleta, entrega, multidão, plantar, tempestade, trilha, lâmpadas, vigília…) já alternam bem com narrativa.

## Propostas que dependem da aprovação da equipe (mexem em mapa/colisão/física)
1. **Pedras no rio (Marcos 1, Jordão)** — travessia curta de 4–5 pedras usando o pulo. *Limitação*: hoje o pulo é visual (não atravessa colisão/água); seria preciso uma camada "pulável" no mapa (água rasa que só pode ser cruzada no ar). Reinício: volta à margem, sem perder progresso.
2. **Subida da montanha (Marcos 9, trilha)** — trechos com pedras rolando: sombra no chão 1 s antes, padrão fixo, checkpoint no início do trecho. Precisa de objetos novos e de pequenos ajustes no caminho.
3. **Passagem baixa (Setor Refúgio)** — duto onde só se passa agachado (C), como atalho opcional para a furtividade. Precisa de colisão "só em pé".
4. **Corrida + pulo (Marcos 11, caminho até Jerusalém)** — opcional, para pegar um pergaminho num ponto alto.
5. **Mecanismo em sequência (Arena A-17)** — 3 alavancas na ordem indicada por um desenho no muro (pista visível, reinicia sozinho, sem travar a missão).

Progressão sugerida: pular (1) → pulo em travessia (1) → corrida + pulo (4) → obstáculos previsíveis (2) → observação + raciocínio (5).

## Testar no modo DEV
Novo jogo → Modo desenvolvedor → escolha a fase e o checkpoint. Guga: Marcos 2, à direita do poço. Pistas: Marcos 6, Marcos 11 e Setor Refúgio.
