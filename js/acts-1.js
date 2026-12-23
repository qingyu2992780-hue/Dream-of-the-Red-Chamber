/* 正册·起：顽石、书名、还泪、初见 */
{
const E=HLM.engine,{pose,rr,gs,R,U,seeded}=E,PI=Math.PI,I0=E.NA+1;
/* ---- 第一幕 顽石 ---- */
const FIVE=['qing','bai','chi','huang','xuan'];
const sky=full=>pose({mode:1,amb:'mote',off:v=>[0,v.port?v.VH*.19:4,0,v.tall?.72:v.port?.8:1],build(set){
 const q=seeded(5);for(let i=I0;i<E.N;i++){const r0=Math.sqrt(q()),a=q()*2*PI,z=q()-.5,h=q(),j=q(),in_=r0<.36;
  /* 五色石沿云纹分层 */
  const w=Math.sin(a*3+r0*9)*.5+Math.sin(a*5-r0*13+1)*.3,b=((Math.floor((a*2.5/PI+Math.log(r0+.12)*3.1+w*.55)*1.5)%5)+5)%5,f=(a*2.5/PI+Math.log(r0+.12)*3.1+w*.55)*1.5,e=f-Math.floor(f);
  const c=FIVE[j<.06?(b+1)%5:b];
  if(!full&&(in_||h<.12))set(i,.4,0,0,FIVE[j*5|0],.5+h*.4,1,q(),a,.6+q()*.7);else set(i,r0,a,z*.5,c,.3+.6*Math.sin(e*PI)+z*.12)}}});
const SKY0=sky(false),SKY1=sky(true);
const peaks=(()=>{const q=seeded(41),r=(a,b)=>a+(b-a)*q();let s='';
 [[560,.34,'#7f9f94','#a99a63'],[620,.62,'#2f7f86','#6f9b72'],[690,1,'#1d5f86','#3f8f74']].forEach(([y,k,a,b],l)=>{s+=`<defs><linearGradient id="g${l}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="#c39a5c"/></linearGradient></defs>`;
  for(let i=0;i<(l===2?6:9);i++){const c=l===2?[60,300,470,1180,1390,1560][i]:i*200+r(-60,60),h=(l===2?[330,190,120,150,250,380][i]:r(120,300)*k+30),w=h*r(.75,1.05)+50;
   s+=`<path d="M${c-w} ${y+60}C${c-w*.6} ${y-h*.1} ${c-w*.45} ${y-h*.62} ${c-w*.2} ${y-h*.7}S${c-w*.08} ${y-h} ${c} ${y-h}S${c+w*.14} ${y-h*.72} ${c+w*.26} ${y-h*.6}S${c+w*.6} ${y-h*.08} ${c+w} ${y+60}z" fill="url(#g${l})"/><path d="M${c} ${y-h}C${c+w*.1} ${y-h*.98} ${c+w*.14} ${y-h*.72} ${c+w*.26} ${y-h*.6}S${c+w*.6} ${y-h*.08} ${c+w} ${y+60}H${c+w*.35}C${c+w*.3} ${y-h*.1} ${c-w*.02} ${y-h*.4} ${c} ${y-h}z" fill="#123f5c" opacity="${.12+l*.1}"/>`}});
 return s+'<path d="M0 672C300 640 560 690 820 672s520-26 780 4v230H0z" fill="#c9a263"/>'})();
HLM.acts.push({id:'stone',name:'顽石',theme:['#1f2520','#41453a','#a3161f','#d8b577'],
 bg:`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><rect width="1600" height="900" fill="#dcbb80"/>${peaks}</svg>`,
 steps:2,auto:[2600],say:['<div class="low"><p class="big">女娲炼石补天</p><p class="num"><b>三万六千五百零一</b>块</p></div>','<div class="low"><p class="big">单单剩了一块未用</p><p class="num">补天用去 <b>36500</b>，余 <b>1</b></p></div>'],
 note:'<p>第一回开头，女娲在大荒山无稽崖炼成顽石三万六千五百零一块，每块高经十二丈、方经二十四丈，补天用了三万六千五百块，剩下一块丢在青埂峰下。它后来下凡，就是宝玉口里衔来的那块玉。</p><p>这里的花瓣也正好 36501 片。红的是剩下的那一片，每一幕都有它。</p>',
 red:{say:'无材可去补苍天，<br>枉入红尘若许年。',src:'第一回，石上偈语',pos(t,v){const k=HLM.act.k,s=v.port?.8:1;return k?[v.VW*(v.port?.2:.12),-v.VH*(v.port?.2:.27)+Math.sin(t*1.1)*.05,3]:[Math.cos(t*.5)*1.6*s,3.4+Math.sin(t*.5)*1.2*s,3.2]}},
 enter(){E.wind=[1,3.4];E.to(SKY0,{dur:3.2,sw:.9})},step(k){E.to(k?SKY1:SKY0,{dur:3,sw:.12})},tap(x,y){E.burst(x,y)}});

/* ---- 第二幕 书名 ---- */
const NAMES=[['石头记','最早的名字，刻在石头上'],['情僧录','空空道人抄去以后改的'],['风月宝鉴','东鲁孔梅溪题'],['金陵十二钗','曹雪芹披阅十载，增删五次，题了这个'],['红楼梦','吴玉峰题，后来叫得最多的一个']];
const TP=NAMES.map((n,i)=>i===4?HLM.book:HLM.title(n[0]));
HLM.acts.push({id:'title',name:'书名',theme:HLM.gate.theme,bg:'gate',steps:5,loop:1,hint:()=>document.querySelectorAll('.names button')[(HLM.act.k+1)%5],
 say:NAMES.map((n,i)=>`<div class="names">${NAMES.map((m,j)=>`<button data-k="${j}"${j===i?' aria-current="true"':''}>${m[0]}</button>`).join('')}</div><p class="cap">${n[1]}</p>`),
 note:'<p>第一回列出了这部书换过的名字。吴玉峰题《红楼梦》这一句出自甲戌本，庚辰本和程乙本都没有。它原来排在《情僧录》之后，这里挪到了最后。</p>',
 red:{say:'都云作者痴，<br>谁解其中味？',src:'第一回，题完书名后的那首绝句',pos(t,v){const d=TP[HLM.act.k].get(v);return[d.o[0]+(v.tall?.2:d.g.w*.5-.12)*d.s,d.o[1]-(v.tall?d.g.h*.5-.1:.42)*d.s+Math.sin(t*1.2)*.08,1.6]}},
 enter(o){E.wind=[1.4,3.4];E.to(TP[o.k||0],{dur:3})},step(k){E.to(TP[k],{dur:2.8,sw:.34})},tap(x,y){E.burst(x,y)}});

/* ---- 第三幕 还泪 ---- */
const BERRY=[];
const GRASS=pose({mode:2,amb:'mote',off:v=>v.port?[-.2,-v.VH*.07,0,v.tall?.74:.82]:[v.VW*.1,-.35,0,1],build(set){
 const q=seeded(23),r=(a,b)=>a+(b-a)*q(),blades=[],stems=[];BERRY.length=0;
 const curve=(x,z,a,bend,L)=>{const p=[];let X=x,Y=-5.5,Z=z,dz=r(-.35,.35);for(let i=0;i<=40;i++){p.push([X,Y,Z,a]);const s=L/40;X+=Math.sin(a)*s;Y+=Math.cos(a)*s;Z+=dz*s;a+=bend/40*(.35+1.5*i/40)}return p};
 for(let i=0;i<13;i++){const d=i%2?1:-1,m=i/12;blades.push({p:curve(d*r(0,.3),r(-.4,.6),d*r(.06,.42),d*r(.9,2.1),r(6.5,11)*(1-.25*m)),w:r(.3,.46),o:m*.18,id:i})}
 for(let i=0;i<5;i++){const d=[-1,1,-1,1,0][i];const s={p:curve(d*.12,.3,d*(.07+.1*i*.4),d*r(.25,.7),[9.6,10.4,7.6,8.4,11.2][i]),o:.22,id:20+i,b:[]};for(let j=0;j<8;j++){const t=.56+.055*j,c=s.p[Math.min(40,Math.round(t*40))],e=j%2?1:-1;s.b.push([c[0]+Math.cos(c[3])*e*.42*(1.25-t*.6),c[1]-.12,c[2]+r(-.3,.3),.27*(1.28-t*.5),t])}stems.push(s);s.b.forEach(b=>BERRY.push(b))}
 for(let i=I0;i<E.N;i++){const u=R();
  if(u<.42){const b=blades[R()*13|0],t=Math.pow(R(),.85),n=t*40,k=Math.min(39,n|0),f=n-k,A=b.p[k],B=b.p[k+1],v=rr(-1,1),w=b.w*Math.pow(Math.sin(PI*Math.min(1,.06+t*.94)),.62)*(t>.98?.3:1),a=A[3];
   set(i,A[0]+(B[0]-A[0])*f+Math.cos(a)*v*w,A[1]+(B[1]-A[1])*f-Math.sin(a)*v*w,A[2]+(B[2]-A[2])*f+v*v*.18,Math.abs(v)<.16||R()<.12?'leaf2':'leaf',.32+.3*(v+1)*.5+.3*t+R()*.1,b.o+t*.72,0,b.id)}
  else if(u<.47){const s=stems[R()*5|0],t=R()*.98,k=Math.min(39,t*40|0),A=s.p[k],B=s.p[k+1],f=t*40-k;set(i,A[0]+(B[0]-A[0])*f+gs()*.06,A[1]+(B[1]-A[1])*f,A[2]+gs()*.06,'leaf2',.4+R()*.3,s.o+t*.6,0,s.id)}
  else if(u<.585){const s=stems[R()*5|0],b=s.b[R()*8|0],a=R()*2*PI,z=rr(-1,1),c=Math.sqrt(1-z*z);set(i,b[0]+Math.cos(a)*c*b[3],b[1]+z*b[3],b[2]+Math.sin(a)*c*b[3],'berry',.45+z*.3-Math.cos(a)*c*.2,(b[4]-.56)/.385*.66,.25,s.id)}
  else if(u<.665){ /* 三生石 */const a=R()*2*PI,z=Math.pow(R(),.8),c=Math.sqrt(1-z*z*.92),n=1+.13*Math.sin(a*3+z*4)+.09*Math.sin(a*7-z*9),big=R()<.74,sx=big?2.5:1.3,sy=big?3.9:1.5,ox=big?-5.4:-2.9;
   const top=z>.72||(R()<.2&&Math.cos(a)<0);set(i,ox+Math.cos(a)*c*n*sx*(1-.25*z)+z*.5,-5.8+z*sy*n,-1.8+Math.sin(a)*c*n*1.6+(big?0:1.4),top&&R()<.7?'moss':'rock',.35+.4*z-.25*Math.cos(a)*c+.12*Math.sin(z*22+a*2)+R()*.1,0,-1)}
  else if(u<.683){const b=BERRY[R()*BERRY.length|0];set(i,b[0],b[1]-.2,b[2],'drop',.9,0,2,gs(),gs())}
  else{const a=R()*2*PI,d=Math.sqrt(R());set(i,Math.cos(a)*d*21,-5.5,Math.sin(a)*d*13-1,R()<.2?'foam':'river',.35+R()*.5,0,1)}}}});
let grow=0;const GROW=[.14,.4,.7,1,1,1];
HLM.acts.push({id:'tears',name:'还泪',theme:['#2b2130','#5a4757','#a3162f','#e0ccd2'],
 bg:`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3b9c6"/><stop offset=".62" stop-color="#f3e4df"/><stop offset="1" stop-color="#c9d3dd"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s3)"/><circle cx="1130" cy="250" r="150" fill="#fbf3e6"/><path d="M0 560C170 480 260 520 420 470s250 60 420 30 230-70 400-10 220 20 360-20v170H0z" fill="#cdb7c6"/><path d="M0 610c260-60 470-10 760-34s560-20 840 6v80H0z" fill="#bcacc0"/><path d="M0 634h1600v266H0z" fill="#bfd0de"/></svg>`,
 steps:6,touch:1,hint:(v,k)=>k<5&&[GRASS.off(v)[0],GRASS.off(v)[1]-1,0],auto:[9000,8500,8500,8500,13000],
 say:['<p class="col l">西方灵河岸上，<br>三生石畔，<br>有绛珠草一株。</p>','<p class="col l">神瑛侍者<br>日以甘露灌溉。</p>','<p class="col l">神瑛侍者<br>日以甘露灌溉。</p>','<p class="col l">始得久延岁月。</p>','<p class="col l">遂得脱却<br>草胎木质，<br>得换人形。</p>','<p class="col l">但把我<br>一生所有的眼泪<br>还他。</p>'],
 note:'<p>第一回，甄士隐梦里听一僧一道说起：神瑛侍者天天给绛珠草浇水，草后来修成女儿身。侍者下凡，她也跟着下凡，用一辈子的眼泪还他的甘露。侍者是宝玉，绛珠草是黛玉。</p>',
 red:{say:'开辟鸿蒙，<br>谁为情种？',src:'第五回《红楼梦引子》',pos(t,v){const o=GRASS.off(v),f=(t*.05)%1;return HLM.act.k<5?[o[0]+4.6*o[3]+Math.sin(t*.4)*.7,o[1]-5*o[3]+Math.sin(t*1.3)*.1,3]:[o[0]+(3.4+Math.sin(t*.5)*.5)*o[3],o[1]-4.9*o[3]+Math.sin(t*1.3)*.1,3]}},
 enter(o){E.wind=[.5,1.6];const k=o.k||0;grow=GROW[k];U.uGr.value=k?grow:.02;U.uBloom.value=k>3?1:0;U.uTear.value=k>4?1:0;E.to(GRASS,{dur:3.4,sw:.7})},
 step(k){grow=GROW[k];if(k<4)U.uBloom.value=0;this.pour=k>0&&k<4?1:0;if(k)HLM.sound.pluck(k+2);E.rip(rr(-1,1),rr(0,2),U.uT.value+.7)},
 tick(dt,t,ez){U.uGr.value+=(grow-U.uGr.value)*ez(1.1);const k=HLM.act.k,tr=k===5?1:0,b0=U.uBloom.value;
  /* 花单独开一拍：先等一口气，再从低处一颗颗红上去，约六秒 */
  if(k>3&&b0<1){const b=U.uBloom.value=E.calm?1:Math.min(1,b0+dt*(k>4?.6:b0<.06?.05:.18));if(k===4&&(b*6|0)>(b0*6|0))HLM.sound.pluck(b*6|0,.4)}
  U.uTear.value+=(tr-U.uTear.value)*ez(.6);U.uDew.value+=((this.pour?1:k>3?0:.28)*(1-tr)-U.uDew.value)*ez(2);
  if(this.pour>0)this.pour=Math.max(0,this.pour-dt*.22);if(t-(this.rt||0)>(tr?1.7:3.2)){this.rt=t;const o=BERRY[R()*BERRY.length|0]||[0,0,0];E.rip(o[0]+rr(-1,1),o[2]+1,t);if(tr&&U.uTear.value>.6&&R()<.6)HLM.sound.pluck(R()*5|0,.35)}},
 tap(){HLM.more()}});

/* ---- 第四幕 初见 ---- */
/* 结：一条左右对称的盘长线，红丝走一半，柳丝走一半 */
const knot=a=>[4.1*Math.sin(2*a),1.6+4.1*Math.sin(3*a+PI/2)*.92,1.05*Math.sin(5*a+.6)];
const MEET=pose({mode:3,amb:'mote',off:v=>[0,v.port?v.VH*.07:.75,0,v.tall?.6:v.port?.8:.96],build(set){
 const q=seeded(31),r=(a,b)=>a+(b-a)*q(),W=[];for(let i=0;i<14;i++){const x=-4+i*.62+r(-.22,.22);W.push({x,y:5.6-.055*Math.pow(x-4,2)*.9,z:r(-1.5,1.5),L:0,b:r(-.3,.05),n:0});const w=W[i];w.L=[8.6,6,10.6,7.4,9.8,5.4,11,8.2,6.4,10.2,7,9.2,5.8,8][i];w.n=Math.round(w.L/.56)}
 const cord=(half,w)=>{const a=(half+R())*PI,p=knot(a),d=R()*2*PI,s=Math.sqrt(R())*w;return[p[0]+Math.cos(d)*s,p[1]+Math.sin(d)*s,p[2]+gs()*w]};
 for(let i=I0;i<E.N;i++){const w=R()<.47?0:1,u=R();let k=cord(w,.36);
  if(!w){
   if(R()<.33){const s=R()*9|0,h=Math.pow(R(),.9);k=[(s-4)*.13*(1+h*.6)+gs()*.07,-2.5-h*5,gs()*.4]}
   if(u<.36){ /* 玉：扁圆，云纹 */const a=R()*2*PI,z=rr(-1,1),c=Math.sqrt(1-z*z);set(i,Math.cos(a)*c*1.5,z*1.85,Math.sin(a)*c*.62,'jade',.5+.36*Math.sin(z*5+Math.cos(a)*3)+R()*.1,0,...k)}
   else if(u<.44){const a=R()*2*PI;set(i,Math.cos(a)*(1.62+gs()*.12),Math.sin(a)*(1.98+gs()*.12),gs()*.2,'bao2',.5+R()*.4,0,...k)}
   else if(u<.6){ /* 挂绳与小结 */const t=R();if(t<.7){const a=R()*2*PI;set(i,Math.sin(a)*(1.05-.3*Math.cos(a))+gs()*.1,4.7+1.75*Math.cos(a)*-1+gs()*.1,gs()*.12,'bao1',.35+R()*.55,0,...k)}else set(i,gs()*.42,2.45+gs()*.55,gs()*.35,'bao2',.5+R()*.4,0,...k)}
   else if(u<.65)set(i,gs()*.46,-2.3+gs()*.3,gs()*.4,'bao2',.6+R()*.35,0,...k);
   else{ /* 穗子 */const s=R()*15|0,h=R();set(i,(s-7)*.095*(1+h*.5)+gs()*.05,-2.6-h*4.6,(s*5%7-3)*.1+gs()*.05,'bao1',.3+.4*((s*3)%4)/3+R()*.2,0,...k)}}
  else{
   if(R()<.3){const s=R()*6|0,h=R(),l=Math.floor(h*8),f=h*8-l,x=[-1.9,-1.35,-.85,.85,1.35,1.9][s];k=[x*(1+h*.35)+(l%2?1:-1)*f*.2+gs()*.04,-1.7-h*(5.6-Math.abs(x)*1.3),gs()*.25]}
   if(u<.07){k=cord(w,.03);const t=R();set(i,-3.6+t*11,5.6-.05*Math.pow(-7.6+t*11,2)+.05+gs()*.2*(1+t),gs()*.3,'bark',.6+R()*.38,1,...k);continue}
   const s=W[R()*W.length|0],h=Math.pow(R(),.92),n=h*s.n,l=Math.floor(n),f=n-l,x=s.x+s.b*h*h*3;
   if(R()<.2)set(i,x+gs()*.04,s.y-h*s.L,s.z,'dai3',.5,1,...k);
   else{const d=l%2?1:-1;set(i,x+d*(.06+.24*Math.sin(f*1.9)),s.y-(l/s.n)*s.L-f*.8,s.z+gs()*.1+f*.12*d,h>.66&&R()<.5?'dai2':R()<.2?'dai2':'dai1',.5+.4*(1-f)+R()*.1,1,...k)}}}}});
const lattice=(()=>{let s='';for(let x=0;x<=1600;x+=100)for(let y=0;y<900;y+=100)s+=`<path d="M${x+50} ${y+8}L${x+92} ${y+50}L${x+50} ${y+92}L${x+8} ${y+50}zM${x} ${y+50}h8M${x+92} ${y+50}h8M${x+50} ${y}v8M${x+50} ${y+92}v8"/>`;return s})();
let near=0,brk=0;
HLM.acts.push({id:'meet',name:'初见',theme:['#f2f5f4','#bccfda','#ffb3a0','#1f456b'],
 bg:`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#1b3d60"/><g fill="none" stroke="#2f5a80" stroke-width="5">${lattice}</g><circle cx="800" cy="430" r="452" fill="#163350"/><circle cx="800" cy="430" r="430" fill="#2a5b85"/><circle cx="800" cy="430" r="415" fill="#24507a"/></svg>`,
 steps:4,touch:1,hint:(v,k)=>k<3&&[0,-v.VH*.2,0],auto:[8500,9000,16000],
 say:['','<p class="col r">好生奇怪，<br>倒像在那里<br>见过一般。</p>','<p class="col r">好生奇怪，<br>倒像在那里<br>见过一般。</p><p class="col l">这个妹妹<br>我曾见过的。</p>','<p class="col l">什么罕物！</p>'],
 note:'<p>第三回，黛玉进贾府，头一次见到宝玉，两个人都觉得早就认识。当晚宝玉听说黛玉没有玉，把自己的玉摔在地上，黛玉为这件事哭了一场，是她还的第一回泪。</p><p>左边是宝玉项上系着的那块玉，右边的垂柳是黛玉，书里说她“行动处似弱柳扶风”。</p>',
 red:{say:'若说没奇缘，<br>今生偏又遇着他。',src:'第五回《枉凝眉》',pos(t,v){const o=MEET.off(v),k=HLM.act.k;if(k===3)return[o[0]-1.2*o[3],o[1]-7*o[3]+Math.sin(t)*.05,2.4];if(k===2)return[o[0]+Math.sin(t*.55)*.5,o[1]+Math.cos(t*.3)*3*o[3],3.4];return[o[0]+Math.sin(t*.4)*.6,o[1]-2.6*o[3]+Math.sin(t*.9)*.4,2.5]}},
 enter(o){E.wind=[.8,2.4];near=brk=0;this.d=1;this.x=1;U.uNear.value=U.uBreak.value=0;if(o.k)this.step(o.k);E.to(MEET,{dur:3.2})},
 step(k){this.d=[1,.66,.3,.9][k];near=k===2?1:0;if(k===3){brk=1;setTimeout(()=>HLM.act.id==='meet'&&HLM.act.k===3&&(E.burst(-2,0),HLM.sound.crack()),250)}else brk=0;if(k===1||k===2)HLM.sound.pluck(k*2+1)},
 tick(dt,t,ez){const v=E.view,s=MEET.off(v)[3],w=Math.min(v.VW*.27/s,8.6);this.x+=(this.d-this.x)*ez(1.3);U.uNear.value+=(near-U.uNear.value)*ez(1);U.uBreak.value+=(brk-U.uBreak.value)*ez(brk?1.6:1);
  const X=w*this.x;U.uC0.value.set(-X,Math.sin(t*.6)*.35+.2,Math.sin(t*.4)*.6);U.uC1.value.set(X,Math.sin(t*.5+2)*.3+.1,Math.cos(t*.4)*.6)},
 tap(){HLM.more()}});
}
