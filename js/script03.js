const timerEl = document.getElementById('timer');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('closeBtn');

let timeLeft = 10 * 60; // 10 phút = 600 giây
let interval = setInterval(updateTimer, 1000);

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerEl.textContent = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;

  if (timeLeft <= 60) {
    timerEl.classList.add('warning');
  }

  if (timeLeft <= 0) {
    clearInterval(interval); // dừng interval để tránh leak
    showModal();
  }

  timeLeft--;
}

function showModal() {
  modal.style.display = 'flex';
}

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});
