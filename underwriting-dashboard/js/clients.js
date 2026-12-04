/* ==========================================
   clients.js — Clients Page Functionality
========================================== */

// Sample client data
const clientsData = [
  {
    name: "ABC Logistics",
    category: "Commercial",
    contactName: "Michael Brown",
    contactEmail: "m.brown@abclogistics.com",
    broker: "ABC Brokers Ltd",
    policies: 3,
    status: "Active",
    lastActivity: "30 Aug 2026"
  },
  {
    name: "Global Tech Solutions",
    category: "Corporate",
    contactName: "Elena Vance",
    contactEmail: "e.vance@globaltech.com",
    broker: "Global Insurance Brokers",
    policies: 7,
    status: "Active",
    lastActivity: "29 Aug 2026"
  },
  {
    name: "Smith & Sons Ltd",
    category: "SME",
    contactName: "David Smith",
    contactEmail: "d.smith@smithsons.co.uk",
    broker: "Premier Risk Solutions",
    policies: 2,
    status: "Active",
    lastActivity: "28 Aug 2026"
  },
  {
    name: "Greenwood Services",
    category: "Commercial",
    contactName: "Sarah Lee",
    contactEmail: "s.lee@greenwoodservices.com",
    broker: "Premier Risk Solutions",
    policies: 4,
    status: "Prospect",
    lastActivity: "27 Aug 2026"
  },
  {
    name: "Westminster Dental",
    category: "SME",
    contactName: "Dr. James Chen",
    contactEmail: "j.chen@westminsterdental.co.uk",
    broker: "ABC Brokers Ltd",
    policies: 2,
    status: "Inactive",
    lastActivity: "14 Jul 2026"
  }
];

// DOM Elements
const searchInput = document.querySelector('.search-box input');
const categoryFilter = document.querySelector('.filter-select:nth-child(1)');
const statusFilter = document.querySelector('.filter-select:nth-child(2)');
const brokerFilter = document.querySelector('.filter-select:nth-child(3)');
const clientsTableBody = document.querySelector('.data-table tbody');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Clients page loaded');
  updateStats();
  attachEventListeners();
});

// Attach Event Listeners
function attachEventListeners() {
  if (searchInput) searchInput.addEventListener('input', filterClients);
  if (categoryFilter) categoryFilter.addEventListener('change', filterClients);
  if (statusFilter) statusFilter.addEventListener('change', filterClients);
  if (brokerFilter) brokerFilter.addEventListener('change', filterClients);
}

// Update Statistics
function updateStats() {
  const totalClients = clientsData.length;
  const activeClients = clientsData.filter(c => c.status === 'Active').length;
  const prospectClients = clientsData.filter(c => c.status === 'Prospect').length;
  const inactiveClients = clientsData.filter(c => c.status === 'Inactive').length;

  // Calculate total policies
  const totalPolicies = clientsData.reduce((sum, c) => sum + c.policies, 0);

  // Update stat tiles
  const statTiles = document.querySelectorAll('.stat-tile .tile-value');
  if (statTiles[0]) statTiles[0].textContent = totalClients;
  if (statTiles[1]) statTiles[1].textContent = prospectClients + 8; // New clients estimate
  if (statTiles[2]) statTiles[2].textContent = totalPolicies;
  if (statTiles[3]) statTiles[3].textContent = '£2.4M';
}

// Filter Clients
function filterClients() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
  const category = categoryFilter ? categoryFilter.value : 'All Categories';
  const status = statusFilter ? statusFilter.value : 'All Status';
  const broker = brokerFilter ? brokerFilter.value : 'All Brokers';

  let filtered = clientsData.filter(client => {
    // Search match
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm) ||
      client.contactName.toLowerCase().includes(searchTerm) ||
      client.contactEmail.toLowerCase().includes(searchTerm) ||
      client.broker.toLowerCase().includes(searchTerm);

    // Filter matches
    const matchesCategory = category === 'All Categories' || client.category === category;
    const matchesStatus = status === 'All Status' || client.status === status;
    const matchesBroker = broker === 'All Brokers' || client.broker === broker;

    return matchesSearch && matchesCategory && matchesStatus && matchesBroker;
  });

  renderClients(filtered);
}

// Render Clients Table
function renderClients(clients) {
  if (!clientsTableBody) return;
  
  clientsTableBody.innerHTML = '';

  if (clients.length === 0) {
    clientsTableBody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 2rem; color: #6b7280;">
          No clients found matching your filters
        </td>
      </tr>
    `;
    return;
  }

  clients.forEach(client => {
    const row = document.createElement('tr');
    
    // Status badge class
    let statusClass = 'status-active';
    if (client.status === 'Inactive') statusClass = 'status-inactive';
    if (client.status === 'Prospect') statusClass = 'status-prospect';

    row.innerHTML = `
      <td><strong>${escapeHtml(client.name)}</strong></td>
      <td>${escapeHtml(client.category)}</td>
      <td>
        ${escapeHtml(client.contactName)}<br>
        <small>${escapeHtml(client.contactEmail)}</small>
      </td>
      <td>${escapeHtml(client.broker)}</td>
      <td>${client.policies}</td>
      <td><span class="status-badge ${statusClass}">${escapeHtml(client.status)}</span></td>
      <td>${escapeHtml(client.lastActivity)}</td>
    `;
    
    clientsTableBody.appendChild(row);
  });
}

// Helper: Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
