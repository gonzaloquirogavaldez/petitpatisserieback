const express = require('express');
const cors = require('cors');
const { dbConnection } = require('./db/config');
const morgan = require('morgan');
const multer = require('multer');
const uuid = require('uuid/v4');
const path = require('path');
require('dotenv').config();

// Crear el servidor/aplicación de express
const app = express();

// Base de datos
dbConnection();

// Directorio Público
app.use(express.static('public'));

// CORS
app.use(cors());

// Lectura y parseo del body
app.use(express.json());
app.use(morgan('dev'));

app.use(express.json());
app.use(express.urlencoded({extended: false}));

// Configurar multer para el almacenamiento de archivos
const storage = multer.diskStorage({
    destination: path.join(__dirname, 'public/img/uploads'),
    filename: (req, file, cb, filename) => {
        cb(null, uuid()+path.extname(file.originalname));
    }
}) 
app.use(multer({storage}).single('image'));

// Rutas
app.use('/api/v1/user', require('./routes/user'));
app.use('/api/v1/product', require('./routes/product'));
app.use('/api/v1/category', require('./routes/category'));
app.use('/api/v1/type', require('./routes/type'));
app.use('/api/v1/subtype', require('./routes/subtype'));
app.use('/api/v1/email', require('./routes/email'));
app.use('/api/v1/pay', require('./routes/payment'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

app.listen(process.env.PORT, () => {
    //console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});