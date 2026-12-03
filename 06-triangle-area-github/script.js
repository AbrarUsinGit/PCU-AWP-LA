document.getElementById("calculate").addEventListener("click", function () {
  var base = Number(document.getElementById("base").value);
  var height = Number(document.getElementById("height").value);
  var result = document.getElementById("result");
  if (!Number.isFinite(base) || !Number.isFinite(height) || base <= 0 || height <= 0) {
    result.textContent = "Enter a base and height greater than zero.";
    return;
  }
  result.textContent = "Area = " + (base * height / 2);
});
