var app = angular.module("expressionApp", []);
app.controller("ExpressionController", function ($scope) {
  $scope.student = { name: "Asha", course: "Computer Science" };
  $scope.subjects = ["HTML", "CSS", "JavaScript"];
  $scope.firstNumber = 12;
  $scope.secondNumber = 8;
});
