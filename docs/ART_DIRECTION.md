# ART_DIRECTION

- **Paisagem (telefone deitado).** Colisão completa em árvores, palmeiras, arbustos e casas: não se atravessa o cenário. Conferência no jogo com `__checkReach()` e `__gates()` de `tools/autotest.js`.
- **Galileia em 3D (Marcos 1 a 5).** O mapa é montado com modelos 3D (Three.js, `src/game/gfx/galileia3d.ts`) vistos por uma câmera ortográfica a 45°: chão pintado, água, rochedos e pedregulhos no fundo; casas, sinagoga, barracas, árvores, palmeiras, poço e barcos como sprites com profundidade. A colisão sai da silhueta real de cada modelo (células de 8 px) — onde o modelo aparece, o jogador não passa. O tipo de chão e os rochedos vêm de `tools/collision/gal3d_data.py`.
- Pixel art 16-bit, câmera top-down/¾, nearest-neighbor (`pixelArt: true`), personagens 32×48 recoloridos a partir da skin base.
- **Mundo real (referência enviada pelo usuário):** piso de pedra roxa molhada (`pavers`), reflexos verticais de neon no chão, bunker da Arena com túnel vermelho, estandartes com crânio de chifres, painel "ARENA CLANDESTINA A-17", letreiro gigante magenta com rosto holográfico ciano, barracas com toldo rasgado e luzinhas, placa neon de oficina, cruz neon ciano da resistência, cerca com neon vermelho, barril com fogo, guardas com visor vermelho, encapuzados, chuva, drones com holofote.
- Paleta: preto profundo, cinza industrial, vermelho sangue, roxo escuro, magenta neon, azul ciano, laranja de incêndio, verde tóxico pontual.
- **Simulação bíblica:** cores quentes, natureza, luz dourada; Galileia em 3D com água brilhando, cachoeira, fogueira, barcos balançando e árvores ao vento.
- **Memória da infância:** luz de fim de tarde (`warm`), música `memory`.
- Interface: madeira e pergaminho com detalhes dourados (como na referência) em todos os universos; telas do sistema em terminal ciano (alertas, conexão neural).
- Arte procedural em `src/game/gfx/` (`procgen.ts`, `procgenReal.ts`, `procgenPrint.ts`): substituível por sprites definitivos mantendo os nomes de textura.
