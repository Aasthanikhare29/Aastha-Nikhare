// The little characters, drawn as SVG markup on a 96 by 92 stage.
// Class names mark the parts that Character.css moves. "limb" and "fine" parts
// are left out when a character is small.

import {
  faBehance,
  faCodepen,
  faDev,
  faDiscord,
  faDribbble,
  faFacebookF,
  faFigma,
  faLinkedinIn,
  faMedium,
  faPinterestP,
  faStackOverflow,
  faTelegram,
  faThreads,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

const L='var(--palette-character-lavender)',LS='var(--palette-character-lavender-shade)',PALE='var(--palette-character-pale)',D='var(--palette-character-violet)',G='var(--palette-character-gold)',GS='var(--palette-character-gold-shade)',PAPER='var(--palette-character-paper)',INK='var(--palette-character-ink)',PINK='var(--palette-character-pink)',PINKS='var(--palette-character-pink-shade)',GREEN='var(--palette-character-green)',GREENS='var(--palette-character-green-shade)';
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const s=(d,c,w=4,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const r=(x,y,w,h,f,q=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`;
const g=(c,b,x='')=>`<g class="${c}" ${x}>${b}</g>`;
const LIMB='var(--character-limb)';
const eye=(x,y,k=1)=>`<ellipse cx="${x}" cy="${y}" rx="${3.3*k}" ry="${4.5*k}" fill="${INK}"/><circle cx="${x+1.1*k}" cy="${y-1.7*k}" r="${1.25*k}" fill="var(--palette-white)"/>`;
const smile={
 happy:(x,y)=>s(`M${x-3.6} ${y}Q${x} ${y+4.4} ${x+3.6} ${y}`,INK,2),
 open:(x,y)=>p(`M${x-4.2} ${y-.5}H${x+4.2}Q${x+3.6} ${y+5.8} ${x} ${y+5.8}Q${x-3.6} ${y+5.8} ${x-4.2} ${y-.5}Z`,INK)+`<ellipse cx="${x}" cy="${y+4.2}" rx="2.2" ry="1.3" fill="${PINK}"/>`,
 cat:(x,y)=>s(`M${x-4.4} ${y}Q${x-2.2} ${y+3.4} ${x} ${y}Q${x+2.2} ${y+3.4} ${x+4.4} ${y}`,INK,2),
 oh:(x,y)=>`<ellipse cx="${x}" cy="${y+2}" rx="2.3" ry="2.8" fill="${INK}"/>`,
 side:(x,y)=>s(`M${x-3} ${y+1.4}Q${x+1} ${y+3.6} ${x+4} ${y-.6}`,INK,2)};
const face=(x,y,gap,mouth,cheek=PINK,k=1)=>g('face',g('look',g('sweep',g('eyes',eye(x-gap,y,k)+eye(x+gap,y,k))+smile[mouth](x,y+5.5*k)))+`<ellipse class="fine" cx="${x-gap-6.5}" cy="${y+6}" rx="3.4" ry="2" fill="${cheek}"/><ellipse class="fine" cx="${x+gap+6.5}" cy="${y+6}" rx="3.4" ry="2" fill="${cheek}"/>`);
const legs=(a=39,b=57,y=70)=>g('limb',s(`M${a} ${y}V84H${a-4}M${b} ${y}V84H${b+4}`,LIMB));
const armL=(x,y)=>g('limb',g('armL',s(`M${x} ${y}Q${x-8} ${y+3} ${x-7} ${y+11}`,LIMB),`style="transform-origin:${x}px ${y}px"`));
const armR=(x,y)=>g('limb',g('armR',s(`M${x} ${y}Q${x+8} ${y+3} ${x+7} ${y+11}`,LIMB),`style="transform-origin:${x}px ${y}px"`));
const shadow=(w=24)=>`<ellipse class="shadow limb" cx="48" cy="87" rx="${w}" ry="3" fill="var(--character-ground)"/>`;
const heart=(x,y,k,f)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 9C-7 4-10 0-10-4C-10-8-7-10-4.500-10C-2.500-10-.8-9 0-7C.8-9 2.500-10 4.500-10C7-10 10-8 10-4C10 0 7 4 0 9Z" fill="${f}"/>`;
const circ=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
// One movement helper: slide (x, y), turn (a) and scale (k) around a point.
const mv=(b,x=0,y=0,a=0,k=1,ox=48,oy=48,c='')=>g('mv '+c,b,`style="--x:${x}px;--y:${y}px;--a:${a}deg;--k:${k};transform-origin:${ox}px ${oy}px"`);
const turn=(b,ox,oy)=>g('turn',b,`style="transform-origin:${ox}px ${oy}px"`);
const slab=(x,y,w,h,f,fs,q=4)=>r(x,y,w,h,fs,q)+r(x,y,w,h-4,f,q);
const poly=(n,R,q,x,y,o=-90)=>'M'+Array.from({length:n*2},(_,i)=>{const t=(o+i*180/n)*Math.PI/180,m=i%2?q:R;return (x+m*Math.cos(t)).toFixed(1)+' '+(y+m*Math.sin(t)).toFixed(1)}).join('L')+'Z';
const soft=(d,f,w=5,x='')=>`<path d="${d}" fill="${f}" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
const spark=(x,y,q,f)=>p(`M${x} ${y-q}Q${x+q*.2} ${y-q*.2} ${x+q} ${y}Q${x+q*.2} ${y+q*.2} ${x} ${y+q}Q${x-q*.2} ${y+q*.2} ${x-q} ${y}Q${x-q*.2} ${y-q*.2} ${x} ${y-q}Z`,f);
const who=(art,{l=[39,57,70],a=[18,50,78,50],back=''}={})=>()=>shadow()+g('hop',back+(l?legs(...l):'')+g('body',(a?armL(a[0],a[1])+armR(a[2],a[3]):'')+art));
const floaty=art=>()=>shadow(18)+g('hop',g('float',art));
const rays=(d,c=G)=>g('fx rays fine',s(d,c,3.6));
const pop=(b,c='')=>`<g class="fx rise fine ${c}">${b}</g>`;
const shine=d=>s(d,'var(--palette-white)',3.2,'class="fine" opacity=".75"');
const DARK='var(--palette-character-night)';

const characters = {};
// React redraws the artwork whenever html is a new object, so each character keeps one.
// box is the part of the stage that a small character is cropped to.
const add = (name, art, box = '8 10 80 72') => { characters[name] = { html: { __html: art() }, box }; };

add('code',
  () => shadow()+g('hop',legs()+g('body',
  g('limb',g('brL',s('M11 42L4 50L11 58',G,4.5))+g('brR',s('M85 42L92 50L85 58',G,4.5)))
  +r(17,22,62,50,LS,5)+r(17,22,62,46,L,5)+p('M17 34V27Q17 22 22 22H74Q79 22 79 27V34Z',D)
  +`<circle cx="24" cy="28" r="2" fill="${G}"/><circle cx="31" cy="28" r="2" fill="${PINK}"/><circle cx="38" cy="28" r="2" fill="${GREEN}"/>`
  +g('fine',g('type',r(46,26.7,20,2.6,L,1))+r(69,25,2,6,PAPER,0,'class="caret"'))
  +face(48,48,10,'open'))), '10 14 76 66');

add('folder',
  () => shadow(27)+g('hop',legs(37,59)+g('body',
  armL(14,50)+armR(82,50)+p('M14 66V25Q14 21 18 21H37L44 29H78Q82 29 82 33V66Z',D)
  +g('paper',r(25,24,46,40,PAPER,2)+s('M31 30H56M31 35H48',LS,2.4)+r(60,28,7,7,PINK,1),'style="transform-origin:48px 60px"')
  +r(12,38,72,34,GS,4)+r(12,38,72,30.500,G,4)+face(48,51,12,'happy',PINKS))), '8 12 80 66');

add('mail',
  () => shadow(18)+g('hop',g('float',
  g('limb',g('wingL',p('M16 46C8 32-1 34 2 43C-2 46 1 53 6 53C6 59 12 60 17 56Z',PALE),'style="transform-origin:16px 50px"')+g('wingR',p('M80 46C88 32 97 34 94 43C98 46 95 53 90 53C90 59 84 60 79 56Z',PALE),'style="transform-origin:80px 50px"'))
  +g('letter',r(25,30,46,34,PAPER,2)+heart(48,40,.6,PINKS)+s('M31 36H37M59 36H65',LS,2.4))
  +r(15,30,66,44,LS,4)+r(15,30,66,40.500,L,4)+p('M15 34Q15 30 19 30H77Q81 30 81 34L50 47.500Q48 48.300 46 47.500Z',D)+face(48,56,13,'cat'))), '10 16 76 62');

add('search',
  () => shadow()+g('tilt',g('limb',s('M35 66V84H31M50 68V84H54',LIMB))+g('body',
  s('M63 59L79 75',GS,9)+s('M63 58L78.500 73.500',G,7)+g('limb',g('armL',s('M20 48Q12 52 14 60',LIMB),'style="transform-origin:20px 48px"'))
  +`<circle cx="44" cy="41" r="27" fill="${D}"/><circle cx="44" cy="41" r="21.500" fill="${PALE}"/>`+s('M29 33Q32 26 39 24','var(--palette-white)',3,'class="fine"')+face(44,41,8.500,'oh',PINK,1.25))), '14 12 74 74');

add('heart',
  () => shadow()+`<g class="fx rise fine">${heart(17,27,.55,PINK)}</g>`+`<g class="fx rise b fine">${heart(80,22,.42,G)}</g>`
  +legs(40,56,68)+g('beat',g('body',armL(19,46)+armR(77,46)
  +p('M48 76C28 62 15 51 15 37C15 26 23 19 32 19C39 19 45 22.500 48 28C51 22.500 57 19 64 19C73 19 81 26 81 37C81 51 68 62 48 76Z',PINKS)
  +p('M48 72C29 59 15 49 15 36.500C15 26 23 19 32 19C39 19 45 22.500 48 28C51 22.500 57 19 64 19C73 19 81 26 81 36.500C81 49 67 59 48 72Z',PINK)
  +s('M23 32Q25 27 30 26','var(--palette-character-blush)',3.4,'class="fine"')+face(48,43,11,'open',PINKS))), '10 14 76 66');

add('coffee',
  () => shadow()+g('fine',g('steam',s('M37 22Q33 17 37 12T37 3',L,3)+s('M54 22Q50 17 54 12T54 3',L,3)))+g('limb',s('M38 70V84H34M54 70V84H58',LIMB))+g('sip',g('body',
  g('limb',g('armL',s('M20 50Q12 53 13 61',LIMB),'style="transform-origin:20px 50px"'))+s('M71 42H76Q84 42 84 50T76 58H70',D,5)
  +p('M19 32H73V64Q73 74 63 74H29Q19 74 19 64Z',LS)+p('M19 32H73V60Q73 70 63 70H29Q19 70 19 60Z',PALE)
  +`<ellipse cx="46" cy="32" rx="27" ry="6.500" fill="${D}"/><ellipse cx="46" cy="32.800" rx="22" ry="4" fill="var(--palette-character-night)"/>`+face(46,50,11,'cat'))), '12 8 74 74');

add('idea',
  () => shadow(20)+g('fx rays fine',s('M48 8V2M22 17L17 12M74 17L79 12M13 41H6M83 41H90',G,3.600))+g('hop',legs(42,54,74)+g('body',
  armL(24,46)+armR(72,46)+p('M48 13C33 13 22 24 22 38C22 49 30 55 35 61H61C66 55 74 49 74 38C74 24 63 13 48 13Z',G)
  +s('M30 31Q32 24 38 21','var(--palette-character-butter)',3.400,'class="fine"')+r(36,61,24,7,D,2)+r(39,68,18,6.500,LS,2)+face(48,39,10,'happy',PINKS))), '14 6 68 76');

add('bug',
  () => shadow(26)+g('scuttle',
  g('limb',g('stepA',s('M30 66L25 84M66 66L71 84M22 52L10 48',LIMB))+g('stepB',s('M40 70L38 84M56 70L58 84M74 52L86 48',LIMB)))
  +g('body',g('feel',s('M39 32Q36 21 28 20M57 32Q60 21 68 20',LIMB,3.400)+`<circle cx="27" cy="20" r="3.400" fill="${G}"/><circle cx="69" cy="20" r="3.400" fill="${G}"/>`)
  +`<ellipse cx="48" cy="52" rx="29" ry="23" fill="${GREENS}"/><ellipse cx="48" cy="50" rx="29" ry="21.500" fill="${GREEN}"/>`
  +g('fine',`<circle cx="30" cy="40" r="3.600" fill="${GREENS}"/><circle cx="66" cy="40" r="3.600" fill="${GREENS}"/><circle cx="48" cy="34" r="3" fill="${GREENS}"/>`)+face(48,50,11,'side'))), '14 16 68 66');

add('terminal',
  who(slab(15,20,66,52,GREEN,GREENS)+p('M15 36V24Q15 20 19 20H77Q81 20 81 24V36Z',DARK)+mv(s('M22 24.500L26 28L22 31.500',GREEN,2.6),6)+r(32,30,8,2.6,G,0,'class="caret"')+face(48,49,11,'side'),{a:[15,50,81,50]}));

add('monitor',
  who(r(13,18,70,53,D,4)+r(18,23,60,41,PALE,2)+circ(48,67.5,1.5,G)+face(48,36,12,'happy')+mv(p('M66 50V61L69 58.500L71 63L73 62L71 57.500H75Z',G,`stroke="${INK}" stroke-width="1"`),-38,0)));

add('smartphone',
  who(r(28,10,40,63,D,5)+r(32,17,32,49,PALE,2)+r(43,12.700,10,2,LS,1)+face(48,40,8,'open',PINK,.9)+mv(circ(65,16,7,PINKS)+r(64,12,2.200,5,'var(--palette-white)',1)+circ(65.1,19.5,1.2,'var(--palette-white)'),2,-4,0,1.25,65,16),{a:[29,48,67,48]}),'20 6 56 72');

add('layout',
  who(r(14,17,68,55,D,4)+mv(r(19,22,58,10,G,2),0,-3)+mv(r(19,36,13,31,LS,2),-3)+mv(r(36,36,41,31,PALE,2)+face(56.5,47,8.500,'cat',PINK,.9),3,1),{a:[15,50,81,50]}));

add('layers',
  who(soft('M48 41L80 57L48 73L16 57Z',D)+mv(soft('M48 31L80 47L48 63L16 47Z',G),0,-4)+mv(soft('M48 14L80 34L48 54L16 34Z',L)+face(48,32,9,'happy',PINK,.9),0,-10),{l:[41,55,72],a:null}));

add('puzzle',
  who(mv(p('M22 28H38A9 9 0 1 1 58 28H74V44A8.500 8.500 0 1 1 74 61V76H22V61A8.500 8.500 0 1 0 22 44Z',LS)+p('M22 28H38A9 9 0 1 1 58 28H74V44A8.500 8.500 0 1 1 74 61V72H22V61A8.500 8.500 0 1 0 22 44Z',L)+face(51,49,8.500,'happy',PINK,.95),0,-5,-10,1,48,52),{l:[40,57,72],a:null}));

add('briefcase',
  who(s('M37 29V22Q37 18 41 18H55Q59 18 59 22V29',D,4.5)+mv(p('M14 45V33Q14 29 18 29H78Q82 29 82 33V45Z',GS),0,-8,-3,1,14,45)+p('M14 40H82V69Q82 73 78 73H18Q14 73 14 69Z',GS)+p('M14 40H82V65Q82 69 78 69H18Q14 69 14 65Z',G)+r(44,36,8,8,D,1)+face(48,53,12,'happy',PINKS),{a:[15,54,81,54]}));

add('clipboard',
  who(slab(19,17,58,56,G,GS)+r(25,24,46,42,PAPER,2)+r(36,11,24,12,D,3)+face(48,40,10,'happy')+g('fine',s('M32 57L35.500 60.500L41 54',GREENS,3,'class="draw" pathLength="1"')+s('M47 58H63',LS,2.6))));

add('link',
  ()=>shadow(26)+g('hop',g('float',mv(`<rect x="6" y="30" width="48" height="36" rx="18" fill="${PALE}" stroke="${D}" stroke-width="6"/>`+face(26,46,6.5,'cat',PINK,.85),-4)+mv(`<rect x="42" y="30" width="48" height="36" rx="18" fill="var(--palette-character-butter)" stroke="${G}" stroke-width="6"/>`+face(70,46,6.5,'happy',PINK,.85),4)+s('M42 50Q43 62 53 65',D,6))),'2 18 92 60');

add('cursor',
  ()=>shadow(18)+rays('M14 9L9 4M25 5V-1M10 20H3')+g('hop',g('float',soft('M19 15L83 42L58 53L46 78Z',GS)+soft('M19 12L83 39L58 50L46 75Z',L)+face(47,37,7,'open',PINK,.85))),'12 6 76 76');

// A painter's palette with a thumb hole, four squeezes of paint and a brush in hand.
const board='M43 17C20 17 6 30 6 46C6 62 20 73 39 73C50 73 55 69 54 62C53 55 58 53 65 54C75 55 81 50 80 41C78 26 63 17 43 17ZM66 37A5.5 5.5 0 1 0 66 48A5.5 5.5 0 1 0 66 37Z';
const dab=(x,y,f,a,b)=>mv(g('',p('M-6.5 1C-7-4-2-6.5 2-5.5C6-5 8-1 6 2.5C4 6-1 5 -3 4.5C-5 4-6.3 3-6.5 1Z',f)+s('M-3-1.5Q-1.5-3.3 1-3','var(--palette-white)',1.8,'class="fine" opacity=".8"'),`transform="translate(${x} ${y})"`),a,b,0,1.25,x,y);
const brush=g('',s('M0 20L0-4',GS,5.5)+s('M0-5V-10',D,6.5,'style="stroke-linecap:butt"')+p('M-4.5-10C-5.5-17-1-20 1.5-25C5-20 5.5-15 4.5-10Z',PINK)+p('M-2.3-17C-1-20 .5-22 1.5-25C4-21 4.6-18.5 4.8-16Q1-14.5-2.3-17Z',PINKS),'transform="translate(86 46) rotate(12)"');
add('palette',
  ()=>who(armL(8,50)+p(board,LS,'fill-rule="evenodd" transform="translate(0 4)"')+p(board,L,'fill-rule="evenodd"')+dab(20,33,G,-3,-5)+dab(34,25,PINK,-1,-6)+dab(50,24.5,GREEN,1,-6)+dab(65,29,PAPER,3,-5)+face(34,46,10.5,'open')
    +mv(brush+g('limb',s('M79 46Q84 53 87 47',LIMB)),1,-5,-24,1,80,50)+pop(circ(93,10,2.8,PINK)+circ(82,5,2.2,GREEN)+circ(72,10,2.5,G)),{l:[31,47,71],a:null})().replace('cx="48" cy="87"','cx="41" cy="87"'), '2 12 94 68');

add('wrench',
  who(mv(armL(25,52)+armR(71,52)+p('M38 14V29H58V14C69 18 76 27 76 38C76 49 69 57 60 61V76H36V61C27 57 20 49 20 38C20 27 27 18 38 14Z',LS)+p('M38 12V29H58V12C69 16 76 25 76 36C76 47 69 55 60 59V72H36V59C27 55 20 47 20 36C20 25 27 16 38 12Z',L)+circ(48,66,3.200,D)+face(48,43,11,'side'),0,0,-22,1,48,70),{l:[42,54,73],a:null}));

add('sparkles',
  floaty(soft('M48 12Q55 33 60 36Q64 40 84 46Q64 52 60 57Q55 60 48 81Q41 60 36 57Q32 52 12 46Q32 40 36 36Q41 33 48 12Z',LS,3,'transform="translate(0 3)"')+soft('M48 12Q55 33 60 36Q64 40 84 46Q64 52 60 57Q55 60 48 81Q41 60 36 57Q32 52 12 46Q32 40 36 36Q41 33 48 12Z',L,3)+face(48,44,8,'happy',PINK,.95)+mv(spark(78,20,9,G),0,0,90,1.5,78,20)+mv(spark(18,70,7,PINK),0,0,-90,1.6,18,70)));

add('zap',
  floaty(mv(soft('M57 13L22 51H42L36 80L76 38H55L64 13Z',GS)+soft('M57 10L22 48H42L36 77L76 35H55L64 10Z',G)+face(48,40,8,'open',PINKS,.95),0,0,9,1.05,48,46,'fast')));

add('brain',
  who([[31,42],[42,28],[57,28],[67,42],[60,56],[37,56]].map(([x,y])=>circ(x,y+3,16,PINKS)).join('')+[[31,42],[42,28],[57,28],[67,42],[60,56],[37,56]].map(([x,y])=>circ(x,y,16,PINK)).join('')+s('M48 14Q43 20 48 25Q53 30 48 34M30 31Q35 29 37 33M66 31Q61 29 59 33',PINKS,2.8,'class="fine"')+face(48,47,11,'oh',PINKS),{back:pop(spark(80,18,8,G))}));

add('compass',
  who(r(43,8,10,10,GS,3)+circ(48,45,31,D)+circ(48,45,24,PALE)+turn(p('M48 15L53 24H43Z',G)+p('M48 75L53 66H43Z',PINK),48,45)+face(48,43,9.500,'happy')));

add('target',
  who(circ(48,43,31,PINKS)+circ(48,43,25,PAPER)+circ(48,43,19,PINK)+face(48,41,8,'open',PINKS,.95)+mv(s('M67 25L82 10',D,4)+p('M77 7L81 1L83 9L91 11L85 15L78 14Z',G)+circ(67,25,2.4,INK),6,-6)));

add('growth',
  ()=>shadow(32)+legs(30,66,66)+[[11,51,21,22,PINK,PINKS,1.2],[34,37,21,36,L,LS,1.18],[57,18,30,55,G,GS,1.14]].map(([x,y,w,h,a,b,k])=>g('grow',slab(x,y,w,h,a,b,3),`style="--k:${k};transform-origin:48px 73px"`)).join('')+mv(face(72,38,5.600,'happy',PINKS,.75),0,-5),'8 12 82 68');

add('message',
  ()=>shadow(20)+g('hop',g('float',p('M28 60L25 78L46 62Z',LS)+slab(14,19,68,48,L,LS,5)+face(48,35,12,'open')+[38,48,58].map((x,i)=>g('dot fine',circ(x,57,2.8,D),`style="--i:${i}"`)).join('')+pop(heart(77,20,1.15,PINK)))),'10 14 76 68');

add('quote',
  ()=>shadow(20)+g('hop',g('float',p('M68 60L71 78L50 62Z',GS)+slab(14,19,68,48,G,GS,5)+mv(p('M14 12H27V22Q27 31 17 33V28Q21 26 21 23H14ZM31 12H44V22Q44 31 34 33V28Q38 26 38 23H31Z',D),-2,-5,-6,1.08,28,22)+face(52,44,11,'happy',PINKS))),'10 8 76 74');

add('send',
  ()=>shadow(18)+g('fx rays fine',s('M4 70H16M10 80H26M4 60H11',G,3.4))+g('float',mv(soft('M43 59L36 77L55 64Z',D)+soft('M8 38L89 14L70 72Z',LS)+soft('M8 36L89 12L70 68L44 56Z',PALE)+s('M44 56L89 12',L,2.4)+face(56,44,7,'open',PINK,.85),9,-11,-6)),'4 8 88 74');

add('users',
  ()=>shadow(34)+`<g class="fx rays fine">${spark(48,33,8,G)}</g>`+g('hop',legs(24,72,72))+g('hop',mv(s('M36 62L42 75',D,5),0,0,-127,1,36,62)+p('M7 75C7 60 14 54 24 54S41 60 41 75Z',D)+circ(24,38,17,L)+face(24,37,6.500,'cat',PINK,.8))+g('hop',mv(s('M60 62L54 75',LS,5),0,0,127,1,60,62)+p('M55 75C55 59 62 53 72 53S89 59 89 75Z',LS)+circ(72,36,18,G)+face(72,35,6.500,'happy',PINKS,.85)),'4 14 88 66');

add('rocket',
  ()=>shadow(16)+g('float',mv(g('flick',p('M36 65Q35 78 48 92Q61 78 60 65Z',G)+p('M42 65Q41 73 48 81Q55 73 54 65Z',PINK),'style="transform-origin:48px 65px"')+p('M29 42L15 58V70L31 63ZM67 42L81 58V70L65 63Z',D)+p('M48 4C64 16 69 33 69 50V67H27V50C27 33 32 16 48 4Z',LS)+p('M48 4C64 16 69 33 69 50V63H27V50C27 33 32 16 48 4Z',PALE)+p('M48 4C55 9 60 15 63.500 22H32.500C36 15 41 9 48 4Z',D)+face(48,41,9.500,'open'),0,-13)),'10 2 76 86');

add('star',
  who(g('wiggle',soft(poly(5,33,19,48,48),GS,8)+soft(poly(5,33,19,48,45),G,8)+face(48,44,9,'happy',PINKS)),{l:[40,56,68],a:null}));

add('trophy',
  who(s('M27 24H15Q14 42 31 46M69 24H81Q82 42 65 46',GS,5)+r(43,54,10,14,GS)+slab(31,65,34,11,D,DARK,2)+p('M24 14H72V36C72 52 62 60 48 60S24 52 24 36Z',GS)+p('M24 14H72V33C72 49 62 57 48 57S24 49 24 33Z',G)+shine('M31 21V31')+face(48,34,11,'open',PINKS),{l:[42,54,74],a:null,back:rays('M18 10L13 5M78 10L83 5M48 7V1')}),'10 8 76 72');

add('graduate',
  who(circ(48,51,26,LS)+circ(48,48,26,PALE)+face(48,51,10,'open')+p('M27 28H69V38Q48 45 27 38Z',DARK)+soft('M48 9L86 25L48 40L10 25Z',D,3)+g('limb fine',mv(s('M48 24L78 29V44',G,2.8)+circ(78,46,3.600,G),0,0,-16,1,48,24)),{l:[40,56,72],a:[24,56,72,56]}));

add('verified',
  who(soft(poly(12,31,27,48,47),GREENS,4)+soft(poly(12,31,27,48,44),GREEN,4)+face(48,41,10,'happy')+mv(circ(74,66,12,D)+s('M68.500 66L72.500 70L80 62.500',PAPER,3.6,'class="draw" pathLength="1"'),0,0,0,1.15,74,66),{l:[38,54,72],a:[19,48,77,46]}),'12 10 78 72');

add('sprout',
  who(mv(s('M48 48V28',GREENS,4.5)+p('M48 32C46 16 34 9 19 11C20 26 32 35 48 32Z',GREEN)+p('M48 32C49 19 60 12 76 13C76 27 64 36 48 32Z',GREENS),0,0,0,1.22,48,48)+p('M24 45H72L66 71Q65 75 61 75H35Q31 75 30 71Z',GS)+p('M24 45H72L67 67Q66 71 62 71H34Q30 71 29 67Z',G)+r(21,41,54,9,D,2)+face(48,56,10,'happy',PINKS),{l:[41,55,73],a:[27,57,69,57]}));

add('flame',
  ()=>shadow(20)+g('hop',g('flick',p('M49 6C52 22 76 30 76 54C76 70 64 79 48 79S20 70 20 54C20 43 27 37 30 28C34 33 37 35 39 34C43 27 43 16 49 6Z',GS)+p('M49 6C52 22 74 30 74 52C74 67 63 75 48 75S22 67 22 52C22 43 28 37 30 28C34 33 37 35 39 34C43 27 43 16 49 6Z',G)+p('M50 33C54 42 65 45 65 58C65 69 58 73 48 73S31 69 31 58C31 48 45 45 50 33Z','var(--palette-character-butter)')+face(48,55,9,'cat'),'style="transform-origin:48px 78px"')));

add('home',
  who(r(64,14,9,18,D,1)+p('M20 38H76V69Q76 73 72 73H24Q20 73 20 69Z',LS)+p('M20 38H76V65Q76 69 72 69H24Q20 69 20 65Z',PALE)+mv(soft('M48 12L82 39H14Z',D),0,-6)+face(48,49,11,'happy'),{a:[21,54,75,54]}));

add('globe',
  who(circ(48,46,31,LS)+circ(48,43,31,L)+mv(p('M24 26Q34 14 44 17Q45 26 36 29Q31 37 21 34ZM60 17Q71 21 75 31Q67 34 62 27ZM55 66Q62 58 72 61Q66 70 55 73Z',GREEN),2,-1)+face(48,43,10.500,'happy')+g('limb',turn(circ(48,4,4.500,G),48,43))));

add('pin',
  ()=>shadow(14)+g('drop',g('body',armL(24,44)+armR(72,44)+p('M48 86C34 66 20 55 20 37C20 20 32 10 48 10S76 20 76 37C76 55 62 66 48 86Z',PINKS)+p('M48 81C34 63 20 52 20 36C20 20 32 10 48 10S76 20 76 36C76 52 62 63 48 81Z',PINK)+circ(48,36,20,PAPER)+face(48,34,8,'open',PINK,.95))),'14 8 68 80');

add('calendar',
  who(slab(17,18,62,55,PALE,LS)+p('M17 34V22Q17 18 21 18H75Q79 18 79 22V34Z',D)+r(30,12,5,12,G,2)+r(61,12,5,12,G,2)+face(48,48,11,'happy')+mv(r(64,58,8,8,PINK,1),0,0,90,1.35,68,62)));

add('clock',
  who(mv(g('',circ(28,17,9,G)+circ(68,17,9,G)+r(45,8,6,9,GS,2))+circ(48,45,30,D)+circ(48,45,24,PAPER)+g('limb',turn(s('M48 30V25',PINKS,3),48,45)+s('M48 66V64M27 45H29M67 45H69',LS,2.6))+face(48,44,9.500,'oh')+g('tiny',s('M48 30V46L59 53',D,6)),0,0,7,1,48,48,'fast')));

add('book',
  who(p('M9 26Q28 18 48 27Q68 18 87 26V72Q68 65 48 74Q28 65 9 72Z',D)+p('M14 22Q32 15 48 24V68Q32 60 14 66Z',PAPER)+p('M82 22Q64 15 48 24V68Q64 60 82 66Z','var(--palette-character-paper-shade)')+g('flip',p('M82 22Q64 15 48 24V68Q64 60 82 66Z',PALE),'style="transform-origin:48px 45px"')+face(48,42,13,'happy'),{a:null,l:[38,58,68]}));

add('article',
  who(p('M22 12H60L74 26V69Q74 73 70 73H26Q22 73 22 69Z',LS)+p('M22 12H60L74 26V65Q74 69 70 69H26Q22 69 22 65Z',PAPER)+p('M60 12L74 26H60Z',L)+g('type',s('M31 22H49M31 58H62',LS,3))+face(48,40,10,'cat'),{a:[24,48,72,48]}));

// Social platforms. GitHub's cat, X, Instagram's camera and YouTube's screen are the
// characters themselves. The others are a tile with the logo above the face.
const cat='M20 13L35 21Q48 18 61 21L76 13Q82 24 79 34Q83 42 81 50Q76 69 48 69Q20 69 15 50Q13 42 17 34Q14 24 20 13Z';
add('github',
  who(g('limb',s('M74 62Q88 66 85 54Q83 47 90 45',D,5.5))+p(cat,DARK,'transform="translate(0 4)"')+p(cat,D)+`<ellipse cx="48" cy="49" rx="27" ry="16" fill="${PALE}"/>`+face(48,46,12,'cat'),{a:[18,54,78,54]}), '10 8 76 68');

const WHITE='var(--palette-white)',BLUSH='var(--palette-character-blush)';
const SOCIAL={behance:'var(--palette-social-behance)',codepen:'var(--palette-social-codepen)',dev:'var(--palette-social-dev)',discord:'var(--palette-social-discord)',dribbble:'var(--palette-social-dribbble)',facebook:'var(--palette-social-facebook)',figma:'var(--palette-social-figma)',instagram:'var(--palette-social-instagram)',linkedin:'var(--palette-social-linkedin)',medium:'var(--palette-social-medium)',pinterest:'var(--palette-social-pinterest)',stackoverflow:'var(--palette-social-stackoverflow)',telegram:'var(--palette-social-telegram)',threads:'var(--palette-social-threads)',whatsapp:'var(--palette-social-whatsapp)',x:'var(--palette-social-x)',youtube:'var(--palette-social-youtube)'};
const social=name=>SOCIAL[name],shade=color=>`color-mix(in srgb, ${color} 74%, ${INK})`;

add('x',
  who(s('M75 15L22 69',social('x'),8)+`<path d="M10 12H42L87 70H55Z" fill="${PAPER}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`+face(48,37,7.5,'happy','none'),{l:[24,70,70],a:null}), '8 6 80 72');

add('instagram',
  who(slab(16,12,64,60,social('instagram'),shade(social('instagram')),16)+circ(48,43,20,BLUSH)+`<circle cx="48" cy="43" r="20" fill="none" stroke="${WHITE}" stroke-width="4"/>`+mv(circ(69,22,4,G),0,0,0,1.7,69,22)+face(48,41,7.5,'open',PINK,.85),{a:[17,46,79,46]}), '12 8 72 68');

add('youtube',
  who(slab(11,18,74,54,social('youtube'),shade(social('youtube')),14)+mv(p('M42 25V43L58 34Z',WHITE,`stroke="${WHITE}" stroke-width="3" stroke-linejoin="round"`),0,0,0,1.25,48,34)+face(48,53,13,'happy',BLUSH,.85),{a:[12,46,84,46]}), '8 12 80 64');

const badge=(name,{icon:[w,h,,,d]})=>{const k=27/Math.max(w,h),fill=social(name);return who(slab(17,10,62,62,fill,shade(fill),10)+mv(p(d,WHITE,`transform="translate(${48-w*k/2} ${28-h*k/2}) scale(${k.toFixed(4)})"`),0,-2,0,1.18,48,28)+face(48,53,11,'happy',BLUSH,.85),{a:[18,46,78,46]})};
Object.entries({behance:faBehance,codepen:faCodepen,dev:faDev,discord:faDiscord,dribbble:faDribbble,facebook:faFacebookF,figma:faFigma,linkedin:faLinkedinIn,medium:faMedium,pinterest:faPinterestP,stackoverflow:faStackOverflow,telegram:faTelegram,threads:faThreads,whatsapp:faWhatsapp})
  .forEach(([name,logo])=>add(name,badge(name,logo),'13 7 70 70'));

export default characters;
