#FROM node:18.16.0
#WORKDIR /app
#ENV PATH /app/node_modules/.bin:$PATH
#COPY package.json ./
#RUN yarn install --ignore-engines
#RUN yarn add bootstrap@5.2.3
#COPY . ./

#COPY ./env.sh .
#COPY .env .
# Make our shell script executable
#RUN chmod +x env.sh

#EXPOSE 3000:3000
#ENTRYPOINT ["yarn","start","/app/env.sh"]

FROM node:18.16.0 AS builder
WORKDIR /app
COPY package.json ./
RUN yarn install --ignore-engines
COPY . .
RUN yarn build

# Stage 2: Create a smaller production-ready image
FROM node:18.16.0-alpine
WORKDIR /app

# Copy only the necessary files from the builder stage
COPY --from=builder /app/package.json /app/package.json
COPY --from=builder /app/.env /app/.env
COPY --from=builder /app/env.sh /app/env.sh
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/build /app/public
COPY --from=builder /app/src /app/src
COPY --from=builder /app/dist /app/dist

# Make the shell script (`env.sh`) executable
RUN chmod +x env.sh

# Expose the port your application listens on (if necessary)
EXPOSE 3000

RUN yarn global add serve

# Define the entry point
CMD ["serve", "-s", "build"]
