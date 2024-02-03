# base image
FROM arangodb/arangodb:3.5.3

# initialize data
COPY init.js /docker-entrypoint-initdb.d
