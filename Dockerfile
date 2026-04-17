FROM node:20-alpine AS builder
WORKDIR /app
# Corepack provides pnpm in the container and honors the project's pinned package manager version.
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY tsconfig.json ./
COPY src ./src
RUN pnpm run build

FROM node:20-alpine AS runner
WORKDIR /app
# Corepack provides pnpm in the container and honors the project's pinned package manager version.
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile
COPY --from=builder /app/dist ./dist
EXPOSE 4000
CMD ["node", "dist/index.js"]
