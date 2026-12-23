/* 入口：书名散开，成为薄命司的两架大橱 */
{
const E=HLM.engine,{pose,rr,gs,R,seeded}=E,PI=Math.PI,I0=E.NA+1;
/* 花枝：固定随机种子，每次、每个书名都是同一枝 */
const BR=[],FL=[];{const q=seeded(17),r=(a,b)=>a+(b-a)*q(),g=()=>r(-.6,.6);
(function grow(x,y,a,l,w,n){for(let i=0;i<5&&y>-3.6;i++){a+=r(-.22,.2);const X=x+Math.cos(a)*l/5,Y=y+Math.sin(a)*l/5;for(let j=0;j<Math.ceil(w*30);j++)BR.push([x,y,X,Y,w]);x=X;y=Y;if((n<2||q()<.35)&&y>-3.4)FL.push([x+g()*.4,y+g()*.4,q()*6]);w*=.9;if(n&&i>0&&y>-2&&q()<.75)grow(x,y,a+(q()<.5?-1:1)*r(.5,.95),l*r(.3,.45),w*.6,n-1)}})(-5,.6,-.1,12,.2,3)}
const NB=5600;
/* 用花瓣写字 */
HLM.title=text=>pose({mode:0,off:(v,d)=>[0,0,0,d.w],build(set0,v){const g=E.glyph(text,v.tall),q=seeded(99),r=(a,b)=>a+(b-a)*q(),z=()=>(q()+q()+q()-1.5)/1.5,K=5.6,s=E.titleScale(g,v,K),o=E.titleAt(v),w=Math.min(1,Math.max(.6,s*1.08)),set=(i,x,y,z,...c)=>set0(i,x/w,y/w,z/w,...c);
 for(let i=I0;i<E.N;i++){if(i<I0+NB){const b=BR[q()*BR.length|0],t=q(),ox=v.tall?-3.6:-11.6,oy=v.tall?9.1:6.6,sc=v.tall?.62:1;
   if(b[4]<.09&&q()<.8){const f=FL[q()*FL.length|0],a=(q()*5|0)*PI*.4+f[2]+z()*.34,d=Math.sqrt(q())*.46;set(i,ox+(f[0]+Math.cos(a)*d)*sc,oy+(f[1]+Math.sin(a)*d)*sc,1.2+z()*.4,'bloom',.35+d)}
   else set(i,ox+(b[0]+(b[2]-b[0])*t+z()*b[4])*sc,oy+(b[1]+(b[3]-b[1])*t+z()*b[4])*sc,1+z()*b[4],'bark',q())}
  else{const[x,y]=g.pick();set(i,x*K*s+o[0],y*K*s+o[1],gs()*.5,'paper',R())}}
 return{g,s:s*K,o,w}}});
E.titleAt=v=>v.tall?[-v.VW*.02,v.VH*.1]:v.port?[0,v.VH*.08]:[-v.VW*.015,.5];
E.titleScale=(g,v,K)=>v.tall?Math.min(v.VW*.62/(g.w*K),v.VH*.62/(g.h*K)):Math.min(v.VW*(v.port?.86:.64)/(g.w*K),v.VH*.42/(g.h*K));

/* 两架橱：每架两扇门，左开的是正册，右边贴着封条 */
HLM.cabinet=pose({mode:4,fixed:true,off:v=>[0,v.port?v.VH*.05:.35,0,Math.min(v.VW*.94/14.2,v.VH*.77/13)],build(set){
 const sg=[E.glyph('正册',false,1.15),E.glyph('副册',false,1.15)],fg=E.glyph('封',false);
 const bar=(i,k,x0,x1,y0,y1,z,c,s)=>set(i,rr(x0,x1),rr(y0,y1),z+gs()*.06,c,s+R()*.25,0,0,k);
 for(let i=I0;i<E.N;i++){const k=R()<.5?0:1,cx=k?3.6:-3.6,u=R();
  if(u<.07){set(i,cx+rr(-2.85,2.85),rr(-4.8,4.2),-1.5+gs()*.1,'glow',.55+R()*.4,0,0,k);continue}
  if(u<.56){ /* 门扇 */
   const d=R()<.5?-1:1,hx=cx+d*2.85,q=R();let x,y,z=.32,c='lacq',s=.45+R()*.45;
   if(q<.66){x=R()*2.78;y=rr(-4.7,4.1);s=.35+.35*x/2.8+R()*.25}
   else if(q<.86){const b=R()<.62?[.22,2.6,-4.45,-.55]:[.22,2.6,-.1,3.85];const e=R()*4|0;x=e<2?rr(b[0],b[1]):b[e-2];y=e<2?b[2+e]:rr(b[2],b[3]);x+=gs()*.05;y+=gs()*.05;z=.42;c='gold';s=.75+R()*.2}
   else if(q<.97){ /* 描金团花 */const up=R()<.5,a=R()*2*PI,p=R(),rad=(up?.98:1.02)*(p<.4?Math.abs(Math.cos(2.5*a))*.95:p<.7?1.02:.35+.12*Math.cos(8*a));x=1.42+Math.cos(a)*rad;y=(up?1.88:-2.5)+Math.sin(a)*rad;z=.44;c='gold';s=.55+R()*.3}
   else{const a=rr(-PI/2,PI/2),r=Math.sqrt(R())*.55;x=2.8-Math.cos(a)*r;y=-.32+Math.sin(a)*r*1.1;z=.52;c='gold';s=.9}
   set(i,hx-d*x,y,z,c,s,hx,d<0?1:-1,k);continue}
  if(u<.72){ /* 框、檐、足 */
   const q=R();if(q<.3)bar(i,k,cx-3.15,cx-2.85,-5.5,4.4,.3,'lacq',.6);else if(q<.6)bar(i,k,cx+2.85,cx+3.15,-5.5,4.4,.3,'lacq',.6);
   else if(q<.72)bar(i,k,cx-3.1,cx+3.1,-5.05,-4.7,.3,'lacq',.65);
   else if(q<.86){const x=rr(-1,1),y=Math.pow(Math.abs(x),4)*.55;set(i,cx+x*3.75,6.15+y+R()*.32,.45+gs()*.2,R()<.35?'gold':'lacq',.8,0,0,k)}
   else if(q<.93){const x=rr(-1,1);set(i,cx+x*2.9,-5.05-Math.pow(1-Math.abs(x),.6)*0-R()*.25*(1-Math.pow(1-Math.abs(x),.35))-.02,.42,'gold',.7,0,0,k)}
   else bar(i,k,cx-3.15,cx+3.15,4.1,4.4,.36,R()<.5?'gold':'lacq',.6);continue}
  if(u<.81){ /* 匾 */
   if(R()<.45){set(i,cx+rr(-2.4,2.4),rr(4.55,6.05),.3,'lacq',.3+R()*.3,0,0,k);continue}
   const[a,b]=sg[k].pick();set(i,cx+a*1.62,5.3+b*1.5,.55+gs()*.08,'gold',.85+R()*.1,0,0,k);continue}
  if(u<.89){ /* 橱里：一层层书，开门才看得见 */
   const s=R()*4|0,y=-4.4+s*2.15;if(R()<.18)set(i,cx+rr(-2.8,2.8),y-.12+R()*.1,rr(-1.4,-.4),'gold',.5,0,0,k);
   else{const b=R()*7|0;set(i,cx-2.5+b*.8+rr(0,.62),y+R()*(1+.35*((b*7+s*3)%4)/3),-.7+gs()*.2,R()<.5?'glow':'book',.55+.4*((b+s)%2)*.6+R()*.15,0,0,k)}continue}
  /* 封条：副册交叉两道；正册的已经撕开，挂在两扇门上 */
  if(k){if(R()<.34){const[a,b]=fg.pick();set(i,cx+a*2.3,.1+b*2.3,.98+gs()*.03,'ink',.7,0,0,2);continue}
   if(R()<.45){set(i,cx+rr(-1.25,1.25),.1+rr(-1.3,1.3),.78,'seal',.8+R()*.15,0,0,2);continue}
   const d=R()<.5?1:-1,t=rr(-1,1),w=rr(-.32,.32);set(i,cx+t*2.7-w*.8*d,.1+d*t*3.4+w*.6,.66,'seal',.62+R()*.25,0,0,2)}
  else{const d=R()<.5?-1:1,t=R(),w=rr(-.24,.24),hx=cx+d*2.85;set(i,cx+d*(.25+t*1.1)+w,1.9-d*.5-t*t*2.3+gs()*.05,.6+t*.12,'seal',.6+R()*.3,hx,d<0?1:-1,0)}
 }}});
/* 门里：五色石迎面飞过 */
HLM.tunnel=pose({mode:5,fixed:true,amb:'mote',build(set){const S=['qing','bai','chi','huang','xuan'];for(let i=I0;i<E.N;i++){const a=R()*2*PI,z=R()*76,k=Math.floor((a/(2*PI)*5+z*.075)%5);set(i,5.5+Math.pow(R(),1.7)*13,a,z,R()<.1?S[R()*5|0]:S[k],.3+R()*.6)}}});
const book=HLM.book=HLM.title('红楼梦');
HLM.gate={id:'gate',name:'薄命司',theme:['#fff1e8','#f3cbbd','#ffd9a0','#8c1620'],
 bg:`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><circle cx="800" cy="420" r="395" fill="#a01f29"/><path d="M0 838h1600v62H0z" fill="#6f0f18"/></svg>`,
 note:'<p>第五回，宝玉梦入太虚幻境，走进“薄命司”，见到一排贴着封条的大橱，从里面取出金陵十二钗的册子。正册记十二人，另有副册和又副册。</p>',
 red:{say:'假作真时真亦假，<br>无为有处有还无。',src:'第一回，太虚幻境对联',pos:(t,v)=>{const s=HLM.cabinet.off(v);return[3.6*s[3]+Math.sin(t*.7)*.15,s[1]-6.05*s[3]+Math.sin(t)*.06,1.6]}},
 enter(o){E.wind=[.55,1.8];if(o.first&&!E.calm){E.show(book);clearTimeout(this.tm);this.tm=setTimeout(()=>HLM.cur===this&&this.open(),2600)}else this.open(o)},
 open(){E.to(HLM.cabinet,{dur:2.8,done:()=>HLM.cur===HLM.gate&&document.documentElement.classList.add('doors')});if(HLM.cur===HLM.gate&&E.at(HLM.cabinet)&&!E.busy())document.documentElement.classList.add('doors')},
 leave(){clearTimeout(this.tm);document.documentElement.classList.remove('doors')},
 tick(dt,t,ez){const d=E.U.uDoor.value,w=this.into?2:this.hover?.42:0;d.x+=(w-d.x)*ez(this.into?2.2:4);d.w+=((this.shake||0)*Math.sin(t*46)-d.w)*ez(30);this.shake=(this.shake||0)*Math.exp(-dt*4)}};
}
