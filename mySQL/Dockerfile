# Utiliza la imagen base de MySQL 8.0.33
FROM mysql:8.0.33

# Variables de entorno para configurar la base de datos
ENV MYSQL_ROOT_PASSWORD=Cabezon1245!

# Copiar el archivo bash.sh al contenedor
COPY bash.sh /bash.sh

# Dar permisos de ejecución al script
RUN chmod +x /bash.sh

# Ejecutar el script al iniciar el contenedor
CMD ["/bash.sh"]