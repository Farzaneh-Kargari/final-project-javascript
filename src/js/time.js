const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

let totalSeconds = 24 * 60 * 60; // 24 ساعت

function updateTimer() {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  hour.textContent = String(h).padStart(2, "0");
  minute.textContent = String(m).padStart(2, "0");
  second.textContent = String(s).padStart(2, "0");

  if (totalSeconds > 0) {
    totalSeconds--;
  }
}

updateTimer();
setInterval(updateTimer, 1000);
