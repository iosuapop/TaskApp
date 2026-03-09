#Dockerfile PostgreSQL
FROM postgres:15-alpine

#Set environment variables
ENV POSTGRES_DB=taskdb
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres

#Expose port
EXPOSE 5432

#Init script
#COPY init.sql /docker-entrypoint-initdb.d/

VOLUME /var/lib/postgresql/data