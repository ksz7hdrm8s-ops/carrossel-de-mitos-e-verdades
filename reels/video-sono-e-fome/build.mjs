import fs from 'node:fs';import {speechTimeline,tokens} from '/root/.claude/skills/directing-stickman-videos/scripts/b-speech-timing.mjs';
const lines=JSON.parse(fs.readFileSync('script.json')).lines,fake=process.argv[2]==='fake';let T;
if(fake){let t=.2;const words=[];for(const l of lines){for(const w of tokens(l.text)){const d=.12+w.length*.05;words.push({word:w,start:t,end:t+d});t+=d+.02}if(/[?.:,]$/.test(l.text))t+=.4}T=speechTimeline(lines,words,t+.5)}
else T=JSON.parse(fs.readFileSync('audio/timings.json'));
const RED='#ea4335',r=n=>+n.toFixed(3);let S,W;
// nth occurrence of a spoken word inside the current shot, relative seconds
const at=(w,n=0)=>{const k=tokens(w).join(''),h=W.filter(x=>tokens(x.word).join('')===k);if(!h[n])throw Error('missing '+w);return r(Math.max(0,h[n].start-S.start-.04))};
const sec=()=>r(S.end-S.start);
const pop=(t,dur=.38,o=1.07)=>[t<.06?{t:r(t),alpha:1,scaleX:.9,scaleY:.9}:{t:r(t),alpha:0,scaleX:.6,scaleY:.6},{t:r(t+dur*.68),alpha:1,scaleX:o,scaleY:o},{t:r(t+dur),alpha:1,scaleX:1,scaleY:1}];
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
 return [txt('s6-h','FICA MAIS…',90,210,120,0),popIn('s6-irr','irritada',70,440,530,571,0,'The irritated reaction arrives','actor'),txt('s6-l1','IRRITADA',600,690,112,i,RED,540),
 popIn('s6-ans','ansiosa',580,1095,540,582,a,'The anxious reaction follows','actor'),txt('s6-l2','ANSIOSA',90,1340,112,a,'#3f6fae',540)]},
7(){const m=at('menos'),t=at('treinar');s(m,'paper',.035);s(r(m+.75),'tap',.04);const e=r(m+.8);
 const f=(id,file,a0,a1)=>img(id,file,350,526,430,164,{pivotX:0,keys:[{t:0,scaleX:1,scaleY:1,alpha:a0},{t:m,scaleX:1,scaleY:1,alpha:a0},{t:e,scaleX:.14,scaleY:1,alpha:a1}],motion:{role:'information',reason:'The energy charge drains'}});
 return [txt('s7-h','MENOS ENERGIA',90,210,124,m),f('s7-v','carga1',1,0),f('s7-r','carga2',0,1),img('s7-bat','bateria',330,490,520,240),
 popIn('s7-chao','chao',105,1030,1000,622,0,'The figure gives up beside the weight','actor'),txt('s7-t','PARA TREINAR',300,840,84,t,'#6b7075')]},
8(){const f=at('sete');const L=[txt('s8-h','FAÇA UM TESTE',90,210,124),txt('s8-h2','7 DIAS',90,350,170,f,RED),img('s8-cal','calendario',90,640,1020,499),popIn('s8-fig','aponta',330,1165,390,503,0,'The figure presents the seven day test','actor')];
 const step=Math.min(.15,(sec()-f-.45)/7);for(let i=0;i<7;i++)L.push(popIn('s8-v'+i,'visto',r(152+i*133.9),985,88,79,r(f+i*step),'Each day of the test gets marked'));s(f,'tap',.03);s(r(f+step*6),'pop',.03);return L},
9(){const t=[at('hora'),at('acordou'),at('humor'),at('fome')],n=[['lua','DORMI ÀS'],['sol','ACORDEI'],['carinha','HUMOR'],['prato','FOME']];const Y=i=>r(395+i*300);
 const L=[txt('s9-h','ANOTE',90,200,120),img('s9-cad','caderno',90,350,1020,1224)];
 t.forEach((q,i)=>{s(q,'paper',.03);L.push(popIn('s9-i'+i,n[i][0],320,Y(i)+45,175,i===3?154:175,q,'The next item is noted on its own line'),txt('s9-t'+i,n[i][1],540,Y(i)+84,84,q,'#1b1b19',520))});
 const k=[{t:0,x:975,y:Y(0)-25}];t.forEach((q,i)=>{const e=r(q+.22),b=r(Math.max(q-.08,k.at(-1).t+.02));k.push({t:b,x:k.at(-1).x,y:i?k.at(-1).y:Y(0)-25});if(i)k.push({t:r(Math.max(e,b+.05)),x:975,y:Y(i)-25});else k.push({t:r(Math.max(e,b+.05)),x:960,y:Y(0)-5})});
 L.push(img('s9-lapis','lapis',975,Y(0)-25,135,135,{keys:k,motion:{role:'prop',reason:'The pencil moves down to each item'}}));return L},
