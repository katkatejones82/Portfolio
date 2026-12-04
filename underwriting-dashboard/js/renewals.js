/* ==========================================
   renewals.js — Renewal Manager Functionality
========================================== */

// Sample renewal data
const renewalsData = [
  {
    policyRef: 'POL-2024-0892',
    client: 'ABC Logistics',
    type: 'Commercial Property',
    renewalDate: new Date(2026, 10, 7), // 07 Dec 2026
    status: 'contacted',
    broker: 'ABC Brokers Ltd'
  },
  {
    policyRef: 'POL-2024-0745',
    client: 'Global Tech Solutions',
    type: 'Package Policy',
    renewalDate: new Date(2026, 10, 3), // 03 Dec 2026
    status: 'quotation',
    broker: 'Global Insurance Brokers'
  },
  {
    policyRef: 'POL-2024-1021',
    client: 'Smith & Sons Ltd',
    type: 'Liability',
    renewalDate: new Date(2026, 10, 30), // 30 Dec 2026
    status: 'not-contacted',
    broker: 'Premier Risk Solutions'
  },
  {
    policyRef: 'POL-2024-0563',
    client: 'Greenwood Services',
    type: 'Commercial Property',
    renewalDate: new Date(2026, 11, 5), // 05 Jan 2027
    status: 'confirmed',
    broker: 'Premier Risk Solutions'
  },
  {
    policyRef: 'POL-2024-0944',
    client: 'Westminster Dental',
    type: 'Professional Indemnity',
    renewalDate: new Date(2026, 9, 28), // 28 Nov 2026 — OVERDUE
    status: 'declined',
    broker: 'ABC Brokers Ltd'
  },
  {
    policyRef: 'POL-2024-0610',
    client: 'City Gym Group',
    type: 'Package Policy',
    renewalDate: new Date(2026, 10, 29), // 29 Dec 2026
    status: 'contacted',
    broker: 'Global Insurance Brokers'
  },
  {
    policyRef: 'POL-2024-0815',
    client: 'Harrison Farms',
    type: 'Agricultural',
    renewalDate: new Date(2026, 10, 10), // 10 Dec 2026
    status: 'not-contacted',
    broker: 'ABC Brokers Ltd'
  },
  {
    policyRef: 'POL-2024-0788',
    client: 'Riverstone Hotel',
    type: 'Commercial Property',
    renewalDate: new Date(2026, 10, 15), // 15 Dec 2026
    status: 'quotation',
    broker: 'Premier Risk Solutions'
  }
];

// DOM Elements
const searchInput = document.querySelector('.search-box input');
const statusFilter = document.querySelectorAll('.filter-select')[0];
const timeframeFilter = document.querySelectorAll('.filter-select')[1];
const brokerFilter = document.querySelectorAll('.filter-select')[2];
const dateFilter = document.querySelector('.filter-date');
const renewalsBody = document.getElementById('renewals-body');

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Renewal Manager loaded');
  updateStats();
  attachEventListeners();
  renderRenewals(renewalsData);
});

// Attach event listeners to filters
function attachEventListeners() {
  if (searchInput) searchInput.addEventListener('input', filterRenewals);
  if (statusFilter) statusFilter.addEventListener('change', filterRenewals);
  if (timeframeFilter) timeframeFilter.addEventListener('change', filterRenewals);
  if (brokerFilter) brokerFilter.addEventListener('change', filterRenewals);
  if (dateFilter) dateFilter.addEventListener('change', filterRenewals);
}

