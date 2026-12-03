var app = angular.module("studentApp", []);
app.controller("StudentController", function ($scope) {
  $scope.students = [
    { name: "Asha", rollNumber: 101, subjects: ["HTML", "CSS", "JavaScript"] },
    { name: "Ravi", rollNumber: 102, subjects: ["Mathematics", "Physics", "Computer Science"] },
    { name: "Meera", rollNumber: 103, subjects: ["Database", "Networking", "JavaScript"] }
  ];
});
