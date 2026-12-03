const http = require("http");
const fs = require("fs");
const path = require("path");

const publicDirectory = path.join(__dirname, "public");
const server = http.createServer((request, response) => {
  const requestedPath = new URL(request.url, "http://localhost").pathname;
  const filePath = path.join(publicDirectory, requestedPath === "/" ? "index.html" : requestedPath.slice(1));
  if (!filePath.startsWith(publicDirectory + path.sep) && filePath !== path.join(publicDirectory, "index.html")) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }
    const contentType = path.extname(filePath) === ".css" ? "text/css" :
      path.extname(filePath) === ".js" ? "text/javascript" : "text/html";
    response.writeHead(200, { "Content-Type": contentType + "; charset=utf-8" });
    response.end(content);
  });
});

server.listen(3000, () => {
  console.log("Website available at http://localhost:3000");
});
