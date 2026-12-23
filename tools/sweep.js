/* 用鼠标扫花，看扫到一半、扫完、放下锄头、盖上新土 */
const {chromium}=require('playwright');
(async()=>{const D=require('path').join(__dirname,'..'),[tag,w,h,mode]=process.argv.slice(2),b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+w,height:+h},hasTouch:mode==='touch'});p.on('pageerror',e=>console.log(tag,'ERR',e.message,(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,900)));
await p.route('**/three.min.js',r=>r.fulfill({path:D+'/vendor/three.min.js',contentType:'text/javascript'}));
await p.goto('file://'+D+'/index.html#bury');await p.waitForFunction(()=>!document.getElementById('msg'));await p.addStyleTag({content:'#say>*{animation:none!important}'});
const st=async n=>console.log(tag,n,await p.evaluate(()=>[HLM.act.id,HLM.act.k,document.getElementById('say').textContent.trim().slice(0,8)].join(' '))),shot=async i=>{await p.waitForTimeout(500);await p.screenshot({path:`${D}/tools/out/v_${tag}_${i}.png`})};
await p.evaluate(()=>HLM.engine.skip(5));let i=0;
if(mode==='idle'){for(const s of [20,25,30,40]){await p.evaluate(s=>HLM.engine.skip(s),s);await st('放着不动+'+s)}await shot(0);await b.close();return}
const mv=async(y0,y1)=>{for(let y=y0;y<y1;y+=.07){for(let x=.04;x<=1;x+=.06)await p.mouse.move(w*(Math.round(y*100)%14?x:1-x),h*y);await p.evaluate(()=>HLM.engine.skip(.25))}};
await mv(.5,.68);await p.evaluate(()=>HLM.engine.skip(3));await st('扫了一半');await shot(i++);await mv(.68,1);await p.evaluate(()=>HLM.engine.skip(1));await st('扫完');await shot(i++);await p.evaluate(()=>HLM.engine.skip(5));await shot(i++);
await p.mouse.click(w*.5,h*.4);await p.evaluate(()=>HLM.engine.skip(7));await st('再点一下');await shot(i++);await b.close()})().catch(e=>{console.log(String(e).slice(0,300));process.exit(1)});
