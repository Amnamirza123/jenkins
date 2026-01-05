let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function start() {
  if (timer !== null) return;
  timer = setInterval(updateTime, 1000);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  seconds = 0;
  minutes = 0;
  hours = 0;
  document.getElementById("time").innerText = "00:00:00";
}

function updateTime() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  const h = hours < 10 ? "0" + hours : hours;
  const m = minutes < 10 ? "0" + minutes : minutes;
  const s = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("time").innerText = `${h}:${m}:${s}`;
}


