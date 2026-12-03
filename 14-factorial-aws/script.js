document.getElementById("calculate").addEventListener("click", function () {
  var rawNumber = document.getElementById("number").value;
  var number = Number(rawNumber);
  var result = document.getElementById("result");
  if (rawNumber === "" || !Number.isSafeInteger(number) || number < 0) {
    result.textContent = "Enter a non-negative whole number within the safe input range.";
    return;
  }
  var factorial = 1n;
  for (var i = 2n; i <= BigInt(number); i += 1n) factorial *= i;
  result.textContent = number + "! = " + factorial.toString();
});