10(){const q=at('padrão'),sl=[.8,.75,.3,.7,.85,.28,.78],fo=[.25,.3,.85,.35,.2,.9,.3],B=1240,H=560;const L=[txt('s10-h','EXISTE UM',90,210,124),txt('s10-h2','PADRÃO?',90,345,150,q,RED)];
 sl.forEach((v,i)=>{const h=r(H*v),x=130+i*137;L.push(img('s10-b'+i,'barra',x,B-h,r(h*.225),h,{pivotX:0,pivotY:h,from:0}))});
 L.length=2;sl.forEach((v,i)=>{const x=125+i*137,t=r(i*.09);L.push(img('s10-b'+i,'barra',x,B-H,126,H,{pivotX:63,pivotY:H,from:t,keys:[{t,scaleX:1,scaleY:.03},{t:r(t+.3),scaleX:1,scaleY:v}],motion:{role:'information',reason:'The sleep of each day fills the chart'}}))});
 fo.forEach((v,i)=>L.push(popIn('s10-p'+i,'ponto',158+i*137,r(B-H*v-30),60,60,r(.3+i*.09),'The hunger of each day is placed','information')));
 for(const i of[2,5])L.push(popIn('s10-a'+i,'aro',78+i*137,610,220,680,q,'Short sleep and strong hunger fall on the same day','information'));
 L.push({type:'line',id:'s10-eixo',x:110,y:B+6,points:[[0,0],[980,0]],lineWidth:6,color:'#6b7075'},img('s10-ks','barra',250,1392,44,70),txt('s10-l1','SONO',320,1385,72,0,'#3f6fae',300),img('s10-kf','ponto',650,1400,56,56),txt('s10-l2','FOME',725,1385,72,0,RED,300),txt('s10-ex','exemplo ilustrativo',330,1560,52,0,'#6b7075'));s(q,'chime',.03);return L},
11(){const c=at('começar');s(.12,'pop',.035);return [txt('s11-h','SALVE',90,210,170),txt('s11-h2','PARA COMEÇAR HOJE',90,410,98,c,RED),popIn('s11-m0','marca0',660,600,330,528,0,'The save mark appears'),popIn('s11-m1','marca1',660,600,330,528,r(Math.max(.5,c)),'The save mark fills in'),popIn('s11-fig','aponta',110,860,630,813,0,'The figure points at the save mark','actor')]},
12(){const c=at('continuar'),p=at('procure');s(p,'pop',.035);return [txt('s12-h','SONO RUIM CONTINUA?',90,210,94,r(Math.max(0,at('sono')))),txt('s12-h2','PROCURE',90,350,130,p,RED),txt('s12-h3','UM MÉDICO',90,490,130,at('médico'),RED),
 popIn('s12-rel','relogio',400,400,400,256,at('ruim'),'The bad night repeats','prop',{to:p}),popIn('s12-fig','consulta',85,690,1030,824,p,'The notes are handed to the doctor','actor'),popIn('s12-so','mesa',150,790,860,780,0,'The tired figure is back at the table','actor',{to:p}),
 txt('s12-av','Conteúdo educativo. Não substitui a consulta.',110,1590,48,r(at('médico')+.3),'#6b7075')]}};

const shots=[];for(const x of T.shots){S=x;W=T.words.filter(w=>w.start>=x.start-.02&&w.start<x.end);const layers=make[x.shot]();const vis=layers.filter(l=>l);
 const box=l=>{const w=l.type==='text'?Math.min(l.w,l.text.length*l.size*.72):l.w||Math.max(...l.points.map(p=>p[0]));const h=l.h||(l.type==='text'?l.size*1.25:60);return[l.x,l.y-(l.h||l.type==='text'?0:40),l.x+w,l.y+h]};
 shots.push({id:'shot-'+x.shot,start:x.start,end:x.end,portrait:{intent:'Heading on top, one principal action filling the phone frame above the caption band.',regions:[{id:'r'+x.shot,role:[3,9,10].includes(x.shot)?'information':'actor',layer_ids:vis.map(l=>l.id),region:{x:78,y:190,w:1046,h:1488},intent:'Vertical stage holding heading, figure and the complete prop motion.'}]},layers})}
const end=shots.at(-1).end;
const p={version:1,style:'B1',captionProfile:'sample-v2',languageFallback:true,width:1080,height:1920,fps:30,voice:{path:'audio/narration.wav',lead:0,tail:0},captions:T.captions.map(({start,end,text})=>({start,end,text})),shots,sfx,ambience:[{path:'audio/sala.wav',start:0,end:r(end),gain:.05}],music:{path:'audio/bgm-morning.mp3',gain:.016},
reference_review:{author_id:'claude-session',capability:{mode:'limited',environment:'Claude Code cloud container with Node canvas and FFmpeg',limitations:[{capability:'image generation',observed:'No image generation tool is configured in this session',impact:'Characters are drawn as code vectors, simpler than the approved ink drawings'},{capability:'audio listening',observed:'The agent cannot listen to audio playback',impact:'Voice and mix need a human listening check'}]}}};
fs.writeFileSync(fake?'draft.json':'project.json',JSON.stringify(p,null,1));console.log(end,T.duration,T.shots.map(x=>x.end).join(' '));
