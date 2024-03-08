const { Router } = require('express');
const { check } = require('express-validator');
const { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory } = require('../controllers/categoriesControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const router = Router();

// Ruta para crear una nueva categoría
router.post(
    '/',
    [
        check('name', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        validarCampos, // Middleware para validar los campos
    ],
    createCategory
);

// Ruta para obtener todas las categorías
router.get('/', getAllCategories);

// Ruta para obtener una categoría por su ID
router.get('/:id', getCategoryById);

// Ruta para actualizar una categoría por su ID
router.put('/:id', updateCategory);

// Ruta para eliminar una categoría por su ID
router.delete('/:id', deleteCategory);

module.exports = router;