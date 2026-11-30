# Gera os dados do mapa 3D da Galileia (src/game/maps/galileia3dData.ts):
#  - GAL_GROUND: tipo de chão a cada 8 px (g grama, s areia/trilha, d deserto, p praça, w água, r terra de rocha)
#  - GAL_ROCK: células de 16 px que viram rochedos/penhascos em 3D (o resto dos bloqueios vira objetos 3D)
import re, numpy as np
from PIL import Image
src = open('src/game/maps/galileiaMask.ts').read()
M = np.array([list(r) for r in re.findall(r"'([#.~]{96})'", src)])
H, W = M.shape
img = np.asarray(Image.open('public/assets/maps/galileia.webp').convert('RGB')).astype(int)
R, G, B = img[..., 0], img[..., 1], img[..., 2]
water = ((B > R + 55) & (B >= G - 25) & (B > 110)) | ((B > 200) & (G > 185) & (B > R + 35))
green = (G > R + 4) & (G > B + 12)
def frac(m, c):
    h, w = m.shape
    return m.reshape(h // c, c, w // c, c).mean(axis=(1, 3))
# ---- rochas: bloqueios que não são árvores, palmeiras, moitas nem construções ----
anim = open('src/game/gfx/galileiaAnim.ts').read()
def arr(name):
    m = re.search(name + r' = \[(.*?)\];', anim, re.S).group(1)
    return [tuple(map(int, t)) for t in re.findall(r'\[(\d+), (\d+), (\d+)\]', m)]
yy, xx = np.mgrid[0:H, 0:W]; px = xx * 16 + 8; py = yy * 16 + 8
obj = np.zeros((H, W), bool)
for cx, cy, r in arr('TREES'):
    obj |= ((px - cx) / (r * 1.05)) ** 2 + ((py - cy) / (r * 0.95)) ** 2 < 1
    obj |= (abs(px - cx) < max(16, r * .3)) & (py > cy) & (py < cy + r * 1.2)
for cx, cy, r in arr('PALMS'):
    obj |= ((px - cx) / r) ** 2 + ((py - cy) / (r * 0.75)) ** 2 < 1
    obj |= (abs(px - cx) < 16) & (py > cy) & (py < cy + r * 2.6)
for cx, cy, r in arr('BUSHES'):
    obj |= ((px - cx) / (r * 0.95)) ** 2 + ((py - cy) / (r * 0.85)) ** 2 < 1
BUILD = [(1200, 330, 1445, 560), (700, 380, 980, 560), (900, 385, 1065, 475), (978, 470, 1060, 555), (1060, 470, 1180, 565), (918, 540, 1018, 628),
         (625, 570, 790, 685), (505, 665, 682, 795), (650, 725, 815, 848), (1398, 345, 1536, 465), (1405, 515, 1536, 625), (1348, 595, 1515, 752),
         (1075, 605, 1168, 692), (1222, 688, 1302, 748), (872, 752, 918, 795), (792, 798, 834, 842), (1478, 698, 1532, 748), (1385, 690, 1420, 720),
         (1070, 535, 1190, 570), (380, 140, 540, 280)]
for x0, y0, x1, y1 in BUILD:
    obj |= (px >= x0) & (px < x1) & (py >= y0) & (py < y1)
rock = (M == '#') & ~obj
# ---- chão a cada 8 px ----
C = 8; h8, w8 = 1024 // C, 1536 // C
fw, fgr = frac(water, C), frac(green, C)
y8, x8 = np.mgrid[0:h8, 0:w8]; X = x8 * C + 4; Y = y8 * C + 4
mw = np.repeat(np.repeat(M == '~', 2, 0), 2, 1)
cls = np.full((h8, w8), 's')
desert = (Y < 345) & (X > 600) | (Y < 300) & (X > 560)
town = (X > 560) & (Y > 330) & ~desert
cls[desert] = 'd'
cls[town] = 'p'
cls[(fgr > 0.45) & ~town] = 'g'
cls[(fgr > 0.55) & town & (X < 700)] = 'g'
cls[mw] = 'w'  # a água segue o contorno já validado da colisão
PIER = [(960, 742, 1066, 812), (878, 808, 1020, 866), (1060, 742, 1340, 782)]
# água por baixo do píer (o deque fica livre para andar)
cls[(X >= 900) & (X < 1070) & (Y >= 786) & (Y < 884)] = 'w'
cls[(X >= 1066) & (X < 1345) & (Y >= 778) & (Y < 800)] = 'w'
r8 = np.repeat(np.repeat(rock, 2, 0), 2, 1)
cls[r8 & (cls != 'w') & (cls != 'g')] = 'r'
# limpeza (moda 3x3), sem mexer na água
out = cls.copy()
for y in range(1, h8 - 1):
    for x in range(1, w8 - 1):
        if cls[y, x] == 'w': continue
        v, n = np.unique(cls[y - 1:y + 2, x - 1:x + 2], return_counts=True)
        k = v[n.argmax()]
        if k != 'w' and n.max() >= 5: out[y, x] = k
cls = out
f = open('src/game/maps/galileia3dData.ts', 'w')
f.write('// Gerado por tools/collision/gal3d_data.py — não editar à mão.\n')
f.write('// Chão a cada 8 px: g grama, s areia, d deserto, p praça, w água, r terra de rocha.\n')
f.write('export const GAL_GROUND = [\n' + ''.join(f"  '{''.join(r)}',\n" for r in cls) + '];\n')
f.write('// Rochedos e penhascos em 3D (células de 16 px).\n')
f.write('export const GAL_ROCK = [\n' + ''.join("  '" + ''.join('#' if v else '.' for v in r) + "',\n" for r in rock) + '];\n')
print('ok', (cls == 'w').sum(), rock.sum())
