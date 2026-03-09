#Dockerfile (backend)
FROM eclipse-temurin:25-jdk-alpine

WORKDIR /app

#Copy JAR file (after building it)
COPY target/task-0.0.1-SNAPSHOT.jar app.jar

#Expose port
EXPOSE 8080

#Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]