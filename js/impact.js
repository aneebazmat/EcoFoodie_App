/* ============================================================
   EcoFoodie – Impact Tracker JavaScript (impact.js)
   Handles: Carbon savings calculator, progress bars animation
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   1. Carbon Savings Calculator
   Based on research: avg UK supermarket delivery
   emits ~3.5kg CO2 per £50 grocery shop,
   whereas local farm pickup emits ~0.3kg CO2 per £50.
────────────────────────────────────────── */
(function initCalculator() {
  const form        = document.getElementById('carbonCalcForm');
  if (!form) return;

  const weeklySpendInput  = document.getElementById('weeklySpend');
  const shoppingTypeInput = document.getElementById('shoppingType');
  const resultsPlaceholder = document.getElementById('resultsPlaceholder');
  const resultsContent    = document.getElementById('resultsContent');

  /* CO2 factors (kg per £1 spent) - based on Defra guidelines */
  const CO2_FACTORS = {
    'supermarket-drive': 0.085,   /* Driving to supermarket */
    'supermarket-delivery': 0.070,/* Supermarket home delivery */
    'online-national': 0.095,     /* National online food delivery */
  };
  const ECOFOODIE_FACTOR = 0.006;  /* Local farm pickup per £1 */

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateSavings();
  });

  function calculateSavings() {
    const weeklySpend   = parseFloat(weeklySpendInput.value);
    const shoppingType  = shoppingTypeInput.value;

    if (isNaN(weeklySpend) || weeklySpend <= 0) {
      weeklySpendInput.style.borderColor = 'var(--red-error)';
      weeklySpendInput.focus();
      return;
    }
    weeklySpendInput.style.borderColor = '';

    const traditionalFactor = CO2_FACTORS[shoppingType] || CO2_FACTORS['supermarket-drive'];

    /* Calculate CO2 emissions */
    const weeklyCO2Traditional = weeklySpend * traditionalFactor;
    const weeklyCO2EcoFoodie   = weeklySpend * ECOFOODIE_FACTOR;
    const weeklySaving         = weeklyCO2Traditional - weeklyCO2EcoFoodie;
    const annualSaving         = weeklySaving * 52;

    /* Equivalents */
    const treesToPlant    = (annualSaving / 21).toFixed(1);      /* 1 tree absorbs ~21kg CO2/year */
    const carMilesAvoided = (annualSaving / 0.17).toFixed(0);    /* 0.17kg CO2 per mile */

    /* Show results */
    if (resultsPlaceholder) resultsPlaceholder.style.display = 'none';
    if (resultsContent) {
      resultsContent.classList.add('visible');

      /* Animate the big number */
      const bigNum = document.getElementById('resultBigNum');
      if (bigNum) animateResultNum(bigNum, annualSaving, 1);

      /* Breakdown rows */
      setResultRow('resultTraditional', weeklyCO2Traditional.toFixed(2) + ' kg CO₂/week');
      setResultRow('resultEcoFoodie',   weeklyCO2EcoFoodie.toFixed(2) + ' kg CO₂/week');
      setResultRow('resultWeeklySave',  '✅ ' + weeklySaving.toFixed(2) + ' kg CO₂ saved');
      setResultRow('resultAnnualSave',  '🌍 ' + annualSaving.toFixed(1) + ' kg CO₂/year');
      setResultRow('resultTrees',       '🌳 ' + treesToPlant + ' trees equivalent');
      setResultRow('resultMiles',       '🚗 ' + Number(carMilesAvoided).toLocaleString() + ' car miles avoided');
    }
  }

  function setResultRow(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function animateResultNum(el, target, decimals) {
    const duration = 1600;
    const start    = performance.now();
    const easeOut  = t => 1 - Math.pow(1 - t, 3);
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = (target * easeOut(progress)).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(tick);
  }
})();

/* ──────────────────────────────────────────
   2. Progress Bars Animation
────────────────────────────────────────── */
(function initProgressBars() {
  const bars = document.querySelectorAll('.progress-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar    = entry.target;
        const target = bar.dataset.width || '0';
        // Small delay for staggered feel
        setTimeout(() => { bar.style.width = target + '%'; }, 100);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
})();

/* ──────────────────────────────────────────
   3. Live Ticker – simulates real-time updates
   Adds small random increments every few seconds
────────────────────────────────────────── */
(function initLiveTicker() {
  const co2El    = document.getElementById('liveCO2');
  const milesEl  = document.getElementById('liveMiles');
  const farmsEl  = document.getElementById('liveFarms');
  const ordersEl = document.getElementById('liveOrders');

  if (!co2El) return;

  let co2    = 58420;
  let miles  = 142800;
  let farms  = 47;
  let orders = 12350;

  function tick() {
    co2    += Math.floor(Math.random() * 3);
    miles  += Math.floor(Math.random() * 8);
    orders += Math.floor(Math.random() * 2);

    if (co2El)    co2El.textContent    = co2.toLocaleString();
    if (milesEl)  milesEl.textContent  = miles.toLocaleString();
    if (farmsEl)  farmsEl.textContent  = farms;
    if (ordersEl) ordersEl.textContent = orders.toLocaleString();
  }

  /* Initial set */
  tick();
  /* Update every 3 seconds to simulate live data */
  setInterval(tick, 3000);
})();
