import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 3000);
const name = 'api';
createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'content-type': 'text/plain' }).end('ok');
    return;
  }
  response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ hello: 'railway', package: name }));
}).listen(port, () => console.log(`railway-deploy-fixture ${name} listening on ${port}`));
