'use strict';

const path = require('node:path');
const express = require('express');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = path.join(__dirname, 'hello.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;
const client = new helloProto.Greeter('localhost:50051', grpc.credentials.createInsecure());
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'HTTP proxy for gRPC Greeter service' });
});

app.post('/hello', (req, res) => {
  const name = req.body.name || '';

  client.sayHello({ name }, (err, response) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(response);
  });
});

app.listen(3000, () => {
  console.log('Proxy started on http://localhost:3000');
});
