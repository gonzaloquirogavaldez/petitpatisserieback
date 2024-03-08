const { Router } = require('express');
const { check } = require('express-validator');
const { createType, getAllTypes, getTypeById, updateType, deleteType } = require('../controllers/typesControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const router = Router();

// Ruta para crear un nuevo tipo
router.post(
    '/',
    [
        check('typeName', 'El nombre del tipo es obligatorio').not().isEmpty(),
        validarCampos, // Middleware para validar los campos
    ],
    createType
);

// Ruta para obtener todos los tipos
router.get('/', getAllTypes);

// Ruta para obtener un tipo por su ID
router.get('/:id', getTypeById);

// Ruta para actualizar un tipo por su ID
router.put('/:id', updateType);

// Ruta para eliminar un tipo por su ID
router.delete('/:id', deleteType);

module.exports = router;
