/* 正册·散：抄检、楼塌、归石 */
{
const E=HLM.engine,{pose,rr,gs,R,U,seeded}=E,PI=Math.PI,I0=E.NA+1,TH=THREE,clamp=E.clamp;
const{Build,cloth,LAMP,G0,Q,mix,ss,wall,cirH,gable,lou,ting,lan,limbs,wood,crown,shrub,stone,plantain,bambooAt,stalks,bambooM,grid,tint}=HLM.kit;
const prevAfter=E.after,after=[];E.after=dt=>{prevAfter&&prevAfter(dt);after.forEach(f=>f(dt))};

/* ---- 第十幕 抄检：满园的灯，一队灯笼走到哪里，哪里就灭 ---- */
/* 从左到右照第七十四回的次序；蘅芜苑没有抄，它的灯最后自己灭 */
const NAMES=['怡红院','潇湘馆','秋爽斋','稻香村','暖香坞','紫菱洲','蘅芜苑'];
const INK={wa2:'#4f8590',wa:'#3c6468',zhu:'#cf2430',deng:'#ffd98a',cheng:'#ffb52e',bao1:'#d5202f',shi:'#dfe0e6',zhu2:'#5faa63',leaf:'#3f8f63',fen:'#ff8ba0',paper:'#fff0e8',cao:'#dcb976',yan:'#e9b04a',rock2:'#828b9a',mu:'#8a6a5c',cai:'#2d8a86',bing:'#bfe0f3',foam:'#f8fbfd'},LIT={deng:1,cheng:1,bing:1,foam:1,bao1:.55};
/* 画一处景：x 向右、y 向上，一处宽 1。P(名) 换颜色，三遍画同一张：颜色、灯 */
const scene=(c,P,small)=>{const q=seeded(4711),A=2*PI;q();
 const box=(x,y,w,h,k)=>{P(k);c.fillRect(x-w/2,y,w,h)},dot=(x,y,r,k,e=1)=>{P(k);c.beginPath();c.ellipse(x,y,r,r*e,0,0,A);c.fill()},line=(a,b,w,k)=>{P(k);c.lineWidth=w;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()};
 const lamp=(x,y,r=.013)=>{line([x,y+r*3],[x,y],.003,'mu');dot(x,y,r,'bao1',1.150);dot(x,y,r*.62,'cheng',1.250)};
 /* 屋顶：檐角翘起，瓦垄一道道，檐下一溜灯笼 */
 const roof=(x,y,w,h,o={})=>{const e=w/2,rd=(o.rd??.5)*e,up=o.up??.035;P(o.c||'wa2');c.beginPath();c.moveTo(x-rd,y+h);c.quadraticCurveTo(x-e*.72,y+h*.25,x-e-.02,y+up);c.lineTo(x-e+.03,y-.012);c.quadraticCurveTo(x,y-.022,x+e-.03,y-.012);c.lineTo(x+e+.02,y+up);c.quadraticCurveTo(x+e*.72,y+h*.25,x+rd,y+h);c.closePath();c.fill();
  if(!o.c)for(let i=1,n=Math.round(w/.028);i<n;i++){const u=i/n*2-1;line([x+u*e*.97,y+.002+Math.abs(u)**5*up],[x+u*rd,y+h],.005,'wa')}line([x-rd-.012,y+h],[x+rd+.012,y+h],.017,o.c?'mu':'wa');if(!o.c)for(const d of[1,-1])line([x+d*rd,y+h],[x+d*(rd+.018),y+h+.028],.013,'wa');
  line([x-e+.035,y-.014],[x+e-.035,y-.014],.011,'yan');if(o.n)for(let i=0;i<o.n;i++)lamp(x-e*.86+i*1.720*e/(o.n-1),y-.052,o.r||.0125)};
 /* 正屋：台基、红柱、一格格亮着的窗 */
 const hall=(x,y,w,h,o={})=>{const n=o.n||5;box(x,y,w+.05,.025,'shi');const z=y+.025;box(x,z,w,h,o.wall||'mu');for(let i=0;i<n;i++){const a=x-w/2+(i+.5)*w/n,ww=w/n*.76;box(a,z+.012,ww,h*.8,'deng');for(let j=1;j<4;j++)line([a-ww/2+ww*j/4,z+.012],[a-ww/2+ww*j/4,z+h*.812],.0032,'mu');for(const t of[.25,.5])line([a-ww/2,z+h*t],[a+ww/2,z+h*t],.0032,'mu')}for(let i=0;i<=n;i++)line([x-w/2+i*w/n,z],[x-w/2+i*w/n,z+h],.012,o.col||'zhu');line([x-w/2,z+h-.008],[x+w/2,z+h-.008],.016,o.beam||'cai');roof(x,z+h,w+.13,o.rh||h*.9,{n:o.l??Math.round(w/.075),...o.roof})};
 const ting=(x,y,w,h,o={})=>{box(x,y,w+.02,.018,'shi');for(const u of[-.46,-.17,.17,.46])line([x+u*w,y],[x+u*w,y+h],.010,'zhu');line([x-w/2,y+.05],[x+w/2,y+.05],.007,'zhu');line([x-w/2,y+h-.012],[x+w/2,y+h-.012],.02,'cai');roof(x,y+h,w+.11,h*.85,{rd:.06,n:5,up:.045,...o});dot(x,y+h*1.850,.014,'yan',1.500);lamp(x,y+h*.6,.02)};
 /* 花树：绸绫剪的花粘在枝上，每株挂几盏灯 */
 const tree=(x,y,h,k,o={})=>{const B=[];(function go(X,Y,a,l,w,n){const E=[X+Math.sin(a)*l,Y+Math.cos(a)*l];line([X,Y],E,w,'mu');if(n<2)B.push(E);if(n)for(const d of[-1,1])if(q()<.94)go(...E,a+d*(.3+q()*.45),l*(.66+q()*.16),w*.62,n-1)})(x,y,(o.a||0),h*.36,.018,4);for(const b of B)for(let i=0;i<9;i++){const a=q()*A,d=Math.sqrt(q())*h*.13;dot(b[0]+Math.cos(a)*d,b[1]+Math.sin(a)*d*.8,.006+q()*.009,q()<.3?'paper':k,.8)}for(let i=0;i<(o.n??6);i++){const b=B[q()*B.length|0];lamp(b[0],b[1]-.03,.011)}};
 const bamboo=(x0,x1,y,h,n)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,(i+q())/n),H=h*(.7+.4*q()),b=(q()-.5)*.12;P('zhu2');c.lineWidth=.007;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x,y+H*.6,x+b,y+H);c.stroke();for(let j=0;j<17;j++){const t=.3+.7*q(),X=x+b*t*t,Y=y+H*t,a=(q()<.5?-1:1)*(1+q()*.9);line([X,Y],[X+Math.sin(a)*.055,Y+Math.cos(a)*.03-.02],.0065,q()<.5?'leaf':'zhu2')}if(i%3===1)lamp(x,y+H*(.35+.3*q()),.011)}};
 const rail=(x0,x1,y,o={})=>{line([x0,y+.036],[x1,y+.036],.007,'shi');line([x0,y+.018],[x1,y+.018],.004,'shi');for(let i=0,n=Math.round((x1-x0)/.05);i<=n;i++){const x=mix(x0,x1,i/n);box(x,y,.010,.045,'shi');if(i%2===0)dot(x,y+.058,.0095,['bing','deng','foam','cheng'][(i/2)%4],1.150)}};
 const far=(x,y,w,h,n,s)=>{for(let i=0;i<n;i++){const W=w*(1-i*.17),Y=y+i*h;box(x,Y,W,h*.62,'mu');for(let j=0,m=Math.round(W/.042);j<m;j++)box(x-W/2+(j+.5)*W/m,Y+h*.1,W/m*.6,h*.42,'deng');line([x-W/2,Y+h*.08],[x+W/2,Y+h*.08],.007,'zhu');roof(x,Y+h*.62,W+.09,h*(i===n-1?.7:.36),{rd:i===n-1?.05:.8,n:Math.round(W/.06),r:.009})}dot(x,y+n*h+h*.36,.012,'yan',2)};
 /* 远处：大观楼和两翼的飞阁，先画 */
 far(3.050,.2,.62,.19,5);far(2.180,.22,.34,.14,3);far(4.050,.22,.34,.14,3);far(.960,.2,.26,.13,3);far(5.560,.2,.26,.13,3);
 for(let i=0;i<30;i++){const x=q()*7;if(Math.abs(x-3.050)<.3)continue;for(let j=0;j<18;j++)dot(x+(q()-.5)*.26,.1+q()*.2+.05*Math.sin(i),.011+q()*.014,q()<.6?'leaf':'fen',.8);if(i%2)lamp(x+(q()-.5)*.1,.2+q()*.08,.010)}
 const y=.075;
 /* 怡红院 */tree(.1,y,.5,'fen',{a:-.06});hall(.5,y,.56,.17,{l:9});hall(.5,y+.29,.32,.1,{n:3,l:5});tree(.9,y,.56,'fen',{a:.05,n:8});
 /* 潇湘馆 */hall(1.560,y,.36,.13,{n:3,col:'mu',beam:'leaf'});bamboo(1.080,1.400,y,.72,15);bamboo(1.760,1.960,y,.66,9);
 /* 秋爽斋 */hall(2.520,y,.5,.18,{n:5,col:'mu'});tree(2.120,y,.62,'yan',{n:7});tree(2.900,y,.54,'yan',{a:-.1});
 /* 稻香村：茅屋、酒幌、杏花 */for(const[x,w]of[[3.300,.34],[3.700,.26]]){box(x,y,w,.13,'cao');for(const u of[-.25,.25]){box(x+u*w,y+.03,w*.24,.07,'deng');line([x+u*w,y+.03],[x+u*w,y+.1],.004,'mu')}roof(x,y+.13,w+.12,.17,{c:'cao',rd:.6,up:0,n:4});}tree(3.060,y,.4,'fen');tree(3.500,y,.36,'paper');tree(3.930,y,.44,'fen');line([3.500,y],[3.500,y+.56],.007,'mu');box(3.542,y+.38,.07,.17,'bao1');box(3.542,y+.42,.018,.09,'deng');
 /* 暖香坞：临水暖阁，两头游廊 */hall(4.480,y,.32,.15,{n:3});for(const d of[1,-1]){box(4.480+d*.34,y,.32,.018,'shi');for(let i=0;i<5;i++)line([4.480+d*(.2+i*.073),y],[4.480+d*(.2+i*.073),y+.12],.009,'zhu');line([4.480+d*.19,y+.112],[4.480+d*.5,y+.112],.016,'cai');roof(4.480+d*.350,y+.12,.38,.075,{rd:.92,up:.01,n:7,r:.011})}tree(4.920,y,.5,'fen',{a:.08});
 /* 紫菱洲：水边亭子，一道虹桥 */ting(5.300,y,.24,.2);{P('shi');c.lineWidth=.03;c.beginPath();c.moveTo(5.420,y);c.quadraticCurveTo(5.660,y+.26,5.900,y);c.stroke();for(let i=0;i<=14;i++){const u=i/14,X=mix(5.420,5.900,u),Y=y+.52*u*(1-u)+.014;box(X,Y,.008,.04,'shi');dot(X,Y+.053,.0105,['bing','deng','foam','cheng'][i%4],1.150)}}tree(5.140,y,.42,'leaf',{n:8,a:-.1});
 /* 蘅芜苑：石头遮着的清冷房子 */hall(6.520,y,.44,.15,{col:'mu',beam:'leaf',l:6});for(const[x,h,w]of[[6.180,.44,.085],[6.260,.27,.075],[6.860,.34,.085],[6.940,.2,.06]]){P('rock2');c.beginPath();for(let i=0;i<=26;i++){const t=i/26*PI,u=Math.cos(t),r=1+.22*Math.sin(i*1.9+x*9)+.12*Math.sin(i*3.7);c.lineTo(x+u*w*r,y+Math.pow(Math.sin(t),.6)*h*(.88+.12*r))}c.fill();for(let i=0;i<9;i++)dot(x+(q()-.5)*w*1.4,y+h*(.3+q()*.6),.012+q()*.012,q()<.6?'leaf':'zhu2',.8)}
 /* 岸：石栏上一盏盏风灯 */box(3.500,-.01,7.600,.095,'rock2');P('mu');for(let i=0;i<150;i++)dot(q()*7,q()*.05,.006+q()*.012,'mu',.5);rail(-.2,7.200,y-.018)};
