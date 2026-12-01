set -euo pipefail          # ← 关键：任何一步失败立刻停止

# 1. 拉代码
git pull origin main

# 2. 先构建（构建失败会直接退出，不碰线上）
TAG=$(git rev-parse --short HEAD)
docker build -t "resume:${TAG}" -t resume:latest .

# 3. 再切换（这一步才会有停机，通常几秒）
docker rm -f resume 2>/dev/null || true
docker run -d \
  --name resume \
  --restart unless-stopped \
  --network pw_network \
  resume:latest

docker container prune -f
docker image prune -f
docker builder prune -a -f

echo "部署完成：resume:${TAG}"
