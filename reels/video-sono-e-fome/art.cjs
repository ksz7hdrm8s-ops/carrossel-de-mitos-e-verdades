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
// proof sheet
(async()=>{const {loadImage}=createRequire(S+'/package.json')('@napi-rs/canvas');const L=fs.readdirSync(__dirname+'/art').filter(f=>f.endsWith('.png'));const c=createCanvas(2000,1700),x=c.getContext('2d');x.fillStyle='#d9e4dc';x.fillRect(0,0,2000,1700);let i=0;for(const f of L){const m=await loadImage(__dirname+'/art/'+f),s=Math.min(380/m.width,320/m.height);x.drawImage(m,(i%5)*400+10,Math.floor(i/5)*340+10,m.width*s,m.height*s);i++}fs.writeFileSync(__dirname+'/proof.png',c.toBuffer('image/png'))})();
