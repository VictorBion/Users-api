const http = require("http");

const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/home") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Olá Mundo!</h1>");
  }

  if (req.url === "/users") {
    const users = [
      {
        name: "victor",
        emamil: "vitor@gmail.com",
      },
      {
        name: "joao",
        email: "joao@gmail.com",
      },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }
});

server.listen(port, () => console.log(`Rodando na porta ${port}!`));
