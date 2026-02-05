# Базовый образ с bun
FROM oven/bun:1 AS base

WORKDIR /app

COPY package.json bun.lockb* ./

RUN bun install --frozen-lockfile


COPY . .

FROM base AS development

EXPOSE 3000

CMD ["bun", "run", "dev"]

FROM base AS builder

RUN bun run build

