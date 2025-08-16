FROM node:18-slim AS builder
WORKDIR /usr/src/app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --only=production

# Copy source
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

CMD [ "node", "src/index.js" ]
