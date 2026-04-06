FROM node:20-alpine AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# We will let a dummy command keep this container alive enough to copy files via volume, or use multi-stage in Nginx.
# In our docker-compose, we mount this.
CMD ["sh", "-c", "echo 'Frontend built' && sleep infinity"]
