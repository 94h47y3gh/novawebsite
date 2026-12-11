(() => {
  const spinButton = document.getElementById('spinButton');
  const solStage = document.getElementById('solStage');
  const usdtStage = document.getElementById('usdtStage');
  const solValue = document.getElementById('solValue');
  const usdtValue = document.getElementById('usdtValue');
  const statusText = document.getElementById('statusText');
  const resultStatus = document.getElementById('resultStatus');
  const resultText = document.getElementById('resultText');
  const resultBar = document.getElementById('resultBar');
  const demoNote = document.getElementById('demoNote');
  const walletButton = document.getElementById('walletButton');

  const FINAL_SOL = '6';
  const FINAL_USDT = '1420';
  const SPIN_DURATION = 5200;
  const FLIP_INTERVAL = 115;
  let spinning = false;
  let spinTimers = [];

  const randomSol = () => (Math.random() * 9.8 + 0.1).toFixed(2);
  const randomUsdt = () => String(Math.floor(Math.random() * 4900 + 100));

  function setValue(element, stage, value) {
    element.textContent = value;
    // Removing and re-adding the class restarts the CSS Y-axis animation.
    stage.classList.remove('is-spinning');
    void stage.offsetWidth;
    stage.classList.add('is-spinning');
  }

  function schedule(callback, delay) {
    const timer = window.setTimeout(callback, delay);
    spinTimers.push(timer);
  }

  function finishSpin() {
    spinTimers.forEach(window.clearTimeout);
    spinTimers = [];
    setValue(solValue, solStage, FINAL_SOL);
    setValue(usdtValue, usdtStage, FINAL_USDT);
    solStage.classList.remove('is-spinning');
    usdtStage.classList.remove('is-spinning');
    statusText.textContent = 'COMPLETE';
    resultStatus.textContent = 'SUCCESS';
    resultText.textContent = `${FINAL_SOL} SOL + ${FINAL_USDT} USDT`;
    resultBar.classList.add('is-complete');
    spinButton.disabled = false;
    spinButton.textContent = 'SPIN AGAIN ↗';
    demoNote.textContent = 'DEMO COMPLETE · SAMPLE VALUES ONLY · NO REAL REWARDS OR WALLET CONNECTION';
    spinning = false;
    spinTimers = [];
  }

  function startSpin() {
    if (spinning) return;
    spinning = true;
    spinTimers.forEach(window.clearTimeout);
    spinTimers = [];

    spinButton.disabled = true;
    spinButton.textContent = 'SPINNING…';
    statusText.textContent = 'REELS IN MOTION';
    resultStatus.textContent = 'RUNNING';
    resultText.textContent = 'Calculating both results…';
    resultBar.classList.remove('is-complete');
    demoNote.textContent = 'DUAL SPIN IN PROGRESS · PLEASE WAIT';

    // Both reels update together, with a rapid 3D rotateY flip on every update.
    const startedAt = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startedAt;
      if (elapsed >= SPIN_DURATION - 250) {
        finishSpin();
        return;
      }
      setValue(solValue, solStage, randomSol());
      setValue(usdtValue, usdtStage, randomUsdt());
      schedule(tick, FLIP_INTERVAL);
    };
    tick();
    schedule(finishSpin, SPIN_DURATION);
  }

  spinButton.addEventListener('click', startSpin);
  walletButton.addEventListener('click', () => {
    window.alert('Wallet connection is not enabled in this demo.');
  });
})();
