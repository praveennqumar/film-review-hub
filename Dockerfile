# layering

# Base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# installs dependencies inside container and Creates node_modules inside container
RUN npm install

# copy prisma schema before build
COPY prisma ./prisma

# generate prisma client
RUN npx prisma generate

# copy rest    Copies all project files into container
COPY . .      

# build the project for production
RUN npm run build

# Tells Docker this container uses port 3000
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
