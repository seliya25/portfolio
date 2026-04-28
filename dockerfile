# base image LTS - node
FROM node:24-alpine AS builder

# setting working directory
WORKDIR /app

# copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# copy all source files 
COPY . . 

# building the project 
RUN npm run build

# stage 2: create another image for run site
FROM nginx:alpine

# copy build output from builder
COPY --from=builder /app/dist/ /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# start nginx
CMD [ "nginx", "-g", "daemon off;" ]