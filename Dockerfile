# Step 1: Use a newer version of Node.js to match your dependencies
FROM node:20-alpine as build
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your application code
COPY . .

# Vite will automatically find the .env.production file created by Cloud Build
# and use the variables inside it.
RUN npm run build

# Step 2: A lean Nginx server to serve the built static files
FROM nginx:alpine
# Copy the built application from the 'build' stage
COPY --from=build /app/dist /usr/share/nginx/html
# Copy our custom Nginx configuration. This is the crucial step that tells
# Nginx to listen on port 8080 as required by Cloud Run.
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
