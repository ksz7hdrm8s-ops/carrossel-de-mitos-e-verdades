const path=require('path'),fs=require('fs');
const {createRequire}=require('module');
const S='/root/.claude/skills/directing-stickman-videos';
const {createCanvas,GlobalFonts,Path2D}=createRequire(S+'/package.json')('@napi-rs/canvas');
GlobalFonts.registerFromPath(S+'/assets/fonts/ComicNeue-Bold.ttf','Hand');
const INK='#1b1b19',RED='#ea4335',YEL='#fff0b8',BRN='#c98a4b',PINK='#f5a9b8',BLU='#cfe0f1';
function art(name,w,h,fn){const k=1.25,c=createCanvas(w*k,h*k),x=c.getContext('2d');x.scale(k,k);x.lineCap=x.lineJoin='round';
 const a={x,
  p(d,{w=7,s=INK,f}={}){const q=new Path2D(d);if(f){x.fillStyle=f;x.fill(q)}if(w){x.lineWidth=w;x.strokeStyle=s;x.stroke(q)}},
  e(cx,cy,rx,ry=rx,{f='#fff',w=7,s=INK,r=0}={}){x.beginPath();x.ellipse(cx,cy,rx,ry,r,0,7);if(f){x.fillStyle=f;x.fill()}if(w){x.lineWidth=w;x.strokeStyle=s;x.stroke()}},
  foot(cx,cy,r=0){a.e(cx,cy,27,11,{r})},hand(cx,cy){a.e(cx,cy,14,15,{w:6})},
  t(s,cx,cy,z,col=INK){x.font=`700 ${z}px Hand`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(s,cx,cy)},
  head(cx,cy,tilt,face,r=78){x.save();x.translate(cx,cy);x.rotate(tilt);x.scale(r/78,r/78);
   a.e(1,0,78,76);a.p('M-6 -76 C-14 -100 -34 -108 -54 -98',{w:6});a.p('M8 -77 C4 -104 18 -116 38 -112',{w:6});face(a);x.restore()}};
 fn(a);fs.writeFileSync(path.join(__dirname,'art',name+'.png'),c.toBuffer('image/png'))}
