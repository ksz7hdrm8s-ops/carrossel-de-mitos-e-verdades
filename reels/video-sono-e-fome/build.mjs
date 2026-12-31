import fs from 'node:fs';import {speechTimeline,tokens} from '/root/.claude/skills/directing-stickman-videos/scripts/b-speech-timing.mjs';
const lines=JSON.parse(fs.readFileSync('script.json')).lines,fake=process.argv[2]==='fake';let T;
if(fake){let t=.2;const words=[];for(const l of lines){for(const w of tokens(l.text)){const d=.12+w.length*.05;words.push({word:w,start:t,end:t+d});t+=d+.02}if(/[?.:,]$/.test(l.text))t+=.4}T=speechTimeline(lines,words,t+.5)}
else T=JSON.parse(fs.readFileSync('audio/timings.json'));
const RED='#ea4335',r=n=>+n.toFixed(3);let S,W;
// nth occurrence of a spoken word inside the current shot, relative seconds
const at=(w,n=0)=>{const k=tokens(w).join(''),h=W.filter(x=>tokens(x.word).join('')===k);if(!h[n])throw Error('missing '+w);return r(Math.max(0,h[n].start-S.start-.04))};
const sec=()=>r(S.end-S.start);
const pop=(t,dur=.38,o=1.07)=>[{t:r(t),alpha:0,scaleX:.6,scaleY:.6},{t:r(t+dur*.68),alpha:1,scaleX:o,scaleY:o},{t:r(t+dur),alpha:1,scaleX:1,scaleY:1}];
const img=(id,file,x,y,w,h,o={})=>({type:'image',id,path:`art/${file}.png`,x,y,w,h,pivotX:w/2,pivotY:h/2,...o});
const popIn=(id,file,x,y,w,h,t,reason,role='prop',o={})=>img(id,file,x,y,w,h,{from:t,keys:pop(t,.38,role==='actor'?1.03:1.07),...(role==='actor'?{pivotY:h}:{}),motion:{role,reason},...o});
const txt=(id,text,x,y,size,t=0,color='#1b1b19',w=1040)=>({type:'text',id,text,x,y,size,bold:true,color,w,from:t,keys:[{t:r(t),alpha:0,y:y+14},{t:r(t+.16),alpha:1,y}]});
const sfx=[];const s=(t,kind,gain)=>sfx.push({time:r(S.start+t),kind,gain});
const make={
1(){const mal=at('mal'),q=at('querendo'),d=at('doce');s(mal,'tap',.03);s(q,'paper',.03);s(d,'pop',.035);
 return [txt('s1-h','DORMIU MAL?',90,210,130),img('s1-mesa','mesa',90,785,980,889),popIn('s1-relogio','relogio',745,410,345,220,mal,'The clock shows the sleepless hour'),
 popIn('s1-balao','balao',200,560,480,397,q,'The craving begins in thought'),popIn('s1-donut','donut',320,630,215,205,d,'The craved sweet appears in the thought')]},
2(){const f=at('falta'),v=at('vontade'),k=r(Math.min(v+.2,sec()-.75));s(k,'paper',.04);
 const L=(id,x,y,w,t)=>({type:'line',id,x,y,points:[[0,6],[w*.3,-4],[w*.7,5],[w,-6]],lineWidth:13,color:RED,from:t,keys:[{t,progress:0},{t:r(t+.25),progress:1}],motion:{role:'information',reason:'The red stroke rejects the willpower explanation'}});
 return [txt('s2-a','FALTA DE',100,230,92,f),txt('s2-b','FORÇA DE',100,350,150,at('força')),txt('s2-c','VONTADE?',100,510,150,v),
 popIn('s2-ombros','ombros',215,860,770,811,0,'The figure turns to the viewer in doubt','actor'),L('s2-r1',90,428,720,k),L('s2-r2',90,588,760,r(k+.16))]},
3(){const p=at('pouco'),a=at('aumentar'),f=at('fome');s(p,'tap',.03);s(f,'pop',.035);
 const top=794,H=635,lv=(n)=>r(top-H*n);
 const level=(id,file,x,a0,a1,t,reason)=>img(id,file,x,top+4,197,H,{pivotX:0,pivotY:H,keys:[{t:0,scaleX:1,scaleY:a0},{t,scaleX:1,scaleY:a0},{t:r(t+.5),scaleX:1,scaleY:a1}],motion:{role:'information',reason}});
 return [level('s3-cs','nivelsono',216,.78,.14,p,'The sleep level falls'),level('s3-cf','nivelfome',786,.14,.78,a,'The hunger level rises'),
 img('s3-ts','tubo',200,780,230,679),img('s3-tf','tubo',770,780,230,679),
 txt('s3-h','DORMIR',90,210,130),txt('s3-h2','POUCO',620,210,130,p,RED),
 img('s3-lua','lua',240,590,150,150),popIn('s3-prato','prato',800,590,170,150,a,'Hunger enters the comparison'),
 {type:'arrow',id:'s3-seta',x:480,y:1130,w:240,lineWidth:6,color:'#6b7075',from:a,keys:[{t:a,progress:0},{t:r(a+.25),progress:1}],motion:{role:'information',reason:'Less sleep leads to more hunger'}},
 txt('s3-l1','SONO',208,1500,88),txt('s3-l2','FOME',778,1500,88,a)]},
4(){const v=at('vontade'),c=at('comer'),k=at('calóricos');s(v,'pop',.03);s(c,'pop',.03);s(k,'pop',.035);
 return [txt('s4-h','VONTADE DE COMER',90,210,104,v),txt('s4-h2','MAIS CALÓRICOS',90,340,122,at('mais'),RED),img('s4-corpo','alcance',70,740,1050,933),
 popIn('s4-donut','donut',505,1174,150,143,v,'First tempting food lands under the hand'),popIn('s4-burger','hamburguer',290,1158,195,164,c,'Second food joins the table'),popIn('s4-batata','batata',115,1131,155,186,k,'Third food completes the choice')]},
5(){const p=at('pesa');s(r(p+.28),'tap',.09);
 return [txt('s5-h','PESA NO',90,210,130,p),txt('s5-h2','HUMOR',640,210,130,at('humor'),RED),img('s5-corpo','carga',150,775,900,900),
 img('s5-bloco','bloco',308,380,560,300,{keys:[{t:0,y:380},{t:p,y:400},{t:r(p+.26),y:704},{t:r(p+.36),y:688},{t:r(p+.5),y:697}],motion:{role:'prop',reason:'The bad night drops onto both palms'}})]},
6(){const i=at('irritada'),a=at('ansiosa');s(i,'tap',.045);s(a,'paper',.04);
 return [txt('s6-h','FICA MAIS…',90,210,120,0),popIn('s6-irr','irritada',70,440,530,571,.05,'The irritated reaction arrives','actor'),txt('s6-l1','IRRITADA',600,690,112,i,RED,540),
 popIn('s6-ans','ansiosa',580,1095,540,582,a,'The anxious reaction follows','actor'),txt('s6-l2','ANSIOSA',90,1340,112,a,'#3f6fae',540)]},
7(){const m=at('menos'),t=at('treinar');s(m,'paper',.035);s(r(m+.75),'tap',.04);const e=r(m+.8);
 const f=(id,file,a0,a1)=>img(id,file,350,526,430,164,{pivotX:0,keys:[{t:0,scaleX:1,scaleY:1,alpha:a0},{t:m,scaleX:1,scaleY:1,alpha:a0},{t:e,scaleX:.14,scaleY:1,alpha:a1}],motion:{role:'information',reason:'The energy charge drains'}});
 return [txt('s7-h','MENOS ENERGIA',90,210,124,m),f('s7-v','carga1',1,0),f('s7-r','carga2',0,1),img('s7-bat','bateria',330,490,520,240),
 popIn('s7-chao','chao',105,1030,1000,622,0,'The figure gives up beside the weight','actor'),txt('s7-t','PARA TREINAR',300,840,84,t,'#6b7075')]}};
