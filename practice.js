let speed=1,seq=[],idx=0;
const songs={Uganda:[67,64,60,67,57,60,64,60,60,60,60,62,60,57,57,55,57,60,64,64,65,64,62,60,62,64,62,60],Bunyoro:[60,62,64,67,64,62,60,62,64,65,64,62,60,62,60],Twinkle:[60,60,67,67,69,69,67,65,65,64,64,62,62,60],Mary:[64,62,60,62,64,64,64,62,62,62,64,67,67]};
let bar=document.createElement('div');bar.style.cssText='position:fixed;top:52px;left:0;right:0;text-align:center;z-index:9';
bar.innerHTML=`<select id="song"><option>Uganda</option><option>Bunyoro</option><option>Twinkle</option><option>Ode</option><option>Mary</option></select> <button id="demo">▶ Demo</button> <button id="startP">🎯 Practice</button> <button id="slow">🐢 Slow: OFF</button> <span id="msg"></span>`;
document.body.appendChild(bar);
const key=m=>document.querySelector(`[data-midi="${m}"]`);
const clear=()=>document.querySelectorAll('[data-midi]').forEach(k=>k.style.background='');
function show(){clear();if(idx<seq.length){let k=key(seq[idx]);if(k)k.style.background='#22c55e';msg.textContent=(idx+1)+'/'+seq.length}else msg.textContent='🎉 Done!'}
slow.onclick=()=>{speed=speed==1?2:1;slow.textContent=speed==2?'🐢 Slow: ON':'🐢 Slow: OFF'};
demo.onclick=()=>{seq=songs[document.getElementById('song').value];try{ctx=ctx||new(window.AudioContext||webkitAudioContext)();ctx.resume()}catch(e){}seq.forEach((m,i)=>setTimeout(()=>{let k=key(m);play(m,k)},i*500*speed))};
startP.onclick=()=>{seq=songs[song.value];idx=0;show()};
document.addEventListener('pointerdown',e=>{let k=e.target.closest('[data-midi]');if(!k||!seq.length||idx>=seq.length)return;if(+k.dataset.midi==seq[idx]){idx++;show()}else msg.textContent='❌ Try green key'});
let cap=[],cb=document.createElement('div');cb.style.cssText='position:fixed;bottom:70px;left:5px;right:5px;background:#000;color:#0f0;z-index:9999;padding:8px;word-break:break-all';cb.textContent='tap keys, tap here to clear';document.body.appendChild(cb);cb.onclick=()=>{cap=[];cb.textContent='cleared'};document.addEventListener('pointerdown',e=>{let k=e.target.closest('[data-midi]');if(k){cap.push(k.dataset.midi);cb.textContent=cap.join(',')}});
