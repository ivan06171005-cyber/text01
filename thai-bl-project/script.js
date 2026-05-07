// ══ 開場特效啟動 ══
(function(){
  const reveal = document.getElementById('introReveal');
  if(reveal) {
    const stripDelays = [0, 0.62, 1.24, 1.86, 2.48, 3.1];
    stripDelays.forEach((d,i)=>{
      setTimeout(()=>{
        const dot = document.getElementById('fsdot'+i);
        if(dot) dot.classList.add('lit');
      }, (d + 0.55)*1000);
    });
    setTimeout(()=>{ reveal.classList.add('show'); }, 4400);
  }
})();

function dismissIntro(){
  const o = document.getElementById('intro-overlay');
  if(o) {
    o.classList.add('fade-out');
    setTimeout(()=> o.remove(), 1000);
  }
}

// ══ 頁面交互功能 ══
function switchTab(idx){
  const panels = document.querySelectorAll('.tab-panel');
  const tabs = document.querySelectorAll('.tab');
  panels.forEach((p, i) => p.classList.toggle('active', i === idx));
  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
}

function moveBiz(dir) {
  const track = document.getElementById('bizTrack');
  if(!track) return;
  window.bizIdx = (window.bizIdx || 0) + dir;
  track.style.transform = `translateX(-${(window.bizIdx % 4) * 100}%)`;
}

// 星空效果
const starsEl = document.getElementById('stars');
if(starsEl){
  for(let i=0; i<50; i++){
    const s = document.createElement('div');
    s.style.cssText = `position:absolute; width:2px; height:2px; background:white; left:${Math.random()*100}%; top:${Math.random()*100}%;`;
    starsEl.appendChild(s);
  }
}