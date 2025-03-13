#
# BUILD STAGE
#
FROM maven:3.6.0-jdk-11-slim AS build  
COPY src /usr/src/app/src  
COPY pom.xml /usr/src/app
#COPY netconf-java /usr/src/app/netconf-java
#WORKDIR /usr/src/app/netconf-java
#RUN mvn clean install
RUN mvn -f /usr/src/app/pom.xml clean package -DskipTests

#
# PACKAGE STAGE
#
FROM openjdk:11

# Install networking tools
RUN apt-get update && apt-get install -y \
    iproute2 \
    iputils-ping \
    traceroute \
    && rm -rf /var/lib/apt/lists/*

COPY --from=build /usr/src/app/target/scheduler-0.0.1-SNAPSHOT.jar /usr/app/scheduler-0.0.1-SNAPSHOT.jar 
EXPOSE 8082:8082
#CMD ["java","-jar","/usr/app/scheduler-0.0.1-SNAPSHOT.jar"]  
CMD ["java","-Xms1024m","-Xmx1024m","-jar","/usr/app/scheduler-0.0.1-SNAPSHOT.jar"]