// faces look to the left; origin is the head centre
const F={
 tired(a){for(const X of[-44,-6]){a.e(X,-2,7,12,{f:INK,w:0});a.p(`M${X-14} -10 L${X+14} -6`,{w:6});a.p(`M${X-11} 17 Q${X} 24 ${X+11} 17`,{w:3.5,s:'#8b8f94'})}
  a.p('M-62 -26 Q-48 -36 -34 -34',{w:5});a.p('M-16 -34 Q0 -36 14 -24',{w:5});a.p('M-46 44 Q-36 36 -26 43 T-6 42',{w:5.5})},
 puzzled(a){a.e(-24,-6,7,14,{f:INK,w:0});a.e(16,-6,7,14,{f:INK,w:0});a.p('M-46 -30 Q-28 -40 -10 -30',{w:5.5});a.p('M4 -46 Q20 -58 38 -44',{w:5.5});a.p('M-24 36 Q-4 24 18 38',{w:6})},
 crave(a){a.e(-46,-10,8,16,{f:INK,w:0});a.e(-8,-10,8,16,{f:INK,w:0});a.e(-49,-15,2.5,4,{w:0});a.e(-11,-15,2.5,4,{w:0});a.p('M-64 -40 Q-48 -56 -34 -42',{w:5.5});a.p('M-18 -42 Q-4 -56 12 -40',{w:5.5});
  a.p('M-62 16 Q-26 26 14 10 Q8 54 -28 54 Q-56 50 -62 16Z',{w:5.5,f:'#fff'});a.p('M-44 45 Q-28 28 -8 44 Q-26 56 -44 45Z',{w:0,f:RED});a.p('M16 22 q9 14 0 19 q-9 -5 0 -19',{w:3.5,f:BLU})},
 strain(a){a.p('M-56 -18 L-36 -8 L-56 2',{w:6});a.p('M10 -18 L-10 -8 L10 2',{w:6});a.p('M-62 -36 L-34 -26',{w:6});a.p('M14 -38 L-12 -26',{w:6});
  a.p('M-52 24 Q-22 14 8 24 L4 46 Q-22 38 -48 46Z',{w:5.5,f:'#fff'});a.p('M-36 21 L-34 42 M-20 19 L-20 40 M-6 21 L-8 42 M-50 34 L6 34',{w:3.5})},
 angry(a){a.e(-42,-4,7,13,{f:INK,w:0});a.e(-2,-4,7,13,{f:INK,w:0});a.p('M-64 -38 L-28 -18',{w:7});a.p('M20 -38 L-14 -18',{w:7});a.p('M-50 46 Q-22 14 8 46 Q-22 34 -50 46Z',{w:5.5,f:'#fff'})},
 anxious(a){a.e(-28,-6,15,19,{w:5});a.e(16,-6,15,19,{w:5});a.e(-26,-4,5,7,{f:INK,w:0});a.e(14,-4,5,7,{f:INK,w:0});a.p('M-56 -30 Q-40 -46 -20 -44',{w:5.5});a.p('M44 -30 Q28 -46 8 -44',{w:5.5});a.p('M-32 38 l10 -8 l10 9 l10 -9 l10 9 l10 -8',{w:5.5})},
 drained(a){a.p('M-58 4 Q-45 12 -32 4',{w:6});a.p('M-16 4 Q-3 12 10 4',{w:6});a.p('M-62 -18 Q-48 -28 -34 -26',{w:5});a.p('M-14 -26 Q2 -28 14 -16',{w:5});a.p('M-42 44 Q-24 28 -4 42',{w:6})}
};
art('mesa',860,780,a=>{const p=a.p;
 // stool
 p('M640 590 L622 758 M760 590 L786 758',{});p('M632 690 L774 690',{w:5});a.e(700,580,84,17,{f:'#fff'});
 // far leg
 p('M702 560 C650 556 610 560 590 572 L628 746');a.foot(612,752);
 // table
 p('M70 494 L70 760 M94 494 L94 760 M70 760 L94 760');p('M462 494 L462 760 M486 494 L486 760 M462 760 L486 760');p('M30 466 L536 466 L536 494 L30 494Z',{f:'#fbe3bd'});
 // body + near leg
 p('M640 318 C690 380 712 470 704 560');p('M704 560 C640 548 580 548 548 556 L532 744');a.foot(514,752);
 // arm to mug
 p('M646 326 C610 400 590 430 560 440 C500 452 440 440 372 428');
 p('M290 388 L298 462 L356 462 L364 388Z',{f:'#fff'});p('M290 402 C256 398 256 444 295 442',{w:6});p('M288 388 L366 388',{w:7});a.hand(372,428);
 p('M312 364 q-12 -16 0 -30 t0 -30 M340 364 q-12 -16 0 -30 t0 -30',{w:3.5,s:'#9aa0a6'});
 // propping arm: elbow on the table
 p('M640 318 C600 370 560 420 516 460 L498 312');
 a.head(560,240,-.2,F.tired);a.hand(500,302);
});
art('ombros',760,800,a=>{const p=a.p;
 p('M382 268 C388 350 384 430 380 500');p('M380 500 C350 580 334 660 320 752');p('M380 500 C420 580 432 660 446 752');a.foot(300,762);a.foot(468,762);
 p('M382 300 C330 340 280 380 236 392 C210 350 196 310 188 268');p('M382 300 C434 340 486 380 530 392 C556 350 570 310 578 268');
 for(const[X,d]of[[186,-1],[580,1]]){p(`M${X} 258 q${d*16} -10 ${d*34} -10 M${X} 256 q${d*10} -22 ${d*22} -30`,{w:5});a.hand(X,256)}
 a.head(382,190,.1,F.puzzled);
});
art('alcance',900,800,a=>{const p=a.p;
 p('M90 520 L90 780 M114 520 L114 780 M90 780 L114 780 M480 520 L480 780 M504 520 L504 780 M480 780 L504 780');p('M20 490 L560 490 L560 520 L20 520Z',{f:'#fbe3bd'});
 p('M622 270 C680 340 716 420 722 510');p('M722 510 C660 560 626 600 620 640 L640 768');p('M722 510 C772 590 810 680 846 764');a.foot(620,774);a.foot(866,770,-.1);
 p('M630 282 C580 330 520 350 452 350');p('M630 282 C650 380 630 440 556 478');a.hand(552,478);
 p('M448 344 q-14 -12 -26 -4 M446 352 q-16 2 -24 14',{w:5});a.hand(450,350);
 a.head(588,190,-.1,F.crave);
});
art('carga',760,760,a=>{const p=a.p;
 // crouched, both palms up under the block (contact line y=170)
 p('M330 372 C378 420 404 470 404 534');p('M404 534 C340 540 280 560 254 590 L292 726');p('M404 534 C470 548 520 580 532 612 L500 726');a.foot(272,734);a.foot(522,734);
 p('M340 384 C280 400 232 370 214 330 L208 186');p('M340 384 C420 402 498 372 520 330 L532 186');a.hand(208,184);a.hand(532,184);
 a.head(316,300,-.12,F.strain);
 p('M150 420 q-16 -10 -20 -26 M590 420 q16 -10 20 -26 M600 470 q18 -4 28 -18',{w:4,s:'#777'});
 for(const[X,Y]of[[214,440],[196,474]])p(`M${X} ${Y} q-13 18 0 24 q13 -6 0 -24`,{w:4,f:BLU});
});
art('bloco',560,300,a=>{const p=a.p;p('M18 50 L528 38 L542 276 L30 282Z',{f:'#e4e6e8',w:8});p('M36 260 L526 254',{w:4,s:'#a7abb0'});p('M60 80 l36 -2 M470 226 l34 -1',{w:4,s:'#a7abb0'});a.t('NOITE',282,118,82);a.t('RUIM',284,202,82,RED)});
art('irritada',520,560,a=>{const p=a.p;
 p('M262 268 C266 350 266 430 264 540');p('M262 300 C190 330 150 380 160 420 C220 440 300 420 356 392');p('M262 300 C334 330 384 380 372 424 C300 444 230 420 176 386');a.hand(362,386);a.hand(170,380);
 a.head(262,184,-.05,F.angry);
 p('M372 88 l34 -34 M392 122 l46 -14 M344 62 l10 -42',{w:7,s:RED});p('M150 88 l-34 -34 M132 122 l-46 -14',{w:7,s:RED});
});
art('ansiosa',520,560,a=>{const p=a.p;
 p('M262 268 C272 350 262 430 268 540');p('M262 304 C196 340 150 390 170 440 C200 420 224 330 236 276');p('M262 304 C330 340 378 390 356 440 C326 420 302 330 292 276');
 a.head(262,184,.06,F.anxious);a.hand(234,266);a.hand(296,266);
 for(const[X,Y]of[[376,110],[402,166],[134,120]])p(`M${X} ${Y} q-15 22 0 30 q15 -8 0 -30`,{w:4.5,f:BLU});
 p('M108 220 q-14 -14 0 -28 t0 -28 M424 250 q14 -14 0 -28 t0 -28',{w:4.5,s:'#777'});
});
art('chao',900,560,a=>{const p=a.p;
 // sitting on the floor, back curved, arms hanging
 p('M20 528 L880 528',{w:4,s:'#9aa0a6'});
 p('M470 238 C560 300 600 400 584 510');p('M584 510 C500 440 440 360 410 340 L372 506');p('M584 510 C500 492 420 500 330 510');a.foot(350,514);a.foot(306,508,-1.2);
 p('M482 250 C520 340 560 420 640 504');p('M482 250 C470 340 450 410 420 500');a.hand(644,508);a.hand(418,506);
 a.head(420,176,-.42,F.drained);
 // dumbbell, out of reach
 p('M52 470 L212 470 L212 486 L52 486Z',{f:'#c9cdd1',w:6});for(const X of[20,44,202,226])p(`M${X} 436 h22 v86 h-22Z`,{f:X==20||X==226?'#8f969c':'#b7bcc1',w:6});
});
art('relogio',360,230,a=>{const p=a.p;p('M60 206 l-14 16 M300 206 l14 16');p('M36 40 Q180 26 324 40 L332 196 Q180 208 28 196Z',{f:'#fff',w:8});p('M58 66 Q180 56 302 66 L306 172 Q180 180 54 172Z',{f:'#262b30',w:4});a.t('03:47',180,122,84,'#ff6a5c')});
art('balao',520,430,a=>{a.p('M120 300 C40 300 20 210 90 180 C70 90 180 50 240 90 C290 20 420 50 420 130 C500 150 500 270 410 290 C360 350 270 340 240 310 C200 340 140 330 120 300Z',{f:'#fff',w:6});a.e(376,356,20,16,{w:5});a.e(412,398,11,9,{w:4.5})});
const donut=a=>{a.e(110,110,92,84,{f:BRN});a.p('M32 96 C34 50 80 32 112 32 C156 32 190 60 190 100 C186 124 170 112 158 128 C146 146 130 128 112 140 C92 152 82 130 64 134 C44 136 34 118 32 96Z',{f:PINK,w:5});a.e(110,96,27,20,{f:'#fff',w:6});for(const[X,Y,q,c]of[[66,70,8,RED],[92,52,-6,'#fff'],[140,56,8,'#4d7fc4'],[162,88,-7,YEL],[60,104,-7,'#4d7fc4'],[138,116,7,RED]])a.p(`M${X} ${Y} l${q} 9`,{w:6,s:c})};
art('donut',220,210,donut);
art('hamburguer',250,210,a=>{const p=a.p;p('M26 156 H224 Q222 194 190 194 H60 Q28 194 26 156Z',{f:'#e3a95f'});p('M20 132 H230 V156 H20Z',{f:'#7a4a2c'});p('M22 116 L70 134 L104 118 L150 138 L190 118 L228 120 L228 108 L22 108Z',{f:'#ffd45c',w:5});p('M18 104 q18 14 36 0 t36 0 t36 0 t36 0 t36 0 t34 0',{w:9,s:'#69a75c'});p('M26 92 C30 20 220 20 224 92Z',{f:'#e3a95f'});p('M86 58 l8 5 M124 48 l9 2 M160 62 l-8 5',{w:5,s:'#fff4dc'})});
art('batata',200,240,a=>{const p=a.p;for(const[X,Y,d]of[[44,54,-8],[70,30,-3],[98,20,1],[124,34,5],[148,56,9]])p(`M${X} ${Y} h20 L${X+20-d} 130 h-20Z`,{f:'#ffd45c',w:5});p('M30 104 Q100 142 172 104 L156 226 H46Z',{f:RED});p('M84 180 q18 14 36 0',{w:6,s:'#fff'})});
art('lua',150,150,a=>{a.p('M96 18 C40 24 22 80 52 116 C78 144 120 136 136 108 C92 116 66 70 96 18Z',{f:'#ffe08a',w:6})});
art('prato',170,150,a=>{a.e(85,80,56,52,{w:6});a.e(85,80,34,31,{w:4,s:'#9aa0a6'});a.p('M14 30 v28 q0 12 8 12 v62 M30 30 v28 q0 12 -8 12 M22 30 v24',{w:5});a.p('M154 132 V30 q-16 20 -8 56 h8',{w:5})});
art('tubo',210,620,a=>a.p('M12 14 L14 606 H196 L198 14',{w:8}));
const fill=(n,c,l)=>art(n,180,580,a=>{a.p('M0 0 V580 H180 V0Z',{w:0,f:c});});
fill('nivelsono','#a9c8e8');fill('nivelfome','#f79a86');
art('tampa',180,580,a=>a.p('M0 0 H180 V580 H0Z',{w:0,f:'#FDFDFC'}));
art('bateria',520,240,a=>{a.p('M16 30 H456 V210 H16Z',{w:9,});a.p('M456 86 H494 V154 H456',{w:9,f:'#fff'})});
art('carga1',420,160,a=>a.p('M0 0 H420 V160 H0Z',{w:0,f:'#8cc79a'}));
art('carga2',420,160,a=>a.p('M0 0 H420 V160 H0Z',{w:0,f:RED}));

