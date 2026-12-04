// ==========================================
// claims.js — Claims Register Logic
// ==========================================

// === POPULATE CLAIMS TABLE ===
function populateClaimsTable() {
  const tbody = document.getElementById('claims-table-body');
  if (!tbody || !window.AppData) return;
  
  tbody.innerHTML = '';
  
  window.AppData.claimsRegister.forEach(claim => {
    const row = document.createElement('tr');
    row.className = 'claim-row';
    row.dataset.status = claim.status;
    row.dataset.handler = claim.handler;
    
    const statusColor = window.AppData.getStatusColor(claim.status);
    const formattedAmount = window.AppData.formatCurrency(claim.amount, claim.currency);
    const formattedDate = window.AppData.formatDate(claim.incidentDate);
    
    row.innerHTML = `
      <td><strong>${claim.claimNumber}</strong></td>
      <td>${claim.assured}</td>
      <td>${claim.policyRef}</td>
      <td>${claim.claimType}</td>
      <td>${formattedDate}</td>
      <td><strong>${formattedAmount}</strong></td>
      <td>
        <span class="status-badge" style="background: ${statusColor}">
          ${claim.status}
        </span>
      </td>
      <td>${claim.handler}</td>
      <td>${claim.daysOpen}</td>
      <td>
        <a href="#" class="action-link" onclick="viewClaim('${claim.claimNumber}'); return false;">View</a>
        <a href="#" class="action-link" onclick="editClaim('${claim.claimNumber}'); return false;">Edit</a>
      </td>
    `;
    
    tbody.appendChild(row);
  });
}

// === UPDATE CLAIMS SUMMARY STATISTICS ===
function updateClaimsStats() {
  if (!window.AppData) return;
  
  const claims = window.AppData.claimsRegister;
  
  // Count by status
  const total = claims.length;
  const assessing = claims.filter(c => c.status === 'Assessing').length;
  const settled = claims.filter(c => c.status === 'Settled').length;
  
  // Total value (convert all to GBP for summary — simplified)
  const totalValue = claims.reduce((sum, c) => {
    let val = c.amount;
    // Simplified currency conversion
    if (c.currency === 'USD') val = val * 0.79;
    if (c.currency === 'EUR') val = val * 0.86;
    return sum + val;
  }, 0);
  
  // Update DOM elements
  const elTotal = document.getElementById('stat-total-claims');
  const elAssessing = document.getElementById('stat-assessing');
  const elSettled = document.getElementById('stat-settled');
  const elValue = document.getElementById('stat-total-value');
  
  if (elTotal) elTotal.textContent = total;
  if (elAssessing) elAssessing.textContent = assessing;
  if (elSettled) elSettled.textContent = settled;
  if (elValue) elValue.textContent = '£' + Math.round(totalValue).toLocaleString();
}

// === FILTER CLAIMS TABLE ===
function initClaimsFilters() {
  const searchInput = document.getElementById('claim-search');
  const statusFilter = document.getElementById('status-filter');
  const handlerFilter = document.getElementById('handler-filter');
  
  if (searchInput) searchInput.addEventListener('input', applyClaimsFilters);
  if (statusFilter) statusFilter.addEventListener('change', applyClaimsFilters);
  if (handlerFilter) handlerFilter.addEventListener('change', applyClaimsFilters);
}

function applyClaimsFilters() {
  const searchTerm = document.getElementById('claim-search')?.value.toLowerCase() || '';
  const statusValue = document.getElementById('status-filter')?.value || 'all';
  const handlerValue = document.getElementById('handler-filter')?.value || 'all';
  const rows = document.querySelectorAll('.claim-row');
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const rowStatus = row.dataset.status;
    const rowHandler = row.dataset.handler;
    
    const matchesSearch = searchTerm === '' || text.includes(searchTerm);
    const matchesStatus = statusValue === 'all' || rowStatus === statusValue;
    const matchesHandler = handlerValue === 'all' || rowHandler === handlerValue;
    
    row.style.display = (matchesSearch && matchesStatus && matchesHandler) ? '' : 'none';
  });
}

// === CLAIM ACTIONS ===
function viewClaim(claimNumber) {
  alert(`📋 View Claim: ${claimNumber}\n\nThis would open the claim detail view.`);
}

function editClaim(claimNumber) {
  alert(`✏️ Edit Claim: ${claimNumber}\n\nThis would open the claim edit form.`);
}

function newClaim() {
  alert(`➕ New Claim\n\nThis would open the new claim form.`);
}

// === INITIALIZE ON PAGE LOAD ===
document.addEventListener('DOMContentLoaded', function() {
  populateClaimsTable();
  updateClaimsStats();
  initClaimsFilters();
  console.log('✅ Claims Register initialized');
});

