const http = require('http');
const websocket = require('ws');

const server = http.createServer((res, req) => {
    req.end('------------------CONNECT------------------');
});
const webSocket_serv = new websocket.WebSocketServer({server});

webSocket_serv.on('headers', (headers, req) => {
    console.log(headers);
});

webSocket_serv.on('connection', (ws, req) => {
    ws.send('Hello World!');
});

server.listen(8080, () => {
    console.log('htpp://localhost:8080');
});