/* 三张纹理：颜色一张，灯光与两层光晕合成一张 */
const plates=()=>{const W=E.small?2048:3072,X=7.4,Y=1.500,H=Math.round(W*Y/X),mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e},draw=f=>{const e=mk(W,H),c=e.getContext('2d',{willReadFrequently:true});f(e,c);c.setTransform(W/X,0,0,-H/Y,.2*W/X,H*(1-.02/Y));c.lineCap='round';return[e,c]};
 const[a,ca]=draw(()=>{});scene(ca,k=>{ca.fillStyle=ca.strokeStyle=INK[k]});
 const[l,cl]=draw((e,c)=>{c.fillStyle='#000';c.fillRect(0,0,W,H)});scene(cl,k=>{const v=Math.round(255*(LIT[k]||0));cl.fillStyle=cl.strokeStyle=`rgb(${v},${v},${v})`});
 /* 光晕：缩小再放大，几遍下来就糊开了 */const soft=n=>{let s=l;let w=W,h=H;for(let i=0;i<n;i++){w=Math.max(2,w>>1);h=Math.max(2,h>>1);const e=mk(w,h),c=e.getContext('2d');c.imageSmoothingEnabled=true;c.drawImage(s,0,0,w,h);s=e}for(let i=0;i<2;i++){const e=mk(w,h),c=e.getContext('2d');c.globalAlpha=.2;for(const[x,y]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){c.globalCompositeOperation='lighter';c.drawImage(s,x*1.500,y*1.500)}s=e}const e=mk(256,Math.round(256*H/W)*1),c=e.getContext('2d',{willReadFrequently:true});c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(s,0,0,e.width,e.height);return e};
 const tx=(e,m)=>{const t=new TH.CanvasTexture(e);t.generateMipmaps=!!m;t.minFilter=m?TH.LinearMipmapLinearFilter:TH.LinearFilter;t.wrapS=t.wrapT=TH.ClampToEdgeWrapping;t.anisotropy=4;return t};
 return{X,Y,W,H,data:ca.getImageData(0,0,W,H).data,C:tx(a),L:tx(l),G1:tx(soft(4)),G2:tx(soft(6))}};
