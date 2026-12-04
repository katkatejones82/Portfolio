// ==========================================
// tasks.js — Tasks & Diary Logic
// ==========================================

let currentView = 'tasks';
let currentWeekStart = getStartOfWeek(new Date());
let editingTaskId = null;

// === INITIALISE ===
document.addEventListener('DOMContentLoaded', function() {
  initTasks();
  setupViewToggle();
  setupFilters();
  loadTasks();
  renderTasks();
  updateStats();
  renderDiary();
});

function initTasks() {
  // Load tasks from localStorage or initialise empty array
  if (!window.AppData) window.AppData = {};
  if (!window.AppData.tasks) {
    window.AppData.tasks = [
      { id: 1, title: 'Review renewal quote', dueDate: formatDate(addDays(new Date(), 2)), priority: 'high', status: 'pending', related: 'ABC Insurance', notes: 'Check premium vs previous year' },
      { id: 2, title: 'Call broker re: new business', dueDate: formatDate(addDays(new Date(), 0)), priority: 'medium', status: 'in-progress', related: 'J Smith Brokers', notes: '' },
      { id: 3, title: 'Update client records', dueDate: formatDate(addDays(new Date(), 5)), priority: 'low', status: 'pending', related: 'Various', notes: '' },
      { id: 4, title: 'Process claim payment', dueDate: formatDate(addDays(new Date(), -1)), priority: 'high', status: 'pending', related: 'Claim #78201', notes: 'Follow up with finance — OVERDUE' },
      { id: 5, title: 'Approve policy documents', dueDate: formatDate(addDays(new Date(), 7)), priority: 'medium', status: 'completed', related: 'Smith & Sons Ltd', notes: '' }
    ];
    saveTasks();
  }
}

// === VIEW TOGGLE ===
function setupViewToggle() {
  document.getElementById('btn-tasks').addEventListener('click', () => switchView('tasks'));
  document.getElementById('btn-diary').addEventListener('click', () => switchView('diary'));
}

function switchView(view) {
  currentView = view;
  document.getElementById('btn-tasks').classList.toggle('active', view === 'tasks');
  document.getElementById('btn-diary').classList.toggle('active', view === 'diary');
  document.getElementById('tasks-view').style.display = view === 'tasks' ? 'block' : 'none';
  document.getElementById('diary-view').style.display = view === 'diary' ? 'block' : 'none';
  if (view === 'diary') renderDiary();
}

// === FILTERS ===
function setupFilters() {
  document.getElementById('status-filter').addEventListener('change', renderTasks);
  document.getElementById('priority-filter').addEventListener('change', renderTasks);
  document.getElementById('due-filter').addEventListener('change', renderTasks);
  document.getElementById('task-search').addEventListener('input', renderTasks);
}

// === TASKS ===
function loadTasks() {
  const saved = localStorage.getItem('underwit_tasks');
  if (saved) {
    try { window.AppData.tasks = JSON.parse(saved); }
    catch (e) { console.warn('⚠️ Could not load tasks'); }
  }
}

function saveTasks() {
  localStorage.setItem('underwit_tasks', JSON.stringify(window.AppData.tasks));
}

