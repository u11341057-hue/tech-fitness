(() => {
  const modal = document.querySelector('#modal');
  const overlay = document.querySelector('#overlay');
  const close = document.querySelector('#modalClose');
  const firstStart = document.querySelector('.start');
  if (!modal || !firstStart) return;

  let timerId;
  let secondsLeft = 120;
  let recoverySeconds = 180;
  const setModal = (html) => {
    modal.innerHTML = `<button class="modal-close" id="fitnessClose">×</button>${html}`;
    modal.classList.add('open'); overlay.classList.add('open');
    document.querySelector('#fitnessClose').onclick = closeFitness;
  };
  const closeFitness = () => { clearInterval(timerId); modal.classList.remove('open'); overlay.classList.remove('open'); };
  const startCountdown = () => {
    secondsLeft = 120;
    setModal(`<p class="kicker">心肺功能｜60 BPM</p><h2>2 分鐘節奏坐站</h2><p>跟著每秒一次的節拍完成坐下與站起。保持安全、穩定的動作，若感到不適請立即停止。</p><div class="fitness-timer" id="exerciseTimer">02:00</div><div class="beat"><span></span><b>準備開始</b><small>坐下 ↔ 站起</small></div><button class="fitness-button" id="finishExercise">完成測試並進入恢復</button>`);
    document.querySelector('#finishExercise').onclick = finishExercise;
    timerId = setInterval(() => {
      secondsLeft -= 1;
      const el = document.querySelector('#exerciseTimer');
      if (!el) return clearInterval(timerId);
      el.textContent = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
      if (secondsLeft <= 0) finishExercise();
    }, 1000);
  };
  const finishExercise = () => {
    clearInterval(timerId); recoverySeconds = 180;
    setModal(`<p class="kicker">恢復心率紀錄</p><h2>接下來 3 分鐘保持站立</h2><p>請在第 1、2、3 分鐘結束時，輸入手錶或量測設備顯示的心率（BPM）。</p><div class="recovery-clock" id="recoveryClock">03:00</div><div class="heart-inputs"><label>第 1 分鐘<input id="hr1" type="number" min="30" max="220" placeholder="BPM"></label><label>第 2 分鐘<input id="hr2" type="number" min="30" max="220" placeholder="BPM"></label><label>第 3 分鐘<input id="hr3" type="number" min="30" max="220" placeholder="BPM"></label></div><button class="fitness-button" id="calculateFitness">計算改良體力指數</button>`);
    document.querySelector('#calculateFitness').onclick = calculate;
    timerId = setInterval(() => {
      recoverySeconds -= 1;
      const el = document.querySelector('#recoveryClock');
      if (!el) return clearInterval(timerId);
      el.textContent = `${String(Math.floor(recoverySeconds / 60)).padStart(2, '0')}:${String(recoverySeconds % 60).padStart(2, '0')}`;
      if (recoverySeconds <= 0) clearInterval(timerId);
    }, 1000);
  };
  const calculate = () => {
    const values = [1, 2, 3].map(i => Number(document.querySelector(`#hr${i}`).value));
    if (values.some(v => !Number.isFinite(v) || v < 30 || v > 220)) return alert('請輸入 30–220 BPM 的三筆心率。');
    const index = Math.round((120 * 100) / (2 * values.reduce((a, b) => a + b, 0)) * 10) / 10;
    localStorage.setItem('lastCardioResult', JSON.stringify({ index, values, date: new Date().toISOString() }));
    clearInterval(timerId);
    setModal(`<p class="kicker">測試完成</p><h2>改良體力指數</h2><div class="result-score">${index}<small>分</small></div><p>本次恢復心率：${values.join(' / ')} BPM。分數越高通常代表恢復較快；此結果僅供體適能追蹤，不作為醫療診斷。</p><button class="fitness-button" id="doneFitness">完成</button>`);
    document.querySelector('#doneFitness').onclick = closeFitness;
  };
  firstStart.onclick = startCountdown;
  close.onclick = closeFitness;
})();