let PL=null,cur=null;const plate=()=>PL||(PL=plates());
/* 一处占多宽、水面多高 */
const lay=v=>v.port?{sp:v.VW*(v.tall?.62:.5),wl:-v.VH*.13,x0:0}:{sp:Math.max(v.VW*1.32/7,4),wl:-v.VH*.2,x0:0};
const NIGHT=pose({mode:9,fixed:true,amb:'mote',build(set,v){const P=plate(),{sp,wl}=lay(v),k2=Object.fromEntries(Object.entries(INK).map(([k,h])=>[parseInt(h.slice(1),16),k])),D=P.data,bag=[],tot=sp*7;
 /* 从画上取点：灯多取，墙瓦少取 */const wt={deng:3,cheng:7,bing:7,foam:7,bao1:5,fen:2.600,paper:2.600,yan:1.800,zhu:2,rock2:.35,mu:.5,shi:1,wa2:1.200,wa:1.500};const st=E.small?2:2;for(let y=0;y<P.H;y+=st)for(let x=0;x<P.W;x+=st){const j=(y*P.W+x)*4;if(D[j+3]<250)continue;const n=k2[D[j]<<16|D[j+1]<<8|D[j+2]];if(!n)continue;let w=wt[n]||1;for(;w>0;w--)if(w>=1||R()<w)bag.push(j/4)}
 let i=I0;const M=E.N-I0,n0=I0+Math.floor(M*.82);for(;i<n0;i++){const j=bag[R()*bag.length|0],x=(j%P.W)/P.W*P.X-.2,y=(1-Math.floor(j/P.W)/P.H)*P.Y-.02,n=k2[D[j*4]<<16|D[j*4+1]<<8|D[j*4+2]];if(x<-.12||x>7.120){set(i,0,-30,0,'lang3',.1,0,0);continue}const li=LIT[n]?1:0;set(i,x*sp+gs()*.02,wl+y*sp,rr(-.15,.25)+(li?.2:0),n,.42+R()*.5,y>.3||li?-1:-1,0,li,R())}
 /* 河灯：一朵一朵莲花 */const lot=E.small?60:96;for(let k=0;i<n0+M*.07;k++,i++){const c=k%lot,q=seeded(c*37+5);q();const x=q()*7*sp,d=Math.pow(q(),1.300),y=wl-.35-d*(v.port?7:4.300),z=d*2.500,s=(.14+.1*d)*1.150,a=R()*2*PI,u=R();if(u<.3)set(i,x+gs()*s*.3,y+s*.35+R()*s*.4,z+.05,'deng',.9,-1,1,1,c/lot);else set(i,x+Math.cos(a)*s,y+Math.abs(Math.sin(a*2.500))*s*.35,z+Math.sin(a)*s*.4,u<.7?'fen':'bloom',.55+R()*.35,-1,1,.4,c/lot)}
 /* 灯船两只 */const n2=n0+M*.115;for(;i<n2;i++){const b=R()<.5?0:1,X=(b?(v.port?4.600:4.700):(v.port?1.600:1.900))*sp,Y=wl-(b?1.500:2.300)*(v.port?1.150:1),S=(b?.8:1)*1.150,u=R();let x,y,n,li=0;if(u<.3){x=rr(-1.700,1.700);y=-.02+.1*x*x*.5+R()*(.24-.05*Math.abs(x));n='mu'}else if(u<.5){x=rr(-.85,.85);y=.98+.24*(1-Math.abs(x)/.95)*R()+.1*(x/.85)**2;n='wa2'}else if(u<.58){x=[-.75,-.25,.25,.75][R()*4|0]+gs()*.02;y=rr(.2,1);n='zhu'}else if(u<.78){x=rr(-.68,.68);y=rr(.3,.85);n='deng';li=1}else{const k=R()*7|0,a=R()*6.283,rd=Math.sqrt(R())*.1;x=-1.500+k*.5+Math.cos(a)*rd;y=(Math.abs(x)>1?.62:.84)+Math.sin(a)*rd;n=rd<.06?'cheng':'bao1';li=1}set(i,X+x*S,Y+y*S,1+R()*.2,n,.5+R()*.45,-1,2,li,b*2.400)}
 for(;i<n2+M*.02;i++){const x=R()*7*sp;set(i,x,wl+rr(.1,.8)*sp*.5,rr(-.2,1),'guang',.9,-1,3,1,R())}
 for(;i<E.N;i++)set(i,rr(-.2,7.200)*sp,0,rr(-1,5),['fen','bloom','paper','yan'][R()*4|0],.5+R()*.4,-1,4,0,R())}});
