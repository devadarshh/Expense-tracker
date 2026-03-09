FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Install openssl for Prisma
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma client and build typescript
RUN npx prisma generate
RUN npm run build

# Production image, copy all the files and run backend
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
# Prisma requires openssl in the production environment too
RUN apk add --no-cache openssl

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 backend

COPY --from=builder /app/package.json ./
# Need node_modules for Prisma client and other dependencies
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

USER backend

EXPOSE 5001
ENV PORT 5001

CMD ["npm", "start"]
