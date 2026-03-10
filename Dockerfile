ARG NODE_VERSION=26

FROM node:${NODE_VERSION}-alpine AS dependencies

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./

RUN npm ci

FROM dependencies AS dev

ARG PORT=3000

COPY . .

EXPOSE $PORT

CMD ["npm", "run", "dev"]

FROM dependencies AS build

ENV APP_ENV=production

COPY . .

RUN npm run build

FROM node:${NODE_VERSION}-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV NUXT_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY --from=build /app/.output ./.output

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
