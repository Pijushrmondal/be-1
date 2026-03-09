FROM node:20-alpine

RUN apk add curl

WORKDIR /app

RUN adduser -D prm

USER prm 


# COPY package*.json ./

# RUN npm install --only=production

# COPY . .

# EXPOSE 3000

# CMD ["npm", "start"]

