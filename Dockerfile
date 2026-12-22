# build stage
FROM node:26-alpine AS build-stage
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build-only

# production stage
FROM nginx:stable-alpine AS production-stage
COPY --from=build-stage /app/dist /srv/www
COPY ./nginx.conf /etc/nginx/custom.conf
EXPOSE 80
CMD ["nginx", "-c", "/etc/nginx/custom.conf", "-g", "daemon off;"]
