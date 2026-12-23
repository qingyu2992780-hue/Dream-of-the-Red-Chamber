/* 翻页、续看、文字和按钮 */
{
const $=i=>document.getElementById(i),root=document.documentElement,E=HLM.engine,A=HLM.acts,ALL=[HLM.gate,...A];
const CN='一二三四五六七八九十'.split('').concat('十一','十二'),TOTAL=12,KEY='hlm.v1';
let mem={};try{mem=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
mem.found=mem.found||{};
let tm=0,rt=0,late=false;const st=HLM.act={id:'',k:0};HLM.cur=null;
$('bgs').innerHTML=ALL.map(a=>`<div class="bg" data-id="${a.id}">${HLM.scenery.has(a.id)?HLM.scenery.html(a.id):a.bg}</div>`).join('');
$('acts').innerHTML=A.map((a,i)=>`<button data-i="${i}">${a.name}</button>`).join('');
const idx=()=>A.indexOf(HLM.cur);
function text(){const a=HLM.cur;const f=$('say').contains(document.activeElement);$('say').innerHTML=a.say?a.say[st.k]:'';if(f){const b=$('say').querySelector('[aria-current]');b&&b.focus()}if(Array.isArray(a.note))$('notebody').innerHTML=a.note[st.k]||a.note[0];root.dataset.k=st.k;seat=null;if(a.themes)paint(a.themes[st.k]);root.classList.toggle('touch',!!a.touch&&st.k<a.steps-1)}
const paint=t=>[['--ink',0],['--soft',1],['--hot',2],['--base',3]].forEach(([n,i])=>root.style.setProperty(n,t[i]));
function clock(more=0){clearTimeout(tm);const a=HLM.cur,ms=a.auto&&a.auto[st.k];if(ms&&!E.calm)tm=setTimeout(()=>HLM.cur===a&&step(st.k+1),ms+(st.k===0?1800:0)+more)}
function go(a,o={}){if(HLM.cur===a&&!o.force)return;if(!o.through){E.fly=null;veil(0);rush=0;root.classList.remove('flying');$('bgs').classList.remove('cut')}const old=HLM.cur;old&&old.leave&&old.leave();HLM.gate.into=false;E.cz=30;E.cx=0;E.cy=0;HLM.cur=a;st.id=a.id;st.k=o.k||0;hush();$('tell').classList.remove('on');stay=0;touchy();
 root.dataset.act=a.id;paint(a.theme);
 {const n=ALL.indexOf(a);HLM.scenery.show(a.id,[ALL[n+1],ALL[n-1]].filter(Boolean).map(x=>x.id))}document.querySelectorAll('.bg').forEach(e=>e.classList.toggle('on',e.dataset.id===a.id));
 $('note').hidden=true;$('nt').setAttribute('aria-expanded',false);$('notebody').innerHTML=Array.isArray(a.note)?a.note[st.k]||a.note[0]:a.note||'';
 const i=idx();$('where').textContent=i<0?'':`第${CN[i]}幕`;document.querySelectorAll('#acts button').forEach((e,k)=>e.setAttribute('aria-current',k===i));$('prev').disabled=i<0;$('next').disabled=false;
 late=o.through&&!E.calm;if(late){$('say').innerHTML='';clearTimeout(tm);E.wait=o.hold}else text();
 E.slow=o.through?1.35:1;E.swirl=o.through?.22:1;a.enter({...o,k:st.k});E.slow=E.swirl=1;if(!late)clock();if(i>=0){mem.at=a.id;save()}label();
 try{history.replaceState(null,'','#'+a.id)}catch(e){}}
HLM.mem=mem;HLM.save=save;
const step=HLM.step=function(k){st.k=k;touchy();text();HLM.cur.step(k);clock()};
HLM.next=()=>{const a=HLM.cur,i=idx();if(i<0)return enter('start');if(E.pending())return E.hurry();if(i<A.length-1)return go(A[i+1]);mem.part=1;save();go(HLM.gate,{end:true});tell('正册十二幕，到这里完了。副册的封条松了，里面的小景还没画。')};
/* 在这一幕里往下走一步：点画面、按空格或下键 */
HLM.more=()=>{if(late)return E.hurry();const a=HLM.cur;if(idx()>=0&&st.k<a.steps-1)step(st.k+1)};
const prev=()=>{const i=idx();if(i<0)return;go(i?A[i-1]:HLM.gate)};
/* 橱门 */
function label(){const a=A.find(x=>x.id===mem.at);$('cont').hidden=!a||a===A[0];if(a)$('cont').textContent=`接着看《${a.name}》`}
function enter(how){const g=HLM.gate,o=HLM.cabinet.off(E.view),to=how==='cont'&&A.find(x=>x.id===mem.at)||A[0];if(g.into)return;clearTimeout(g.tm);
 if(!E.at(HLM.cabinet)||E.calm)return go(to);g.into=true;root.classList.remove('doors');HLM.sound.pluck(0);
 /* 一路向前：推进橱门 → 被光淹没 → 光散开时石头正从身边飞过 → 聚成下一幕 */
 $('veil').style.background=`radial-gradient(circle at 50% 48%,#fffdf2 0,#fff3d2 22%,${to.theme[3]} 78%)`;
 E.fly={x:-3.6*o[3],y:o[1]-.6*o[3],z:.8,d:2.1,tick:t=>veil((t-.62)/.34),done(){
  $('bgs').classList.add('cut');E.show(HLM.tunnel);const hold=how==='cont'?3:9;rush=30;E.U.uPink.value=1;$('light').style.background=$('veil').style.background;root.classList.add('flying');E.cam.position.set(0,0,42);E.red.set(.6,-1,8);go(to,{through:true,hold});HLM.sound.pluck(3);
  E.fly={x:0,y:0,z:30,d:hold+2,out:1,tick:t=>veil(1-(t*(hold+2)-.1)/1.3),done(){$('bgs').classList.remove('cut')}}}}}
let rush=0;const veil=v=>{$('veil').style.opacity=Math.max(0,Math.min(1,v)).toFixed(3)};
function tell(s){clearTimeout(rt);$('tell').innerHTML=s;$('tell').classList.add('on');rt=setTimeout(()=>$('tell').classList.remove('on'),5200)}
/* 诗放在哪儿：花瓣旁边找一处不压着字的地方，放定了就不动 */
let seat=null;const place=p=>{const e=$('poem'),W=E.view.W,H=E.view.H,w=e.offsetWidth,h=e.offsetHeight,B=[],r=document.createRange();document.querySelectorAll(HLM.cur===HLM.gate?'.door button:not([hidden]),#slow':'#say *').forEach(n=>n.childNodes.forEach(t=>{if(t.nodeType===3&&t.data.trim()){r.selectNodeContents(t);B.push(...r.getClientRects())}}));const nt=document.querySelector('nav').getBoundingClientRect().top-10;let best=null,bd=1e9;for(let y=12;y<=Math.max(12,nt-h);y+=14)for(let x=12;x<=Math.max(12,W-w-12);x+=14){let o=0;for(const b of B){const a=Math.min(b.right+8,x+w)-Math.max(b.left-8,x),c=Math.min(b.bottom+6,y+h)-Math.max(b.top-6,y);if(a>0&&c>0)o+=a*c}const dx=Math.max(x-p[0],0,p[0]-x-w),dy=Math.max(y-p[1],0,p[1]-y-h),d=Math.hypot(dx,dy),s=o*50+(d<22?400-d*10:d)+Math.abs(y+h/2-p[1])*.3;if(s<bd){bd=s;best=[x,y]}}return best};
function hush(){seat=null;$('poem').classList.remove('on');$('red').setAttribute('aria-expanded',false)}
/* 演到哪儿了：圆圈跟着步子走。自己往下演的，按每一步的时长；点快了，圆圈也跟着跳到那一步；
   由人挑着看的几幕，开场落定就满。看完过的，下次就是满的 */
const FREE={title:5,cards:5,tower:6,garden:13};mem.seen=mem.seen||{};let stay=0,run=0,shown=-1,quiet=0;
const beats=a=>FREE[a.id]?[FREE[a.id]]:Array.from({length:a.steps||1},(_,k)=>k===(a.steps||1)-1?3.6:((a.auto&&a.auto[k])||4500)/1000+(k?0:1.8));
const touchy=()=>{quiet=0;$('hint').classList.remove('on')};
/* 哪里可以点：返回屏幕上的一个点 */
const spot=a=>{if(!a.hint||late||E.pending())return null;const h=a.hint(E.view,st.k);if(!h)return null;if(h.nodeType){const r=h.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2]:null}return h.px||E.project(new THREE.Vector3(h[0],h[1],h[2]||0))};
function guide(dt){const a=HLM.cur,i=idx();if(i<0)return;quiet+=dt;const D=beats(a),all=D.reduce((x,y)=>x+y,0);if(!late)stay=Math.max(stay,FREE[a.id]?0:D.slice(0,st.k).reduce((x,y)=>x+y,0))+dt;const goal=mem.seen[a.id]?1:Math.min(1,stay/all);run=goal<run?goal:goal-(goal-run)*Math.exp(-dt*5);if(goal-run<.004)run=goal;const r=run,q=Math.round(r*200);if(q!==shown){shown=q;$('next').style.setProperty('--run',(q/200).toFixed(3));if(r>=1&&!mem.seen[a.id]){mem.seen[a.id]=1;save()}}
 const h=$('hint');if(quiet>(a.wait||4.5)&&!E.busy()){const p=spot(a);if(p){h.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`;h.classList.toggle('sweep',!!a.sweeps&&!st.k);h.classList.add('on');return}}h.classList.remove('on')}
$('start').onclick=()=>enter('start');$('cont').onclick=()=>enter('cont');
for(const b of ['start','cont']){$(b).onpointerenter=()=>HLM.gate.hover=true;$(b).onpointerleave=()=>HLM.gate.hover=false}
$('side').onclick=()=>{HLM.gate.shake=1;HLM.sound.pluck(1);tell(mem.done?'封条松了。里面的小景还没画。':'副册还封着。看完正册十二幕，封条就松开了。')};
$('acts').onclick=e=>{const b=e.target.closest('button');b&&go(A[+b.dataset.i])};
$('home').onclick=()=>go(HLM.gate);$('prev').onclick=prev;$('next').onclick=()=>HLM.next();
$('nt').onclick=()=>{const n=$('note');n.hidden=!n.hidden;$('nt').setAttribute('aria-expanded',!n.hidden)};
$('snd').onclick=()=>{const on=HLM.sound.toggle();$('snd').setAttribute('aria-pressed',on)};
$('fs').onclick=()=>{try{const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();p&&p.catch(()=>{})}catch(e){}};
/* 找到那片红花瓣 */
$('poem').onclick=hush;$('red').onclick=()=>{const r=HLM.cur.red;if(!r)return;clearTimeout($('poem').tm);if($('poem').classList.contains('on'))return hush();$('red').setAttribute('aria-expanded',true);mem.found[HLM.cur.id]=1;save();E.flash=1;HLM.sound.pluck(5);
 $('poem').innerHTML=`<p>${r.say}</p><cite>${r.src}</cite>`;$('poem').classList.add('on');$('poem').tm=setTimeout(hush,14000)};
addEventListener('hashchange',()=>{const a=ALL.find(x=>'#'+x.id===location.hash);a&&go(a)});
addEventListener('keydown',e=>{const k=e.key,b=e.target.tagName==='BUTTON';if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();const a=HLM.cur;if(a.loop)step((st.k+(k==='ArrowDown'?1:a.steps-1))%a.steps);else if(k==='ArrowDown')HLM.more()}
 else if(k===' '&&!b){e.preventDefault();HLM.more()}
 else if(k==='ArrowRight'||k==='PageDown'){e.preventDefault();HLM.next()}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();prev()}else if(k==='Home')go(HLM.gate);else if(k==='Escape'){$('note').hidden=true;hush()}});
const cv=$('c');let down=null;
cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,shut:$('poem').classList.contains('on')||!$('note').hidden};$('note').hidden=true;hush();quiet=0;$('hint').classList.remove('on')});
addEventListener('pointermove',e=>{if(!E.ready)return;const a=HLM.cur;if(down&&a.turn){a.turn((e.clientX-(down.px??down.x))/E.view.W);down.px=e.clientX}E.move(...E.world(e));a.brush&&a.brush(...E.world(e),down?1:0)});
addEventListener('pointerup',e=>{if(e.target!==cv)down=null});
cv.addEventListener('pointerup',e=>{if(!down||!E.ready)return;const dx=e.clientX-down.x,dy=e.clientY-down.y,shut=down.shut;down=null;
 if(e.pointerType!=='mouse'&&!HLM.cur.drag&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)return dx<0?HLM.next():prev();
 if(Math.hypot(dx,dy)<9){if(shut)return;if(late)E.hurry();else if(HLM.cur.tap)HLM.cur.tap(...E.world(e))}});
$('say').onclick=e=>{const b=e.target.closest('[data-k]');b&&+b.dataset.k!==st.k&&step(+b.dataset.k)};
const to=new THREE.Vector3;let first=true;
function frame(dt,t,ez){const a=HLM.cur;if(rush){const p=E.pending(),u=E.U.uPink;E.U.uTun.value+=rush*dt;if(p)rush+=(44+6*Math.sin(t*1.1)-rush)*(1-Math.exp(-dt*.5));else{rush*=Math.exp(-dt*.6);if(rush<.3)rush=0}u.value=Math.max(0,u.value-dt/(p?5.5:1.2))}
 if(late&&!E.pending()){root.classList.remove('flying');if(E.U.uF.value>.7){late=false;text();clock()}}HLM.gate.tick(dt,t,ez);a.tick&&a!==HLM.gate&&a.tick(dt,t,ez);guide(dt);
 to.set(...a.red.pos(t,E.view));E.red.lerp(to,first||a.red.rigid?1:ez(1.5));const p=E.project(E.red);$('red').style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-50%)`;
 if($('poem').classList.contains('on')){seat=seat||place(p);$('poem').style.transform=`translate(${seat[0]}px,${seat[1]}px)`}
 if(a===HLM.gate){const o=HLM.cabinet.off(E.view),v=new THREE.Vector3;for(const[id,x] of [['dl',-3.6],['dr',3.6]]){const q=E.project(v.set(x*o[3]+o[0],o[1]-6.9*o[3],.5));$(id).style.transform=`translate(${q[0].toFixed(1)}px,${Math.min(q[1],E.view.H-$('dl').offsetHeight-6).toFixed(1)}px) translateX(-50%)`}}
 if(first){first=false;$('msg').remove()}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
Promise.race([document.fonts.load('300px "Ma Shan Zheng"','红楼梦石头记情僧录风月宝鉴金陵十二钗正副册封').catch(()=>{}),wait(6000)]).then(()=>{
 const a=ALL.find(x=>'#'+x.id===location.hash)||HLM.gate;
 try{E.boot(cv,frame)}catch(e){console.error(e);$('msg').innerHTML='<small>这个浏览器没有开启 WebGL，花瓣画面显示不了</small>';return}
 E.show(HLM.book);go(a,{first:true})});
}
