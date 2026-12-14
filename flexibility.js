(() => {
  const modal = document.querySelector('#modal');
  const overlay = document.querySelector('#overlay');
  const start = document.querySelectorAll('.start')[1];
  if (!modal || !overlay || !start) return;
  let stream;
  const stop = () => { if (stream) stream.getTracks().forEach(track => track.stop()); stream = null; };
  const close = () => { stop(); modal.classList.remove('open'); overlay.classList.remove('open'); };
  const open = html => { modal.innerHTML = `<button class="modal-close" id="flexClose" aria-label="關閉檢測">×</button>${html}`; modal.classList.add('open'); overlay.classList.add('open'); document.querySelector('#flexClose').onclick = close; };
  start.onclick = () => {
    open(`<p class="kicker">柔軟度｜側面攝影</p><h2>傳統坐姿體前彎</h2><div class="camera-frame"><video id="flexCamera" autoplay playsinline muted></video><div class="camera-guide flex-guide"></div><span id="flexStatus">正在啟動鏡頭…</span></div><p class="camera-note">坐在地面、雙腿伸直，腳尖位置為 0。側身伸手向前，保持膝蓋貼地後按下拍攝。</p><button class="fitness-button" id="captureFlex" disabled>拍攝側面畫面</button>`);
    const video = document.querySelector('#flexCamera');
    if (!navigator.mediaDevices?.getUserMedia) { document.querySelector('#flexStatus').textContent = '此瀏覽器不支援相機功能。'; return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }).then(s => { stream = s; video.srcObject = s; document.querySelector('#flexStatus').textContent = '鏡頭已開啟，請完成伸展姿勢'; const button = document.querySelector('#captureFlex'); button.disabled = false; button.onclick = () => { open(`<p class="kicker">量測指尖位置</p><h2>以腳尖為 0 計算距離</h2><p>請依側面畫面估算指尖相對腳尖的位置；超過腳尖請輸入正數，未達腳尖請輸入負數。</p><div class="distance-input"><label>指尖距離（公分）<input id="flexDistance" type="number" step="0.1" placeholder="例如：3.5 或 -2"></label><small>正數＝超過腳尖　負數＝未達腳尖</small></div><button class="fitness-button" id="saveFlex">儲存本次成績</button>`); document.querySelector('#saveFlex').onclick = () => { const value = Number(document.querySelector('#flexDistance').value); if (!Number.isFinite(value) || value < -80 || value > 80) return alert('請輸入 -80 至 80 公分的有效距離。'); localStorage.setItem('lastFlexibilityResult', JSON.stringify({ distance: value, date: new Date().toISOString() })); open(`<p class="kicker">測試完成</p><h2>坐姿體前彎</h2><div class="result-score">${value > 0 ? '+' : ''}${value}<small> cm</small></div><p>${value >= 0 ? '指尖超過腳尖' : '指尖未達腳尖'}。此結果已儲存於本機紀錄。</p><button class="fitness-button" id="doneFlex">完成</button>`); document.querySelector('#doneFlex').onclick = close; }; }; }).catch(() => { document.querySelector('#flexStatus').textContent = '無法取得鏡頭權限，請允許瀏覽器使用相機。'; });
  };
})();
