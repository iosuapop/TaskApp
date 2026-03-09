#Dockerfile (frontend)
FROM node:18-alpine as build

WORKDIR /app

#Copy package.json and install dependencies
COPY package*.json ./
RUN npm ci

#Copy the rest of the code and build the web app
COPY . .

COPY .env .env

RUN npm run build

#Poduction stage with Nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]