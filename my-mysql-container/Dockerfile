# Utiliza la imagen base de MySQL
FROM mysql:8.0.33

# Configura la contraseña de root para MySQL
ENV MYSQL_ROOT_PASSWORD Cabezon1245!

# Copia el archivo init.sql al contenedor
COPY init.sql /docker-entrypoint-initdb.d/

# Configura el volumen para almacenar los datos persistentes
VOLUME /var/lib/mysql

# Expone el puerto 3306
EXPOSE 3306
