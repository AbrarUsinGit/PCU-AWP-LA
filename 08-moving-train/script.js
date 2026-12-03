var train = document.getElementById("train");
var statusText = document.getElementById("status");
var animation;
var position = 0;
document.getElementById("start").addEventListener("click", function () {
  if (animation) return;
  statusText.textContent = "Train moving.";
  animation = setInterval(function () {
    position += 4;
    if (position > train.parentElement.clientWidth) position = -50;
    train.style.left = position + "px";
  }, 50);
});
document.getElementById("stop").addEventListener("click", function () {
  clearInterval(animation);
  animation = null;
  statusText.textContent = "Train stopped.";
});
