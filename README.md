
Install:

bash
npm install


Start gRPC server:

bash
npm run server


Start client:

bash
npm run client


Start proxy:

bash
npm run proxy


Test proxy:

bash
curl -X POST http://localhost:3000/hello -H "Content-Type: application/json" -d "{\"name\":\"TestUser\"}"