const SKY=()=>new TH.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{C:{value:null},L:{value:null},G1:{value:null},G2:{value:null},lm:U.uLm,sc:U.uSc,t:U.uT,o:{value:0},moon:{value:new TH.Vector4()},P:{value:new TH.Vector2()},calm:{value:E.calm?0:1},men:{value:new TH.Vector4()}},vertexShader:'varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*viewMatrix*vec4(p*1.0267,-.8,1.);}',
 fragmentShader:`precision highp float;varying vec2 p;uniform sampler2D C,L,G1,G2;uniform vec2 lm[7],P;uniform vec4 sc,moon,men;uniform float t,o,calm;
 float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float v(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
 float lp(float x){float q=x/sc.y,s=0.,w=0.;for(int i=0;i<7;i++){float d=abs(q-float(i)-.5),k=1.-smoothstep(.36,.64,d);if(i==0&&q<0.)k=1.;if(i==6&&q>7.)k=1.;s+=lm[i].x*k;w+=k;}return s/max(w,.001);}
 vec3 up(vec2 p,float lod){float x=p.x-sc.x,y=(p.y-sc.z)/sc.y;float l=lp(x);
  float e=clamp((p.y-sc.z)/12.,0.,1.);vec3 c=mix(vec3(.075,.125,.225),vec3(.02,.038,.085),pow(e,.7));
  vec2 m=p-moon.xy;float d=length(m);c+=vec3(.42,.5,.62)*exp(-d*.55)*.5*moon.w+vec3(.3,.4,.6)*exp(-d*.16)*.16;c=mix(c,vec3(.9,.94,.98)-.09*v(p*2.6),smoothstep(moon.z,moon.z-.06-lod*.3,d));
  {vec2 g=floor(p*3.1);float k=h(g);if(k>.965&&lod<.5){vec2 f=fract(p*3.1)-.5-(vec2(h(g+3.),h(g+7.))-.5)*.6;c+=vec3(.7,.8,1.)*smoothstep(.09,.0,length(f))*(.4+.4*sin(t*(1.+k)+k*90.))*e*(1.-.5*l);}}
  for(int i=0;i<2;i++){float k=float(i),hh=(.62-k*.22)+.16*sin(p.x*.17+k*2.+1.)+.09*sin(p.x*.43+k*5.);float q=(p.y-sc.z)/4.2;c=mix(c,vec3(.055,.095,.17)*(1.15-.3*k)+vec3(.12,.06,.02)*l*(1.-q),smoothstep(hh+.01+lod*.05,hh-.01-lod*.05,q));}
  vec2 uv=vec2((x/sc.y+.2)/P.x,(y+.02)/P.y);if(uv.y<1.&&uv.x>0.&&uv.x<1.){vec4 a=texture2D(C,uv,lod*2.);float L0=texture2D(L,uv,lod*2.).r,g1=texture2D(G1,uv).r,g2=texture2D(G2,uv).r;float fade=smoothstep(1.,.85,uv.y);
   vec3 b=a.rgb/max(a.a,.01),s=dot(b,vec3(.3,.5,.2))*vec3(.13,.19,.31)+vec3(.02,.035,.065);s+=vec3(.06,.08,.1)*exp(-d*.2);s+=b*l*(.16+1.5*g1+.7*g2);c=mix(c,s,a.a);
   float sm=.75+.5*v(vec2(p.x*.5-t*.06*calm,p.y*.8-t*.12*calm));c+=L0*l*vec3(.95,.66,.3)*.8;c+=(pow(g1,.85)*vec3(1.,.6,.24)*.8+pow(g2,.8)*vec3(1.,.42,.17)*1.1*sm)*l*fade;}
  float md=length((p-men.xy)*vec2(.55,1.));c+=vec3(1.,.55,.2)*men.z*exp(-md*1.5)*.55;
  return c;}
 void main(){vec3 c;float d=sc.z-p.y;if(d<0.)c=up(p,0.);else{
  float w=(v(vec2(p.x*.9,p.y*5.-t*.5*calm))-.5)*.9+(v(vec2(p.x*2.6+t*.2*calm,p.y*12.+t*.7*calm))-.5)*.5+.25*sin(p.y*9.+p.x*.6+t*calm);float a=w*(.05+.085*d);vec2 q=vec2(p.x+a,sc.z+d*(1.02+.03*d)+w*.05*d);
  c=up(q,.3)*.4+up(q+vec2(a*.5,.1+.16*d),1.)*.32+up(q+vec2(-a*.4,-.05-.09*d),1.)*.26;c*=mix(.9,.62,clamp(d/7.,0.,1.));c+=vec3(.012,.026,.045);
  /* 月亮在水里碎成一道 */float mx=abs(p.x-moon.x+w*.6);c+=vec3(.7,.8,.95)*smoothstep(.55,.95,v(vec2(p.x*1.6,p.y*9.-t*.8*calm)))*exp(-mx*mx*(.5/(.25+.1*d)))*(.1+.5*moon.w);
  c+=vec3(.2,.12,.05)*smoothstep(.05,.0,d)*lp(p.x-sc.x);}
  gl_FragColor=vec4(c,o);}`});
