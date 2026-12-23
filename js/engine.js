/* 花瓣引擎：全场只有 36501 片。0 号是那片红的，1..NA 号在空中飘，其余拼画面。
   一幅画面叫 pose：每片一个 T(x,y,z,色类.明暗) 和一个 G(四个备用数)。换幕时从旧 pose 飞到新 pose。 */
const HLM={N:36501,NA:560,acts:[]};
{
const PI=Math.PI,N=HLM.N,NA=HLM.NA,R=Math.random;
const rr=(a,b)=>a+(b-a)*R(),gs=()=>(R()+R()+R()-1.5)/1.5,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seeded=q=>()=>(q=(q*16807)%2147483647)/2147483647;
/* 色类：名字 → 序号；前三类自由飘落 */
const C={},COL=[];
const color=(n,hex,size)=>{const v=parseInt(hex,16);C[n]=COL.length;COL.push([(v>>16)/255,(v>>8&255)/255,(v&255)/255,size])};
[['petal','ff9fae',.3],['snow','ffffff',.17],['mote','ffe7b0',.12],['red','ff1f2d',.62],
 ['paper','fff0e8',.24],['bark','4a0a12',.17],['bloom','ff9dab',.26],
 ['qing','1c7f8f',.36],['chi','cf3d2e',.36],['huang','f3c552',.36],['bai','fff6e4',.36],['xuan','2b3558',.36],
 ['lacq','35090e',.24],['gold','e3ab4a',.15],['seal','fbeccd',.22],['ink','2a1512',.17],['glow','ffe3a3',.2],['book','f3ead8',.15],
 ['leaf','3f8f63',.2],['leaf2','8cc58a',.17],['berry','d2152b',.17],['river','b3cbdc',.25],['foam','f8fbfd',.24],['rock','5d6474',.25],['moss','7f9a6d',.18],['drop','ffffff',.3],
 ['bao1','d5202f',.23],['bao2','f0b64a',.19],['jade','ffa268',.22],['dai1','f7fafc',.22],['dai2','c4e2cb',.21],['dai3','8fc3a2',.2],
 ['wa','3c6468',.21],['zhu','cf2430',.15],['shi','dfe0e6',.15],['yan','e9b04a',.16],['deng','ffd98a',.16],['cai','2d8a86',.14],
 ['mu','8a6a5c',.16],['kumu','b3a4b0',.15],['bing','bfe0f3',.21],['ni','6a4a38',.22],['lang','7c8396',.16],['hai','3b83b8',.23],['fen','ff8ba0',.21],['yu','dff5e6',.18],['mei','e5304c',.17],['zhu2','5faa63',.19],['cao','dcb976',.17],['zi','b79be0',.19],['cheng','ffb52e',.19],['yun','dfe6f8',.22],['hei','15101c',.16],['cao2','a5cf7e',.22],['cao3','cfe39a',.2],['wa2','4f8590',.2],['yan2','9aa3b8',.24],['shui','7fc0dc',.24],['cui','d3e6da',.2],['ou','cdb2d2',.19],['yan3','e8a9b6',.17],['guang','ffd873',.07],['mo','120e18',.075],['ya','fff8ea',.07],['lang2','3d4356',.16],['lang3','23263a',.16],['xue2','7d1420',.09],['rock2','828b9a',.24]
].forEach(a=>color(...a));

const VS=`
attribute vec4 aA,aB,aGA,aGB,aR;
uniform float uF,uT,uMA,uMB,uW,uCalm,uSw,uTr,uGr,uDew,uTear,uNear,uBreak,uDs,uTun,uPink,uBloom;
uniform vec4 uOA,uOB,uM,uDoor;uniform vec4 uCol[${COL.length}];uniform vec3 uB,uRed,uRip[10],uC0,uC1,uHov,uMound;uniform float uTi[8],uRy,uRx,uFire,uGone,uFx,uAmb,uFall,uTilt;uniform vec4 uFw,uHoe,uLay,uSc;uniform vec2 uLm[7];
varying vec3 vC;varying float vL,vV;
#define PI 3.14159265
mat3 rot(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.)*mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x);}
vec3 water(vec3 p,inout vec3 col){float w=0.;for(int i=0;i<10;i++){float d=length(p.xz-uRip[i].xy),a=uT-uRip[i].z,f=a*8.-d*3.2;if(f>0.&&a<8.)w-=sin(f)*smoothstep(0.,2.,f)*exp(-d*.26-a*.62)*(1.-smoothstep(5.,8.,a));}
 float q=sin(p.x*.55+uT*.7+p.z*.3)*.12+sin(p.x*.21-uT*.45)*.14;p.y+=w*.7+q;col*=1.+w*.35+q*.5;return p;}
vec3 gL;/* 长叶：拉长多少、朝向、翻转 */
float snowY(vec2 p){return -5.1-.12*(p.y+4.)+.42*sin(p.x*.22+1.)+.2*sin(p.x*.61-p.y*.35);}
vec3 place(float mode,vec4 t,vec4 g,vec4 o,out vec3 col,out float sz,out float free){
 float cat=floor(t.w),sh=fract(t.w);vec4 c4=uCol[int(cat+.5)];col=c4.rgb*(.66+.42*sh);sz=c4.a*uDs;free=0.;gL=vec3(0.);
 if(cat<2.5){free=1.;sz*=uAmb;float sp=(cat<1.5?.5:-.16)*(1.+aR.x*1.8);vec3 p=vec3(t.x*uW,t.y-uT*sp,t.z);p.y=mod(p.y+12.,24.)-12.;p.x+=sin(uT*.6+aR.y*20.)*.9;p.z+=cos(uT*.5+aR.z*20.)*.6;return p;}
 vec3 p=t.xyz;
 if(mode<.5){sz*=o.w;return p*o.w+o.xyz;}
 if(mode<1.5){ /* 天：t=(半径,角度,厚度)；g.x=1 是从地上涌向缺口的石浆 */
  float r=t.x,a=t.y+uT*.035;
  if(g.x>.5){float f=fract(g.y+uT*.09);a=g.z+f*9.+uT*.2;r=mix(.5,.07,sqrt(f))*g.w+.015;r+=smoothstep(.7,1.,f)*(.12+.4*g.w);
   vec3 q=vec3(cos(a)*r*9.,mix(-8.5,1.9,f)+smoothstep(.8,1.,f)*sin(a)*r*6.,sin(a)*r*6.);sz*=mix(.8,.62,f);return q*o.w+o.xyz;}
  r+=.012*sin(a*5.+uT*.6);float u=cos(a)*r*17.,v=sin(a)*r*13.5;
  p=vec3(u,v*.56+t.z*.6+1.1*(1.-r*r),v*.62-t.z);sz*=.8+.35*r;return p*o.w+o.xyz;}
 if(mode<2.5){ /* 绛珠草：g.x=长出的次序，g.y=1 河，2 水滴 */
  if(g.y>1.5){float f=fract(aR.x*9.+uT*(.2+.06*aR.y)),k=step(aR.y,uTear);
   vec3 a=vec3(g.z*1.3+(1.-f)*2.2,mix(10.5,-4.6+10.5*uGr,f*f),g.w),b=vec3(t.x,mix(t.y,-5.35,f*f),t.z);
   p=mix(a,b,k);sz*=o.w*mix(uDew,step(.97,uGr)*step(aR.z,.42),k)*smoothstep(0.,.08,f)*(1.-smoothstep(.94,1.,f));col=mix(col,vec3(1.,.32,.4),k*uTear*.85);return p*o.w+o.xyz;}
  float ra=aR.x*6.283,rd=sqrt(aR.y);vec3 rv=vec3(cos(ra)*rd*19.,-5.5,sin(ra)*rd*12.-1.);vec3 rc=col;
  if(g.y>.5){p=water(p,col);sz*=.82*o.w;return p*o.w+o.xyz;}
  if(g.y<-.5){sz*=o.w;return p*o.w+o.xyz;}
  float bl=step(.1,g.y),k=mix(smoothstep(g.x,g.x+.14,uGr*1.15),smoothstep(g.x+aR.w*.12,g.x+.2+aR.w*.12,uBloom*1.02),bl);rc=uCol[21].rgb*(.7+.4*aR.z);rv=water(rv,rc);
  float h=max(p.y+5.4,0.);p.x+=uCalm*(sin(uT*.8+h*.28+g.z)*.012*h*h*.55+sin(uT*1.9+g.z*3.)*.006*h);p.z+=uCalm*cos(uT*.6+g.z*2.)*.02*h;
  vec3 m=mix(rv,p,k);m.x+=sin(k*PI)*sin(uT*3.+aR.x*30.)*.5;col=mix(rc,col,k);sz=o.w*mix(uCol[21].a*uDs*.9,sz,k);return m*o.w+o.xyz;}
 if(mode<3.5){ /* 初见：g.x=谁（0 玉与红穗，1 垂柳），g.yzw=打成结时的位置 */
  float w=g.x,e=smoothstep(aR.x*.45,aR.x*.45+.55,uNear);vec3 q=p;
  if(w<.5){float h=max(-q.y-1.5,0.);q.x+=uCalm*(sin(uT*.9+h*.35)*.07*h+sin(uT*2.1+aR.y*6.)*.015*h);q.z+=uCalm*cos(uT*.7+h*.3)*.05*h;
   q+=uBreak*vec3((aR.y-.5)*9.,(aR.z-.62)*7.*(1.-.3*uBreak),(aR.w-.5)*9.);q+=uC0;}
  else{float h=max(5.6-q.y,0.);q.x+=uCalm*(sin(uT*.75+t.x*.35+h*.12)*.012*h*h+sin(uT*1.7+t.x*2.)*.02*h)-uBreak*.02*h*h;q.z+=uCalm*cos(uT*.6+t.x)*.03*h;q+=uC1;}
  vec3 k=g.yzw;k.x+=uCalm*sin(uT*.7+k.y*.25)*.03*max(-k.y,0.);
  p=mix(q,k,e);float m=sin(e*PI);p.z+=m*(aR.z*5.-1.5);p.y+=m*(aR.w-.5)*2.;free=max(m,uBreak*.7);sz*=o.w;return p*o.w+o.xyz;}
 if(mode>5.5&&mode<6.5){ /* 图样：g.x=动法 */
  float k=floor(g.x+.5),a;vec3 q=p;if(k>9.5){sz=0.;return q*o.w+o.xyz;}
  if(k==1.){float h=max(q.y-g.z,0.);q.x+=uCalm*sin(uT*.9+g.w+h*.2)*g.y*h*h*.1;}
  else if(k==2.){float w=q.x*g.z+uT*g.w+q.z*.8;q.y+=uCalm*g.y*sin(w);col*=1.+.22*sin(w+.6);}
  else if(k==3.){a=uCalm*(g.w<0.?.22*sin(uT*.45+g.y*2.):uT*g.w);float c=cos(a),s=sin(a);vec2 d=q.xy-g.yz;float hv=uHov.z*step(distance(g.yz,uHov.xy),.2);q.xy=g.yz+mat2(c,s,-s,c)*d*(1.+.22*hv);q.z+=hv*1.4;}
  else if(k==4.){q.x+=uCalm*sin(uT*.26+g.z)*g.y;q.y+=uCalm*cos(uT*.2+g.z*2.)*g.y*.2;}
  else if(k==5.){a=uCalm*g.w*sin(uT*1.1+g.y);float c=cos(a),s=sin(a);q.xy=g.yz+mat2(c,s,-s,c)*(q.xy-g.yz);}
  else if(k==6.){float f=fract(aR.x*7.+uT*g.z);q.y+=g.y*f;q.x+=sin(f*5.+aR.y*6.)*g.w*f;sz*=sin(PI*f);free=.7;}
  else if(k==9.){float h=max(q.y-g.z,0.),w=uCalm*sin(uT*1.1+q.x*.35+aR.x*1.5);q.x+=w*g.y*h*h*.1;gL=vec3(1.,g.w+w*.14,(aR.y-.5)*1.5);}
  else if(k==7.){float h=abs(q.x-g.y);q.y+=uCalm*sin(uT*1.2-h*.6+g.w)*g.z*h;}
  sz*=min(o.w*1.22,1.05);return q*o.w+o.xyz;}
 if(mode>6.5&&mode<7.5){ /* 转台：朱楼、大观园；g.x=动法，g.w=第几层灯 */
  float k=floor(g.x+.5);vec3 q=p;
  if(k==1.){float h=max(q.y-g.z,0.);q.x+=uCalm*sin(uT*1.1+q.z+q.x*.6)*g.y*h*h;}
  else if(k==2.){float w=q.x*1.9+q.z*1.4+uT*1.3;q.y+=uCalm*.045*sin(w);col*=1.+.24*sin(w*1.3+sin(q.z*2.3-uT));}
  float cs=cos(uRy),sn=sin(uRy);q=vec3(cs*q.x+sn*q.z,q.y,-sn*q.x+cs*q.z);col*=uTi[int(g.w+.5)]*(.9+.016*q.z);
  cs=cos(uRx);sn=sin(uRx);q=vec3(q.x,cs*q.y-sn*q.z,sn*q.y+cs*q.z);q=q*o.w+o.xyz;sz*=pow(o.w,.78);
  if(k==3.){ /* 烟火：平时是台基下的落花 */
   float id=g.y,f=fract(uT*.15+id*.377),b=clamp((f-.2)/.8,0.,1.),u=aR.y*2.-1.,h=aR.z*6.283,rr=(1.-exp(-4.4*b))*(aR.x<.22?.5:1.)*(3.6+1.5*fract(id*.61));
   vec3 c=vec3(uFx+sin(id*2.4)*uFw.x,uFw.y+uFw.z*sin(id*4.1+1.),-7.),w=f<.2?mix(vec3(c.x*.45,-9.,-6.),c,1.-(1.-f*5.)*(1.-f*5.))+(aR.xyz-.5)*vec3(.3*aR.y,4.*aR.w,.3):c+vec3(sqrt(1.-u*u)*vec2(cos(h),sin(h))*rr,u*rr).xzy*vec3(1.,1.,1.);
   w.y-=b*b*2.6;float e=smoothstep(aR.w*.5,aR.w*.5+.5,uFire);q=mix(q,w,e);q.z+=sin(e*PI)*4.;sz=mix(sz,.2*(f<.2?.5*(1.-aR.w*.6):1.)*(1.-smoothstep(.55,1.,b)),e);
   vec3 hc=fract(id*.29)<.34?vec3(1.,.8,.4):fract(id*.29)<.67?vec3(1.,.5,.6):vec3(1.,.95,.88);col=mix(col,hc*(1.15-.4*b),e);free=.4*e;}
  if(uFall>0.||uTilt>0.){
   float hh=clamp((t.y+5.5)/14.,0.,1.),tl=uTilt*uTilt*(.32+.5*hh)*step(-5.2,t.y),bx=o.x-1.5*o.w,by=o.y-5.5*o.w;
   {float c=cos(-tl),s=sin(-tl);vec2 d=q.xy-vec2(bx,by);q.xy=vec2(bx,by)+mat2(c,s,-s,c)*d;q.x+=sin(uT*21.+t.y*3.)*.05*uTilt*(1.-uFall)*uCalm;}
   float d0=.34*(1.-hh)*aR.w+.1*aR.x,e1=clamp((uFall-d0)/.2,0.,1.),e2=smoothstep(d0+.16+.12*aR.y,d0+.5+.12*aR.y,uFall),dp;
   vec3 r0=vec3(bx+(q.x-bx)*(1.3+aR.y)+e1*(aR.z-.3)*5.*o.w,by-1.+pow(aR.w,3.)*2.4*o.w,q.z+(aR.x-.5)*6.*o.w);q.y=mix(q.y,r0.y,e1*e1);q.xz=mix(q.xz,r0.xz,e1);q.y+=.5*sin(e1*PI)*(1.-hh)*aR.y;
   /* 尘土扬起来，散开，落下时已经是雪 */
   float gz=mix(-17.,9.,sqrt(aR.z));dp=(30.-gz)/30.;vec3 sn=vec3((fract(aR.x*13.7+aR.w)-.5)*uW*dp*1.1,0.,gz);sn.y=snowY(sn.xz)+aR.y*.12;
   float an=e2*4.+aR.y*6.283,mm=sin(e2*PI),fl=step(.86,aR.w);
   if(fl>.5){float f=fract(aR.y*7.+uT*(.035+.03*aR.x));sn.y=mix(12.,snowY(sn.xz),f);sn.x+=sin(f*8.+aR.z*6.)*1.1;}
   q=mix(q,sn,e2*e2*(3.-2.*e2));q.y+=mm*(3.+6.*aR.y);q.xz+=mm*(1.+2.5*aR.z)*vec2(cos(an),sin(an));
   vec3 wc=mix(vec3(.86,.91,.97),vec3(1.),aR.y)*(.93+.1*aR.w);vec3 du=mix(vec3(.5,.42,.38),col,.45)*(.7+.35*aR.x);col=mix(mix(col,du,e1),wc,smoothstep(.15,.85,e2));sz=mix(sz,uCol[22].a*uDs*(fl>.5?.75:1.25)*(.8+.4*aR.y),smoothstep(.1,.9,e2));free=max(free,max(sin(e1*PI)*.9,max(mm,.6*fl*e2)));}
  return q;}
 if(mode>8.5){ /* 夜灯：g.x=哪一处（小于 0 按左右位置算），g.y=动法 0 屋宇 1 河灯 2 船 3 火星 4 飞花，g.z=是不是灯；uSc=左边缘、一处多宽、水面、画面推移 */
  float k=floor(g.y+.5),tot=uSc.y*7.;vec3 q=p;if(k==1.)q.x=mod(q.x+uT*(.1+.05*g.w)*uCalm,tot);if(k==2.)q.x+=uCalm*sin(uT*.055+g.w)*uSc.y*.5;
  float at=g.x>=0.?g.x+.5:clamp(q.x/uSc.y,0.,6.99);vec2 lm=uLm[int(at)];if(g.x<0.){float u=fract(at),i=floor(at);if(u>.8&&i<5.5)lm=mix(lm,uLm[int(i+1.5)],(u-.8)*2.5);else if(u<.2&&i>.5)lm=mix(lm,uLm[int(i-.5)],(.2-u)*2.5);}
  float fl=1.+uCalm*g.z*(.16*sin(uT*(2.+aR.x)+floor(q.x*3.)*1.7)+.08*sin(uT*7.+aR.y*6.));
  if(k==1.||k==2.)q.y+=uCalm*.05*sin(uT*.9+(k==1.?g.w*9.:q.x*.5));
  if(k==3.){float f=fract(aR.x*5.+uT*(.05+.05*aR.y));q.y+=f*(2.5+3.*aR.z);q.x+=sin(f*6.+aR.w*6.)*.5+f*.8;sz*=sin(PI*f)*lm.x;free=.6;}
  if(k==4.){float f=fract(aR.x*5.+uT*(.03+.025*aR.y));q.y=mix(uSc.z+15.,uSc.z-.3,f);q.x+=sin(f*9.+aR.y*6.)*.9;sz*=smoothstep(0.,.35,f)*(1.-smoothstep(.95,1.,f))*(1.-lm.y);free=1.;}
  if(k==0.)sz*=.56+.1*g.z;else if(k<2.5)sz*=.62;
  /* 灯灭了：一半的花瓣松手，落在水上 */
  if(k==0.&&aR.y<.62){float e=smoothstep(aR.x*.55,aR.x*.55+.45,lm.y),w=pow(aR.z,1.6);vec3 d=vec3(q.x+(aR.w-.35)*2.2,uSc.z-.12-w*5.5,q.z+w*3.);d.x+=uCalm*sin(uT*.12+aR.w*9.)*.4;d.y+=uCalm*.04*sin(uT*.8+d.x);q=mix(q,d,vec3(e,e*e,e));q.x+=sin(e*PI)*sin(uT+aR.x*20.)*.5;free=sin(e*PI);sz*=mix(1.,step(aR.y,.2)*.75,e*e);}
  float on=lm.x*fl;vec3 off=dot(col,vec3(.3,.5,.2))*vec3(.16,.23,.38)+vec3(.012,.02,.04);col=mix(off,col*(1.02+.5*g.z)+g.z*vec3(.12,.06,0.),clamp(on,0.,1.25));
  q.x+=uSc.x;return q*o.w+o.xyz;}
 if(mode>7.5){ /* 葬花：g.x=1 地上的落花(g.w=扫起的时刻)，2 正在落的，3 锄，4 花囊，5 新土 */
  float k=floor(g.x+.5);vec3 q=p;
  if(k==1.){float d=length(q.xz-uRip[0].xy),a=uT-uRip[0].z;q.y+=step(d,1.7)*max(0.,sin(min(a*3.2,3.1416)))*.5*aR.x*step(0.,a);
   if(g.w!=0.){float f=clamp((uT-g.w)/(1.3+aR.x*.9),0.,1.),e=f*f*(3.-2.*f);vec3 m=uMound+vec3(g.y,0.,g.z);float r=length(vec2(g.y,g.z))/2.5;m.y+=1.75*(1.-r*r)*aR.w;
    q=mix(q,m,e);q.y+=sin(f*PI)*(1.2+aR.y*2.2);q.x+=sin(f*PI)*sin(aR.z*6.+f*5.)*.9;free=sin(f*PI);}}
  else if(k==2.){float f=fract(aR.x*5.+uT*(.045+.03*aR.y));q=vec3(t.x+sin(f*7.+aR.y*6.)*1.1-f*2.6,mix(11.,g.y,f),t.z);sz*=smoothstep(0.,.04,f)*(1.-smoothstep(.97,1.,f))*(1.-uGone);free=1.;}
  else if(k==3.||k==4.){ /* 锄与花囊：跟着人走，最后放倒在地上 */
   if(k==4.){float w=uHoe.w,c=cos(w),s=sin(w);q.xy=g.yz+mat2(c,s,-s,c)*(q.xy-g.yz);}
   float e=uLay.w,a=-e*.52,c=cos(a),s=sin(a);q.xy=mat2(c,s,-s,c)*q.xy;q+=mix(uHoe.xyz,uLay.xyz,e);q.y+=sin(e*PI)*.5;}
  else if(k==6.){ /* 人影：g.w=0 身，1 发，2 裙，3 飘带；g.yz=散开后落在哪里 */
   float y=floor(g.w),an=(fract(g.w)*2.-1.),h=max((y<1.5?6.3:4.5)-q.y,0.),w=y>3.5?0.:y>2.5?.085:y>1.5?.018:y>.5?.03:0.,wv=uCalm*sin(uT*1.3-h*.8+q.x*.5);q.x+=wv*w*h-(y>.5&&y<3.5?min(.012*h*h,.55):0.);q+=uHoe.xyz;
   float d=clamp(1.-(t.y/7.)*.62-aR.x*.38,0.,1.),e=smoothstep(d*.45,d*.45+.55,uGone),ld=step(.84,aR.w),st=step(.64,aR.z),m=sin(e*PI),dp=(30.-g.z)/30.;
   /* 散进天地：多半越飞越远看不见了，剩下的满天慢慢飘，也有几片落在远近的坡上 */
   vec3 b=vec3((fract(g.y-uCalm*uT*.011*(.5+aR.x)*(1.-ld))-.5)*uW*dp*1.08,0.,g.z);b.y=mix(-4.5+16.*aR.y+sin(uT*.35+aR.x*30.)*.5*uCalm,-3.42-.42*(b.z+10.)+.5*sin(b.x*.3+1.)+.22*sin(b.x*.8-b.z*.4),ld);
   float an2=e*5.+aR.x*6.283;q=mix(q,b,e*e*(3.-2.*e));q.y+=m*(1.2+aR.y*2.6);q.xz+=m*(.8+2.2*aR.z)*vec2(cos(an2),sin(an2));
   col=mix(col,mix(uCol[6].rgb,vec3(1.,.95,.93),aR.x*.75)*(.8+.28*aR.y),smoothstep(0.,.16,e));sz*=mix(y>3.5?.55:y<.5?.6:.7,.95,smoothstep(0.,.3,e))*mix(1.,st*(.9+.35*aR.y),smoothstep(.5,1.,e));free=max(m,.55*smoothstep(.5,1.,e)*(1.-ld));gL=vec3(1.-smoothstep(0.,.2,e),an+wv*w*2.-(y>.5&&y<3.5?.03*h:0.),y>.5&&y<1.5?(aR.y-.5)*1.3:9.);}
  else if(k==5.)sz=0.;
  sz*=o.w;return q;}
 if(mode>4.5){ /* 穿门：t=(半径,角度,远近)，迎面飞来 */
  float a=t.y+uTun*.012+t.z*.02,z=mod(t.z+uTun,76.)-44.,r=t.x*(1.+.16*sin(z*.16+t.y*3.)),D=30.-z;free=.55;
  col=mix(col,mix(vec3(1.,.6,.68),vec3(1.,.93,.9),aR.z*aR.z)*(.72+.36*sh),smoothstep(aR.x-.06,aR.x+.06,uPink*1.14-.07));sz*=.9+.2*aR.y;sz*=smoothstep(-44.,-34.,z);return vec3(cos(a)*r,sin(a)*r*.8,z)+D*D*.0021*vec3(sin(uTun*.0085),.6*sin(uTun*.0062+1.),0.);}
 /* 橱：g.x=门轴 x，g.y=0 不动/±1 门，g.z=哪一架 */
 if(abs(g.y)>.5){float a=(g.z<.5?uDoor.x:uDoor.y)*g.y,c=cos(a),s=sin(a);vec2 d=vec2(p.x-g.x,p.z);p.x=g.x+c*d.x-s*d.y;p.z=s*d.x*-1.*g.y*g.y+c*d.y;}
 if(g.z>1.5){p.xy+=vec2(aR.y-.5,-aR.x)*uDoor.w*.6;}
 sz*=o.w;return p*o.w+o.xyz;}
void main(){
 vec3 ca,cb;float za,zb,fa,fb;vec3 pa=place(uMA,aA,aGA,uOA,ca,za,fa),la=gL,pb=place(uMB,aB,aGB,uOB,cb,zb,fb),lb=gL;
 float d=uTr>.5?clamp((7.-pa.y)/15.,0.,1.)*.75+aR.x*.25:aR.x;
 float q=clamp(uF*1.7-d*.7,0.,1.),e=q*q*(3.-2.*q),m=sin(PI*q)*uSw*smoothstep(.05,.7,distance(pa,pb));vec3 p=mix(pa,pb,e);
 bool amb=fa>.5&&fb>.5&&aA.w<3.&&aB.w<3.;
 if(!amb){if(uTr>.5){p.y=mix(pa.y,pb.y,q*q);p.xz+=m*(aR.yz-.5)*vec2(5.,6.);p.y+=m*m*1.4*aR.w;}
  else{float a=m*(.5+aR.y*1.3);p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;p.z+=m*(aR.z*9.-3.);p.xy+=m*(aR.wy-.5)*4.;}}
 vC=mix(ca,cb,e);float sz=mix(za,zb,e)*(.7+.6*aR.w),fr=max(mix(fa,fb,e),abs(m));
 p+=uCalm*.045*sin(uT*1.3+aR.xyz*40.);
 vec2 dm=p.xy-uM.xy;float w=uM.z*exp(-dot(dm,dm)/uM.w);p.xy+=normalize(dm+.001)*w*(1.+aR.x*1.6);p.z+=w*aR.y*3.;
 float bt=uT-uB.z;if(bt<4.){vec2 db=p.xy-uB.xy;float l=length(db),h=smoothstep(0.,1.,(bt*13.-l)*.6)*exp(-max(bt-l/13.,0.)*1.5)*exp(-l*.05);p.xy+=normalize(db+.001)*h*(1.+5.*aR.x);p.z+=h*(aR.y*9.-2.);p.y-=h*bt*1.2;fr=max(fr,h);w+=h;}
 float am=.55+.45*max(fr,min(w,1.));
 vec3 r=vec3((aR.x-.5)*3.*am+uT*fr*(aR.y+.3)*1.5,(aR.y-.5)*3.*am+uT*fr*aR.z*1.2,aR.z*6.283+uT*fr*.6);
 if(aR.w>1.5){p=uRed;sz=uCol[3].a*uDs;vC=uCol[3].rgb;r=vec3(sin(uT*.9)*.55,cos(uT*.7)*.6,.5+sin(uT*.5)*.5);}
 mat3 M=rot(r);vec3 v=position,n=M*normalize(vec3(-v.x*1.2,-v.y*.5,1.));
 vL=abs(dot(n,normalize(vec3(-.45,.7,.62))));if(aR.w>1.5)vL=.55+.45*vL;vV=v.y+.5;
 float lf=mix(la.x,lb.x,e)*(1.-min(1.,abs(m)*2.));
 if(lf>.01){vec2 an=mix(la.yz,lb.yz,step(.5,e));float c=cos(an.x),s=sin(an.x),c2=cos(an.y),s2=sin(an.y);vec3 u=vec3(v.x*.34,-(v.y+.5)*2.1,v.z*.5);if(an.y>8.)u=vec3(v.x*1.05,-(v.y+.5)*1.45,v.y*.12);else u=vec3(c2*u.x,u.y,s2*u.x+u.z);u.xy=mat2(c,s,-s,c)*u.xy;v=mix(M*v,u,lf);vL=mix(vL,an.y>8.?.84+.12*aR.z:.5+.5*abs(c2)*(.75+.25*aR.z),lf);}else v=M*v;
 gl_Position=projectionMatrix*viewMatrix*vec4(p+v*sz,1.);}`;
const FS=`precision mediump float;varying vec3 vC;varying float vL,vV;void main(){float l=dot(vC,vec3(.3,.59,.11));
 vec3 dk=mix(vec3(mix(.6,.84,l),mix(.55,.74,l),mix(.6,.76,l)),vec3(.74,.81,.86),step(vC.r,vC.b+.01)*step(.6,l));
 vec3 c=vC*mix(dk,vec3(1.1),vL);c=mix(c*.93,c*1.05+.02,vV);gl_FragColor=vec4(c,1.);}`;

/* build(set,view) 只管填位置；同一幅画横竖屏各存一份 */
function pose(o){const cache={};return{...o,get(v){const k=o.fixed?'x':v.tall?'t':'w';if(cache[k])return cache[k];
 const T=new Float32Array(N*4),G=new Float32Array(N*4),a=C[o.amb||'petal'];
 const set=(i,x,y,z,c,s,g0=0,g1=0,g2=0,g3=0)=>{const j=i*4;T[j]=x;T[j+1]=y;T[j+2]=z;T[j+3]=C[c]+clamp(s,0,.98);G[j]=g0;G[j+1]=g1;G[j+2]=g2;G[j+3]=g3};
 for(let i=1;i<=NA;i++){const j=i*4;T[j]=AM[j];T[j+1]=AM[j+1];T[j+2]=AM[j+2];T[j+3]=a+AM[j+3]}
 T[3]=C.red+.6;const extra=o.build(set,v)||{};return cache[k]={T,G,...extra}}}}
const AM=new Float32Array((NA+1)*4);for(let i=0;i<=NA;i++)AM.set([rr(-.6,.6),rr(-12,12),rr(-9,9),R()*.95],i*4);

const E=HLM.engine={C,rr,gs,R,clamp,calm,seeded,pose,NA,N,ready:false,view:{},red:new THREE.Vector3(0,-2,2),rip(x,z,t){const a=U.uRip.value;a[E.rn=((E.rn|0)+1)%a.length].set(x,z,t)},burst(x,y){U.uB.value.set(x,y,U.uT.value)}};
const v4=()=>new THREE.Vector4(0,0,0,1);
const U=E.U={};for(const k of ['uF','uT','uMA','uMB','uSw','uTr','uGr','uDew','uTear','uNear','uBreak','uTun','uPink','uBloom'])U[k]={value:0};
Object.assign(U,{uF:{value:1},uW:{value:40},uCalm:{value:calm?0:1},uDs:{value:1},uOA:{value:v4()},uOB:{value:v4()},uM:{value:new THREE.Vector4(0,0,0,3)},uDoor:{value:new THREE.Vector4(0,0,0,0)},uCol:{value:COL.map(c=>new THREE.Vector4(...c))},uB:{value:new THREE.Vector3(0,0,-99)},uRed:{value:E.red},uRip:{value:Array.from({length:10},()=>new THREE.Vector3(0,0,-99))},uC0:{value:new THREE.Vector3},uC1:{value:new THREE.Vector3},uHov:{value:new THREE.Vector3},uMound:{value:new THREE.Vector3},uTi:{value:Array(8).fill(1)},uFw:{value:v4()},uHoe:{value:v4()},uSc:{value:new THREE.Vector4(0,4,-3,0)},uLm:{value:Array.from({length:7},()=>new THREE.Vector2(1,0))},uLay:{value:new THREE.Vector4()}});for(const k of ['uRy','uRx','uFire','uGone','uFx','uFall','uTilt'])U[k]={value:0};

U.uAmb={value:1};
E.boot=function(cv,onFrame){
 const gl=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
 const small=Math.min(innerWidth,innerHeight)<560;E.small=small;gl.setClearColor(0,0);let dpr=Math.min(devicePixelRatio||1,small?2:1.75);gl.setPixelRatio(dpr);
 if(small)U.uDs.value=1.06;
 const cam=E.cam=new THREE.PerspectiveCamera(35,1,.5,120),scene=new THREE.Scene();cam.position.z=30;E.cz=30;E.cx=0;E.cy=0;
 const geo=new THREE.InstancedBufferGeometry();
 {const o=small?[[0,-.5],[.34,-.14],[.38,.22],[.17,.5],[0,.37],[-.17,.5],[-.38,.22],[-.34,-.14]]:[[0,-.5],[.24,-.26],[.4,.08],[.34,.38],[.14,.5],[0,.38],[-.14,.5],[-.34,.38],[-.4,.08],[-.24,-.26]],v=[],z=(x,y)=>.9*x*x+.35*y*y;
 o.forEach((a,i)=>{const b=o[(i+1)%o.length];v.push(0,0,0,a[0],a[1],z(...a),b[0],b[1],z(...b))});geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3))}
 const at={};for(const n of ['aA','aB','aGA','aGB','aR']){at[n]=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);if(n!=='aR')at[n].setUsage(THREE.DynamicDrawUsage);geo.setAttribute(n,at[n])}
 for(let i=0;i<N*4;i++)at.aR.array[i]=R();at.aR.array[3]=2;geo.instanceCount=N;
 const mesh=new THREE.Mesh(geo,new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide}));mesh.frustumCulled=false;scene.add(mesh);E.scene=scene;E.gl=gl;E.petals=mesh;
 /* 花瓣自己的影子，只在有建筑的那一幕打开 */
 mesh.customDepthMaterial=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:'#include <packing>\nvoid main(){gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}',side:THREE.DoubleSide});
 const put=(n,a)=>{at[n].array=a;at[n].needsUpdate=true};
 let A=null,B=null,run=null,queue=null,pend=null;const V=E.view;
 const off=p=>{const o=p.off?p.off(V,p.get(V)):[0,0,0,1];return o};
 const setA=p=>{const d=p.get(V);put('aA',d.T);put('aGA',d.G);U.uMA.value=p.mode;U.uOA.value.set(...off(p));A=p},setB=p=>{const d=p.get(V);put('aB',d.T);put('aGB',d.G);U.uMB.value=p.mode;U.uOB.value.set(...off(p));B=p};
 E.at=p=>B===p;E.dirty=()=>{at.aGB.needsUpdate=true};
 E.place=(p,x,y,z,s)=>{if(B===p)U.uOB.value.set(x,y,z,s);if(A===p)U.uOA.value.set(x,y,z,s)};
 E.show=p=>{setA(p);setB(p);U.uF.value=1;run=queue=pend=null};
 /* 飞到一半又换目标：从此刻的位置接着飞，不加速也不跳 */
 const bake=()=>{const u=U.uF.value,sw=U.uSw.value,a=at.aA.array,b=at.aB.array,r=at.aR.array,oa=U.uOA.value,ob=U.uOB.value,T=new Float32Array(N*4);
  for(let i=0;i<N;i++){const j=i*4;if(b[j+3]<3){T.set(b.subarray(j,j+4),j);continue}const q=clamp(u*1.7-r[j]*.7,0,1),e=q*q*(3-2*q),m=Math.sin(PI*q)*sw*clamp((Math.hypot((a[j]-b[j]),(a[j+1]-b[j+1]))-.05)/.65,0,1),g=m*(.5+r[j+1]*1.3),c=Math.cos(g),s=Math.sin(g);
   const x=(a[j]*oa.w+oa.x)*(1-e)+(b[j]*ob.w+ob.x)*e,y=(a[j+1]*oa.w+oa.y)*(1-e)+(b[j+1]*ob.w+ob.y)*e,z=(a[j+2]*oa.w+oa.z)*(1-e)+(b[j+2]*ob.w+ob.z)*e;
   T[j]=c*x-s*y+m*(r[j+3]-.5)*4;T[j+1]=s*x+c*y+m*(r[j+1]-.5)*4;T[j+2]=z+m*(r[j+2]*9-3);T[j+3]=e<.5?a[j+3]:b[j+3]}
  const G=new Float32Array(N*4);return{mode:0,get:()=>({T,G})}};
 E.pending=()=>!!pend;E.hurry=()=>{if(pend)pend.t=0};
 E.to=(p,o={})=>{if(!B)return E.show(p);if(E.wait){pend={p,o,t:E.wait,s:E.slow,w:E.swirl};E.wait=0;return}pend=null;
  if(run){const fl=m=>m===0||m===6;if(fl(A.mode)&&fl(B.mode)&&fl(p.mode)&&!U.uTr.value){if(B===p)return;const k=bake();run=queue=null;B=k}else{if(B===p){queue=null;return}queue=[p,o];run.rate=1.6;return}}
  if(B===p)return;setA(B);setB(p);U.uF.value=0;U.uSw.value=(o.sw??1)*(E.swirl??1);U.uTr.value=o.tr||0;run={t:0,d:calm?.01:(o.dur||2.9)*(E.slow||1),rate:1,done:o.done}};
 E.size=()=>{const W=V.W=innerWidth,H=V.H=innerHeight;if(!W||!H)return;gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();V.VH=2*30*Math.tan(17.5*PI/180);V.VW=V.VH*W/H;V.port=W/H<1.1;V.tall=W/H<.8;U.uW.value=Math.max(V.VW*1.15,12);if(A){const a=A,b=B;setA(a);setB(b)}};
 const mp=E.mouse=new THREE.Vector2(0,0),sm=new THREE.Vector2;let ms=0;
 E.world=e=>[(e.clientX/V.W-.5)*V.VW,(.5-e.clientY/V.H)*V.VH];
 E.move=(x,y)=>{ms=Math.min(1,ms+Math.hypot(x-mp.x,y-mp.y)*.28);mp.set(x,y)};
 const v3=new THREE.Vector3;E.project=p=>{v3.copy(p).project(cam);return[(v3.x*.5+.5)*V.W,(.5-v3.y*.5)*V.H]};
 E.wind=[1,3];E.size();addEventListener('resize',E.size);
 const cb=new THREE.Vector3(0,0,30),lk=new THREE.Vector3,rp=new THREE.Vector3,rq=new THREE.Vector3;let rw=0;
 let last=performance.now(),slow=0,n=0;
 const frame=now=>{const raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;
  /* 设备吃力时先降分辨率，不减花瓣 */
  if(raw<.5&&++n>30){slow=slow*.95+raw*.05;if(slow>.034&&dpr>1&&n>90){dpr=Math.max(1,dpr-.35);gl.setPixelRatio(dpr);gl.setSize(V.W,V.H,false);n=30}else if(slow>.04&&n>150)E.lite=true}
  update(dt);gl.render(scene,cam);requestAnimationFrame(frame)};
 const update=dt=>{if(!calm)U.uT.value+=dt;const ez=k=>calm?1:1-Math.exp(-dt*k);
  if(pend&&(pend.t-=dt)<=0){const d=pend;pend=null;E.slow=d.s;E.swirl=d.w;E.to(d.p,d.o);E.slow=E.swirl=1}
  if(run){run.t+=dt*run.rate;U.uF.value=Math.min(1,run.t/run.d);if(run.t>=run.d){const f=run.done;run=null;f&&f();if(queue){const q=queue;queue=null;E.to(...q)}}}
  sm.lerp(mp,ez(9));ms*=Math.exp(-dt*1.5);U.uM.value.set(sm.x,sm.y,calm?0:ms*E.wind[0],E.wind[1]);
  onFrame(dt,U.uT.value,ez);E.after&&E.after(dt);
  if(E.fly){E.flew=1;const f=E.fly,c=cam.position;if(!f.s)f.s=c.clone();f.t=Math.min(1,(f.t||0)+dt/f.d);const e=f.out?1-Math.pow(1-f.t,3):Math.pow(f.t,2.7),e2=f.out?e:1-Math.pow(1-f.t,2);c.set(f.s.x+(f.x-f.s.x)*e2,f.s.y+(f.y-f.s.y)*e2,f.s.z+(f.z-f.s.z)*e);cam.lookAt(c.x,c.y,c.z-20);if(f.tick)f.tick(f.t);if(f.t>=1){if(E.fly===f)E.fly=null;f.done&&f.done()}return}
  const px=calm?0:mp.x*.05,py=calm?0:mp.y*.04;if(E.flew){cb.copy(cam.position);E.flew=0}cb.x+=(E.cx+px-cb.x)*ez(2);cb.y+=(E.cy+py-cb.y)*ez(2);cb.z+=(E.cz-cb.z)*ez(1.7);cam.position.copy(cb);lk.set(E.cx*.9,E.cy*.9,0);
  /* 某一幕要自己掌镜时，从平常的机位平滑地交过去 */if(E.rig){rp.copy(E.rig.p);rq.copy(E.rig.q)}rw=E.rig?calm?1:Math.min(1,rw+dt*.8):calm?0:Math.max(0,rw-dt*.8);if(rw>0){const e=rw*rw*(3-2*rw);cam.position.lerp(rp,e);lk.lerp(rq,e)}cam.lookAt(lk);cam.updateMatrixWorld()};
 E.skip=s=>{for(let i=0;i<s*30;i++)update(1/30)}; /* 只供检查用：快进 */
 E.busy=()=>!!run;E.ready=true;requestAnimationFrame(frame)};