const shots=[];for(const x of T.shots.filter(x=>x.shot<=7)){S=x;W=T.words.filter(w=>w.start>=x.start-.02&&w.start<x.end);const layers=make[x.shot]();const vis=layers.filter(l=>l);
 const box=l=>{const w=l.type==='text'?Math.min(l.w,l.text.length*l.size*.72):l.w||Math.max(...l.points.map(p=>p[0]));const h=l.h||(l.type==='text'?l.size*1.25:60);return[l.x,l.y-(l.h||l.type==='text'?0:40),l.x+w,l.y+h]};
 shots.push({id:'shot-'+x.shot,start:x.start,end:x.end,portrait:{intent:'Heading on top, one principal action filling the phone frame above the caption band.',regions:[{id:'r'+x.shot,role:x.shot===3?'information':'actor',layer_ids:vis.map(l=>l.id),region:{x:78,y:190,w:1046,h:1488},intent:'Vertical stage holding heading, figure and the complete prop motion.'}]},layers})}
const end=shots.at(-1).end;
const p={version:1,style:'B1',captionProfile:'sample-v2',languageFallback:true,width:720,height:1280,fps:30,voice:{path:'audio/narration.wav',lead:0,tail:0},captions:T.captions.map(({start,end,text})=>({start,end,text})),shots,sfx,ambience:[{path:'audio/sala.wav',start:0,end:r(end),gain:.05}],music:{path:'audio/bgm-morning.mp3',gain:.016},
reference_review:{author_id:'claude-session',capability:{mode:'limited',environment:'Claude Code cloud container with Node canvas and FFmpeg',limitations:[{capability:'image generation',observed:'No image generation tool is configured in this session',impact:'Characters are drawn as code vectors, simpler than the approved ink drawings'},{capability:'audio listening',observed:'The agent cannot listen to audio playback',impact:'Voice and mix need a human listening check'}]}}};
fs.writeFileSync(fake?'draft.json':'project.json',JSON.stringify(p,null,1));console.log(end,T.duration,T.shots.map(x=>x.end).join(' '));
