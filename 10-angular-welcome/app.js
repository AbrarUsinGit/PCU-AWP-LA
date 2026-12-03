var app = angular.module("welcomeApp", []);
app.controller("WelcomeController", function ($scope) {
  $scope.message = "Welcome to the AngularJS program!";
});
