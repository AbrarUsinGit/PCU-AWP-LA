document.getElementById("add").addEventListener("click", function () {
  var firstInput = document.getElementById("first").value;
  var secondInput = document.getElementById("second").value;
  var result = document.getElementById("result");
  if (firstInput === "" || secondInput === "") {
    result.textContent = "Enter both numbers.";
    return;
  }
  result.textContent = "Sum = " + (Number(firstInput) + Number(secondInput));
});
