# Use Node.js base image
FROM node:18-alpine

# Set working directory inside the container
WORKDIR /app

# Copy only package files first (for Docker layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all backend source code
COPY . .

# Expose backend port (change if you use a different one)
EXPOSE 4000

# Run the application
CMD ["npm", "start"]
