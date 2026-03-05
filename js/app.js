let activeCategory = 'all';
let searchQuery = '';

function renderCourses() {
  const grid = document.getElementById('courseGrid');
  if (!grid) return;

  const filtered = COURSES.filter(c => {
    const matchCat =
      activeCategory === 'all' || c.category === activeCategory;
    const matchSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;
                  padding:4rem;color:#888">
        No courses found matching your criteria.
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => `
    <div class="course-card" onclick="openCourse(${c.id})">

      <div class="course-thumb" style="background:${c.color}">
        ${c.emoji}
        ${c.badge
          ? `<span class="course-badge">${c.badge}</span>`
          : ''}
      </div>

      <div class="course-body">
        <div class="course-cat">${c.category.toUpperCase()}</div>
        <div class="course-title">${c.title}</div>
        <div class="course-meta">
          <span>👤 ${c.instructor}</span>
          <span>⏱ ${c.duration}</span>
          <span>📚 ${c.lessons} lessons</span>
          <span>📶 ${c.level}</span>
        </div>
        ${c.enrolled ? `
          <div class="course-progress">
            <div class="course-progress-label">
              <span>Progress</span>
              <span>${c.progress}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill"
                   style="width:${c.progress}%"></div>
            </div>
          </div>
        ` : ''}
      </div>

      <div class="course-footer">
        <div class="course-rating">
          <span class="stars">★</span> ${c.rating}
          <span style="color:#888;font-weight:400">
            (${(c.students / 1000).toFixed(1)}k)
          </span>
        </div>
        <button
          class="course-enroll"
          onclick="event.stopPropagation();
            ${c.enrolled
              ? "window.location.href='pages/lesson.html'"
              : `enrollCourse(${c.id})`}">
          ${c.enrolled
            ? (c.progress === 100 ? 'Review' : 'Continue')
            : 'Enroll Free'}
        </button>
      </div>

    </div>
  `).join('');
}

function filterCourses(cat) {
  activeCategory = cat;
  document.querySelectorAll('.cat-chip')
          .forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderCourses();
}

function searchCourses(q) {
  searchQuery = q;
  renderCourses();
}

function openCourse(id) {
  window.location.href = 'pages/lesson.html';
}

function enrollCourse(id) {
  const c = COURSES.find(x => x.id === id);
  if (c) {
    c.enrolled = true;
    c.progress = 0;
    renderCourses();
    const btn = event.target;
    btn.textContent = '✓ Enrolled!';
    btn.style.background = '#16A34A';
    setTimeout(() => renderCourses(), 1200);
  }
}

document.addEventListener('DOMContentLoaded', renderCourses);