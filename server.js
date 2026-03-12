const jsonServer = require('json-server');
const cors = require("cors");
const server = jsonServer.create();
const router = jsonServer.router('data.json'); // <== Will be created later
const middlewares = jsonServer.defaults();
const port = process.env.PORT || 5173; // <== You can change the port

server.use(cors());
server.use(middlewares);
server.use(router);
server.listen(port);

server.listen(port, () => {
  console.log(`JSON Server is running on http://localhost:${port}`);
});