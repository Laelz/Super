FROM oven/bun:1.2.15-alpine

WORKDIR /app/apps/web

COPY apps/web/package.json ./
RUN bun install

COPY apps/web ./

EXPOSE 5173

CMD ["bun", "run", "dev", "--host", "0.0.0.0", "--port", "5173"]
