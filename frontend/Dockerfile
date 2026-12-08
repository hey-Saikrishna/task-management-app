
# Stage 1: Build React application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


# Stage 2: Nginx runtime
FROM nginx:1.27-alpine

# Copy React production files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Give nginx user permission to access required directories
RUN chown -R nginx:nginx \
    /usr/share/nginx/html \
    /var/cache/nginx \
    /var/log/nginx \
    /etc/nginx/conf.d

# Run as non-root user
USER nginx

EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
    CMD wget -qO- http://127.0.0.1:8080/health || exit 1

# Start Nginx without the root-oriented Docker entrypoint
ENTRYPOINT ["nginx"]

CMD ["-g", "daemon off; pid /tmp/nginx.pid;"]
