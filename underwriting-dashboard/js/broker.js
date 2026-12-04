/* ==========================================
   broker.js — Broker Log Functionality
   Matches screenshot exactly
========================================== */

const logEntries = [
  {
    id: 1,
    type: 'Email',
    date: new Date(2026, 7, 30, 10, 15),
    title: 'Quote request — Greenwood Services',
    from: 'Sarah Miller',
    broker: 'Premier Risk Solutions',
    body: 'Received email requesting a revised quote for Greenwood Services property renewal. Client looking for extended coverage at the same premium level. Will review and respond by end of day.',
    related: 'Greenwood Services',
    loggedBy: 'J. Mitchell'
  },
  {
    id: 2,
    type: 'Phone Call',
    date: new Date(2026, 7, 29, 14, 30),
    title: 'Follow-up — ABC Logistics renewal',
    from: 'David Chen',
    broker: 'ABC Brokers Ltd',
    body: 'Spoke with David regarding ABC Logistics renewal. Client happy with coverage but concerned about premium increase. Explained market conditions and break down of costs. Agreed to hold current rate for 12 months if client commits by next Friday.',
    related: 'ABC Logistics',
    loggedBy: 'J. Mitchell'
  },
  {
    id: 3,
    type: 'Meeting',
    date: new Date(2026, 7, 27, 11, 0),
    title: 'Quarterly review meeting — Global Insurance Brokers',
    from: 'Team at Global Insurance Brokers',
    broker: 'Global Insurance Brokers',
    body: 'Quarterly account review. Discussed new products, service levels, and pipeline. They\'re seeing increased enquiries for cyber liability — we should update our product guide. Committed to hosting a training session for their team next month.',
    related: 'Multiple clients',
    loggedBy: 'J. Mitchell'
  }
];

// DOM Elements
const brokerFilter = document.getElementById('broker-filter');
const typeFilter = document.getElementById('type-filter');
const dateFilter = document.getElementById('date-filter');
const clearFilters = document.getElementById('clear-filters');
const logContainer = document.getElementById('log-container');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Broker Log loaded');
  attachEventListeners();
  renderEntries(logEntries);
});

function attachEventListeners() {
  brokerFilter.addEventListener('change', filterEntries);
  typeFilter.addEventListener('change', filterEntries);
  dateFilter.addEventListener('input', filterEntries);
  clearFilters.addEventListener('click', resetFilters);
}

function formatDate(date) {
  const day = date.getDate();
  const month = date.toLocaleDateString('en-GB', { month: 'Short' });
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, '0');
  const mins = date.getMinutes().toString().padStart(2, '0');
  return `${day} ${month} ${year} — ${hours}:${mins}`;
}

function getTypeIcon(type) {
  const icons = {
    'Email': '✉',
    'Phone Call': '☎',
    'Meeting': '⛛'
  };
  return icons[type] || '';
}

function filterEntries() {
  const broker = brokerFilter.value;
  const type = typeFilter.value;
  const searchDate = dateFilter.value.trim();

  let filtered = logEntries.filter(entry => {
    const matchesBroker = broker === 'All Brokers' || entry.broker === broker;
    const matchesType = type === 'All Types' || entry.type === type;
    
    let matchesDate = true;
    if (searchDate) {
      const formattedEntryDate = formatDate(entry.date).split(' — ')[0];
      matchesDate = formattedEntryDate.toLowerCase().includes(searchDate.toLowerCase()) ||
                     formatDate(entry.date).toLowerCase().includes(searchDate.toLowerCase());
    }

    return matchesBroker && matchesType && matchesDate;
  });

  renderEntries(filtered);
}

function resetFilters() {
  brokerFilter.selectedIndex = 0;
  typeFilter.selectedIndex = 0;
  dateFilter.value = '';
  renderEntries(logEntries);
}

function renderEntries(entries) {
  logContainer.innerHTML = '';

  if (entries.length === 0) {
    logContainer.innerHTML = '<p class="empty-state">No log entries found</p>';
    return;
  }

  entries.forEach(entry => {
    const html = `
      <div class="log-entry">
        <div class="entry-type-line">${getTypeIcon(entry.type)} <span>${entry.type}</span></div>
        <div class="entry-datetime">${formatDate(entry.date)}</div>
        <h3 class="entry-title">${escapeHtml(entry.title)}</h3>
        <div class="entry-meta">
          ${entry.type === 'Meeting' ? 'With:' : 'From:'} 
          <strong>${escapeHtml(entry.from)}</strong> — ${escapeHtml(entry.broker)}
        </div>
        <div class="entry-body">${escapeHtml(entry.body)}</div>
        <div class="entry-footer">
          Related: ${escapeHtml(entry.related)} Logged by: ${escapeHtml(entry.loggedBy)}
        </div>
      </div>
    `;
    logContainer.innerHTML += html;
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
