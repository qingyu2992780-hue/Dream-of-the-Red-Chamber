/* 正册·盛：十二钗、朱楼、大观园、葬花、金玉 */
{
const E=HLM.engine,{pose,rr,gs,R,U,seeded}=E,PI=Math.PI,I0=E.NA+1;
/* ---- 第五幕 十二钗 ---- */
/* 名、第几幅画、花：色、几瓣、几层、大小 */
const WHO=[['林黛玉',1,'fen','yu',6,3,1.05],['薛宝钗',1,'fen','paper',8,5,1.25],['贾元春',2,'chi','cheng',6,4,1.1],['贾探春',3,'paper','fen',5,2,1],['史湘云',4,'bloom','mei',5,3,1.05],['妙玉',5,'mei','cheng',5,2,.95],['贾迎春',6,'huang','cheng',6,2,.95],['贾惜春',7,'zi','yun',9,3,1.1],['王熙凤',8,'mei','yan',10,4,1.2],['巧姐',9,'hai','yun',5,1,.85],['李纨',10,'foam','yu',5,2,1],['秦可卿',11,'fen','mei',7,4,1.1]];
/* 沿椭圆等距排开 */
const even={},at=(i,v)=>{const rx=v.tall?3:Math.min(v.VW*.36,10.4),ry=v.tall?6.1:5.5,key=rx.toFixed(2)+ry;let L=even[key];if(!L){L=[];const P=[];let s=0;for(let k=0;k<=720;k++){const a=PI/2-k/360*PI,p=[Math.cos(a)*rx,Math.sin(a)*ry];if(k)s+=Math.hypot(p[0]-P[k-1][0],p[1]-P[k-1][1]);P.push([...p,s])}for(let j=0;j<12;j++)L.push(P.find(p=>p[2]>=(j+.5)/12*s));even[key]=L}return[L[i][0],L[i][1]+(v.tall?.7:1.05)]};
const RING=pose({mode:6,build(set,v){const K=v.tall?.7:1.14;for(let i=I0;i<E.N;i++){const n=R()*12|0,w=WHO[n],[X,Y]=at(n,v),np=w[4],u=R(),g=[3,X,Y,-1],S=w[6]*K;
 if(u<.05){const s=Math.sqrt(R())*.24*S,z=R()*6.3;set(i,X+Math.cos(z)*s,Y+Math.sin(z)*s,.75*S+R()*.2,'cheng',.95,...g);continue}
 if(u<.16){ /* 叶 */const d=[2.3,-.5,4.2][R()*3|0]+n,t=R(),h=Math.sin(t*PI)*.28*rr(-1,1),r=(.9+t*.85)*S;set(i,X+(Math.cos(d)*r-Math.sin(d)*h*S),Y+(Math.sin(d)*r+Math.cos(d)*h*S),-.3+gs()*.05,Math.abs(h)<.04?'leaf2':'leaf',.4+.4*t,...g);continue}
 const l=Math.floor(R()*R()*w[5]*1.2)%w[5],q=1-l/(w[5]+.6),k=(R()*np|0)/np*2*PI+l*PI/np+n,r=Math.pow(R(),.55),w1=rr(-1,1),a=k+w1*Math.sin(Math.min(1,r*1.02)*PI*.84)*2.55/np,rad=r*1.3*q*(1-.1*w1*w1)*S,cup=(1-q)*1.1+.12;
 set(i,X+Math.cos(a)*rad,Y+Math.sin(a)*rad,cup*S*(.3+r*r*.6)+gs()*.05,r<.34+R()*.12?w[3]:w[2],.95-(1-r)*.62-w1*w1*.42-l*.04+gs()*.06,...g)}}});
const seen=()=>HLM.mem.seen=HLM.mem.seen||{};
const PAGE=HLM.PICS.map(p=>E.picture(p,{off:v=>v.port?[0,-v.VH*(v.tall?.075:.02),0,Math.min(v.VW*.96/16,v.VH*.6/14)]:[v.VW*.115,.75,0,Math.min(v.VW*.62/16,v.VH*.8/14)]}));
/* 判词、谁、画里原来写的 */
const V=[
['可叹停机德，|堪怜咏絮才。|玉带林中挂，|金簪雪里埋。','林黛玉　薛宝钗','两株枯木，木上悬着一围玉带；又有一堆雪，雪下一股金簪。','两个人合用一幅画、一首词。“玉带林”倒过来读是林黛玉；“雪”是薛，“金簪”是宝钗。'],
['二十年来辨是非，|榴花开处照宫闱。|三春争及初春景，|虎兕相逢大梦归。','贾元春','一张弓，弓上挂着香橼。','宝玉的胞姐，入宫封妃。“弓”谐音“宫”，“橼”谐音“元”。'],
['才自精明志自高，|生于末世运偏消。|清明涕送江边望，|千里东风一梦遥。','贾探春','两人放风筝，一片大海，一只大船，船中有一女子掩面泣涕。','宝玉同父异母的妹妹。画的是远嫁：风筝断了线，船要出海。'],
['富贵又何为，|襁褓之间父母违。|展眼吊斜晖，|湘江水逝楚云飞。','史湘云','几缕飞云，一湾逝水。','贾母娘家的侄孙女，从小没有父母。画里的云和水，合起来就是她的名字。'],
['欲洁何曾洁，|云空未必空。|可怜金玉质，|终陷淖泥中。','妙玉','一块美玉，落在泥垢之中。','栊翠庵里带发修行的姑娘，最爱干净。'],
['子系中山狼，|得志便猖狂。|金闺花柳质，|一载赴黄粱。','贾迎春','个恶狼，追扑一美女，欲啖之意。','宝玉的堂姐。“子”“系”合起来是“孙”，说的是她丈夫孙绍祖。'],
['勘破三春景不长，|缁衣顿改昔年妆。|可怜绣户侯门女，|独卧青灯古佛旁。','贾惜春','一所古庙，里面有一美人在内看经独坐。','宁国府的小妹妹，会画画。照判词看，她最后出了家。'],
['凡鸟偏从末世来，|都知爱慕此生才。|一从二令三人木，|哭向金陵事更哀。','王熙凤','一片冰山，上面有一只雌凤。','“凡鸟”合起来是“凤”的繁体“鳳”。冰山看着高，太阳一出来就化。'],
['事败休云贵，|家亡莫论亲。|偶因济刘氏，|巧得遇恩人。','巧姐','一座荒村野店，有一美人在那里纺绩。','王熙凤的女儿，名字是刘姥姥起的。'],
['桃李春风结子完，|到头谁似一盆兰。|如冰水好空相妒，|枉与他人作笑谈。','李纨','一盆茂兰，旁有一位凤冠霞帔的美人。','宝玉的寡嫂，独自带大儿子贾兰。那盆兰花就是他。'],
['情天情海幻情身，|情既相逢必主淫。|漫言不肖皆荣出，|造衅开端实在宁。','秦可卿','高楼大厦，有一美人悬梁自缢。','宁国府贾蓉的妻子。这里只留一座空楼。']];
let hov=-1;
HLM.acts.push({id:'cards',name:'十二钗',theme:['#f8edf3','#d9c0d3','#ffd08a','#2a1732'],steps:12,loop:1,hint:(v,k)=>!k&&([...document.querySelectorAll('.ring button')].find(b=>!b.textContent.trim())||0),
 bg:`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#271530"/><g><circle cx="800" cy="400" r="372" fill="#321d3d"/><circle cx="800" cy="400" r="352" fill="none" stroke="#4a2f57" stroke-width="3"/></g></svg>`,
 get say(){const s=seen();return[`<div class="ring">${WHO.map((w,i)=>`<button data-k="${w[1]}" data-f="${i}" aria-label="${s[w[1]]?w[0]:`第${i+1}朵花`}"><span>${s[w[1]]?w[0]:''}</span></button>`).join('')}</div><p class="mid">十二个人<br>十一幅画</p>`,
  ...V.map(p=>`<p class="col l">${p[0].replace(/\|/g,'<br>')}</p><p class="who">${p[1]}</p>`)]},
 note:['<p>第五回，宝玉在薄命司翻开正册，看到十一幅画，每幅配一首判词。画里没写名字，他一个也没看懂。</p><p>点一朵花，翻开她的那一页。再点一下画面，合上。</p>',...V.map(p=>`<p>画上是：“${p[2]}”</p><p>${p[3]}</p>`)],
 red:{say:'春恨秋悲皆自惹，<br>花容月貌为谁妍。',src:'第五回，薄命司对联',pos(t,v){const k=HLM.act.k;if(!k)return[Math.sin(t*.35)*1.6,(v.tall?-1.6:-1.5)+Math.sin(t*.8)*.25,2.5];const o=PAGE[k-1].off(v);return[o[0]+(v.port?3.4:6.6)*(v.port?1:o[3])+Math.sin(t*.5)*.3,o[1]-5.6*o[3]+Math.sin(t)*.15,2.5]}},
 enter(o){E.wind=[.6,1.6];hov=-1;if(o.k)seen()[o.k]=1;E.to(o.k?PAGE[o.k-1]:RING,{dur:3.2,sw:.8})},
 step(k){hov=-1;if(k){seen()[k]=1;HLM.save();HLM.sound.pluck(k%8)}else HLM.sound.pluck(1,.4);E.to(k?PAGE[k-1]:RING,{dur:k?3:2.4,sw:.55})},
 tick(dt,t,ez){const h=U.uHov.value,b=!HLM.act.k&&document.querySelector('.ring :hover,.ring :focus-visible'),i=b?+b.dataset.f:-1;if(i>=0){const p=at(i,E.view);h.x=p[0];h.y=p[1]}h.z+=((i>=0?1:0)-h.z)*ez(6);
  if(!HLM.act.k)document.querySelectorAll('.ring button').forEach((e,i)=>{const p=at(i,E.view),q=E.project(new THREE.Vector3(p[0],p[1],.4));e.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px) translate(-50%,-50%)`})},
 tap(){if(HLM.act.k)HLM.step(0)}});

/* ---- 第六幕 朱楼 ---- */
const ST=[0,1,2,3].map(j=>({w:3.7-.62*j,y:-5.5+2.75*j,h:1.55,t:3-j})),side=(s,a,b)=>s===0?[a,b]:s===1?[b,-a]:s===2?[-a,-b]:[-b,a];
const TOWER=pose({mode:7,fixed:true,amb:'mote',off:v=>v.port?[0,-v.VH*.01,0,Math.min(v.VW/14.2,v.VH*.58/16.6)]:[v.VW*.03,.55,0,.98],build(set0){let L=4;const set=(i,x,y,z,c,s)=>set0(i,x,y,z,c,s,0,0,0,L);
 for(let i=I0;i<E.N;i++){const s=R()*4|0;
  if(R()<.17){ /* 落花：一圈铺在台基外 */const a=R()*2*PI,d=6.3+Math.pow(R(),1.6)*7;set0(i,Math.cos(a)*d,-7.05+R()*.12+Math.max(0,8-d)*.06,Math.sin(a)*d,R()<.3?'bloom':R()<.5?'fen':'paper',.35+R()*.6,3,R()*9|0,0,5);continue}
  if(R()<.24){L=4;const l=R()<.55?1:0,w=l?5.7:4.8,y=l?-6.9:-6.2,u=rr(-1,1)*w,h=R();
   if(h<.36){const m=l?rr(4.7,w):rr(3.6,w),[a,b]=side(s,Math.max(-m,Math.min(m,u)),m);set(i,a,y+.62,b,'shi',.95)}
   else if(h<.72){const n=Math.floor(R()*4)/4,[a,b]=side(s,u,w);set(i,a,y+n*.6+R()*.1,b,'shi',.3+n*.5)}
   else{const post=R()<.4,[a,b]=side(s,post?Math.round(u/.6)*.6:u,w-.08);set(i,a,y+.62+(post?R()*.5:.4+R()*.05),b,'shi',.8)}continue}
  const r=R()*4.2,j=r<1.35?0:r<2.5?1:r<3.4?2:3,o=ST[j],u=rr(-1,1),k=R();L=o.t;
  if(k<.03){ /* 檐角灯笼 */const c=R()<.5?-1:1,d=R()<.5?-1:1,q=o.w+1.05,h=R(),a=R()*2*PI,z=rr(-1,1),m=Math.sqrt(1-z*z)*.3;h<.8?set(i,c*q+Math.cos(a)*m,o.y+o.h-.35+z*.36,d*q+Math.sin(a)*m,Math.abs(z)>.85?'yan':'mei',.95):set(i,c*q,o.y+o.h+.1-R()*1.4,d*q,'yan',.8);continue}
  if(k<.5){const top=j===3,W=o.w+1.35,In=top?.12:o.w-.5,H=top?2.5:1.05,v=Math.pow(R(),.75);
   const hip=R()<.14,edge=R()<.13,uu=hip?Math.sign(u):u,vv=edge?1:v,q=In+(W-In)*vv,cc=Math.pow(Math.abs(uu),5)*vv*vv,ex=1+cc*.07;
   let a=uu*q;if(!hip&&!edge)a=Math.round(a/.24)*.24+gs()*.05;a=Math.max(-q,Math.min(q,a));
   const[x,z]=side(s,a*ex,q*ex);set(i,x,o.y+o.h+H*Math.pow(1-vv,1.55)+cc*.95+(hip?.1:0)-(edge?R()*.12:0),z,edge||hip?'yan':'wa',edge?.8:hip?.7:.3+.55*(1-vv)+R()*.12)}
  else if(k<.69){const nc=5-(j>1),m=Math.round((u+1)/2*nc)/nc*2-1,[x,z]=side(s,m*o.w+gs()*.09,o.w+gs()*.09),h=R();set(i,x,o.y+h*o.h,z,'zhu',.95-h*.5)}
  else if(k<.9){const g=.27,w=o.w-.12;let a=u*w,h=R()*o.h*.8;if(R()<.5)a=Math.round(a/g)*g;else h=Math.round(h/g)*g;const pane=R()<.5,[x,z]=side(s,pane?u*w:a,w-(pane?.12:0));set(i,x,o.y+.05+(pane?R()*o.h*.8:h),z,pane?'deng':'zhu',pane?.7+R()*.25:.45)}
  else if(k<.95){const[x,z]=side(s,u*o.w,o.w+.05);set(i,x,o.y+o.h*.84+R()*o.h*.16,z,'cai',.5+.4*Math.sign(Math.sin(u*o.w*7)))}
  else if(j===3&&R()<.6){const h=R(),a=R()*6.28,q=(h<.45?Math.sin(h/.45*PI)*.3+.05:.09*(1-h)+.03);set(i,Math.cos(a)*q,o.y+o.h+2.45+h*1.1,Math.sin(a)*q,'yan',.95)}
  else{const w=o.w+.55,post=R()<.4,a=post?Math.round(u*w/.55)*.55:u*w,[x,z]=side(s,a,w);set(i,x,o.y+(post?R()*.45:R()<.5?.42+R()*.06:.2+R()*.04),z,j?'zhu':'shi',.85)}}}});
HLM.TOWER=TOWER;
const FAM=[['贾','贾不假，|白玉为堂|金作马。'],['史','阿房宫，|三百里，|住不下金陵|一个史。'],['王','东海缺少|白玉床，|龙王来请|金陵王。'],['薛','丰年好大雪，|珍珠如土|金如铁。'],['四家','烈火烹油、|鲜花着锦|之盛。']];
const pickList=HLM.pickList=(a,k)=>`<div class="names">${a.map((m,j)=>`<button data-k="${j}"${j===k?' aria-current="true"':''}>${m}</button>`).join('')}</div>`;
const spin={v:.62,t:.62,x:0};
HLM.acts.push({id:'tower',name:'朱楼',theme:['#fdf1dc','#c3cdc0','#ffce78','#0d2726'],steps:5,loop:1,drag:1,hint:()=>document.querySelectorAll('.names button')[(HLM.act.k+1)%5],
 bg:'<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1f24"/><stop offset=".7" stop-color="#143a3a"/><stop offset="1" stop-color="#1d4a42"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s6)"/><path d="M0 770C200 730 380 760 560 735s300 30 520 8 340 10 520-20v177H0z" fill="#0c2a2b"/><radialGradient id="g6"><stop offset="0" stop-color="#b0672c" stop-opacity=".62"/><stop offset=".5" stop-color="#7d4a2a" stop-opacity=".34"/><stop offset="1" stop-color="#7d4a2a" stop-opacity="0"/></radialGradient><g class="lit"><ellipse cx="830" cy="560" rx="900" ry="600" fill="url(#g6)"/></g></svg>',
 say:FAM.map((f,i)=>`${pickList(FAM.map(f=>f[0]),i)}<p class="col l">${f[1].replace(/\|/g,'<br>')}</p>`),
 note:'<p>第四回，应天府的门子递给贾雨村一张“护官符”，抄的是金陵四大家族的俗谚：贾、史、王、薛。门子说，这四家“一损皆损，一荣皆荣”。</p><p>楼是借来打比方的，书里没有这座楼：一家点亮一层，四家一起，才是整座楼。</p><p>“烈火烹油、鲜花着锦”是第十三回秦可卿托梦给凤姐时说的。</p>',
 red:{say:'月满则亏，<br>水满则溢。',src:'第十三回，秦可卿托梦',pos(t,v){const o=TOWER.off(v);return[o[0]+Math.cos(t*.22)*(v.port?3.3:6.4),o[1]-5.2*o[3]+Math.sin(t*.6)*.3,3.4]}},
 enter(o){E.wind=[.4,1.6];spin.v=spin.t=.62;U.uRx.value=.1;U.uFire.value=0;for(let i=0;i<5;i++)U.uTi.value[i]=.3;E.to(TOWER,{dur:3.4,sw:.8})},
 step(k){HLM.sound.pluck(k===4?7:k*2);if(k===4)HLM.sound.pluck(3,.6)},
 turn(d){spin.t+=d*4},
 tick(dt,t,ez){const v=E.view,k=HLM.act.k,a=U.uTi.value,ok=E.at(TOWER)&&U.uF.value>.6;for(let i=0;i<5;i++){const w=!ok?.3:k===4?1.12:i===k?1.25:i===4?.5:.34;a[i]+=(w-a[i])*ez(2.4)}a[5]+=((k===4?1:.75)-a[5])*ez(2);
  if(!E.calm)spin.t+=dt*.13;spin.v+=(spin.t-spin.v)*ez(6);U.uRy.value=spin.v;U.uFire.value+=((k===4?1:0)-U.uFire.value)*ez(k===4?.9:2);U.uFw.value.set(v.port?v.VW*.3:Math.min(v.VW*.27,9),v.port?v.VH*.27:5.2,v.port?2.4:2,0);U.uFx.value=v.port?0:3.2;
  if(k===4&&t-(this.bt||0)>1.7){this.bt=t;HLM.sound.pluck(4+R()*4,.22)}},
 tap(){HLM.step((HLM.act.k+1)%5)}});

/* ---- 第八幕 葬花 ---- */
const hill=(x,z)=>-3.5-.42*(z+10)+.5*Math.sin(x*.3+1)+.22*Math.sin(x*.8-z*.4);
/* 背影照图样画：纸上 20 格是一个单位，脚在 y=130 */
const clamp=E.clamp,D8={hair:'M75 26C74.500 31 73 36 71 43C68 54 67 68 72 82C74 88 76 92 77 98C81 90 86 80 88 67C90 54 88 42 86 36C85 31 85 29 85 26Z',coat:'M71 33C64 35 60 38 59 44C61 54 64 60 64 66C62 74 60 80 59 87C72 91 90 91 101 87C100 80 98 74 96 66C96 60 99 54 101 44C100 38 96 35 89 33Z',
 skirt:'M61 84C57 100 49 116 41 129C58 135 98 135 112 129C108 114 103 100 99 84Z',sl:'M62 37C54 45 50 58 45 74C42 83 43 90 48 92C55 92 61 83 63 74C65 62 66 50 66 42Z',sr:'M97 36C106 40 112 48 115 58C118 70 119 80 116 89C110 91 104 84 102 74C100 64 97 56 95 48Z'};
const lady=()=>{const S=E.sampler([
 {d:D8.skirt,c:(X,Y)=>Y>127?'yan3':'ou',s:(X,Y)=>.7+.2*Math.sin((X-80)/(1+(Y-84)*.028)*1.050)+(Y-104)*.004,z:(X,Y)=>.2+.35*Math.sqrt(Math.max(0,1-((X-79)/38)**2)),k:1.250,t:.03,g:(X,Y)=>[2,(X-80)*.013*Math.min(1,(Y-80)/20)]},
 {d:D8.coat,c:(X,Y)=>Y>86?'yan3':'cui',s:(X,Y)=>.95-Math.abs(X-77)*.012-.07*Math.max(0,Math.sin((X-80)*.42))*Math.min(1,Math.abs(Y-62)/16),z:(X,Y)=>.5+.3*Math.sqrt(Math.max(0,1-((X-80)/24)**2)),k:1.500,t:.02,g:(X,Y)=>[0,(X-80)*.006]},
 {d:D8.sl,c:(X,Y)=>Y>89?'yan3':'cui',s:(X,Y)=>.97-(X-44)*.011-.06*Math.sin((X+Y*.42)*.62),z:.72,k:1.700,t:.03,g:(X,Y)=>[2,-.28]},
 {d:D8.sr,c:(X,Y)=>Y>86?'yan3':'cui',s:(X,Y)=>.66+(X-98)*.011-.06*Math.sin((X-Y*.35)*.62),z:.72,k:1.700,t:.03,g:(X,Y)=>[2,.1]},
 {d:'M79 66C72 84 62 100 50 117M82 66C80 84 74 102 68 122',w:1.700,c:'cui',s:.8,z:1.150,k:2.600,t:.03,g:[3,-.5]},
 {d:D8.hair,c:'hei',s:(X,Y)=>.45+.42*Math.max(0,Math.sin((X-79)*.9+Y*.06))**2,z:(X,Y)=>1+.2*Math.sqrt(Math.max(0,1-((X-79)/12)**2)),k:3.200,t:.02,g:(X,Y)=>[1,(76-X)*.012-.05]},
 {d:'M80 10.500C87.500 10.500 89.500 15.500 89.500 20C89.500 25.500 86 29.500 80 29.500C74 29.500 70.500 25.500 70.500 20C70.500 15.500 72.500 10.500 80 10.500Z',c:'hei',s:(X,Y)=>.92-Math.hypot(X-77,Y-15)*.05,z:1.100,k:8,t:.03,g:[0,0]},
 {d:'M73.500 6C73 -1 88 -2.500 89.500 4C90 9 86 12.500 81 12.500C76 12.500 74 10 73.500 6Z',c:'hei',s:(X,Y)=>.95-Math.hypot(X-79,Y-2)*.06,z:1.200,k:8,t:.04,g:[0,1.200]},
 {d:'M72 9.500L93 7M93 7V14',w:.5,c:'gold',s:.95,z:1.450,k:2.400,t:.01,g:[4,0]},{d:HLM.circ(73,11,1,75,9,1,75,12.500,1),c:'paper',s:.9,z:1.500,k:4,t:.03,g:[0,0]},
 {d:'M74 60C78 62 82 62 87 60M80 61C76 66 72 66 71 71M81 61C84 66 87 67 87 73',w:1,c:'fen',s:.9,z:1.350,k:5,t:.02,g:[1,-.1]}]);
 return()=>{const a=S();const y=(a[1]+6)*.5;return[a[0]*.5*(y>4.7?.9:.82),y>2.2?y+.95:y*1.432,a[2]*.8,a[3],a[4],a[5],a[6]]}};
const POLE=.517,SH=[.84,5.460,.8],DR=[Math.cos(POLE),Math.sin(POLE)],along=(t,n)=>[SH[0]+DR[0]*t-DR[1]*n,SH[1]+DR[1]*t+DR[0]*n];
const hs=v=>v.port?.78:1.020;
const BURY=pose({mode:8,amb:'petal',build(set,v){const s=hs(v),w=v.tall?7.500:v.port?12:21,L=[],F=lady(),bag=along(2.450,-.05);
 const put=(i,x,y,z,c,sh,k,...g)=>set(i,x*s,y*s,z*s,c,sh,k,...g);
 for(let i=I0;i<E.N;i++){const u=R();
  if(u<.47){const z=-13+Math.pow(R(),.85)*19.500,k=(30-z)/30,x=rr(-w,w)*k,a=R()*2*PI,d=Math.sqrt(R())*2.500;set(i,x,hill(x,z)+.05+R()*.1,z,R()<.4?'fen':R()<.55?'bloom':R()<.72?'paper':'mei',.35+R()*.6,1,Math.cos(a)*d,Math.sin(a)*d*.8,0);L.push(i,x/k,(hill(x,z)+.1)/k)}
  else if(u<.55){const z=rr(-13,6),x=rr(-w,w)*(30-z)/30;set(i,x,0,z,R()<.5?'fen':'bloom',.5+R()*.45,2,hill(x,z)+.1,0,0)}
  else if(u<.86){const a=F();set(i,a[0]*s,a[1]*s,a[2]*s,a[3],a[4],6,R(),rr(-14,5),a[5]+clamp((a[6]||0)+1,0,1.98)*.5)}
  else if(u<.905){const q=R();if(q<.66){const t=R()*3.420-.02,p=along(t,gs()*.045);put(i,p[0],p[1],SH[2]+t*.25+gs()*.05,'mu',.5+.12*Math.sin(t*22)+R()*.2,3)}
   else if(q<.76){const p=along(3.300+gs()*.1,gs()*.12);put(i,p[0],p[1],SH[2]+.8+gs()*.1,'yan',.7,3)}else{const t=R(),b=rr(-1,1),p=along(3.330+b*(.1+t*.18)-t*.3,-t*.85);put(i,p[0],p[1],SH[2]+.85+gs()*.03,'yun',.5+.4*t,3)}}
  else if(u<.945){ /* 绢袋，挂在锄上 */const q=R(),h=[bag[0]*s,bag[1]*s],Z=SH[2]+.75;
   if(q<.05){const t=R();put(i,bag[0]+(R()<.5?-1:1)*Math.sin(t*PI)*.06,bag[1]-t*.42,Z+gs()*.02,'yan',.85,4,...h)}
   else if(q<.88){const y=R(),a=R()*2*PI,n=clamp((y-.14)/.86,0,1),r=(y<.14?.1+(.14-y)*1.700:.1+.36*Math.pow(Math.sin(Math.pow(n,.8)*PI*.9),.8))*(1+(y<.35?.12:.04)*Math.sin(a*8));put(i,bag[0]+Math.cos(a)*r,bag[1]-.3-y*1.150,Z+Math.sin(a)*r*.8,y>.11&&y<.17?'yan':y<.11?'yan3':'ou',.6+.3*Math.cos(a-2)+.08*Math.sin(a*8),4,...h)}
   else{const t=R();put(i,bag[0]+gs()*.022*(1+t),bag[1]-1.440-t*.5,Z,'mei',.8,4,...h)}}
  else{const a=R()*2*PI,d=Math.sqrt(R())*2.750,z=rr(-13,6),x=rr(-w,w)*(30-z)/30;set(i,x,hill(x,z)-.12,z,'cao3',.5,5,Math.cos(a)*d,Math.sin(a)*d*.8,0)}}
 return{L}}});
const hoe={x:0,lay:0,left:1,n:0,sw:0,sv:0,px:0};
const sweep=(X,Y,r,late=0)=>{const v=E.view,d=BURY.get(v),L=d.L,G=d.G,t=E.calm?-90:U.uT.value;let n=0;for(let i=0;i<L.length;i+=3){const j=L[i]*4;if(G[j+3]!==0)continue;const dx=L[i+1]-X,dy=(L[i+2]-Y)*1.5;if(dx*dx+dy*dy<r*r){G[j+3]=t+R()*.35+late*R();n++}}if(n){hoe.n+=n;E.dirty()}return n};
const total=()=>{const v=E.view,L=BURY.get(v).L;let n=0;for(let i=0;i<L.length;i+=3)if(Math.abs(L[i+1])<v.VW/2&&L[i+2]>-v.VH/2+1.2)n++;return n};
HLM.acts.push({id:'bury',name:'葬花',theme:['#3a2430','#74505f','#a3163a','#f0dcdd'],steps:3,drag:1,sweeps:1,wait:3,hint:(v,k)=>k<2&&(k?[0,-1,0]:[-v.VW*(v.port?.1:.12),-v.VH*.27,0]),auto:[0,6800],
 bg:'<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcc3cd"/><stop offset=".45" stop-color="#f5e6df"/><stop offset="1" stop-color="#e9dfcb"/></linearGradient><linearGradient id="h8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5b98c"/><stop offset="1" stop-color="#5e7f58"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s8)"/><path d="M0 520c220-90 420-60 640-90s420-40 600 0 260 20 360-10v480H0z" fill="#d3c9bf"/><path d="M0 560c260-70 440-20 700-50s420-50 900 10v380H0z" fill="#c0c5a9"/><path d="M0 600C240 560 420 590 700 575s520-40 900 0v325H0z" fill="url(#h8)"/></svg>',
 say:['<p class="col l">花谢花飞<br>花满天，<br>红消香断<br>有谁怜？</p>','<p class="col l">质本洁来<br>还洁去，<br>强于污淖<br>陷渠沟。</p>','<p class="col l">一朝春尽<br>红颜老，<br>花落人亡<br>两不知。</p>'],
 note:'<p>第二十三回，宝玉要把落花撂进水里，黛玉说流出去仍旧糟蹋了，不如装进绢袋，埋在土里。她“肩上担着花锄，锄上挂着花囊”。第二十七回，她又在花冢前念了这首《葬花吟》。</p><p>把地上的花扫起来，扫完了，她就把锄头放下。最后一句落下，她自己也散了，散在天地之间。</p>',
 red:{say:'侬今葬花人笑痴，<br>他年葬侬知是谁？',src:'第二十七回《葬花吟》',pos(t,v){const m=U.uMound.value,k=HLM.act.k;return k?[m.x+.1,m.y+(k>1?2.35:2)+Math.sin(t)*.03,m.z+1.6]:[-v.VW*.27+Math.sin(t*.4)*.5,-v.VH*.33+Math.sin(t*.9)*.1,3]}},
 enter(o){E.wind=[.5,1.5];const v=E.view,G=BURY.get(v).G,L=BURY.get(v).L;for(let i=0;i<L.length;i+=3)G[L[i]*4+3]=0;Object.assign(hoe,{x:v.VW*.5,lay:0,n:0,all:total(),w:0,gone:0});U.uGone.value=0;U.uFw.value.w=0;this.place();E.to(BURY,{dur:3.600,sw:.8});if(o.k)this.step(o.k)},
 place(){const v=E.view,s=hs(v),mx=v.port?v.VW*.2:v.VW*.24,mz=v.port?-4.500:-3,fx=v.port?-v.VW*.2:mx-5.400,fz=v.port?-5.400:-3.800,lx=fx+3.750*s,lz=v.port?-2.400:-1.500;U.uMound.value.set(mx,hill(mx,mz)-.1,mz);U.uHoe.value.set(fx,hill(fx,fz),fz,U.uHoe.value.w);U.uLay.value.set(lx-4.950*s,hill(lx,lz)+.2-4.500*s,lz,U.uLay.value.w)},
 brush(x,y,d){if(HLM.act.k||!E.at(BURY)||U.uF.value<.9)return;const n=sweep(x,y,E.view.port?1.15:1.7);if(n>30&&U.uT.value-(this.ps||0)>.35){this.ps=U.uT.value;HLM.sound.pluck(R()*5|0,.18)}},
 step(k){if(k)sweep(0,0,99,1.6);if(k===1)HLM.sound.pluck(2);if(k===2)HLM.sound.pluck(0)},
 tick(dt,t,ez){const v=E.view,k=HLM.act.k,h=U.uHoe.value;this.place();
  /* 花冢静着，只有人在散 */
  hoe.gone=k>1?Math.min(1,hoe.gone+dt/(E.calm?.01:7)):hoe.gone+(0-hoe.gone)*ez(3);U.uGone.value=hoe.gone;
  hoe.lay=k?Math.min(1,hoe.lay+dt/(E.calm?.01:2.600)):Math.max(0,hoe.lay-dt);const e=hoe.lay*hoe.lay*(3-2*hoe.lay);U.uLay.value.w=e;h.w=(Math.sin(t*1.300)*.07+Math.sin(t*.7)*.04)*(1-e)+e*1.950;
  /* 没人扫的时候，风替她扫 */
  const W=v.VW*.5+2;if(!k&&E.at(BURY)&&U.uF.value>.9){hoe.x-=dt*(E.calm?0:v.port?.8:1.7);if(hoe.x<-W)hoe.x=W;hoe.w-=dt;if(hoe.w<0){hoe.w=1.100;for(let i=0;i<(v.port?2:1);i++)sweep(hoe.x+rr(-1.500,1.500),rr(-9.400,-1),v.port?1:2,.6)}if(hoe.n>hoe.all*.84)HLM.step(1)}},
 tap(x,y){if(HLM.act.k)HLM.more();else sweep(x,y,E.view.port?1.8:2.8,.4)}});

/* ---- 第九幕 金玉 ---- */
const C2={},glyph4=(t)=>C2[t]=C2[t]||[...t].map(c=>E.glyph(c,false));
const words=(t,cx,cy,k,z,c,g=[0,0,0,0],sh=.8)=>({n:5200,f:()=>{const i=R()*4|0,[a,b]=glyph4(t)[i].pick(),[X,Y]=HLM.W(cx+(i<2?1:-1)*k*5.6,cy+(i%2?1:-1)*k*5.6);return[X+a*k,Y+b*k,z+gs()*.04,c,sh+gs()*.1,...g]}});
const W2=HLM.W,jadeZ=(cx,cy)=>(X,Y)=>1.1*Math.sqrt(Math.max(0,1-((X-cx)/22)**2-((Y-cy)/27)**2));
const jade=(cx,cy,g)=>[
 {d:p=>{p.ellipse(cx,cy,22,27,0,0,7)},c:(X,Y)=>{const n=Math.sin(X*.23+Math.sin(Y*.17)*2.2)+Math.sin(Y*.21-X*.09);return n>1.25?'huang':n<-1.35?'dai3':n<-1.05?'fen':'jade'},s:(X,Y)=>.95-Math.hypot(X-cx+7,Y-cy+9)*.012,z:jadeZ(cx,cy),k:1.6,g},
 {d:p=>{p.ellipse(cx,cy,23.5,28.5,0,0,7)},w:2.4,c:'yan',s:.85,z:.2,k:2.6,g},words('莫失莫忘',cx,cy,1.72,1.4,'ink',g,.6)];
const lock=(cx,cy,g)=>{const d=`M${cx} ${cy-22}C${cx-9} ${cy-32} ${cx-26} ${cy-29} ${cx-27} ${cy-15}C${cx-35} ${cy-8} ${cx-34} ${cy+8} ${cx-26} ${cy+12}C${cx-22} ${cy+24} ${cx-9} ${cy+29} ${cx} ${cy+24}`;return[
 {d,mx:cx,c:'cheng',s:(X,Y)=>.95-Math.hypot(X-cx+9,Y-cy+11)*.011,z:.3,k:1.7,g},{d,w:2.2,mx:cx,c:'yan',s:.95,z:.65,k:3,g},
 {d:HLM.circ(cx-19,cy-19,2.6,cx+19,cy-19,2.6,cx-26,cy,2.4,cx+26,cy,2.4,cx,cy+20,2.6),c:'cai',s:.85,z:.95,k:5,g},{d:HLM.circ(cx,cy-20,3),c:'mei',s:.9,z:1,k:5,g},words('不离不弃',cx,cy-1,1.62,1,'ink',g,.6),
 {d:[-16,-8,0,8,16].map(x=>`M${cx+x} ${cy+(Math.abs(x)>10?20:26)}V${cy+38}`).join(''),w:1,c:'yan',s:.8,z:.3,k:3,g},{d:HLM.circ(...[-16,-8,0,8,16].flatMap(x=>[cx+x,cy+40,2.3])),c:'cheng',s:.95,z:.4,k:4,g}]};
const PIC=[
/* 金锁和玉，挂在一根红绳上 */
()=>{const gj=[5,...W2(41,14),.045],gl=[5,...W2(119,14),-.045];const q=(n,a)=>a.map(o=>({...o,q:n}));return[...q(2,[
 {d:'M4 4C20 16 32 18 41 14C60 4 100 4 119 14C128 18 140 16 156 4',w:2.4,c:'mei',s:.8,z:0,k:3},{d:'M80 7C70 -2 66 12 80 9C94 12 90 -2 80 7ZM80 9C76 18 72 22 70 30M80 9C84 18 88 22 90 30',w:2.4,c:'mei',s:.9,z:.4,k:3}]),...q(0,[
 {d:'M41 14V43',w:1.800,c:'mei',s:.8,z:.2,k:4,g:gj},...jade(41,73,gj),{d:'M41 102V108M35 108V130M38 108V134M41 108V136M44 108V134M47 108V130',w:1.600,c:'mei',s:.8,z:.2,k:2.600,g:gj}]),...q(1,[
 {d:'M119 14C108 24 100 30 100 40M119 14C130 24 138 30 138 40',w:1.300,c:'yan',s:.85,z:.2,k:4,g:gl},{d:HLM.circ(110,22,2,103.500,30,2,128,22,2,134.500,30,2),c:'yu',s:.95,z:.4,k:5,g:gl},...lock(119,70,gl)])]},
/* 木石 */
stage=>{const q=seeded(41),r=(a,b)=>a+(b-a)*q(),B=[];for(let i=0;i<13;i++){const d=i%2?1:-1,m=i/12,x=96+d*r(0,3),l=r(50,74)*(1-.3*m),dx=d*(5+m*46);B.push([x,128,x+dx*.2,128-l*.9,x+dx*.7,128-l*1.15,x+dx,128-l*.55+m*14,r(2.200,3.800),r(-.5,1.2)])}
 const S=[[90,30],[102,22],[113,38]],be=[];S.forEach(([x,y])=>{for(let j=0;j<6;j++)be.push([x+(j%2?3.800:-3.800)*(1-j*.06)-(x-97)*j*.045,y+4+j*7.500])});
 const G=(n,o)=>({...o,q:n}),rest=stage?[...lock(119,70,[5,...W2(119,14),-.02]).map(o=>G(1,o)),G(2,{n:900,f:()=>{const x=rr(-8,8.500);return[gs()*9+.500,-6+gs()*.5,gs()*3,'mei',.6+R()*.3]}})]:null;
 const all=[
 {q:0,n:12500,f:()=>{const a=R()*2*PI,z=Math.pow(R(),1.050),big=R()<.72,c=Math.sqrt(1-z*z*.985),n=1+.13*Math.sin(a*3+z*4)+.09*Math.sin(a*7-z*9),sx=big?3.400:1.900,sy=big?8.600:3.200,ox=big?-3.900:-.6;const top=z>.75||(R()<.2&&Math.cos(a)<0);return[ox+Math.cos(a)*c*n*sx*(1-.2*z)+z*.7,-5.900+z*sy*(1+(n-1)*.3*(1-z*z)),Math.sin(a)*c*n*1.900+(big?-.4:1.200),top&&R()<.6?'moss':'yan2',.42+.4*z-.25*Math.cos(a)*c+.12*Math.sin(z*22+a*2)+R()*.1]}},
 {q:1,n:11500,f:()=>{const b=B[R()*13|0],t=Math.pow(R(),.88),u=1-t,x=u*u*u*b[0]+3*u*u*t*b[2]+3*u*t*t*b[4]+t*t*t*b[6],y=u*u*u*b[1]+3*u*u*t*b[3]+3*u*t*t*b[5]+t*t*t*b[7],v=rr(-1,1),w=b[8]*Math.pow(Math.sin(PI*Math.min(1,.1+t*.9)),.7),[X,Y]=W2(x+v*w*.8,y+v*w*.5);return[X,Y,b[9]+v*v*.2+gs()*.05,Math.abs(v)<.18?'leaf2':'leaf',.4+.35*(v+1)/2+t*.25,1,.07,-5.800,b[9]*3]}},
 {q:1,d:S.map(([x,y])=>`M96 128C${96+(x-96)*.2} 90 ${x} 70 ${x} ${y}`).join(''),w:1.400,c:'leaf2',s:.7,z:1.200,k:3,g:[1,.07,-5.800,1]},
 {q:2,d:HLM.circ(...be.flatMap(b=>[...b,3.100])),c:'mei',s:(X,Y)=>.9-((X*7+Y*3)%5)*.05,z:1.600,k:1.500,t:.4,g:[1,.07,-5.800,1]},
 {q:2,n:3600,f:()=>{const a=R()*2*PI,d=Math.sqrt(R());return[Math.cos(a)*d*8.200,-5.900-Math.sin(a)*d*.9,Math.sin(a)*d*2.600,R()<.3?'moss':'cao2',.5+R()*.35]}},
 {q:1,n:1500,f:()=>{const a=R()*2*PI,d=Math.sqrt(R());return[1.600+Math.cos(a)*d*3.200,-5.750-Math.sin(a)*d*.4+(1-d)*.25,Math.sin(a)*d*1.400,R()<.6?'cheng':'yan',.5+R()*.35]}}];return stage?[all[0],...rest]:all},
/* 山中高士晶莹雪，世外仙姝寂寞林 */
()=>{const T=[[96,124,7,52],[109,128,19,64],[122,122,31,50],[136,129,53,62],[150,124,67,46]].map(([x,y,s,l])=>HLM.tree(x,y,s,{l,w:3.600,a:.02}));
 const F=(d,s)=>({d,c:s>.6?'foam':'bing',s:(X,Y)=>s-(Y-20)*.0016,z:.1,k:1.100});return[
 F('M0 128L10 84L22 70L30 100L20 129Z',.62),F('M22 70L42 22L46 62L30 100Z',.97),F('M30 100L46 62L56 88L48 129L20 129Z',.7),F('M42 22L54 40L62 70L56 88L46 62Z',.5),F('M62 70L70 56L82 92L74 129L48 129L56 88Z',.88),F('M70 56L78 74L92 129L74 129L82 92Z',.42),F('M54 40L64 56L62 70Z',.8),
 ...T.map((t,i)=>({n:3000,f:t.f('kumu',.42+i*.05,-.6+i*.4)})),
 {n:5200,f:()=>{const x=rr(-1,1),y=R();return[x*8.300,-5.500+.35*Math.sin(x*7)+gs()*.12-y*.9,y*2.400,'foam',.65+.25*(1-y)]}},
 {n:2400,f:()=>[rr(-8.300,8.300),7.200,rr(-1.500,3),'foam',.95,6,-13,.045,1]}]},
/* 雪地上，锁和玉隔着一片红 */
()=>[...jade(36,96,[0,0,0,0]),{d:'M36 68C40 54 58 58 62 68C66 78 72 84 70 92',w:1.800,c:'mei',s:.7,z:.3,k:3},...lock(124,92,[0,0,0,0]).slice(0,5),{d:'M106 74C98 66 96 78 92 84M142 74C150 64 154 76 158 80',w:1.300,c:'yan',s:.8,z:.3,k:4},
 {n:15000,f:()=>{const x=gs()*.66+rr(-.45,.45),y=Math.pow(R(),1.9),X=x*11;const h=.5*Math.exp(-((X+4.400)**2)/3.500)+.6*Math.exp(-((X-4.400)**2)/5);return[X,-4.1+h*(1-y)+.16*Math.sin(X*1.300)+gs()*.1-y*2.100,.9+y*2.600,'foam',.64+.3*(1-y)+.07*Math.sin(X*2+y*9)]}},
 {n:3000,f:()=>[rr(-8.500,8.500),7.500,rr(-1.500,3),'foam',.95,6,-12.500,.045,1]}]];
const SHARE=[.42,.4,.18],OFF=v=>v.port?[0,-v.VH*(v.tall?.06:.02),0,Math.min(v.VW*.98/16,v.VH*.6/14)]:[v.VW*.06,.6,0,Math.min(v.VW*.64/16,v.VH*.8/14)];
const GOLD=PIC.map((p,i)=>E.picture(i===1?()=>p(0):p,{amb:i?'snow':'petal',off:OFF,...(i<2?{share:SHARE}:{})})),HALF=E.picture(()=>PIC[1](1),{amb:'petal',off:OFF,share:SHARE});
const G0=['#fff0e4','#f3c2b0','#ffd489','#8d1a20'],G1=['#e9f0f2','#a9bdc6','#ff9d92','#26404c'];
HLM.acts.push({id:'gold',name:'金玉',theme:G0,themes:[G0,G1,G1,G1],steps:4,touch:1,hint:(v,k)=>k<3&&[OFF(v)[0],OFF(v)[1]-(k?3:1)*OFF(v)[3],0],auto:[9500,15000,12000],
 bg:'<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#8d1a20"/><circle cx="896" cy="420" r="410" fill="#9c222a"/><circle cx="896" cy="420" r="388" fill="none" stroke="#c98a4a" stroke-width="3" opacity=".6"/><g class="cold"><linearGradient id="s9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b303b"/><stop offset="1" stop-color="#4a6672"/></linearGradient><rect width="1600" height="900" fill="url(#s9)"/><circle cx="1010" cy="300" r="190" fill="#3a5765"/></g></svg>',
 say:['<p class="col l">都道是<br>金玉良姻，</p>','<p class="col l">俺只念<br>木石前盟。</p>','<p class="col l">空对着，<br>山中高士晶莹雪；</p><p class="col l two">终不忘，<br>世外仙姝寂寞林。</p>','<p class="col l">纵然是<br>齐眉举案，<br>到底意难平。</p>'],
 note:'<p>第五回《红楼梦曲·终身误》。宝钗有金锁，宝玉有玉，两件东西上的字正好是一对，人人都说这是“金玉良姻”。可宝玉记着的，是石头和草的旧约。</p><p>“雪”是薛，“林”是黛玉。第三十六回，宝玉在梦里喊：“什么是金玉姻缘，我偏说是木石姻缘！”坐在旁边的正是宝钗。</p>',
 red:{say:'若说有奇缘，<br>如何心事终虚化？',src:'第五回《枉凝眉》',pos(t,v){const k=HLM.act.k,o=GOLD[k].off(v),p=[[0,-.6],[1.7,4.9],[1.100,-4.600],[0,-4.300]][k];return[o[0]+p[0]*o[3],o[1]+p[1]*o[3]+Math.sin(t)*.06,3.200]}},
 enter(o){E.wind=[.6,1.8];E.to(GOLD[o.k||0],{dur:3.2,sw:.8})},
 step(k){HLM.sound.pluck([4,2,1,0][k]);if(k===1)E.to(HALF,{dur:3.600,sw:.03,done:()=>{if(HLM.act.id==='gold'&&HLM.act.k===1){HLM.sound.pluck(3,.6);E.to(GOLD[1],{dur:5,sw:.12})}}});else E.to(GOLD[k],{dur:3.800,sw:.25})},
 tap(){HLM.more()}});
}
