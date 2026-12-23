FROM node:16-alpine as build-step

RUN mkdir -p /app

WORKDIR /app

COPY package*.json /app

RUN npm install --legacy-peer-deps

COPY . /app

RUN sed -i "s|REPLACE_API_URL|http://localhost:4000/api/v1|g" /app/src/environments/environment.prod.ts \
    && npm run build --prod

#Segunda Etapa

FROM nginx:1.23.4-alpine

COPY --from=build-step /app/dist/frontend-Petit /usr/share/nginx/html

