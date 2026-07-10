# Base image
FROM node:22

# Working directory inside the container
WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project
COPY . .

# Expose the Vite development server port
EXPOSE 5173

# Start Vite and listen on all network interfaces
CMD ["npm", "run", "dev", "--", "--host"]