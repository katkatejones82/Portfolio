// ==========================================
// calculators.js — Underwriting Calculators
// ==========================================

let activeCalc = null;

// === CALCULATOR TEMPLATES ===
const calcTemplates = {
  premium: {
    title: 'Premium Calculator',
    html: `
      <div class="form-row">
        <div class="form-group">
          <label>Sum Insured (£)</label>
          <input type="number" id="sum-insured" placeholder="e.g. 100000">
        </div>
        <div class="form-group">
          <label>Rate (%)</label>
          <input type="number" id="rate" step="0.01" placeholder="e.g. 0.25">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Adjustment (£)</label>
          <input type="number" id="adjustment" value="0" placeholder="0">
        </div>
        <div class="form-group">
          <label>Tax (%)</label>
          <input type="number" id="tax" value="0" placeholder="0">
        </div>
      </div>
      <button class="btn btn-primary" onclick="calcPremium()">Calculate</button>
    `,
    resultId: 'premium-result'
  },
  excess: {
    title: 'Excess & Deductible',
    html: `
      <div class="form-row">
        <div class="form-group">
          <label>Claim Amount (£)</label>
          <input type="number" id="claim-amount" placeholder="e.g. 5000">
        </div>
        <div class="form-group">
          <label>Policy Excess (£)</label>
          <input type="number" id="excess" placeholder="e.g. 250">
        </div>
      </div>
      <button class="btn btn-primary" onclick="calcExcess()">Calculate</button>
    `,
    resultId: 'excess-result'
  },
  commission: {
    title: 'Commission Calculator',
    html: `
      <div class="form-row">
        <div class="form-group">
          <label>Gross Premium (£)</label>
          <input type="number" id="gross-premium" placeholder="e.g. 1000">
        </div>
        <div class="form-group">
          <label>Commission (%)</label>
          <input type="number" id="comm-rate" step="0.1" placeholder="e.g. 10">
        </div>
      </div>
      <button class="btn btn-primary" onclick="calcCommission()">Calculate</button>
    `,
    resultId: 'comm-result'
  },
  inflation: {
    title: 'Inflation / Escalation',
    html: `
      <div class="form-row">
        <div class="form-group">
          <label>Current Value (£)</label>
          <input type="number" id="current-value" placeholder="e.g. 10000">
        </div>
        <div class="form-group">
          <label>Annual Rate (%)</label>
          <input type="number" id="inf-rate" step="0.1" placeholder="e.g. 3.5">
        </div>
      </div>
      <div class="form-group">
        <label>Number of Years</label>
        <input type="number" id="years" placeholder="e.g. 5">
      </div>
      <button class="btn btn-primary" onclick="calcInflation()">Calculate</button>
    `,
    resultId: 'inf-result'
  },
  rate: {
    title: 'Rate & Amount Converter',
    html: `
      <div class="form-group">
        <label>Sum Insured (£)</label>
        <input type="number" id="rate-sum" placeholder="e.g. 100000">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Rate (%)</label>
          <input type="number" id="rate-rate" step="0.001" placeholder="e.g. 0.15">
        </div>
        <div class="form-group">
          <label>Amount (£)</label>
          <input type="number" id="rate-amount" placeholder="e.g. 150">
        </div>
      </div>
      <button class="btn btn-primary" onclick="calcRate()">Convert</button>
    `,
    resultId: 'rate-result'
  },
  currency: {
    title: 'Currency Converter',
    html: `
      <div class="form-group">
        <label>Amount</label>
        <input type="number" id="curr-amount" placeholder="e.g. 1000">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>From</label>
          <select id="curr-from">
            <option value="GBP" selected>GBP (£)</option>
            <option value="EUR">EUR (€)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
        <div class="form-group">
          <label>To</label>
          <select id="curr-to">
            <option value="GBP">GBP (£)</option>
            <option value="EUR" selected>EUR (€)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
      </div>
      <button class="btn btn-primary" onclick="calcCurrency()">Convert</button>
    `,
    resultId: 'curr-result'
  }
};

// Exchange rates (simplified)
const exchangeRates = {
  GBP: { EUR: 1.17, USD: 1.25, GBP: 1 },
  EUR: { GBP: 0.85, USD: 1.07, EUR: 1 },
  USD: { GBP: 0.80, EUR: 0.94, USD: 1 }
};

// === SHOW SELECTED CALCULATOR ===
function showCalculator(type) {
  const calc = calcTemplates[type];
  if (!calc) return;
  
  activeCalc = type;
  document.getElementById('calc-title').textContent = calc.title;
  document.getElementById('calc-body').innerHTML = calc.html;
  document.getElementById('calc-result').innerHTML = '';
  document.getElementById('calc-panel').style.display = 'block';
}

function closePanel() {
  document.getElementById('calc-panel').style.display = 'none';
  activeCalc = null;
}