/* 照图样作画：图样画在 160×140 的纸上，每部分一种颜色；d 是 SVG 路径或画法，w 是描边宽，mx 是左右对称轴 */
const cvs=document.createElement('canvas');cvs.width=320;cvs.height=280;const cx2=cvs.getContext('2d',{willReadFrequently:true});
const trace=o=>{const x=cx2;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,320,280);x.fillStyle=x.strokeStyle='#000';x.lineCap='round';x.lineJoin='round';
 for(const m of o.mx?[0,1]:[0]){x.setTransform(m?-2:2,0,0,2,m?o.mx*4:0,0);x.lineWidth=o.w||1;const P=typeof o.d==='string'?new Path2D(o.d):(()=>{const p=new Path2D;o.d(p);return p})();o.w?x.stroke(P):x.fill(P,'evenodd')}
 const d=x.getImageData(0,0,320,280).data,p=[];for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>110)p.push(k);return p};
E.trace=trace;
E.picture=(parts,more)=>pose({mode:6,...more,build(set,v){if(more.share)return grouped(parts(v),more.share,set);const L=parts(v).map(o=>{if(o.f)return{o,n:o.n};const p=trace(o);return{o,p,n:p.length*(o.k||1)}});let sum=0;for(const l of L)sum=l.to=sum+l.n;
 const o3={};for(let i=NA+1;i<N;i++){const u=R()*sum,l=L.find(l=>u<=l.to),o=l.o;if(o.f){const a=o.f();set(i,...a);continue}
  const k=l.p[R()*l.p.length|0],X=(k%320+R())/2,Y=((k/320|0)+R())/2,s=o.s,g=o.g?typeof o.g==='function'?o.g(X,Y):o.g:[0,0,0,0];
  set(i,(X-80)/10,(70-Y)/10,(typeof o.z==='function'?o.z(X,Y):o.z||0)+gs()*(o.t??.12),typeof o.c==='function'?o.c(X,Y):o.c,(typeof s==='function'?s(X,Y):s??.7)+gs()*.12,...g)}}});

