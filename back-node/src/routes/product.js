const { Router } = require('express');
const { check } = require('express-validator');
const { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require('../controllers/productoControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const router = Router();

// Ruta para crear un nuevo producto
router.post(
    '/',
    [
        check('title', 'El título del producto es obligatorio').not().isEmpty(),
        check('prize', 'El precio del producto es obligatorio').isNumeric(),
        validarCampos, // Middleware para validar los campos
    ],
    createProduct
);

// Ruta para obtener todos los productos
router.get('/', getAllProducts);

// Ruta para obtener un producto por su ID
router.get('/:id', getProductById);

// Ruta para actualizar un producto por su ID
router.put('/:id', updateProduct);

// Ruta para eliminar un producto por su ID
router.delete('/:id', deleteProduct);

module.exports = router;