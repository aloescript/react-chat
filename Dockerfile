FROM node:20-alpine AS build
COPY . /app
WORKDIR /app/frontend
RUN npm install
RUN npm run build

FROM node:20-alpine
COPY --from=build /app/frontend/dist /app/frontend/dist
COPY --from=build /app/frontend/package.json /app/frontend/package.json
WORKDIR /app/frontend
RUN npm install --omit=dev
CMD ["npx", "start-server", "-s", "./dist/client"]
