# Собственная схема тела (не портрет и не обводка фото). Зоны: data-m="..."
import pathlib
from playwright.sync_api import sync_playwright
here=pathlib.Path(__file__).parent.resolve()
BASE="M101 50L90 50L89 62C80 68 68 67 57 73C45 79 41 94 43 108C42 125 36 140 35 155C30 170 24 190 22 212L20 228C19 240 22 245 28 244C33 241 33 232 35 224C41 205 48 188 52 172C56 158 61 140 64 120L67 118C70 138 77 152 78 170C77 185 70 195 70 210C66 240 68 270 76 298C71 315 70 330 73 345C76 365 81 380 81 392L74 405C77 409 90 409 93 405L92 392C94 370 98 345 94 325C93 312 94 305 95 298C98 270 101 245 101 222Z"
DELT="M66 73C54 73 45 83 45 99C45 107 47 112 50 115C55 101 62 89 73 80C71 76 69 74 66 73Z"
ARM="M49 118C55 108 61 100 64 104C66 117 61 133 54 145C49 148 43 145 42 141C43 132 45 125 49 118Z"
FORE="M41 148C46 151 51 151 54 148C52 167 44 191 34 212L27 210C28 190 33 165 41 148Z"
FRONT=[("traps","M89 57L89 66L69 71C78 68 85 63 89 57Z"),("shoulders",DELT),
("chest","M99 76C89 73 79 75 73 81C66 88 63 99 65 110C73 119 88 121 99 113Z"),("biceps",ARM),("forearms",FORE),
("abs","M99 118C91 118 86 121 85 124L85 134C90 136 95 135 99 134ZM99 137L86 138L85 150C90 152 95 151 99 150ZM99 153L86 154L86 166C90 168 95 167 99 166ZM99 169L86 170C87 188 92 201 99 208Z"),
("obliques","M67 114C72 120 78 122 83 123L83 170C84 184 88 195 92 203C84 200 77 195 74 190C77 184 81 176 81 168C79 147 70 131 67 114Z"),
("quads","M73 204C78 208 83 218 85 232C87 252 85 274 83 292C79 293 77 291 76 288C70 265 68 236 73 204ZM87 232C91 236 95 238 97 236C97 252 94 270 92 284C91 294 87 298 85 292C88 272 89 252 87 232Z"),
("calves","M76 308C80 304 88 306 92 313C94 336 91 362 89 388L84 388C81 368 72 340 76 308Z")]
BACK=[("traps","M99 54L91 57C89 66 79 70 68 73C79 78 88 88 92 102L99 130Z"),("shoulders",DELT),
("back","M70 80C79 81 87 89 90 100C83 97 74 93 66 90ZM66 94C76 94 86 103 91 113L98 135C94 148 88 158 82 164C80 148 72 134 66 117C64 108 64 100 66 94Z"),
("triceps",ARM),("forearms",FORE),("lowerback","M99 139C95 152 89 160 84 168L82 187C88 187 95 190 99 195Z"),
("glutes","M99 198C91 189 79 190 73 200C68 215 72 230 82 235C90 237 97 233 99 227Z"),
("hamstrings","M73 237C80 242 90 241 98 235C98 252 95 274 92 292C88 296 84 295 81 291C74 274 70 255 73 237Z"),
("calves","M76 307C82 300 92 304 93 316C96 332 91 347 87 356L88 388L83 388L81 356C74 345 71 322 76 307Z")]
R,Y,G='#C0353D','#D8AB55','#7A8A4A'
DEMO=dict(chest=R,triceps=R,shoulders=Y,biceps=Y,back=Y,traps=Y,abs=G,obliques=G,forearms=G,lowerback=G,quads=G,glutes=G,hamstrings=G,calves=G)
def figure(parts,x=0):
    half=f'<path d="{BASE}" fill="#4a3a36"/>'+''.join(f'<path data-m="{m}" d="{d}" fill="{DEMO[m]}" stroke="#171010" stroke-width="1.4"/>' for m,d in parts)
    return f'<g transform="translate({x})"><ellipse cx="100" cy="30" rx="15" ry="20" fill="#4a3a36"/><g>{half}</g><g transform="matrix(-1 0 0 1 200 0)">{half}</g></g>'
def svg():
    t='fill="#EFE7D6" font-family="sans-serif" font-size="13" text-anchor="middle"'
    legend=''.join(f'<circle cx="{x}" cy="448" r="5" fill="{c}"/><text x="{x+10}" y="453" {t.replace("middle","start")}>{n}</text>' for x,c,n in ((80,R,'устали'),(180,Y,'почти'),(280,G,'готовы')))
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 470"><rect width="400" height="470" rx="18" fill="#171010"/>{figure(FRONT)}{figure(BACK,200)}<text x="100" y="428" {t}>Спереди</text><text x="300" y="428" {t}>Сзади</text>{legend}</svg>'
if __name__=='__main__':
    (here/'muscle_map.svg').write_text(svg(),encoding='utf-8')
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page(viewport={'width':800,'height':940})
        g.set_content(f'<style>body{{margin:0}}svg{{width:800px}}</style>{svg()}');g.screenshot(path=str(here/'muscle_map.png'));b.close()