/* 提灯的人：一片剪影 */
const manTex=()=>{const e=document.createElement('canvas');e.width=96;e.height=160;const c=e.getContext('2d');c.fillStyle='#060a14';c.beginPath();c.moveTo(22,158);c.quadraticCurveTo(24,96,30,62);c.quadraticCurveTo(34,46,42,46);c.quadraticCurveTo(52,48,54,66);c.lineTo(76,72);c.lineTo(75,79);c.lineTo(54,80);c.quadraticCurveTo(58,120,64,158);c.fill();c.beginPath();c.ellipse(43,34,10,12,0,0,7);c.fill();c.beginPath();c.ellipse(39,20,7,7,0,0,7);c.fill();c.strokeStyle='#060a14';c.lineWidth=2.500;c.beginPath();c.moveTo(74,74);c.lineTo(86,64);c.lineTo(86,84);c.stroke();const g=c.createRadialGradient(86,98,1,86,98,13);g.addColorStop(0,'#fff3c8');g.addColorStop(.55,'#ffb650');g.addColorStop(1,'#d8621c');c.fillStyle=g;c.beginPath();c.ellipse(86,98,9,13,0,0,7);c.fill();return new TH.CanvasTexture(e)};
const glowTex=()=>{const e=document.createElement('canvas');e.width=e.height=128;const c=e.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,190,100,.95)');g.addColorStop(.18,'rgba(255,160,70,.5)');g.addColorStop(.5,'rgba(255,120,40,.13)');g.addColorStop(1,'rgba(255,100,30,0)');c.fillStyle=g;c.fillRect(0,0,128,128);return new TH.CanvasTexture(e)};
let NG=null;const night=()=>{if(NG)return NG;const P=plate(),g=new TH.Group,m=SKY(),q=new TH.Mesh(new TH.PlaneGeometry(1,1),m);for(const k of['C','L','G1','G2'])m.uniforms[k].value=P[k];m.uniforms.P.value.set(P.X,P.Y);q.frustumCulled=false;q.renderOrder=-5;g.add(q);
 const pm=(t,o)=>new TH.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,...o}),mt=pm(manTex()),gt=pm(glowTex(),{blending:TH.AdditiveBlending}),mr=pm(mt.map,{side:TH.DoubleSide}),gr=pm(gt.map,{blending:TH.AdditiveBlending}),pg=new TH.PlaneGeometry(1,1);
 const men=Array.from({length:7},()=>{const o=new TH.Group,a=new TH.Mesh(pg,mt),b=new TH.Mesh(pg,gt),c=new TH.Mesh(pg,mr),d=new TH.Mesh(pg,gr);a.scale.set(.6,1,1);a.position.set(0,.5,.4);b.scale.set(1.700,1.700,1);b.position.set(.24,.4,.45);c.scale.set(.6,-1,1);c.position.set(0,-.55,.4);d.scale.set(.8,2,1);d.position.set(.24,-.8,.45);[a,b,c,d].forEach((x,i)=>{x.renderOrder=6+i});o.add(a,b,c,d);g.add(o);return o});
 /* 寒塘渡鹤影 */const cr=new TH.Group,ink=new TH.MeshBasicMaterial({color:0xcbd7ea,transparent:true,opacity:0,side:TH.DoubleSide,fog:false,depthWrite:false}),dk=ink.clone(),ink2=ink.clone(),dk2=ink.clone();dk.color.set(0x5d6f8e);const sh=(f,m)=>{const s=new TH.Shape;f(s);return new TH.Mesh(new TH.ShapeGeometry(s,14),m)};
 const body=sh(s=>{s.moveTo(.62,.07);s.bezierCurveTo(.4,.2,-.1,.2,-.42,.06);s.lineTo(-.8,-.02);s.bezierCurveTo(-.4,-.1,.2,-.2,.62,.0)},ink),
  neck=sh(s=>{s.moveTo(.55,.08);s.bezierCurveTo(.95,.1,1.150,.1,1.420,.15);s.bezierCurveTo(1.470,.2,1.550,.19,1.580,.15);s.lineTo(1.880,.1);s.lineTo(1.580,.1);s.bezierCurveTo(1.300,.06,.95,.02,.55,-.02)},dk),leg=sh(s=>{s.moveTo(-.55,.02);s.lineTo(-1.650,-.06);s.lineTo(-1.780,-.03);s.lineTo(-1.650,-.09);s.lineTo(-.55,-.05)},dk),
  wing=()=>{const w=new TH.Group,a=sh(s=>{s.moveTo(.42,0);s.bezierCurveTo(.62,.5,.5,1.050,-.1,1.900);for(const[x,y]of[[-.24,1.620],[-.36,1.660],[-.38,1.360],[-.52,1.380],[-.48,1.080],[-.62,1.050],[-.52,.78]])s.lineTo(x,y);s.bezierCurveTo(-.48,.4,-.42,.2,-.38,0)},ink),b=sh(s=>{s.moveTo(-.5,.82);for(const[x,y]of[[-.72,.74],[-.58,.6],[-.76,.46],[-.6,.36],[-.74,.2],[-.5,.1]])s.lineTo(x,y);s.lineTo(-.36,.02);s.bezierCurveTo(-.36,.3,-.4,.5,-.5,.82)},dk);w.add(a,b);return w},w1=wing(),w2=wing();cr.add(w2,leg,neck,body,w1);cr.children.forEach((o,i)=>{o.renderOrder=9+i;o.traverse(q=>q.renderOrder=9+i)});const c2=cr.clone();c2.traverse(o=>{if(o.material)o.material=o.material===ink?ink2:dk2});g.add(cr,c2);
 g.visible=false;E.scene.add(g);return NG={g,q,m,mt,gt,mr,gr,men,cr,c2,ink,dk,ink2,dk2}};
const J={d:0,v:0,hold:0,i:0,on:Array(7).fill(1),lv:Array(7).fill(1),fa:Array(7).fill(0),t:0,o:0,men:1,end:0,dark:0,go:0,pan:0,fly:0};
const lit=()=>J.on.reduce((a,b)=>a+b,0);
const putOut=i=>{if(J.on[i]){J.on[i]=0;HLM.sound.pluck([5,4,3,2,1,0,0][6-lit()]||0,.5)}};
HLM.acts.push({id:'search',name:'抄检',theme:['#fdeed6','#b9a88f','#ffbf72','#0a1120'],themes:[['#fdeed6','#b9a88f','#ffbf72','#0a1120'],['#eee6dc','#a39c98','#ffbf72','#0a1120'],['#e4e8f0','#8f9bb0','#ffbf72','#0a1120'],['#dfe6f2','#8996ab','#ffbf72','#0a1120']],steps:4,wait:9,auto:[21000],hint:()=>J.o>=1&&HLM.act.k<1&&{px:[E.view.W*.5,E.view.H*(E.view.port?.72:.8)]},
 bg:'<svg viewBox="0 0 10 10" preserveAspectRatio="none"><rect width="10" height="10" fill="#0a1120"/></svg>',
 say:['<p class="col l">诸灯上下争辉，<br>真系玻璃世界，<br>珠宝乾坤。</p>','<p class="col l">可知这样<br>大族人家，<br>若从外头杀来，<br>一时是杀不死的，</p>','<p class="col l">必须先从家里<br>自杀自灭起来，</p>','<p class="col l">才能一败涂地！</p>'],
 note:'<p>同一座园子，两个夜晚。</p><p>先是第十七至十八回，元妃省亲的元宵夜：石栏上全是各色风灯，树上粘着绸绫剪的花，每一株挂几盏灯，“说不尽这太平气象，富贵风流”。</p><p>再是第七十四回，抄检大观园。王善保家的和凤姐夜里入园，先叫人把角门都上了锁，然后一处一处搜过去：怡红院、潇湘馆、探春那里，再到李纨、惜春、迎春房里。灯从左到右，就照这个次序灭。</p><p>后面几句是探春说的，说着流下泪来。</p><p>蘅芜苑没有抄，凤姐说：“薛大姑娘屋里，断乎检抄不得的。”可第二天，宝钗自己搬出去了。最右边那处的灯，是自己灭的。</p>',
 red:{say:'寒塘渡鹤影，<br>冷月葬诗魂。',src:'第七十六回，湘云、黛玉中秋夜联句',pos(t,v){const w=lay(v).wl;return[v.VW*(v.port?.02:.06)+Math.sin(t*.13)*v.VW*.05,w-(v.port?3.300:3)+Math.sin(t*.8)*.06,2.500]}},
 enter(o){E.wind=[.3,1.2];night();Object.assign(J,{d:-.7,v:0,hold:0,i:0,t:0,men:0,end:0,dark:0,go:0,w:0,fly:0,pan:0});J.on.fill(1);J.lv.fill(0);J.fa.fill(0);E.to(NIGHT,{dur:3.400,sw:.5});if(o.k)this.step(o.k)},
 step(k){if(k>0)J.go=1;if(k===3&&lit()&&!J.end){J.end=1;J.rush=.6}if(E.calm&&k>0)for(let i=0;i<7;i++)J.on[i]=k>2?0:k>1?(i>2?1:0):1},
 leave(){J.go=0},
 tap(x,y){if(HLM.act.k<1)return HLM.step(1);if(!lit())return;const i=Math.floor((x-U.uSc.value.x)/U.uSc.value.y),w=U.uSc.value.z;if(i>=0&&i<7&&J.on[i]&&y>w-3.500&&y<w+U.uSc.value.y*1.200){putOut(i);if(HLM.act.k===1)HLM.step(2)}}});
