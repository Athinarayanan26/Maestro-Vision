FROM node:16.17.1
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY package.json yarn.lock ./
RUN yarn install
COPY . ./
EXPOSE 3000:3000
ENTRYPOINT ["yarn","start"]