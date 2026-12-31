# Imagem base: Node 22 sobre Alpine Linux (pequena)
FROM node:22-alpine

# Pasta de trabalho dentro da imagem
WORKDIR /app

# 1) Só os manifestos: esta camada fica em cache enquanto as dependências não mudam
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# 2) O código: muda toda hora, por isso vem depois
COPY src ./src

# Pasta do banco, pertencente ao usuário sem privilégios
RUN mkdir /dados && chown node:node /dados
USER node

ENV PORT=3102
ENV DB_FILE=/dados/ingressos.db
EXPOSE 3102

CMD ["node", "src/server.js"]
