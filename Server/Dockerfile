# Use Node.js 22 as the base image
FROM node:22

# Create and switch to the app directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project files
COPY . .

# Expose the port used by your backend
EXPOSE 5000

# Start the server
CMD ["npm", "run", "dev"]