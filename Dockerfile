#FROM node:8.6-alpine

#WORKDIR /usr/src
#COPY . /usr/src
#RUN npm install --production
#EXPOSE 2222
#CMD npm start

#FROM node:8.6-alpine
FROM node:16-alpine
RUN apk update && apk add bash
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
#RUN npm ci --audit=false --bin-links=false --fund=false
#COPY package.json ./
#COPY node_modules ./
COPY . ./
EXPOSE 2222:2222
CMD npm start

# FROM node:16-alpine
# RUN apk update && apk add bash
# WORKDIR /usr/src
# COPY app/ /usr/src/
# RUN npm ci --audit=false --bin-links=false --fund=false
# EXPOSE 2222/tcp
# ENTRYPOINT [ "/usr/local/bin/node", "index.js" ]