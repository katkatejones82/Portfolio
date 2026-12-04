// ==========================================
// UnderWit Underwriting Suite — data.js
// Central data store for the application
// ==========================================

// === DASHBOARD STATISTICS ===
const dashboardStats = {
  todayTasks: { value: 12, priority: 4 },
  renewalsDue: { value: 7, urgent: 3 },
  activeClients: { value: 248, newThisMonth: 18 },
  quotesThisMonth: { value: 42, change: '+12%' },
  conversionRate: { value: 78, target: 75 },
  openClaims: { value: 14, newThisWeek: 3 }
};

// === CHARTS DATA ===
const chartData = {
  monthlyActivity: {
    labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    quotes: [22, 28, 34, 30, 38, 42],
    policiesBound: [14, 19, 25, 23, 29, 33]
  },
  conversion: {
    labels: ['Bound Policies', 'Pending/Expired'],
    values: [78, 22],
    colors: ['#7494d4', '#e4e6ed']
  },
  claimsByStatus: {
    labels: ['Reported', 'Assessing', 'Settled', 'Rejected'],
    values: [5, 6, 3, 0],
    colors: ['#7494d4', '#d4a574', '#74d4a0', '#d47474']
  }
};

// === RECENT ACTIVITY FEED ===
const recentActivity = [
  {
    id: 1,
    type: 'renewal',
    text: 'Renewal — ABC Logistics — Due in 5 days',
    time: '2 hours ago',
    icon: 'renewal'
  },
  {
    id: 2,
    type: 'claim',
    text: 'New claim filed: CL-2026-0142 — Cargo Damage',
    time: '4 hours ago',
    icon: 'claim'
  },
  {
    id: 3,
    type: 'client',
    text: 'New client created: Smith & Sons Ltd',
    time: 'Yesterday',
    icon: 'client'
  },
  {
    id: 4,
    type: 'policy',
    text: 'Quote accepted: Ref Q-2026-0841 — Marine Cargo',
    time: '3 days ago',
    icon: 'policy'
  }
];

// === UPCOMING DEADLINES ===
const upcomingDeadlines = [
  {
    id: 1,
    title: 'CL-2026-0138 — Claim Assessment Due',
    date: '25 Aug',
    priority: 'urgent'
  },
  {
    id: 2,
    title: 'ABC Logistics — Policy Renewal',
    date: '26 Aug',
    priority: 'urgent'
  },
  {
    id: 3,
    title: 'CL-2026-0142 — Claim Response Deadline',
    date: '29 Aug',
    priority: 'soon'
  },
  {
    id: 4,
    title: 'Global Tech — Policy Review',
    date: '02 Sep',
    priority: 'normal'
  },
  {
    id: 5,
    title: 'Greenwood Services — Quote Follow-up',
    date: '05 Sep',
    priority: 'normal'
  }
];

// === CLAIMS REGISTER DATA ===
const claimsRegister = [
  {
    claimNumber: 'CL-2026-0142',
    policyRef: 'MC-2026-3108',
    assured: 'Pacific Trade Ltd',
    incidentDate: '2026-08-22',
    claimType: 'Cargo Damage',
    currency: 'USD',
    amount: 14500,
    status: 'Reported',
    handler: 'J. Mitchell',
    daysOpen: 3
  },
  {
    claimNumber: 'CL-2026-0141',
    policyRef: 'MC-2026-3095',
    assured: 'Atlantic Shipping Co',
    incidentDate: '2026-08-18',
    claimType: 'General Average',
    currency: 'GBP',
    amount: 87500,
    status: 'Assessing',
    handler: 'S. Patel',
    daysOpen: 7
  },
  {
    claimNumber: 'CL-2026-0140',
    policyRef: 'MC-2026-3088',
    assured: 'Nordic Freight AB',
    incidentDate: '2026-08-15',
    claimType: 'Total Loss',
    currency: 'EUR',
    amount: 245000,
    status: 'Assessing',
    handler: 'J. Mitchell',
    daysOpen: 10
  },
  {
    claimNumber: 'CL-2026-0139',
    policyRef: 'MC-2026-3072',
    assured: 'Asia Pacific Imports',
    incidentDate: '2026-08-10',
    claimType: 'Theft / Shortage',
    currency: 'USD',
    amount: 8900,
    status: 'Settled',
    handler: 'S. Patel',
    daysOpen: 15
  },
  {
    claimNumber: 'CL-2026-0138',
    policyRef: 'MC-2026-3065',
    assured: 'Mediterranean Cargo S.A.',
    incidentDate: '2026-08-08',
    claimType: 'Water Damage',
    currency: 'EUR',
    amount: 32400,
    status: 'Assessing',
    handler: 'J. Mitchell',
    daysOpen: 17
  },
  {
    claimNumber: 'CL-2026-0137',
    policyRef: 'MC-2026-3050',
    assured: 'UK Logistics Ltd',
    incidentDate: '2026-08-01',
    claimType: 'Transit Delay',
    currency: 'GBP',
    amount: 5500,
    status: 'Reported',
    handler: 'A. Smith',
    daysOpen: 24
  }
];

