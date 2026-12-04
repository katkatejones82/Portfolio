// ==========================================
// emails.js — Email Templates Logic
// ==========================================

let activeTemplate = null;

// === RENDER ALL TEMPLATES ===
function renderTemplates() {
  const container = document.getElementById('templates-container');
  const searchTerm = document.getElementById('template-search')?.value.toLowerCase() || '';
  if (!container || !window.AppData) return;

  container.innerHTML = '';
  window.AppData.emailTemplates
    .filter(t => t.name.toLowerCase().includes(searchTerm) || t.category.toLowerCase().includes(searchTerm))
    .forEach(template => {
      const card = document.createElement('div');
      card.className = 'template-card';
      card.innerHTML = `
        <div class="template-category">${template.category}</div>
        <h3 class="template-name">${template.name}</h3>
        <p class="template-desc">${template.description}</p>
        <div class="template-actions">
          <button class="template-btn primary" onclick="previewTemplate('${template.id}')">Preview</button>
          <button class="template-btn secondary" onclick="editTemplate('${template.id}')">Edit</button>
        </div>
      `;
      container.appendChild(card);
    });
}

// === PREVIEW TEMPLATE MODAL ===
function previewTemplate(id) {
  const template = window.AppData.emailTemplates.find(t => t.id === id);
  if (!template) return;
  
  activeTemplate = template;
  document.getElementById('modal-title').textContent = template.name;
  document.getElementById('modal-to').textContent = '{{assured_email}}';
  document.getElementById('modal-subject').textContent = template.subject;
  document.getElementById('modal-body').textContent = template.body;
  document.getElementById('template-modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('template-modal').style.display = 'none';
  activeTemplate = null;
}

function useTemplate() {
  if (activeTemplate) {
    alert(`📧 Using template: "${activeTemplate.name}"\n\nThis would open your email client with the subject and body pre-filled.`);
    closeModal();
  }
}

function editTemplate(id) {
  alert(`✏️ Edit template ${id}\n\nThis would open the template editor.`);
}

function newTemplate() {
  alert('➕ New Template\n\nThis would open a blank template editor.');
}

// === INITIALIZE ===
document.addEventListener('DOMContentLoaded', function() {
  renderTemplates();
  document.getElementById('template-search')?.addEventListener('input', renderTemplates);
});
