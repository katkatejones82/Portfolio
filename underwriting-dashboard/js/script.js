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
    window.addEventListener('resize', () => pieChart.resize());
  }
}

// === INITIALIZE ON PAGE LOAD ===
document.addEventListener('DOMContentLoaded', function() {
  initCharts();
});
