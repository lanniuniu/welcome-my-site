# ---------- 构建阶段 ----------
FROM node:26-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm install --registry=https://registry.npmmirror.com
COPY . .
RUN npm run build
# 产物在 /app/out

# ---------- 运行阶段：nginx 托管静态文件 ----------
FROM nginx:1.14.0
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
