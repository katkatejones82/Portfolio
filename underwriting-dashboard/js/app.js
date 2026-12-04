// ==========================================
// UnderWit Underwriting Suite — app.js
// ==========================================

// === VIEW NAVIGATION ===
function switchView(viewId, element) {
  // Hide all views
  document.querySelectorAll('.view-section').forEach(section => {
    section.classList.remove('active');
  });

  // Show selected view
  const targetView = document.getElementById('view-' + viewId);
  if (targetView) {
    targetView.classList.add('active');
  }

  // Remove active class from all nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });

  // Add active to clicked item
  if (element) {
    element.classList.add('active');
  }
}

// === CHARTS INITIALIZATION ===
function initCharts() {
  // Main Chart — Quotes & Policies
  const mainChartEl = document.getElementById('main-chart');
  if (mainChartEl) {
    const mainChart = echarts.init(mainChartEl);
    const mainOption = {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['Quotes', 'Policies Bound'], top: 0 },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
      },
      yAxis: { type: 'value' },
      series: [
        {
          name: 'Quotes',
          type: 'bar',
          data: [22, 28, 34, 30, 38, 42],
          color: '#d4a574',
          borderRadius: 4
        },
        {
          name: 'Policies Bound',
          type: 'bar',
          data: [14, 19, 25, 23, 29, 33],
          color: '#7494d4',
          borderRadius: 4
        }
      ]
    };
    mainChart.setOption(mainOption);
    
    // Responsive resize
    window.addEventListener('resize', () => mainChart.resize());
  }

  // Pie Chart — Conversion Rate
  const pieChartEl = document.getElementById('pie-chart');
  if (pieChartEl) {
    const pieChart = echarts.init(pieChartEl);
    const pieOption = {
      tooltip: { trigger: 'item' },
      legend: { orient: 'vertical', right: '5%', top: 'center' },
      series: [
        {
          name: 'Conversion',
          type: 'pie',
          radius: ['45%', '70%'],
          center: ['30%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
          label: { show: false },
          data: [
            { value: 78, name: 'Bound Policies', itemStyle: { color: '#7494d4' } },
            { value: 22, name: 'Pending/Expired', itemStyle: { color: '#e4e6ed' } }
          ]
        }
      ]
    };
    pieChart.setOption(pieOption);
    
    // Responsive resize
    window.addEventListener('resize', () => pieChart.resize());
  }
}

// === CLAIMS TABLE SEARCH & FILTER ===
function initClaimsTable() {
  const searchInput = document.getElementById('claim-search');
  const statusFilter = document.getElementById('status-filter');
  
  if (searchInput) {
    searchInput.addEventListener('input', filterClaims);
  }
  if (statusFilter) {
    statusFilter.addEventListener('change', filterClaims);
  }
}

function filterClaims() {
  const searchTerm = document.getElementById('claim-search')?.value.toLowerCase() || '';
  const statusValue = document.getElementById('status-filter')?.value || 'all';
  const rows = document.querySelectorAll('.claim-row');

  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const status = row.dataset.status;
    const matchesSearch = text.includes(searchTerm);
    const matchesStatus = statusValue === 'all' || status === statusValue;
    
    row.style.display = (matchesSearch && matchesStatus) ? '' : 'none';
  });
}

// === NOTIFICATIONS ===
function initNotifications() {
  const notificationBtn = document.querySelector('.icon-btn[title="Notifications"]');
  if (notificationBtn) {
    notificationBtn.addEventListener('click', () => {
      alert('You have 3 new notifications:\n• CL-2026-0142 — New claim filed\n• CL-2026-0138 — Assessment due tomorrow\n• ABC Logistics — Renewal due in 5 days');
    });
  }
}

// === INITIALIZE ALL FEATURES ===
document.addEventListener('DOMContentLoaded', function() {
  initCharts();
  initClaimsTable();
  initNotifications();
  console.log('✅ UnderWit Suite initialized');
});