// === CLIENTS DATA ===
const clients = [
  {
    id: 'CLI-001',
    name: 'ABC Logistics',
    type: 'Freight Forwarder',
    country: 'United Kingdom',
    policiesActive: 4,
    status: 'Active'
  },
  {
    id: 'CLI-002',
    name: 'Pacific Trade Ltd',
    type: 'Importer/Exporter',
    country: 'Hong Kong SAR',
    policiesActive: 7,
    status: 'Active'
  },
  {
    id: 'CLI-003',
    name: 'Smith & Sons Ltd',
    type: 'Manufacturer',
    country: 'United Kingdom',
    policiesActive: 2,
    status: 'Active'
  },
  {
    id: 'CLI-004',
    name: 'Atlantic Shipping Co',
    type: 'Carrier',
    country: 'Panama',
    policiesActive: 12,
    status: 'Active'
  },
  {
    id: 'CLI-005',
    name: 'Global Tech',
    type: 'Technology',
    country: 'Germany',
    policiesActive: 3,
    status: 'Renewal Due'
  }
];

// === POLICY TYPES & OPTIONS ===
const policyTypes = [
  { code: 'MC', name: 'Marine Cargo', description: 'Goods in transit by sea/air/land' },
  { code: 'MI', name: 'Marine Hull', description: 'Vessels and equipment' },
  { code: 'CR', name: 'Carriers Liability', description: 'Liability for cargo in care' },
  { code: 'SV', name: 'Storage & Warehousing', description: 'Goods at rest in warehouse' }
];

const claimStatuses = [
  { value: 'Reported', label: 'Reported', color: '#7494d4' },
  { value: 'Assessing', label: 'Under Assessment', color: '#d4a574' },
  { value: 'Settled', label: 'Settled', color: '#74d4a0' },
  { value: 'Rejected', label: 'Rejected', color: '#d47474' }
];

const currencies = [
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' }
];

// === USER PROFILE ===
const currentUser = {
  initials: 'JM',
  name: 'James Mitchell',
  role: 'Senior Underwriter',
  department: 'Marine Cargo',
  avatarColor: 'linear-gradient(135deg, #7494d4, #d4a574)'
};

// === HELPER FUNCTIONS ===

// Format currency values
function formatCurrency(amount, currency = 'GBP') {
  const symbols = { GBP: '£', USD: '$', EUR: '€' };
  return `${symbols[currency] || ''}${amount.toLocaleString()}`;
}

// Format date to display string
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Get status color
function getStatusColor(status) {
  const statusItem = claimStatuses.find(s => s.value === status);
  return statusItem ? statusItem.color : '#8e92a5';
}

// Export for global access
window.AppData = {
  dashboardStats,
  chartData,
  recentActivity,
  upcomingDeadlines,
  claimsRegister,
  clients,
  policyTypes,
  claimStatuses,
  currencies,
  currentUser,
  formatCurrency,
  formatDate,
  getStatusColor
};
