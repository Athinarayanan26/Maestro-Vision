#FROM node:8.6-alpine

#WORKDIR /usr/src
#COPY . /usr/src
#RUN npm install --production
#EXPOSE 2222
#CMD npm start

FROM node:8.6-alpine
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
#COPY package.json ./
#COPY node_modules ./
COPY . ./
EXPOSE 2222:2222
CMD npm start