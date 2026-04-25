FROM oven/bun:1.2.15-alpine

WORKDIR /app/apps/api

COPY apps/api/package.json ./
RUN bun install

COPY apps/api ./

EXPOSE 3000

CMD ["bun", "run", "dev"]
