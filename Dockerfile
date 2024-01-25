# base image
FROM arangodb/arangodb:3.11.6

# initialize data
COPY init.js /docker-entrypoint-initdb.d
