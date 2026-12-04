// ==========================================
// settings.js — System Settings Logic
// ==========================================

// === TAB SWITCHING ===
document.addEventListener('DOMContentLoaded', function() {
  // Tab navigation
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const tabName = this.getAttribute('data-tab');
      switchTab(tabName);
    });
  });

  // Load saved settings from localStorage
  loadSettings();
  
  console.log('✅ Settings page initialized');
});

function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  
  // Update tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  const tabPane = document.getElementById(`tab-${tabName}`);
  if (tabPane) tabPane.classList.add('active');
}

// === SAVE / LOAD SETTINGS ===
function saveAllSettings() {
  const settings = {
    profile: {
      firstName: document.getElementById('first-name')?.value || '',
      lastName: document.getElementById('last-name')?.value || '',
      role: document.getElementById('user-role')?.value || '',
      email: document.getElementById('user-email')?.value || '',
      location: document.getElementById('user-location')?.value || ''
    },
    preferences: {
      theme: document.getElementById('pref-theme')?.value || 'system',
      dateFormat: document.getElementById('pref-date')?.value || 'DD/MM/YYYY',
      currency: document.getElementById('pref-currency')?.value || 'GBP',
      showWeekend: document.getElementById('pref-weekend')?.checked || false,
      confirmDelete: document.getElementById('pref-confirm')?.checked || true,
      autoSave: document.getElementById('pref-autosave')?.checked || true
    },
    notifications: {
      tasks: document.getElementById('notif-tasks')?.checked || true,
      renewals: document.getElementById('notif-renewals')?.checked || true,
      dailySummary: document.getElementById('notif-daily')?.checked || false,
      browserNotif: document.getElementById('notif-browser')?.checked || false,
      reminderTiming: document.getElementById('notif-timing')?.value || '30'
    }
  };

  // Save to localStorage
  localStorage.setItem('underwit_settings', JSON.stringify(settings));
  
  // Update global data store if available
  if (window.AppData) {
    window.AppData.currentUser.name = `${settings.profile.firstName} ${settings.profile.lastName}`;
    window.AppData.currentUser.role = settings.profile.role;
    window.AppData.preferences.dateFormat = settings.preferences.dateFormat;
    window.AppData.preferences.currency = settings.preferences.currency;
  }
  
  showToast('✅ Settings saved successfully!');
}

function loadSettings() {
  const saved = localStorage.getItem('underwit_settings');
  if (!saved) return;
  
  try {
    const settings = JSON.parse(saved);
    
    // Profile
    if (settings.profile) {
      setValue('first-name', settings.profile.firstName);
      setValue('last-name', settings.profile.lastName);
      setValue('user-role', settings.profile.role);
      setValue('user-email', settings.profile.email);
      setValue('user-location', settings.profile.location);
    }
    
    // Preferences
    if (settings.preferences) {
      setValue('pref-theme', settings.preferences.theme);
      setValue('pref-date', settings.preferences.dateFormat);
      setValue('pref-currency', settings.preferences.currency);
      setChecked('pref-weekend', settings.preferences.showWeekend);
      setChecked('pref-confirm', settings.preferences.confirmDelete);
      setChecked('pref-autosave', settings.preferences.autoSave);
    }
    
    // Notifications
    if (settings.notifications) {
      setChecked('notif-tasks', settings.notifications.tasks);
      setChecked('notif-renewals', settings.notifications.renewals);
      setChecked('notif-daily', settings.notifications.dailySummary);
      setChecked('notif-browser', settings.notifications.browserNotif);
      setValue('notif-timing', settings.notifications.reminderTiming);
    }
  } catch (e) {
    console.warn('⚠️ Could not load saved settings:', e);
  }
}

function setValue(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value;
}

function setChecked(id, value) {
  const el = document.getElementById(id);
  if (el) el.checked = value;
}

function showToast(message) {
  const toast = document.getElementById('save-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}

// === DATA EXPORT / IMPORT ===
function exportData() {
  if (!window.AppData) {
    alert('⚠️ No application data found.');
    return;
  }
  
  const dataStr = JSON.stringify(window.AppData, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  const date = new Date().toISOString().split('T')[0];
  a.download = `underwit-backup-${date}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast('📥 Data exported successfully!');
}

function importData() {
  if (!confirm('⚠️ This will overwrite all current data. Are you sure you want to continue?')) return;
  
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(event) {
      try {
        const imported = JSON.parse(event.target.result);
        // Replace AppData
        window.AppData = imported;
        localStorage.setItem('underwit_data', JSON.stringify(imported));
        showToast('📤 Data imported successfully! Refreshing...');
        setTimeout(() => location.reload(), 1500);
      } catch (err) {
        alert('❌ Failed to import. Invalid file format.');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function clearLogs() {
  if (!confirm('⚠️ Clear all Broker Log entries? This cannot be undone.')) return;
  if (window.AppData) {
    window.AppData.brokerLog = [];
    localStorage.setItem('underwit_data', JSON.stringify(window.AppData));
  }
  showToast('🗑️ Broker logs cleared.');
}

function clearTasks() {
  if (!confirm('⚠️ Remove all completed tasks?')) return;
  if (window.AppData && window.AppData.tasks) {
    window.AppData.tasks = window.AppData.tasks.filter(t => t.status !== 'completed');
    localStorage.setItem('underwit_data', JSON.stringify(window.AppData));
  }
  showToast('✅ Completed tasks cleared.');
}

function resetAllData() {
  if (!confirm('⚠️ ⚠️ ⚠️ This will DELETE EVERYTHING — tasks, logs, settings. This cannot be undone.\n\nType "DELETE" to confirm:')) {
    return;
  }
  const input = prompt('Type DELETE to confirm reset:');
  if (input === 'DELETE') {
    localStorage.clear();
    window.AppData = null;
    showToast('🔄 All data reset. Reloading...');
    setTimeout(() => location.href = '../index.html', 1500);
  }
}

// === ABOUT SECTION ===
function showHelp() {
  alert(`
📖 UnderWit Help Guide

Welcome to UnderWit — your personal underwriting workspace!

• Dashboard: Overview of your tasks and renewals
• Tasks & Diary: Track your daily and weekly work
• Broker Log: Keep records of conversations
• Calculators: Quick underwriting tools
• Settings: Customise your experience

All data is stored locally in your browser — use Export Data regularly to keep backups!

Version: 1.0.0
Built: 30 November 2026
  `);
}

function showChangelog() {
  alert(`
📝 Version History

v1.0.0 — 30 November 2026
• Initial release
• Dashboard overview
• Tasks & Diary management
• Broker interaction log
• 6 underwriting calculators
• User settings & data backup
  `);
}

function checkUpdates() {
  alert(`
🔄 Check for Updates

You are running: v1.0.0
Release Channel: Local Build
Status: ✅ Up to date

This application runs locally on your computer.
Check back for new versions or features!
  `);
}
