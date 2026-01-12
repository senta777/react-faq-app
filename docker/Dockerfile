FROM node:20-alpine

# 作業ディレクトリ
WORKDIR /app

# npm install 用に package.json のみ先にコピー
COPY app/package.json app/package-lock.json* ./

# 依存関係インストール
RUN npm install

# ソースは volume mount するので COPY しない
EXPOSE 5173

# Vite dev server 起動
CMD ["npm", "run", "dev", "--", "--host"]
