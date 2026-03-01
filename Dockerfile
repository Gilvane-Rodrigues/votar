FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy application files
COPY . .

# Ensure npm is available in the PATH
ENV PATH="/usr/local/bin:$PATH"

# Expose port
EXPOSE 5000

# Start application
CMD ["sh", "start.sh"]
