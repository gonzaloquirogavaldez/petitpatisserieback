#!/bin/bash

# Variables de configuración
MYSQL_ROOT_PASSWORD="Cabezon1245!"
DATABASE_NAME="test"

# Esperar a que el servidor MySQL esté en funcionamiento
echo "Esperando a que el servidor MySQL esté en funcionamiento..."
while ! mysqladmin --user=root --password=$MYSQL_ROOT_PASSWORD --host="localhost" ping --silent &> /dev/null; do
    sleep 2
done

# Crear la base de datos
echo "Creando la base de datos..."
mysql -u root -p$MYSQL_ROOT_PASSWORD -e "CREATE DATABASE IF NOT EXISTS $DATABASE_NAME;"

echo "Base de datos '$DATABASE_NAME' creada con éxito!"