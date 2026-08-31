// //server.js
const http = require('http');
const app = require('./app');


//ON IMPORTE NOTRE APLICATION  EXPRESS
 const port = process.env.PORT || 3000;

 app.set('port', port);
 
 const server = http.createServer(app);
 server.listen(port, () => {
    // console.log(`Server is running on port ${port}`)

 });

//  const server = http.createServer((req, res) => {
//   res.setHeader("content-type", "application/json");
//   res.statusCode = 200;

//   if (req.method === "GET" && req.url === "/profile") {
//     const user = {
//       name: "latyr",
//       age: 30,
//       job: "developpeur fullstack",
//     };

//     res.end(JSON.stringify(user));
//   } else if (req.method === "GET" && req.url === "/contact") {
//     res.end("Tu viens d'accéder à la page contact");
//   } else if (req.method === "GET" && req.url === "/") {
//     res.end("Tu viens d'accéder à la page d'accueil");
//   } else {
//     res.statusCode = 404;
//     res.end("Page non trouvée");
//   }
// }); 

