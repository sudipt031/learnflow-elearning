let isDone = false;

document.addEventListener('DOMContentLoaded', () => {
  renderCurriculum();
  renderComments();
});

function renderCurriculum() {
  const el = document.getElementById('curriculum');
  if (!el) return;

  el.innerHTML = CURRICULUM.map(mod => `
    <div class="module-group">
      <div class="module-header">
        ${mod.module}
        <span>${mod.lessons.length} lessons</span>
      </div>
      ${mod.lessons.map(l => `
        <div class="lesson-item
          ${l.done   ? 'done'   : ''}
          ${l.active ? 'active' : ''}">
          <div class="lesson-check">
            ${l.done ? '✓' : ''}
          </div>
          <span>${l.title}</span>
          <span class="lesson-dur-sm">${l.dur}</span>
        </div>
      `).join('')}
    </div>
  `).join('');
}

function renderComments() {
  const el = document.getElementById('commentsSection');
  if (!el) return;

  el.innerHTML = COMMENTS.map(c => `
    <div class="comment">
      <div class="comment-avatar">${c.initials}</div>
      <div class="comment-body">
        <div class="comment-name">${c.name}</div>
        <div class="comment-text">${c.text}</div>
        <div class="comment-time">${c.time}</div>
      </div>
    </div>
  `).join('');
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab-content')
          .forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn')
          .forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
}

function toggleDone() {
  isDone = !isDone;
  const btn = document.getElementById('markDoneBtn');
  if (isDone) {
    btn.textContent    = '✓ Completed!';
    btn.style.background = '#16A34A';
  } else {
    btn.textContent    = '✓ Mark as Complete';
    btn.style.background = '';
  }
}

function prevLesson() {
  alert('Navigate to previous lesson.');
}

function nextLesson() {
  alert('Navigate to next lesson.');
}