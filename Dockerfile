FROM node:22.18.0-slim

# Create a non-root user
RUN useradd --create-home --shell /bin/bash finlytics-backend-notifications

# Set working directory (match docker-compose volume)
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install all dependencies (dev + prod for development)
RUN npm install

# Copy the rest of the source code
COPY . .

RUN npm run build

# Adjust permissions
RUN chown -R finlytics-backend-notifications:finlytics-backend-notifications /app

# Switch to non-root user
USER finlytics-backend-notifications

# Set environment variables
ENV NODE_ENV=development
ENV PORT=3000

# Expose application port
EXPOSE 3000

# Start the app
CMD ["node", "dist/app.js"]
