document.addEventListener('DOMContentLoaded', () => {
  renderProgressCourses();
  renderActivityChart();
  renderRecentList();
});

function renderProgressCourses() {
  const el = document.getElementById('progressCourses');
  if (!el) return;

  const enrolled = COURSES.filter(
    c => c.enrolled && c.progress > 0 && c.progress < 100
  );

  el.innerHTML = enrolled.map(c => `
    <div class="progress-course-item">
      <div class="pci-header">
        <div class="pci-name">${c.emoji} ${c.title}</div>
        <div class="pci-pct">${c.progress}%</div>
      </div>
      <div class="pci-bar">
        <div class="pci-fill" style="width:${c.progress}%"></div>
      </div>
      <div class="pci-meta">
        ${c.instructor} · ${c.lessons} lessons
      </div>
    </div>
  `).join('');
}

function renderActivityChart() {
  const el = document.getElementById('activityChart');
  if (!el) return;

  el.innerHTML = ACTIVITY.map((val, i) => `
    <div
      class="activity-bar ${i === 6 ? 'today' : ''}"
      style="height:${val}%"
      title="${val} mins">
    </div>
  `).join('');
}

function renderRecentList() {
  const el = document.getElementById('recentList');
  if (!el) return;

  const recent = COURSES.filter(c => c.enrolled).slice(0, 4);

  el.innerHTML = recent.map(c => `
    <div class="recent-item"
         onclick="window.location.href='lesson.html'">
      <div class="ri-icon" style="background:${c.color}">
        ${c.emoji}
      </div>
      <div class="ri-info">
        <div class="ri-title">${c.title}</div>
        <div class="ri-sub">
          ${c.instructor} · ${c.progress}% complete
        </div>
      </div>
      <div class="ri-action">
        ${c.progress === 100 ? 'Review →' : 'Continue →'}
      </div>
    </div>
  `).join('');
}