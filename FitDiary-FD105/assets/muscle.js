/* Карта мышц: оценка восстановления по дневнику. Тест: muscle.test.js. Контуры из design/muscle_map.py */
(function(g){
var NAMES={chest:'Грудь',back:'Спина',traps:'Трапеции',shoulders:'Плечи',biceps:'Бицепс',triceps:'Трицепс',forearms:'Предплечья',abs:'Пресс',obliques:'Косые',lowerback:'Поясница',glutes:'Ягодицы',quads:'Квадрицепс',hamstrings:'Бицепс бедра',calves:'Икры'};
/* порядок важен: первое совпадение */
var RULES=[
['сгибани\\S* ног|leg curl','hamstrings'],['гакк|разгибани\\S* ног|leg extension','quads glutes*'],
['румынск|мертвая тяга|romanian','hamstrings glutes lowerback*'],['станов|deadlift','hamstrings glutes lowerback back* traps*'],
['ягодичн|hip thrust|glute','glutes hamstrings*'],['гиперэкстенз','lowerback glutes* hamstrings*'],
['ноги брассом','quads glutes*'],['плаван|брасс|стиль|колобашк|swim','back shoulders*'],['бег|спринт|старты|run','quads* hamstrings* calves*'],
['присед|жим ногами|выпад|на тумбу|squat|leg press|lunge','quads glutes hamstrings*'],['икр|носк|calf','calves'],
['французск|разгибани\\S* рук|трицепс|triceps','triceps'],['бицепс|сгибани\\S* рук|молотк|curl','biceps forearms*'],
['отжимани\\S* узк|узким хватом','triceps chest*'],['брусь|dips?\\b','chest triceps shoulders*'],['отжиман|push.?up','chest triceps* shoulders*'],
['жим стоя|жим сидя|арнольд|overhead','shoulders triceps*'],['развед\\S*.*наклон|махи|lateral raise','shoulders'],['развед|сведени|бабочк|fly','chest'],['пуловер','chest back*'],
['жим|bench|press(?!\\S)','chest triceps* shoulders*'],['подтягив|тяга|pull|row','back biceps*'],['шраг|shrug','traps'],
['боков\\S* планк','obliques abs*'],['планк|пресс|plank|crunch','abs'],['скручив','abs obliques*'],['берпи|скалолаз|burpee','abs* quads* shoulders*'],['медбол','obliques abs shoulders*']];
function norm(s){return String(s||'').toLowerCase().replace(/ё/g,'е').trim()}
function muscles(name,own){var n=norm(name),o=own&&own[n],r;
 if(o)return [[o,1]];
 for(var i=0;i<RULES.length;i++)if(new RegExp(RULES[i][0]).test(n)){r=RULES[i][1].split(' ');return r.map(function(m){return m.slice(-1)==='*'?[m.slice(0,-1),.5]:[m,1]})}
 return []}
function num(d){return Math.round(Date.parse(d+'T00:00:00Z')/864e5)}
function compute(days,today,own){
 var t=num(today),load={},last={},ex={},unknown={};
 Object.keys(days||{}).sort().forEach(function(d){var ago=t-num(d);if(!(ago>=0&&ago<60))return;
  ((days[d]||{}).exercises||[]).forEach(function(e){var n=(e.sets||[]).filter(function(s){return s&&!s.wu&&(s.done||s.r!=null&&s.r!=='')}).length;if(!n)return;
   var ms=muscles(e.name,own);if(!ms.length){unknown[e.name]=1;return}
   ms.forEach(function(m){var k=m[0];last[k]=d;(ex[k]=ex[k]||{})[e.name]=1;if(ago<3)load[k]=(load[k]||0)+n*m[1]*(1-ago/3)})})});
 var status={};Object.keys(NAMES).forEach(function(k){var l=load[k]||0;status[k]=l>=4?'tired':l>=1.5?'almost':'ready'});
 return {status:status,last:last,ex:ex,unknown:Object.keys(unknown)}}
g.FDMuscle={compute:compute,muscles:muscles,norm:norm,NAMES:NAMES};
if(typeof module!=='undefined')module.exports=g.FDMuscle;
if(!g.document)return;
var SHAPES={"base": "M101 50L90 50L89 62C80 68 68 67 57 73C45 79 41 94 43 108C42 125 36 140 35 155C30 170 24 190 22 212L20 228C19 240 22 245 28 244C33 241 33 232 35 224C41 205 48 188 52 172C56 158 61 140 64 120L67 118C70 138 77 152 78 170C77 185 70 195 70 210C66 240 68 270 76 298C71 315 70 330 73 345C76 365 81 380 81 392L74 405C77 409 90 409 93 405L92 392C94 370 98 345 94 325C93 312 94 305 95 298C98 270 101 245 101 222Z", "front": [["traps", "M89 57L89 66L69 71C78 68 85 63 89 57Z"], ["shoulders", "M66 73C54 73 45 83 45 99C45 107 47 112 50 115C55 101 62 89 73 80C71 76 69 74 66 73Z"], ["chest", "M99 76C89 73 79 75 73 81C66 88 63 99 65 110C73 119 88 121 99 113Z"], ["biceps", "M49 118C55 108 61 100 64 104C66 117 61 133 54 145C49 148 43 145 42 141C43 132 45 125 49 118Z"], ["forearms", "M41 148C46 151 51 151 54 148C52 167 44 191 34 212L27 210C28 190 33 165 41 148Z"], ["abs", "M99 118C91 118 86 121 85 124L85 134C90 136 95 135 99 134ZM99 137L86 138L85 150C90 152 95 151 99 150ZM99 153L86 154L86 166C90 168 95 167 99 166ZM99 169L86 170C87 188 92 201 99 208Z"], ["obliques", "M67 114C72 120 78 122 83 123L83 170C84 184 88 195 92 203C84 200 77 195 74 190C77 184 81 176 81 168C79 147 70 131 67 114Z"], ["quads", "M73 204C78 208 83 218 85 232C87 252 85 274 83 292C79 293 77 291 76 288C70 265 68 236 73 204ZM87 232C91 236 95 238 97 236C97 252 94 270 92 284C91 294 87 298 85 292C88 272 89 252 87 232Z"], ["calves", "M76 308C80 304 88 306 92 313C94 336 91 362 89 388L84 388C81 368 72 340 76 308Z"]], "back": [["traps", "M99 54L91 57C89 66 79 70 68 73C79 78 88 88 92 102L99 130Z"], ["shoulders", "M66 73C54 73 45 83 45 99C45 107 47 112 50 115C55 101 62 89 73 80C71 76 69 74 66 73Z"], ["back", "M70 80C79 81 87 89 90 100C83 97 74 93 66 90ZM66 94C76 94 86 103 91 113L98 135C94 148 88 158 82 164C80 148 72 134 66 117C64 108 64 100 66 94Z"], ["triceps", "M49 118C55 108 61 100 64 104C66 117 61 133 54 145C49 148 43 145 42 141C43 132 45 125 49 118Z"], ["forearms", "M41 148C46 151 51 151 54 148C52 167 44 191 34 212L27 210C28 190 33 165 41 148Z"], ["lowerback", "M99 139C95 152 89 160 84 168L82 187C88 187 95 190 99 195Z"], ["glutes", "M99 198C91 189 79 190 73 200C68 215 72 230 82 235C90 237 97 233 99 227Z"], ["hamstrings", "M73 237C80 242 90 241 98 235C98 252 95 274 92 292C88 296 84 295 81 291C74 274 70 255 73 237Z"], ["calves", "M76 307C82 300 92 304 93 316C96 332 91 347 87 356L88 388L83 388L81 356C74 345 71 322 76 307Z"]]};
var COL={tired:'#C0353D',almost:'#D8AB55',ready:'#7A8A4A'},WORD={tired:'устали',almost:'почти готовы',ready:'готовы'},open=null;
function el(tag,cls,x){var e=document.createElement(tag);if(cls)e.className=cls;if(x!=null)e.textContent=x;return e}
function figure(parts,x,st){var half='<path d="'+SHAPES.base+'" fill="#4a3a36"/>'+parts.map(function(p){return '<path data-m="'+p[0]+'" d="'+p[1]+'" fill="'+COL[st[p[0]]]+'" stroke="#171010" stroke-width="1.4"/>'}).join('');
 return '<g transform="translate('+x+')"><ellipse cx="100" cy="30" rx="15" ry="20" fill="#4a3a36"/><g>'+half+'</g><g transform="matrix(-1 0 0 1 200 0)">'+half+'</g></g>'}
function put(){var A=g.FD77,root=document.getElementById('secWork');if(!A||!root)return;
 var c=root.querySelector('.fdmus');if(!c){c=el('section','fdmus');root.append(c)}
 var d=new Date(),today=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),r=compute(A.days,today,A.cfg.muscleMap);
 c.textContent='';c.append(el('b','','Восстановление мышц'));
 var fig=el('div');fig.innerHTML='<svg viewBox="0 0 400 420" role="img" aria-label="Карта мышц спереди и сзади">'+figure(SHAPES.front,0,r.status)+figure(SHAPES.back,200,r.status)+'</svg>';c.append(fig);
 c.append(el('small','','Красный: устали. Золотой: почти. Зелёный: готовы. Нажмите на мышцу.'));
 var ready=['chest','back','quads','hamstrings','shoulders'].filter(function(k){return r.status[k]==='ready'}).map(function(k){return NAMES[k].toLowerCase()});
 if(Object.keys(r.last).length&&ready.length)c.append(el('p','','Сегодня можно нагрузить: '+ready.join(', ')+'.'));
 var info=el('p');c.append(info);
 function show(k){open=k;info.textContent=NAMES[k]+': '+WORD[r.status[k]]+'. '+(r.last[k]?'Последняя нагрузка '+r.last[k].split('-').reverse().join('.')+'. Упражнения: '+Object.keys(r.ex[k]).join(', ')+'.':'В дневнике за 60 дней нагрузки не было.')}
 fig.onclick=function(e){var m=e.target.getAttribute&&e.target.getAttribute('data-m');if(m)show(m)};if(open)show(open);
 r.unknown.slice(0,5).forEach(function(n){var l=el('label','',n+': '),s=el('select');s.append(new Option('выберите мышцу',''));Object.keys(NAMES).forEach(function(k){s.append(new Option(NAMES[k],k))});
  s.onchange=function(){if(!s.value)return;(A.cfg.muscleMap=A.cfg.muscleMap||{})[norm(n)]=s.value;A.save('wd-cfg',A.cfg);put()};l.append(s);c.append(l)});
 c.append(el('small','','Это оценка по записанным подходам, а не измерение.'))}
var st=el('style');st.textContent='.fdmus{order:4;border:1px solid var(--line,#8884);border-radius:14px;padding:14px;margin:12px 0;display:flex;flex-direction:column;gap:8px}.fdmus p{margin:0}.fdmus p:empty{display:none}.fdmus small{opacity:.7}.fdmus svg{width:100%;max-height:380px}.fdmus select{min-height:48px;width:100%}';
document.head.append(st);
document.addEventListener('DOMContentLoaded',function(){var b=document.getElementById('body');if(b){new MutationObserver(put).observe(b,{childList:true});put()}});
})(typeof window!=='undefined'?window:globalThis);
