FROM node:20-slim

WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all code
COPY . .

# Expose port 8080 (same as our server)
EXPOSE 8080

# Command to start the app
CMD ["node", "server.js"]