// Calculate days remaining until renewal
function getDaysRemaining(renewalDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const renewal = new Date(renewalDate);
  renewal.setHours(0, 0, 0, 0);
  const diffTime = renewal - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// Format date as readable string
function formatDate(date) {
  const options = { day: 'numeric', month: 'short', year: 'numeric' };
  return date.toLocaleDateString('en-GB', options);
}

// Update the 4 main stat cards
function updateStats() {
  const today = new Date();
  const oneWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  const oneMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  const dueThisWeek = renewalsData.filter(r =>
    r.renewalDate >= today && r.renewalDate <= oneWeek
  ).length;

  const dueThisMonth = renewalsData.filter(r =>
    r.renewalDate >= today && r.renewalDate <= oneMonth
  ).length;

  const pendingResponse = renewalsData.filter(r =>
    r.status === 'contacted' || r.status === 'quotation'
  ).length;

  const completed = renewalsData.filter(r =>
    r.status === 'confirmed' || r.status === 'declined'
  ).length;

  // Update stat numbers
  const statNumbers = document.querySelectorAll('.stat-card .stat-number');
  if (statNumbers[0]) statNumbers[0].textContent = dueThisWeek;
  if (statNumbers[1]) statNumbers[1].textContent = dueThisMonth;
  if (statNumbers[2]) statNumbers[2].textContent = pendingResponse;
  if (statNumbers[3]) statNumbers[3].textContent = completed;
}

// Main filter logic
function filterRenewals() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
  const status = statusFilter ? statusFilter.value : 'All Status';
  const timeframe = timeframeFilter ? timeframeFilter.value : 'All Timeframes';
  const broker = brokerFilter ? brokerFilter.value : 'All Brokers';
  const selectedDate = dateFilter ? dateFilter.value : '';

  let filtered = renewalsData.filter(renewal => {
    const daysLeft = getDaysRemaining(renewal.renewalDate);

    // Search match
    const matchesSearch =
      renewal.policyRef.toLowerCase().includes(searchTerm) ||
      renewal.client.toLowerCase().includes(searchTerm) ||
      renewal.type.toLowerCase().includes(searchTerm) ||
      renewal.broker.toLowerCase().includes(searchTerm);

    // Status filter
    const statusMap = {
      'Not Contacted': 'not-contacted',
      'Contacted — Pending Reply': 'contacted',
      'Quotation Sent': 'quotation',
      'Client Confirmed': 'confirmed',
      'Declined / Lost': 'declined'
    };
    const matchesStatus = status === 'All Status' || renewal.status === statusMap[status];

    // Timeframe filter
    let matchesTimeframe = true;
    switch (timeframe) {
      case 'Overdue': matchesTimeframe = daysLeft < 0; break;
      case 'This Week': matchesTimeframe = daysLeft >= 0 && daysLeft <= 7; break;
      case 'This Month': matchesTimeframe = daysLeft >= 0 && daysLeft <= 31; break;
      case 'Next Month': matchesTimeframe = daysLeft > 31 && daysLeft <= 62; break;
    }

    // Broker filter
    const matchesBroker = broker === 'All Brokers' || renewal.broker === broker;

    // Date filter
    const matchesDate = !selectedDate || formatDate(renewal.renewalDate) === formatDate(new Date(selectedDate));

    return matchesSearch && matchesStatus && matchesTimeframe && matchesBroker && matchesDate;
  });

  renderRenewals(filtered);
}

// Render renewals table
function renderRenewals(renewals) {
  if (!renewalsBody) return;
  
  renewalsBody.innerHTML = '';

  if (renewals.length === 0) {
    renewalsBody.innerHTML = `
      <tr class="empty-row">
        <td colspan="8">No renewals found matching your filters</td>
      </tr>
    `;
    return;
  }

  renewals.forEach(renewal => {
    const daysLeft = getDaysRemaining(renewal.renewalDate);
    
    // Row class based on urgency
    let rowClass = '';
    if (daysLeft < 0) rowClass = 'row-overdue';
    else if (daysLeft <= 7) rowClass = 'row-urgent';

    // Days display with colour
    let daysClass = 'days-normal';
    let daysText = `${daysLeft} days`;
    if (daysLeft < 0) {
      daysClass = 'days-overdue';
      daysText = `${Math.abs(daysLeft)} days overdue`;
    } else if (daysLeft <= 7) {
      daysClass = 'days-urgent';
    }

    // Status badge mapping
    const statusConfig = {
      'not-contacted': { label: 'Not Contacted', class: 'status-not-contacted' },
      'contacted': { label: 'Contacted', class: 'status-contacted' },
      'quotation': { label: 'Quote Sent', class: 'status-quotation' },
      'confirmed': { label: 'Confirmed', class: 'status-confirmed' },
      'declined': { label: 'Declined', class: 'status-declined' }
    };
    const statusInfo = statusConfig[renewal.status];

    const row = document.createElement('tr');
    if (rowClass) row.className = rowClass;
    
    row.innerHTML = `
      <td><strong>${escapeHtml(renewal.policyRef)}</strong></td>
      <td>${escapeHtml(renewal.client)}</td>
      <td>${escapeHtml(renewal.type)}</td>
      <td>${formatDate(renewal.renewalDate)}</td>
      <td class="${daysClass}">${daysText}</td>
      <td><span class="status-badge ${statusInfo.class}">${statusInfo.label}</span></td>
      <td>${escapeHtml(renewal.broker)}</td>
      <td>
        <button class="action-btn primary" title="Edit">✏️</button>
        <button class="action-btn" title="Email">📧</button>
        <button class="action-btn" title="View">👁️</button>
      </td>
    `;
    
    renewalsBody.appendChild(row);
  });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