let pre=0;after.push(dt=>{if(!pre&&HLM.act.id==='gold'&&U.uF.value>=1&&!E.busy()){pre=1;setTimeout(night,900)}const on=HLM.act.id==='search'&&E.at(NIGHT),f=U.uF.value,ez=a=>E.calm?1:1-Math.exp(-dt*a);J.o=on?Math.min(1,J.o+(f>.3||J.o>0?dt*.8:0)):Math.max(0,J.o-dt*1.300);if(on&&E.calm)J.o=1;
 U.uAmb.value+=((on?0:HLM.act.id==='return'&&HLM.act.k<1?0:1)-U.uAmb.value)*ez(1.6);
 const vis=J.o>.01;if(!NG)return;NG.g.visible=vis;if(!vis&&!on)return;if(E.scene.fog){E.scene.fog.near=900;E.scene.fog.far=1000}
 const v=E.view,A=lay(v),T=U.uT.value,k=HLM.act.k,tot=A.sp*7,run=on&&f>=1&&!E.calm;
 if(run){J.t+=dt;if(J.go){J.men=Math.min(1,J.men+dt*.7);
  /* 走走停停：到门口站一会儿，灯灭了再走 */const tg=J.i<6?J.i+.5:8,left=tg-J.d,vt=J.hold>0?0:Math.min(.36,left*.9+.02);J.v+=(vt-J.v)*(1-Math.exp(-dt*(vt>J.v?1.100:4)));J.d+=J.v*dt;
  if(J.i<6&&left<.04&&J.hold<=0)J.hold=2;if(J.hold>0){J.hold-=dt;if(J.hold<1.100&&J.on[J.i]){putOut(J.i);if(k===1)HLM.step(2)}if(J.hold<=0)J.i++}
  if(J.d>7.700&&J.on[6]&&!J.end){J.w+=dt;if(J.w>2.500)putOut(6)}
  if(J.end){J.rush-=dt;if(J.rush<0){J.rush=.7;const i=J.on.indexOf(1);if(i>=0)putOut(i)}J.gone=1}
  if(!lit()){J.dark+=dt;if(J.dark>1.400&&k<3)HLM.step(3)}}}
 if(J.end||J.d>7.900)J.men=Math.max(0,J.men-dt*1.500);
 /* 竖屏装不下七处：先像看手卷一样从右往左展开，再跟着灯笼往右走 */
 const room=Math.max(0,tot-v.VW);let want=room?J.go?clamp((J.d*A.sp-v.VW*.42)/room,0,1):1-ss(1,19,J.t):.5;if(E.calm)want=k?0:.5;if(!J.t||E.calm)J.pan=want;else J.pan+=(want-J.pan)*ez(J.go?.9:2);U.uSc.value.set(room?-v.VW/2-room*J.pan:-tot/2,A.sp,A.wl,0);
 let sum=0;for(let i=0;i<7;i++){const a=J.on[i]?1:0;J.lv[i]+=((a?ss(.2+i*.12,1.200+i*.12,J.t+(E.calm?9:0)):0)-J.lv[i])*ez(a?2.400:1.700);J.fa[i]+=((a?0:1)-J.fa[i])*ez(a?3:.42);if(!a&&!E.calm)J.fa[i]=Math.min(1,J.fa[i]+dt*.03);sum+=J.lv[i];U.uLm.value[i].set(J.lv[i]*(1+(E.calm?0:.035*Math.sin(T*2.300+i*2)+.02*Math.sin(T*7+i))),J.fa[i])}
 const cold=1-sum/7,M=NG.m.uniforms;NG.q.scale.set(v.VW*1.500,v.VH*1.500,1);M.o.value=J.o;M.moon.value.set(v.port?v.VW*.24:v.VW*.2,v.port?v.VH*.29:v.VH*.33,v.port?.5:.66,.35+.65*cold);
 const S=A.sp*.17,lead=U.uSc.value.x+J.d*A.sp;M.men.value.set(lead-A.sp*.2,A.wl+.35,J.men*J.o,0);NG.men.forEach((o,i)=>{const w=J.d*A.sp-i*A.sp*.082;o.visible=J.men>.02;o.scale.set(S,S,1);o.position.set(U.uSc.value.x+w,A.wl+.02+Math.abs(Math.sin(T*3.400+i*1.3))*.03*Math.min(1,J.v*8),0)});NG.mt.opacity=J.men*J.o;NG.gt.opacity=J.men*J.o*(.9+.1*Math.sin(T*6));NG.mr.opacity=.35*J.men*J.o;NG.gr.opacity=.45*J.men*J.o;
 /* 全暗之后，一只鹤从水面上掠过 */if(run&&J.dark>4)J.fly+=dt/15;const fo=ss(0,.12,J.fly)*(1-ss(.86,1,J.fly))*J.o,fx=mix(v.VW*.56,-v.VW*.56,J.fly),fy=A.wl+(v.port?2.600:2.500)-1.300*Math.sin(PI*Math.min(1,J.fly))+.8*J.fly,fs=v.port?.82:1.150,fw=Math.sin(T*2.200);NG.cr.visible=NG.c2.visible=fo>.01;for(const[c,d]of[[NG.cr,1],[NG.c2,-1]]){c.position.set(fx,d>0?fy+fw*-.06:2*A.wl-fy,1);c.scale.set(-fs,fs*d,1);const a=c.children[4],b=c.children[0];a.scale.y=.28+.62*fw;a.rotation.z=.18*fw;b.scale.y=.5+.5*fw;b.rotation.z=-.22+.12*fw;b.position.x=.16}NG.ink.opacity=fo*.9;NG.dk.opacity=fo;NG.ink2.opacity=fo*.26;NG.dk2.opacity=fo*.2});

