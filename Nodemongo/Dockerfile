FROM node:22-bookworm

WORKDIR /app

COPY package*.json ./
COPY index.js ./index.js

RUN npm install
ENTRYPOINT ["node", "index.js"]
EXPOSE 8000