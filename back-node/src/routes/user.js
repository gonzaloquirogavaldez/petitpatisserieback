const { Router } = require('express');
const { check } = require('express-validator');
const { crearUsuario, loginUsuario, revalidarToken, getAllUsers, getOne, sendPasswordResetEmail, editarPassword } = require('../controllers/userControllers');
const { validarCampos } = require('../middlewares/validar-campos');
const { validarJWT } = require('../middlewares/validar-jwt');


const router = Router();

// Crear un nuevo usuario
router.post( '/new', [
    check('name', 'El nombre es obligatorio').not().isEmpty(),
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'La contraseña es obligatoria').isLength({ min: 6 }),
    validarCampos
], crearUsuario );

// Login de usuario
router.post( '/', [
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'La contraseña es obligatoria').isLength({ min: 6 }),
    validarCampos
], loginUsuario );

// Validar y revalidar token
router.get( '/renew', validarJWT , revalidarToken );

// Ruta para enviar el correo de recuperación de contraseña
router.post('/reset-password-email', [
    check('email', 'El email es obligatorio').isEmail(),
    validarCampos
], sendPasswordResetEmail);

router.get('/:id', getOne);

router.get('/', getAllUsers);

router.patch('/:id', editarPassword)

module.exports = router;