/* ---- 第十一幕 楼塌：朱楼倒下来，扬起的尘土落成雪 ---- */
const TOWER=HLM.TOWER,D={f:0,t:0,s:0,w:0};
HLM.acts.push({id:'fall',name:'楼塌',theme:['#f0e6d6','#a9b3ad','#ffbe6a','#122524'],themes:[['#f0e6d6','#a9b3ad','#ffbe6a','#122524'],['#eef0ee','#b9c3c6','#ffbe6a','#3f5058'],['#2c3a44','#5f707b','#a3202f','#e6edf2']],steps:3,touch:1,hint:(v,k)=>!k&&D.s>2&&[TOWER.off(v)[0],TOWER.off(v)[1],0],auto:[7500],
 bg:'<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070f14"/><stop offset=".7" stop-color="#12292b"/><stop offset="1" stop-color="#16352f"/></linearGradient><linearGradient id="t11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b8c6"/><stop offset=".55" stop-color="#dfe7ee"/><stop offset="1" stop-color="#eef3f7"/></linearGradient><linearGradient id="u11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3ebf2"/><stop offset="1" stop-color="#f8fafc"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s11)"/><path d="M0 770C200 730 380 760 560 735s300 30 520 8 340 10 520-20v177H0z" fill="#0b2022"/><g class="snowy"><rect width="1600" height="900" fill="url(#t11)"/><path d="M0 560c210-46 380-14 600-34s400-34 580-8 280 10 420-8v400H0z" fill="#d3dee8"/><path d="M0 622c240-40 420-6 700-28s560-20 900 6v300H0z" fill="url(#u11)"/></g></svg>',
 say:['<p class="col l">忽喇喇<br>似大厦倾，</p>','<p class="col l">昏惨惨<br>似灯将尽。</p>','<p class="col l s3">好一似<br>食尽鸟投林，</p><p class="col l two">落了片<br>白茫茫大地<br>真干净！</p>'],
 note:'<p>三句都在第五回《红楼梦曲》里，宝玉听了，一句也没往心里去。前两句出自写王熙凤的《聪明累》，最后一句是整套曲子的收尾《飞鸟各投林》。</p><p>楼还是第六幕那座朱楼，花瓣也还是那些花瓣。书里没有写楼真的倒下来，“大厦倾”是打比方。</p>',
 red:{say:'为官的，家业凋零；<br>富贵的，金银散尽。',src:'第五回《收尾·飞鸟各投林》',pos(t,v){const o=TOWER.off(v),e=ss(.35,.95,D.f);return[mix(o[0]+Math.sin(t*.4)*.3,(v.port?0:2.600),e),mix(o[1]+9.300*o[3],-4.900,e)+Math.sin(t*.8)*.15*(1-e),mix(3.200,2.600,e)]}},
 enter(o){E.wind=[.4,1.6];D.f=D.t=D.s=D.w=0;U.uFall.value=U.uTilt.value=0;U.uFire.value=0;U.uRx.value=.1;U.uRy.value=.62;for(let i=0;i<6;i++)U.uTi.value[i]=.3;E.to(TOWER,{dur:3.4,sw:.8});if(o.k)this.step(o.k)},
 step(k){if(k===1){HLM.sound.pluck(1);HLM.sound.crack()}if(k===2)HLM.sound.pluck(0);if(E.calm)D.f=k?1:0},
 leave(){this.off=1},
 tick(dt,t,ez){const k=HLM.act.k,ok=E.at(TOWER)&&U.uF.value>.6;
  /* 灯先一层一层暗下去，楼歪了，才倒 */
  D.s+=ok?dt:0;for(let i=0;i<5;i++){const w=!ok?.3:k?.2+.55*ss(.02,.4,D.f):.5+.5*Math.max(0,Math.sin(t*(1.700+i*.6)+i*2))*(D.s>2+i*.9?.35:1)-(D.s>2+i*.9?.28:0);U.uTi.value[i]+=(w-U.uTi.value[i])*ez(k?1.200:3)}U.uTi.value[5]+=((k?.6:.5)-U.uTi.value[5])*ez(2);
  const sn=E.calm?(k>1?1:0):k>1?1:.42*ss(.12,.6,D.f);D.w+=(sn-D.w)*(E.calm?1:ez(k>1?.7:2));if(!D.el||!D.el.isConnected)D.el=document.querySelector('.bg[data-id=fall] .snowy');if(D.el)D.el.style.opacity=D.w.toFixed(3);if(k===1&&D.f>.6)HLM.step(2);
  D.t+=((k?1:D.s>4.500?.16:0)-D.t)*ez(k?1.100:.6);if(k&&!E.calm&&ok&&D.t>.42)D.f=Math.min(1,D.f+dt/15*(D.f<.3?1.250:1));U.uTilt.value=D.t;U.uFall.value=D.f;U.uRy.value=.62+.02*Math.sin(t*.3)},
 tap(){HLM.more()}});
after.push(()=>{if(HLM.act.id==='tower'){U.uFall.value=U.uTilt.value=0}if(HLM.act.id!=='fall'&&(U.uFall.value||U.uTilt.value)&&!E.busy()&&!E.at(TOWER)){U.uFall.value=U.uTilt.value=0}});

