# Use an official Node.js runtime as a parent image
FROM node:14

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json files to the container
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files to the container
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Define the command to run the app using react-scripts
# Set HOST to 0.0.0.0 to allow connections from other containers
CMD ["sh", "-c", "HOST=0.0.0.0 npm start"]
