const { Router } = require('express');
const { check } = require('express-validator');
const { createBooking,contactMe,news } = require('../controllers/bookingControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const router = Router();

// Ruta para crear una nueva categoría
router.post(
    '/booking',
   [
        check('cantidadComensales', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('diaSeleccionado', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('dni', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('correo', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('horaSeleccionada', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('nombreApellido', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('telefono', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        validarCampos, // Middleware para validar los campos
    ],
    createBooking
);
router.post(
    '/contact',
   [
        check('correo', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('nombreApellido', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('telefono', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        validarCampos, // Middleware para validar los campos
    ],
    contactMe
);

router.post(
    '/news',
   [
        check('name', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        check('email', 'El nombre de la categoría es obligatorio').not().isEmpty(),
        validarCampos, // Middleware para validar los campos
    ],
    news
);

module.exports = router;