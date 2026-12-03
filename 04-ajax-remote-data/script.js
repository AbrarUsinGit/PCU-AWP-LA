var button = document.getElementById("load-button");
var statusText = document.getElementById("status");
var postsList = document.getElementById("posts");

button.addEventListener("click", function () {
  var request = new XMLHttpRequest();
  button.disabled = true;
  statusText.textContent = "Loading...";
  postsList.textContent = "";
  request.open("GET", "https://jsonplaceholder.typicode.com/posts?_limit=5");
  request.onload = function () {
    button.disabled = false;
    if (request.status >= 200 && request.status < 300) {
      var posts = JSON.parse(request.responseText);
      posts.forEach(function (post) {
        var item = document.createElement("li");
        var title = document.createElement("strong");
        var body = document.createElement("p");
        title.textContent = post.title;
        body.textContent = post.body;
        item.appendChild(title);
        item.appendChild(body);
        postsList.appendChild(item);
      });
      statusText.textContent = "Loaded " + posts.length + " posts.";
    } else {
      statusText.textContent = "Request failed with status " + request.status + ".";
    }
  };
  request.onerror = function () {
    button.disabled = false;
    statusText.textContent = "Could not load data. Check your internet connection and try again.";
  };
  request.send();
});