/* ---- 第十二幕 归石：雪地上只剩那片红的，变回石头 ---- */
const snowY=(x,z)=>-5.1-.12*(z+4)+.42*Math.sin(x*.22+1)+.2*Math.sin(x*.61-z*.35);
const field=(set,i,v)=>{const z=mix(-17,9,Math.sqrt(R())),x=rr(-.55,.55)*Math.max(v.VW*1.150,12)*(30-z)/30;set(i,x,snowY(x,z)+R()*.12,z,'foam',.62+R()*.36)};
const SNOW=pose({mode:6,amb:'snow',build(set,v){for(let i=I0;i<E.N;i++)field(set,i,v)}});
/* 石头的形状：高经十二丈，方经二十四丈，看着敦实 */
const at=v=>v.port?[0,-1.900,-1,v.tall?.62:.78]:[2.600,-1.300,-1,1],n3=(x,y,z)=>Math.sin(x*2.1+1)*Math.sin(y*2.7+2)*Math.sin(z*2.3-1)+.5*Math.sin(x*5.3-2)*Math.sin(y*4.7+1)*Math.sin(z*5.9);
const rock=(X,Y,Z)=>{const fl=Z>0?1-Math.exp(-(((X+.07)/.24)**4)-((Y/.62)**6)):1,v=n3(X,Y,Z)*(.25+.75*fl),a=fl*(1-Math.abs(Math.sin(X*2.900+Z*2.200+Y*.9+1+v*2.400))),b=fl*(1-Math.abs(Math.sin(Z*4.300-X*2.700-Y*1.600+2+v*2)));return[1+.26*v-.17*a**4-.12*b**5,a,b,v]};
const STONE=pose({mode:6,amb:'snow',build(set,v){const o=at(v),S=o[3],P=[[5.200,4.700,3,0,0,0],[2.600,2.100,1.900,-4,-3,1.200],[2.100,1.500,1.600,4.300,-3.500,1.400]],inner=[0,3,4.100].map((n,i)=>i);
 /* 字：石上字迹分明 */const T=['石','头','记'].map(c=>E.glyph(c,false));let i=I0;
 for(;i<E.N;i++){const u=R();if(u<.2){field(set,i,v);continue}
  if(u<.26){const a=rr(-.35,PI+.35),d=R(),w=1.020+d*.42,x=o[0]+Math.cos(a)*6.400*w*S,z=o[2]+Math.sin(a)*3.300*w*S;set(i,x,snowY(x,z)+(1.150*(1-d)*(1-d)+.15)*S*(.75+.25*Math.sin(a*5))*Math.sqrt(R())+.05,z,'foam',.6+R()*.38);continue}
  if(u<.35){const g=T[R()*3|0],k=T.indexOf(g),[a,b]=g.pick(),x=-.35+a*1.500,y=1.900-k*1.650+b*1.500;const X=x/5.200,Y=y/4.700,z0=Math.sqrt(Math.max(.02,1-X*X-Y*Y)),[r]=rock(X,Y,z0);set(i,o[0]+x*S,o[1]+y*S,o[2]+(z0*3*r+.34)*S,'mo',.3+R()*.4);continue}
  const e=u<.84?P[0]:u<.93?P[1]:P[2];let X,Y,Z;do{const h=rr(-.72,1),a=R()*2*PI,m=Math.sqrt(1-h*h);X=Math.cos(a)*m;Y=h;Z=Math.sin(a)*m}while(Z<-.45);const[r,c1,c2,n]=rock(X,Y,Z),x=e[3]+X*e[0]*r*(1-.12*Y),y=e[4]+Y*e[1]*r,z=e[5]+Z*e[2]*r,wx=o[0]+x*S,wy=o[1]+y*S,wz=o[2]+z*S;if(wy<snowY(wx,wz)-.3){field(set,i,v);continue}
  const lit=.42+.3*Y-.24*X+.24*Z+.28*n-.4*c1**4-.32*c2**5+(R()-.5)*.14,cap=Y>.52+.2*Math.sin(X*6+Z*4)&&c1<.9;set(i,wx,wy,wz,cap?'foam':lit>.62?'yan2':lit>.3?'rock2':'rock',cap?.7+R()*.28:clamp(lit+.15,.03,.97))}}});
/* 中间的一步：那片红的，长到石头那么大 */
const BIG=pose({mode:6,amb:'snow',build(set,v){const o=at(v),S=o[3];for(let i=I0;i<E.N;i++){if(R()<.3){field(set,i,v);continue}
 let t,u;do{t=R();u=rr(-1,1)}while(t>.95-.1*Math.exp(-u*u*14)-.09*u*u||R()>.35+.65*Math.sin(PI*Math.pow(t,.75)));
 const w=3.500*Math.pow(Math.sin(PI*Math.min(1,.012+Math.pow(t,1.150)*.86)),.8),X=u*w,Y=-4.600+t*10.800,Z=u*u*1.700-1.500*Math.sin(t*PI)+t*t*1.300,vein=Math.abs(Math.sin(u*9+t*2.500*u))<.16?-.13:0,c=Math.cos(-.24),n=Math.sin(-.24);
 set(i,o[0]+(X*c-Y*n)*S,o[1]+(X*n+Y*c)*S,o[2]+(Z+1.500)*S+gs()*.05,'mei',.36+.42*t+.16*u*u+vein-.1*u+R()*.1)}}});
HLM.acts.push({id:'return',name:'归石',theme:['#2c3a44','#5f707b','#a3202f','#e6edf2'],steps:4,touch:1,hint:(v,k)=>k<3&&[at(v)[0],k?at(v)[1]:-4.900,0],auto:[4600,7600,9500],
 bg:'<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="url(#t11)"/><path d="M0 560c210-46 380-14 600-34s400-34 580-8 280 10 420-8v400H0z" fill="#d3dee8"/><path d="M0 622c240-40 420-6 700-28s560-20 900 6v300H0z" fill="url(#u11)"/></svg>',
 say:['','','<div class="low back"><p class="big">还是那一块</p><p class="num">补天用去 <b>36500</b>，余 <b>1</b></p></div>','<p class="col l">满纸<br>荒唐言，</p><p class="col l two">一把<br>辛酸泪！</p>'],
 note:'<p>第一回，不知过了几世几劫，空空道人从青埂峰下经过，看见“一大块石上字迹分明，编述历历”，从头一看，原来就是那块无材补天、幻形入世的石头，记着它自己的一段故事。这就是《石头记》。</p><p>一路跟着你的那片红花瓣，就是它。</p><p>“满纸荒唐言，一把辛酸泪”是第一回里题在书名后面的。书的结尾，后四十回是别人续的，这里没有用。</p>',
 red:{say:'都云作者痴，<br>谁解其中味！',src:'第一回，题在书名后面的绝句',pos(t,v){const o=at(v),k=HLM.act.k;return k>1?[o[0]-.35*o[3],o[1]-2.750*o[3],o[2]+3.700*o[3]]:k?[o[0]+.3*o[3],o[1]+.6*o[3]+Math.sin(t*.8)*.04,o[2]+2.600*o[3]]:[o[0],-4.900+Math.sin(t*.9)*.03,2.600]}},
 enter(o){E.wind=[.5,1.6];E.to([SNOW,BIG,STONE,STONE][o.k||0],{dur:3.600,sw:.25});HLM.mem.done=1;HLM.save()},
 step(k){HLM.sound.pluck([4,3,0,2][k]);if(k<3)E.to([SNOW,BIG,STONE][k],{dur:[4,6,5.500][k],sw:[.2,.35,.08][k]});else if(!E.at(STONE))E.to(STONE,{dur:3})},tap(){HLM.more()}});
}
