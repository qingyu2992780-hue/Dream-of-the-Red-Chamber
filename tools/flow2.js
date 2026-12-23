/* 主流程：穿行、> <、点、续看、改窗口大小 */
const {chromium}=require('playwright');
(async()=>{const D=require('path').join(__dirname,'..'),b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:480,height:300}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text().slice(0,200)));
await p.route('**/three.min.js',r=>r.fulfill({path:D+'/vendor/three.min.js',contentType:'text/javascript'}));
const st=()=>p.evaluate(()=>[HLM.act.id,HLM.act.k,'f='+HLM.engine.U.uF.value.toFixed(2),'飞='+document.documentElement.classList.contains('flying'),'字='+document.getElementById('say').textContent.trim().slice(0,12)].join(' ')),sk=s=>p.evaluate(s=>HLM.engine.skip(s),s),say=async n=>console.log(n,'→',await st());
await p.goto('file://'+D+'/index.html');await p.waitForFunction(()=>!document.getElementById('msg'));await p.evaluate(()=>{HLM.gate.open();HLM.engine.skip(5);document.getElementById('start').click();HLM.engine.skip(4)});await say('穿行中');
await p.keyboard.press('ArrowRight');await sk(.1);await say('穿行中点>');await sk(6);await say('聚成天');
await p.keyboard.press('ArrowRight');await say('> 到');await sk(6);await p.waitForTimeout(5200);await say('书名放着不动5秒');
await p.evaluate(()=>document.querySelector('[data-k="4"]').click());await say('点红楼梦');await p.keyboard.press('ArrowRight');await say('> 到');await sk(8);
await p.mouse.click(240,120);await say('点画面一次');await p.keyboard.press(' ');await say('空格一次');await p.waitForTimeout(8700);await say('放着不动8.7秒');
await p.keyboard.press('ArrowRight');await say('> 到');await sk(8);await p.mouse.click(240,120);await p.mouse.click(240,120);await say('点两次');
await p.keyboard.press('ArrowLeft');await say('< 到');for(let i=0;i<2;i++)await p.keyboard.press('ArrowRight');await say('末幕后 >');console.log('提示:',await p.textContent('#tell'));
await sk(8);await p.evaluate(()=>{document.getElementById('cont').click();HLM.engine.skip(2.4)});await say('续看进入');await sk(10);await say('续看完成');
await p.setViewportSize({width:300,height:520});await p.waitForTimeout(500);console.log('改窗口后 错误',errs);await b.close()})().catch(e=>{console.log(String(e).slice(0,400));process.exit(1)});
