# Этап 1: сборка Angular-приложения
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Этап 2: раздача собранного приложения через Nginx
FROM nginx:alpine
COPY --from=build /app/dist/angular-example/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
