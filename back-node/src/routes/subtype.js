const { Router } = require('express');
const { check } = require('express-validator');
const { createSubType, 
    getAllSubTypes,
    getSubTypeById,
    updateSubType,
    deleteSubType, } = require('../controllers/sutypesControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const router = Router();

// Ruta para crear un nuevo subtipo
router.post(
    '/',
    [
        check('subTypeName', 'El nombre del subtipo es obligatorio').not().isEmpty(),
        validarCampos, // Middleware para validar los campos
    ],
    createSubType
);

// Ruta para obtener todos los subtipos
router.get('/', getAllSubTypes);

// Ruta para obtener un subtipo por su ID
router.get('/:id', getSubTypeById);

// Ruta para actualizar un subtipo por su ID
router.put('/:id', updateSubType);

// Ruta para eliminar un subtipo por su ID
router.delete('/:id', deleteSubType);

module.exports = router;