function getFilteredTasks() {
  let tasks = [...window.AppData.tasks];
  const status = document.getElementById('status-filter').value;
  const priority = document.getElementById('priority-filter').value;
  const due = document.getElementById('due-filter').value;
  const search = document.getElementById('task-search').value.toLowerCase();

  if (status !== 'all') tasks = tasks.filter(t => t.status === status);
  if (priority !== 'all') tasks = tasks.filter(t => t.priority === priority);
  if (search) tasks = tasks.filter(t => 
    t.title.toLowerCase().includes(search) || 
    (t.related && t.related.toLowerCase().includes(search))
  );
  
  // Due date filters
  const today = formatDate(new Date());
  if (due === 'today') tasks = tasks.filter(t => t.dueDate === today);
  if (due === 'week') {
    const weekEnd = formatDate(addDays(new Date(), 7));
    tasks = tasks.filter(t => t.dueDate >= today && t.dueDate <= weekEnd);
  }
  if (due === 'overdue') tasks = tasks.filter(t => t.dueDate < today && t.status !== 'completed');

  // Sort: overdue first, then by due date, then priority
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  tasks.sort((a, b) => {
    const aOverdue = a.dueDate < today && a.status !== 'completed';
    const bOverdue = b.dueDate < today && b.status !== 'completed';
    if (aOverdue && !bOverdue) return -1;
    if (!aOverdue && bOverdue) return 1;
    if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
  return tasks;
}

function renderTasks() {
  const container = document.getElementById('tasks-container');
  const tasks = getFilteredTasks();
  const today = formatDate(new Date());

  if (tasks.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <h3>No tasks found</h3>
        <p>Create a new task or adjust your filters</p>
      </div>
    `;
    return;
  }

  container.innerHTML = tasks.map(task => {
    const isOverdue = task.dueDate < today && task.status !== 'completed';
    return `
      <div class="task-item ${task.status === 'completed' ? 'completed' : ''}">
        <div class="task-priority priority-${task.priority}"></div>
        <label class="task-checkbox">
          <input type="checkbox" ${task.status === 'completed' ? 'checked' : ''} 
                 onchange="toggleTaskComplete(${task.id})">
        </label>
        <div class="task-content">
          <div class="task-title">${escapeHtml(task.title)}</div>
          <div class="task-meta">
            <span class="task-due ${isOverdue ? 'overdue' : ''}">
              📅 ${formatDisplayDate(task.dueDate)}${isOverdue ? ' ⚠️ Overdue' : ''}
            </span>
            ${task.related ? `<span class="task-related">🔗 ${escapeHtml(task.related)}</span>` : ''}
            <span class="task-status">${getStatusLabel(task.status)}</span>
          </div>
        </div>
        <div class="task-actions">
          <button class="task-action-btn" onclick="editTask(${task.id})" title="Edit">✏️</button>
          <button class="task-action-btn" onclick="deleteTask(${task.id})" title="Delete">🗑️</button>
        </div>
      </div>
    `;
  }).join('');
}

function updateStats() {
  const tasks = window.AppData.tasks;
  const today = formatDate(new Date());
  document.getElementById('stat-total').textContent = tasks.length;
  document.getElementById('stat-high').textContent = tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length;
  document.getElementById('stat-completed').textContent = tasks.filter(t => t.status === 'completed').length;
  document.getElementById('stat-pending').textContent = tasks.filter(t => t.status !== 'completed').length;
}

function getStatusLabel(status) {
  const labels = { 'pending': '⏳ Pending', 'in-progress': '🔄 In Progress', 'completed': '✅ Completed' };
  return labels[status] || status;
}

// === TASK ACTIONS ===
function openNewTaskModal() {
  editingTaskId = null;
  document.getElementById('task-modal-title').textContent = 'New Task';
  document.getElementById('task-title').value = '';
  document.getElementById('task-duedate').value = formatDate(new Date());
  document.getElementById('task-priority').value = 'medium';
  document.getElementById('task-related').value = '';
  document.getElementById('task-notes').value = '';
  document.getElementById('task-modal').style.display = 'flex';
}

function closeTaskModal() {
  document.getElementById('task-modal').style.display = 'none';
  editingTaskId = null;
}

function saveTask() {
  const title = document.getElementById('task-title').value.trim();
  const dueDate = document.getElementById('task-duedate').value;
  const priority = document.getElementById('task-priority').value;
  const related = document.getElementById('task-related').value.trim();
  const notes = document.getElementById('task-notes').value.trim();

  if (!title) { alert('⚠️ Please enter a task title'); return; }

  if (editingTaskId) {
    const task = window.AppData.tasks.find(t => t.id === editingTaskId);
    if (task) {
      task.title = title;
      task.dueDate = dueDate;
      task.priority = priority;
      task.related = related;
      task.notes = notes;
    }
  } else {
    window.AppData.tasks.push({
      id: Date.now(),
      title, dueDate, priority, related, notes,
      status: 'pending',
      createdAt: formatDate(new Date())
    });
  }
  saveTasks();
  closeTaskModal();
  renderTasks();
  updateStats();
  renderDiary();
}

function toggleTaskComplete(id) {
  const task = window.AppData.tasks.find(t => t.id === id);
  if (task) {
    task.status = task.status === 'completed' ? 'pending' : 'completed';
    saveTasks();
    renderTasks();
    updateStats();
    renderDiary();
  }
}

function editTask(id) {
  const task = window.AppData.tasks.find(t => t.id === id);
  if (!task) return;
  editingTaskId = id;
  document.getElementById('task-modal-title').textContent = 'Edit Task';
  document.getElementById('task-title').value = task.title;
  document.getElementById('task-duedate').value = task.dueDate;
  document.getElementById('task-priority').value = task.priority;
  document.getElementById('task-related').value = task.related || '';
  document.getElementById('task-notes').value = task.notes || '';
  document.getElementById('task-modal').style.display = 'flex';
}

function deleteTask(id) {
  if (!confirm('⚠️ Delete this task? This cannot be undone.')) return;
  window.AppData.tasks = window.AppData.tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
  updateStats();
  renderDiary();
}

// === DIARY / CALENDAR VIEW ===
function getStartOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday start
  return new Date(d.setDate(diff));
}

function prevWeek() {
  currentWeekStart = addDays(currentWeekStart, -7);
  renderDiary();
}

function nextWeek() {
  currentWeekStart = addDays(currentWeekStart, 7);
  renderDiary();
}

function renderDiary() {
  const container = document.getElementById('diary-container');
  const weekEnd = addDays(currentWeekStart, 6);
  document.getElementById('diary-week').textContent = 
    `${formatDisplayDateShort(currentWeekStart)} — ${formatDisplayDateShort(weekEnd)}`;

  const days = [];
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = formatDate(new Date());

  for (let i = 0; i < 7; i++) {
    const date = addDays(currentWeekStart, i);
    const dateStr = formatDate(date);
    const dayTasks = window.AppData.tasks.filter(t => t.dueDate === dateStr);
    const isToday = dateStr === today;

    days.push(`
      <div class="diary-day ${isToday ? 'today' : ''}">
        <div class="day-header">
          <span class="day-name">${dayNames[i]}</span>
          <span class="day-date">${date.getDate()}</span>
        </div>
        <div class="day-tasks">
          ${dayTasks.length === 0 
            ? '<span style="font-size:11px;color:var(--muted);">—</span>'
            : dayTasks.map(t => `
                <div class="day-task ${t.priority === 'high' ? 'high-priority' : ''} ${t.status === 'completed' ? 'completed' : ''}"
                     title="${escapeHtml(t.title)}">
                  ${escapeHtml(t.title)}
                </div>
              `).join('')
          }
        </div>
      </div>
    `);
  }
  container.innerHTML = days.join('');
}

// === HELPERS ===
function formatDate(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDisplayDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function formatDisplayDateShort(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
