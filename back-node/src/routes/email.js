const { Router } = require('express');
const { body, check } = require('express-validator');
const { createBooking,contactMe,news } = require('../controllers/bookingControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const router = Router();

router.post(
    '/booking',
    [
        body('cantidadComensales', 'Cantidad inválida').isInt({ min: 1 }),
        body('diaSeleccionado', 'Fecha inválida').isString().isISO8601({ strict: true }).custom(value => Number.isFinite(Date.parse(value))),
        body('dni', 'DNI obligatorio').notEmpty(),
        body('correo', 'Correo inválido').isString().trim().isEmail(),
        body('horaSeleccionada', 'Hora obligatoria').notEmpty(),
        body('nombreApellido', 'Nombre obligatorio').notEmpty(),
        body('telefono', 'Teléfono obligatorio').notEmpty(),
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