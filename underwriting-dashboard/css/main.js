// ===== CHART.JS — DASHBOARD CHARTS =====
document.addEventListener('DOMContentLoaded', function() {
  // Premium Volume Chart
  const premiumCtx = document.getElementById('premiumChart');
  if (premiumCtx && typeof Chart !== 'undefined') {
    new Chart(premiumCtx, {
      type: 'bar',
      data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [{
          label: 'Monthly Premium (£)',
          data: [14200, 15800, 14900, 17200, 18500, 19800],
          backgroundColor: 'rgba(30, 64, 175, 0.6)',
          borderColor: 'rgba(30, 64, 175, 1)',
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '£' + value.toLocaleString();
              }
            }
          }
        }
      }
    });
  }

  // Industry Distribution Chart
  const industryCtx = document.getElementById('industryChart');
  if (industryCtx && typeof Chart !== 'undefined') {
    new Chart(industryCtx, {
      type: 'doughnut',
      data: {
        labels: ['Manufacturing', 'Retail', 'Transport', 'Healthcare', 'Technology'],
        datasets: [{
          data: [28, 24, 20, 16, 12],
          backgroundColor: [
            '#1e40af',
            '#16a34a',
            '#f59e0b',
            '#8b5cf6',
            '#ec4899'
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { padding: 15, font: { size: 12 } }
          }
        }
      }
    });
  }

  // ===== CALCULATOR FUNCTIONS =====
  // Premium Calculator
  const calcPremium = document.getElementById('calcPremium');
  if (calcPremium) {
    calcPremium.addEventListener('click', function() {
      const base = parseFloat(document.getElementById('basePremium').value) || 0;
      const risk = parseFloat(document.getElementById('riskFactor').value) || 1;
      const fee = parseFloat(document.getElementById('brokerFee').value) || 0;
      const result = base * risk + fee;
      const resultEl = document.getElementById('premiumResult');
      if (resultEl) {
        resultEl.textContent = '£' + result.toFixed(2);
      }
    });
  }

  // Renewal Calculator
  const calcRenewal = document.getElementById('calcRenewal');
  if (calcRenewal) {
    calcRenewal.addEventListener('click', function() {
      const current = parseFloat(document.getElementById('currentPremium').value) || 0;
      const increase = parseFloat(document.getElementById('increasePct').value) || 0;
      const newPremium = current * (1 + increase / 100);
      const diff = newPremium - current;
      const resultEl = document.getElementById('renewalResult');
      if (resultEl) {
        resultEl.textContent = '£' + newPremium.toFixed(2);
      }
      const diffEl = document.getElementById('renewalDiff');
      if (diffEl) {
        diffEl.textContent = '£' + diff.toFixed(2) + ' (' + increase + '%)';
      }
    });
  }

  // ===== SETTINGS PAGE =====
  const saveSettings = document.getElementById('saveSettings');
  if (saveSettings) {
    saveSettings.addEventListener('click', function() {
      alert('Settings saved successfully!');
    });
  }
});