F.feliz=a=>{for(const X of[-26,18]){a.e(X,-8,7,14,{f:INK,w:0});a.p(`M${X-16} -38 Q${X} -50 ${X+16} -38`,{w:5.5})}a.p('M-38 20 Q-4 28 32 18 Q24 52 -4 52 Q-32 50 -38 20Z',{w:5.5,f:'#fff'});a.p('M-20 45 Q-4 32 14 44 Q-4 56 -20 45Z',{w:0,f:RED})};
F.ouve=a=>{for(const X of[-26,18]){a.e(X,-6,7,13,{f:INK,w:0});a.p(`M${X-15} -34 Q${X} -44 ${X+15} -36`,{w:5.5})}a.p('M-24 34 Q-4 48 20 32',{w:6})};
art('calendario',960,470,a=>{const p=a.p;p('M20 60 H940 V450 H20Z',{f:'#fff',w:8});p('M20 60 H940 V160 H20Z',{f:RED,w:8});for(const X of[180,780])p(`M${X} 24 V96`,{w:14});
 ['1','2','3','4','5','6','7'].forEach((n,i)=>{const X=50+i*126;p(`M${X} 200 h104 v210 h-104Z`,{w:4.5,s:'#8b9096'});a.t(n,X+52,246,58,'#6b7075')})});
