let speed=1,seq=[],idx=0;
const songs={Twinkle:[60,60,67,67,69,69,67,65,65,64,64,62,62,60],Ode:[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62],Mary:[64,62,60,62,64,64,64,62,62,62,64,67,67]};
let bar=document.createElement('div');bar.style.cssText='position:fixed;top:52px;left:0;right:0;text-align:center;z-index:9';
bar.innerHTML=`<select id="song"><option>Twinkle</option><option>Ode</option><option>Mary</option></select> <button id="demo">▶ Demo</button> <button id="startP">🎯 Practice</button> <button id="slow">🐢 Slow: OFF</button> <span id="msg"></span>`;
document.body.appendChild(bar);
const key=m=>document.querySelector(`[data-midi="${m}"]`);
const clear=()=>document.querySelectorAll('.key').forEach(k=>k.style.outline='');
function show(){clear();if(idx<seq.length){let k=key(seq[idx]);if(k)k.style.outline='4px solid #22c55e';msg.textContent=(idx+1)+'/'+seq.length}else msg.textContent='🎉 Done!'}
slow.onclick=()=>{speed=speed==1?2:1;slow.textContent=speed==2?'🐢 Slow: ON':'🐢 Slow: OFF'};
demo.onclick=()=>{seq=songs[song.value];seq.forEach((m,i)=>setTimeout(()=>{let k=key(m);if(k)k.click()},i*450*speed))};
startP.onclick=()=>{seq=songs[song.value];idx=0;show()};
document.addEventListener('click',e=>{let k=e.target.closest('[data-midi]');if(!k||!seq.length)return;if(+k.dataset.midi==seq[idx]){idx++;show()}else msg.textContent='❌ Try green key'});