// === PREMIUM CALCULATOR ===
function calcPremium() {
  const sumInsured = parseFloat(document.getElementById('sum-insured').value) || 0;
  const rate = parseFloat(document.getElementById('rate').value) || 0;
  const adjustment = parseFloat(document.getElementById('adjustment').value) || 0;
  const tax = parseFloat(document.getElementById('tax').value) || 0;
  
  const basePremium = sumInsured * (rate / 100);
  const preTax = basePremium + adjustment;
  const taxAmount = preTax * (tax / 100);
  const total = preTax + taxAmount;
  
  document.getElementById('calc-result').innerHTML = `
    <div class="result-box">
      <div class="result-label">Total Premium</div>
      <div class="result-value">£${total.toFixed(2)}</div>
      <div class="result-breakdown">
        Base Premium: £${basePremium.toFixed(2)}<br>
        Adjustment: ${adjustment >= 0 ? '+' : ''}£${adjustment.toFixed(2)}<br>
        Tax (${tax}%): £${taxAmount.toFixed(2)}
      </div>
    </div>
  `;
}

// === EXCESS CALCULATOR ===
function calcExcess() {
  const claimAmount = parseFloat(document.getElementById('claim-amount').value) || 0;
  const excess = parseFloat(document.getElementById('excess').value) || 0;
  
  const payable = Math.max(0, claimAmount - excess);
  
  document.getElementById('calc-result').innerHTML = `
    <div class="result-box">
      <div class="result-label">Insurer Pays</div>
      <div class="result-value">£${payable.toFixed(2)}</div>
      <div class="result-breakdown">
        Claim: £${claimAmount.toFixed(2)} — Excess: £${excess.toFixed(2)}<br>
        You pay: £${Math.min(excess, claimAmount).toFixed(2)}
      </div>
    </div>
  `;
}

// === COMMISSION CALCULATOR ===
function calcCommission() {
  const gross = parseFloat(document.getElementById('gross-premium').value) || 0;
  const rate = parseFloat(document.getElementById('comm-rate').value) || 0;
  
  const commission = gross * (rate / 100);
  const net = gross - commission;
  
  document.getElementById('calc-result').innerHTML = `
    <div class="result-box">
      <div class="result-label">Net to Insurer</div>
      <div class="result-value">£${net.toFixed(2)}</div>
      <div class="result-breakdown">
        Gross Premium: £${gross.toFixed(2)}<br>
        Commission (${rate}%): £${commission.toFixed(2)}
      </div>
    </div>
  `;
}

// === INFLATION CALCULATOR ===
function calcInflation() {
  const current = parseFloat(document.getElementById('current-value').value) || 0;
  const rate = parseFloat(document.getElementById('inf-rate').value) || 0;
  const years = parseFloat(document.getElementById('years').value) || 0;
  
  const future = current * Math.pow(1 + (rate / 100), years);
  
  document.getElementById('calc-result').innerHTML = `
    <div class="result-box">
      <div class="result-label">Future Value</div>
      <div class="result-value">£${future.toFixed(2)}</div>
      <div class="result-breakdown">
        ${years} years at ${rate}% p.a.<br>
        Increase: £${(future - current).toFixed(2)}
      </div>
    </div>
  `;
}

// === RATE & AMOUNT CONVERTER ===
function calcRate() {
  const sumInsured = parseFloat(document.getElementById('rate-sum').value) || 0;
  const rate = parseFloat(document.getElementById('rate-rate').value) || 0;
  const amount = parseFloat(document.getElementById('rate-amount').value) || 0;
  
  let resultRate, resultAmount;
  if (sumInsured && rate) {
    resultAmount = sumInsured * (rate / 100);
    resultRate = rate;
  } else if (sumInsured && amount) {
    resultRate = (amount / sumInsured) * 100;
    resultAmount = amount;
  } else {
    document.getElementById('calc-result').innerHTML = '<p style="color: var(--muted)">Enter Sum Insured + Rate OR Sum Insured + Amount</p>';
    return;
  }
  
  document.getElementById('calc-result').innerHTML = `
    <div class="result-box">
      <div class="result-label">Converted Values</div>
      <div class="result-value">£${resultAmount.toFixed(2)}</div>
      <div class="result-breakdown">
        Rate: ${resultRate.toFixed(4)}%<br>
        Sum Insured: £${sumInsured.toLocaleString()}
      </div>
    </div>
  `;
}

// === CURRENCY CONVERTER ===
function calcCurrency() {
  const amount = parseFloat(document.getElementById('curr-amount').value) || 0;
  const from = document.getElementById('curr-from').value;
  const to = document.getElementById('curr-to').value;
  
  const rate = exchangeRates[from][to];
  const result = amount * rate;
  
  const symbols = { GBP: '£', EUR: '€', USD: '$' };
  
  document.getElementById('calc-result').innerHTML = `
    <div class="result-box">
      <div class="result-label">Converted Amount</div>
      <div class="result-value">${symbols[to]}${result.toFixed(2)}</div>
      <div class="result-breakdown">
        ${symbols[from]}${amount.toFixed(2)} × ${rate.toFixed(4)} = ${symbols[to]}${result.toFixed(2)}
      </div>
    </div>
  `;
}

console.log('✅ Calculators initialized');
