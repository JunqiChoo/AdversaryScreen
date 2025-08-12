# Use latest Node version for Vite compatibility
FROM node:20

# Create working directory
WORKDIR /app

# Copy dependency files first (for better layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

# Expose Vite's default port
EXPOSE 5174

# Start Vite dev server
CMD ["npm", "run", "dev", "--", "--host"]
