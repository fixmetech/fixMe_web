# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project
COPY . .

# Build the Vite app (optional, for production)
# RUN npm run build

# Expose port 5173 for Vite dev server
EXPOSE 5173

# Run the dev server
CMD ["npm", "run", "dev"]
