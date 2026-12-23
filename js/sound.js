/* 声音全部现场合成：风、和几声拨弦。默认关着，点了才响 */
{
let ac,out,wind,on=false,tm;const NOTE=[146.8,164.8,196,220,246.9,293.7,329.6,392];const buf={};
const string=f=>{if(buf[f])return buf[f];const sr=ac.sampleRate,n=sr*4.5|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),p=Math.round(sr/f),s=new Float32Array(p);let v=0;for(let i=0;i<p;i++){v=v*.55+(Math.random()*2-1)*.45;s[i]=v}for(let i=0,k=0;i<n;i++){const a=s[k],q=s[(k+1)%p];d[i]=a*Math.min(1,(n-i)/9000);s[k]=(a*.5+q*.5)*.9975;k=(k+1)%p}return buf[f]=b};
const start=()=>{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=0;out.connect(ac.destination);
 const n=ac.sampleRate*6,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.985+(Math.random()*2-1)*.015;d[i]=l*4}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}
 const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/ac.sampleRate;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.7;wind=ac.createGain();wind.gain.value=.3;const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=.07;og.gain.value=190;o.connect(og).connect(f.frequency);o.start();s.connect(f).connect(wind).connect(out);s.start()};
const S=HLM.sound={get on(){return on},toggle(){try{if(!ac)start();on=!on;ac.resume();out.gain.setTargetAtTime(on?.9:0,ac.currentTime,.4);clearTimeout(tm);if(on){S.pluck(2);phrase()}}catch(e){on=false}return on},
 pluck(i=0,g=.8){if(!on)return;const s=ac.createBufferSource(),v=ac.createGain(),f=ac.createBiquadFilter();s.buffer=string(NOTE[(i|0)%8]);f.type='lowpass';f.frequency.value=2300;v.gain.value=g*.75;s.connect(f).connect(v).connect(out);s.start()},
 crack(){if(!on)return;for(let k=0;k<7;k++)setTimeout(()=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=1500+Math.random()*2600;g.gain.setValueAtTime(.16,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.5);o.connect(g).connect(out);o.start();o.stop(ac.currentTime+.6)},k*45)}};
const phrase=()=>{tm=setTimeout(()=>{if(on&&!document.hidden){let i=Math.random()*5|0;const n=1+(Math.random()*3|0);for(let k=0;k<n;k++)setTimeout(()=>S.pluck(i=Math.max(0,Math.min(7,i+(Math.random()*5|0)-2)),.5),k*(420+Math.random()*500))}on&&phrase()},5000+Math.random()*6000)};
document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume()});
}
