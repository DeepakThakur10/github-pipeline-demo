# Base Image
FROM node:18

# Create App Directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install Dependencies
RUN npm install

# Copy Project Files
COPY . .

# Expose Port
EXPOSE 3000

# Start Application
CMD ["node", "app.js"]