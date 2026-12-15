// GyanSetu starter frontend. Demo data is stored only in this browser.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
});

function demoSubmit(event, message) {
  event.preventDefault();
  const target = event.currentTarget.querySelector('.form-message');
  if (target) target.textContent = message;
  return false;
}

function addStudyTask(event) {
  event.preventDefault();
  const input = document.getElementById('taskInput');
  const list = document.getElementById('taskList');
  if (!input || !list || !input.value.trim()) return;
  const tasks = JSON.parse(localStorage.getItem('gyansetu_tasks') || '[]');
  tasks.push({text: input.value.trim(), done:false});
  localStorage.setItem('gyansetu_tasks', JSON.stringify(tasks));
  input.value = '';
  renderTasks();
}
function renderTasks() {
  const list = document.getElementById('taskList');
  if (!list) return;
  const tasks = JSON.parse(localStorage.getItem('gyansetu_tasks') || '[]');
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'; checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      const current = JSON.parse(localStorage.getItem('gyansetu_tasks') || '[]');
      current[index].done = checkbox.checked;
      localStorage.setItem('gyansetu_tasks', JSON.stringify(current)); renderTasks();
    });
    label.append(checkbox, document.createTextNode(task.text));
    li.append(label); list.append(li);
  });
}
document.addEventListener('DOMContentLoaded', renderTasks);

function checkDemoQuiz() {
  const selected = document.querySelector('input[name="q1"]:checked');
  const result = document.getElementById('quizResult');
  if (!result) return;
  if (!selected) { result.textContent = 'Choose an answer first.'; return; }
  result.textContent = selected.value === 'b' ? 'Correct! The answer is 8.' : 'Not quite. Try again — 4 × 2 = 8.';
}