art('visto',100,90,a=>a.p('M14 48 L38 74 L86 14',{w:14,s:'#3f9f62'}));
art('aponta',620,800,a=>{const p=a.p;p('M300 268 C306 350 302 430 300 500');p('M300 500 C272 580 256 660 242 752');p('M300 500 C338 580 352 660 366 752');a.foot(222,762);a.foot(388,762);
 p('M302 300 C360 330 420 320 446 270 L470 150');p('M470 140 L478 96',{w:9});a.hand(470,146);p('M302 300 C250 350 200 380 196 430 C210 456 250 446 288 430');a.hand(290,430);a.head(300,190,-.06,F.feliz);p('M510 90 l24 -16 M514 122 l30 0 M440 76 l-10 -26',{w:5})});
art('caderno',900,1080,a=>{const p=a.p;p('M70 20 H880 V1060 H70Z',{f:'#fff',w:8});p('M70 20 H150 V1060 H70Z',{f:'#fbe3bd',w:6});for(let y=80;y<1040;y+=96){a.e(72,y,10,10,{f:'#fff',w:5});p(`M34 ${y} H72`,{w:7})}for(const y of[280,535,790])p(`M180 ${y} H850`,{w:4,s:'#b9d0e6'})});
art('lapis',170,170,a=>{a.p('M20 150 L38 100 L128 10 L160 42 L70 132Z',{f:'#ffd45c',w:6});a.p('M38 100 L70 132',{w:5});a.p('M128 10 L160 42 L144 58 L112 26Z',{f:PINK,w:5});a.p('M20 150 L26 132 L38 144Z',{f:INK,w:4})});
art('sol',150,150,a=>{a.e(75,75,34,34,{f:'#ffd45c',w:6});for(let i=0;i<8;i++){const t=i*Math.PI/4,c=Math.cos(t),s=Math.sin(t);a.p(`M${75+c*48} ${75+s*48} L${75+c*66} ${75+s*66}`,{w:6})}});
art('carinha',150,150,a=>{a.e(75,75,60,60,{f:YEL,w:6});a.e(56,62,6,10,{f:INK,w:0});a.e(94,62,6,10,{f:INK,w:0});a.p('M46 92 Q75 120 104 92',{w:6})});
art('barra',90,400,a=>a.p('M5 5 H85 V395 H5Z',{f:'#a9c8e8',w:6}));
art('ponto',60,60,a=>a.e(30,30,22,22,{f:RED,w:5}));
art('aro',240,620,a=>{a.p('M120 16 C20 20 14 200 16 320 C18 500 50 604 124 604 C210 600 226 460 224 300 C222 120 200 10 104 22',{w:9,s:RED})});
const mark=f=>a=>a.p('M20 20 H280 V460 L150 350 L20 460Z',{w:10,f});art('marca0',300,480,mark('#fff'));art('marca1',300,480,mark(RED));
art('consulta',1000,800,a=>{const p=a.p;
 // patient on the left
 p('M250 290 C256 370 252 440 250 500');p('M250 500 C230 580 216 660 204 752');p('M250 500 C282 580 292 660 302 752');a.foot(188,762);a.foot(324,762);
 p('M252 318 C200 370 176 410 190 470');a.hand(192,474);p('M252 318 C310 370 350 390 404 372');
 // notebook handed over
 p('M392 312 L492 300 L502 404 L402 416Z',{f:YEL,w:6});p('M414 338 l60 -7 M417 362 l60 -7 M420 386 l40 -5',{w:4,s:'#777'});a.hand(404,376);
 a.x.save();a.x.translate(250,210);a.x.scale(-1,1);a.head(0,0,-.05,F.ouve);a.x.restore();
 // doctor on the right, open white coat
 p('M740 500 C722 580 712 660 700 752');p('M740 500 C772 580 786 660 796 752');a.foot(682,762);a.foot(816,762);
 p('M740 284 C690 300 676 330 672 380 L658 590 L826 590 L812 380 C808 330 790 300 740 284Z',{f:'#fff'});p('M740 300 V590');p('M704 298 L740 356 L776 298',{w:6});
 p('M712 306 C700 400 742 420 744 374',{w:6,s:'#3f6fae'});a.e(745,394,13,13,{f:'#cfe0f1',w:5,s:'#3f6fae'});p('M776 470 h34 M793 453 v34',{w:7,s:RED});
 p('M686 330 C640 390 580 410 508 380');a.hand(504,376);p('M798 330 C850 390 856 440 838 500');a.hand(836,506);
 a.head(740,200,.05,F.feliz)});
// proof sheet
(async()=>{const {loadImage}=createRequire(S+'/package.json')('@napi-rs/canvas');const L=fs.readdirSync(__dirname+'/art').filter(f=>f.endsWith('.png'));const c=createCanvas(2000,1700),x=c.getContext('2d');x.fillStyle='#d9e4dc';x.fillRect(0,0,2000,1700);let i=0;for(const f of L){const m=await loadImage(__dirname+'/art/'+f),s=Math.min(380/m.width,320/m.height);x.drawImage(m,(i%5)*400+10,Math.floor(i/5)*340+10,m.width*s,m.height*s);i++}fs.writeFileSync(__dirname+'/proof.png',c.toBuffer('image/png'))})();
