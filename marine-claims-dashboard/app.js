function formatMoney(amount) {
  return '£' + Number(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

function renderClaims(list) {
  const tbody = document.getElementById('claimsBody');
  tbody.innerHTML = '';
  
  if (!list || list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="11" style="text-align:center; color:#666; padding:20px;">No claims found</td></tr>';
    return;
  }
  
  list.forEach(claim => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${claim.reference}</strong></td>
      <td>${claim.insured}</td>
      <td>${claim.cargoType || ''}</td>
      <td>${claim.route || ''}</td>
      <td>${formatMoney(claim.grossIncurred)}</td>
      <td>${formatMoney(claim.paid)}</td>
      <td>${formatMoney(claim.recovered)}</td>
      <td><strong>${formatMoney(claim.netIncurred)}</strong></td>
      <td><span class="badge ${claim.status.toLowerCase()}">${claim.status}</span></td>
      <td>${claim.handler || ''}</td>
      <td>${claim.description || ''}</td>
    `;
    tbody.appendChild(row);
  });
}

function updateStats(list) {
  if (!list) list = [];
  const total = list.length;
  const incurred = list.reduce((sum, c) => sum + Number(c.grossIncurred || 0), 0);
  const paid = list.reduce((sum, c) => sum + Number(c.paid || 0), 0);
  const recovered = list.reduce((sum, c) => sum + Number(c.recovered || 0), 0);
  const net = list.reduce((sum, c) => sum + Number(c.netIncurred || 0), 0);

  document.getElementById('totalClaims').textContent = total;
  document.getElementById('grossIncurred').textContent = formatMoney(incurred);
  document.getElementById('totalPaid').textContent = formatMoney(paid);
  document.getElementById('totalRecovered').textContent = formatMoney(recovered);
  document.getElementById('netIncurred').textContent = formatMoney(net);
}

function searchClaims() {
  const term = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!term) {
    renderClaims(claimsData);
    updateStats(claimsData);
    return;
  }
  const results = claimsData.filter(c =>
    c.reference.toLowerCase().includes(term) ||
    c.insured.toLowerCase().includes(term) ||
    (c.cargoType && c.cargoType.toLowerCase().includes(term)) ||
    (c.route && c.route.toLowerCase().includes(term)) ||
    (c.description && c.description.toLowerCase().includes(term)) ||
    (c.handler && c.handler.toLowerCase().includes(term))
  );
  renderClaims(results);
  updateStats(results);
}

function showAll() {
  document.getElementById('searchInput').value = '';
  document.getElementById('insuredInput').value = '';
  document.getElementById('insuredProfile').classList.add('hidden');
  renderClaims(claimsData);
  updateStats(claimsData);
}

function showInsured() {
  const name = document.getElementById('insuredInput').value.trim();
  const profile = document.getElementById('insuredProfile');

  if (!name) {
    alert('Please enter an insured name');
    return;
  }

  const insuredClaims = claimsData.filter(c =>
    c.insured.toLowerCase().includes(name.toLowerCase())
  );

  if (insuredClaims.length === 0) {
    alert('No claims found for: "' + name + '"');
    profile.classList.add('hidden');
    return;
  }

  const exactName = insuredClaims.find(c => 
    c.insured.toLowerCase() === name.toLowerCase()
  )?.insured || insuredClaims[0].insured;

  const premium = insuredData[exactName]?.premium || 0;
  const totalIncurred = insuredClaims.reduce((sum, c) => sum + Number(c.grossIncurred || 0), 0);
  const totalRecovered = insuredClaims.reduce((sum, c) => sum + Number(c.recovered || 0), 0);
  const totalNet = insuredClaims.reduce((sum, c) => sum + Number(c.netIncurred || 0), 0);
  const lossRatio = premium > 0 ? ((totalNet / premium) * 100).toFixed(1) : 'N/A';

  document.getElementById('insuredName').textContent = exactName;
  document.getElementById('p-premium').textContent = formatMoney(premium);
  document.getElementById('p-claims').textContent = insuredClaims.length;
  document.getElementById('p-incurred').textContent = formatMoney(totalIncurred);
  document.getElementById('p-recovered').textContent = formatMoney(totalRecovered);
  document.getElementById('p-net').textContent = formatMoney(totalNet);
  document.getElementById('p-ratio').textContent = lossRatio + '%';

  const listHtml = insuredClaims.map(c =>
    `<div style="padding:10px 0; border-bottom:1px solid #eee;">
      <strong>${c.reference}</strong> — ${c.cargoType || 'Cargo'}<br>
      Route: ${c.route || 'Not specified'}<br>
      Gross: ${formatMoney(c.grossIncurred)} | Paid: ${formatMoney(c.paid)} | Recovered: ${formatMoney(c.recovered)}<br>
      <em>Net Incurred: <strong>${formatMoney(c.netIncurred)}</strong></em> —
      <span class="badge ${c.status.toLowerCase()}">${c.status}</span>
     </div>`
  ).join('');
  document.getElementById('insuredClaimsList').innerHTML = listHtml;

  profile.classList.remove('hidden');
  renderClaims(insuredClaims);
  updateStats(insuredClaims);
}

// ✅ Load data when page opens
renderClaims(claimsData);
updateStats(claimsData);
console.log("✅ Claims loaded:", claimsData.length);