const sampler=parts=>{const L=parts.map(o=>{if(o.f)return{o,n:o.n};const p=trace(o);return{o,p,n:p.length*(o.k||1)}});let sum=0;for(const l of L)sum=l.to=sum+l.n;
 return()=>{const u=R()*sum,l=L.find(l=>u<=l.to)||L[L.length-1],o=l.o;if(o.f){const a=o.f();while(a.length<9)a.push(0);return a}
  const k=l.p[R()*l.p.length|0],X=(k%320+R())/2,Y=((k/320|0)+R())/2,s=o.s,g=o.g?typeof o.g==='function'?o.g(X,Y):o.g:[0,0,0,0];
  return[(X-80)/10,(70-Y)/10,(typeof o.z==='function'?o.z(X,Y):o.z||0)+gs()*(o.t??.12),typeof o.c==='function'?o.c(X,Y):o.c,(typeof s==='function'?s(X,Y):s??.7)+gs()*.12,...g]}};
E.sampler=sampler;
const grouped=(parts,share,set)=>{let i=NA+1;share.forEach((h,q)=>{const n=q===share.length-1?N-i:Math.round((N-NA-1)*h),f=sampler(parts.filter(o=>(o.q||0)===q)),A=[];for(let k=0;k<n;k++)A.push(f());
  A.sort((a,b)=>a[1]-b[1]);const m=Math.ceil(n/60);for(let k=0;k<n;k+=m){const row=A.slice(k,k+m).sort((a,b)=>a[0]-b[0]);row.forEach(a=>set(i++,...a))}})};

/* 从字体取字形：返回点和尺寸 */
const FONT='"Ma Shan Zheng","Kaiti SC","STKaiti","KaiTi",serif';
E.glyph=(text,vert,gap=1.02)=>{const s=[...text],n=s.length,u=300,g=u*gap,w=vert?u*1.1:g*n+20,h=vert?g*n+20:u*1.1,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});
 x.font=`${u}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';s.forEach((t,i)=>x.fillText(t,vert?w/2:10+g*(i+.5),vert?10+g*(i+.5):h*.52));
 const d=x.getImageData(0,0,w,h).data,p=[];for(let y=0;y<h;y+=2)for(let X=0;X<w;X+=2)if(d[(y*(w|0)+X)*4+3]>120)p.push((X-w/2)/u,(h/2-y)/u);
 return{p,w:w/u,h:h/u,pick(){const i=(R()*p.length/2|0)*2;return[p[i]+R()*.007,p[i+1]+R()*.007]}}};
}
