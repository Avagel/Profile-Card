const timeElement = document.getElementById("currentTime");

setInterval(() => {
  timeElement.textContent = Date.now();
}, 1000);
