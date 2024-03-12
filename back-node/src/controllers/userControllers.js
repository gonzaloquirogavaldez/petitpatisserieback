const { response } = require('express');
const Usuario = require('../models/Users');
const bcrypt = require('bcryptjs');
const { generarJWT } = require('../helpers/jwt');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');

const crearUsuario = async (req, res = response) => {
    const { email, name, password } = req.body;

    try {
        // Verificar el email
        const usuario = await Usuario.findOne({ email });

        if (usuario) {
            return res.status(400).json({
                ok: false,
                msg: 'El usuario ya existe con ese email'
            });
        }

        // Verificar si es el primer usuario registrado
        const isFirstUser = (await Usuario.countDocuments({})) === 0;

        // Asignar el rol correspondiente
        const role = isFirstUser ? 'admin' : 'client';

        // Crear usuario con el modelo
        const dbUser = new Usuario({ name, email, password, isAdmin: role === 'admin' });

        // Hashear la contraseña
        const salt = bcrypt.genSaltSync();
        dbUser.password = bcrypt.hashSync(password, salt);

        // Crear usuario en la base de datos
        await dbUser.save();

        // Generar respuesta exitosa
        return res.status(201).json({
            ok: true,
            uid: dbUser.id,
            name:dbUser.name,
            email: dbUser.email,
            role,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error interno del servidor'
        });
    }
}

const loginUsuario = async (req, res = response) => {

    const { email, password } = req.body;

    try {

        const dbUser = await Usuario.findOne({ email });

        if (!dbUser) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo no existe'
            });
        }

        // Confirmar si el password hace match
        const validPassword = bcrypt.compareSync(password, dbUser.password);

        if (!validPassword) {
            return res.status(400).json({
                ok: false,
                msg: 'El password no es válido'
            });
        }

        // Generar el JWT
        const token = await generarJWT(dbUser.id, dbUser.name);

        // Respuesta del servicio
        return res.json({
            ok: true,
            uid: dbUser.id,
            name: dbUser.name,
            email: dbUser.email,
            token,
            rol: dbUser.isAdmin
        });



    } catch (error) {
        //console.log(error);

        return res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }

}

const revalidarToken = async (req, res = response) => {

    const { uid } = req;
    //console.log('renew')

    const dbUser = await Usuario.findById(uid);

    // Generar el JWT
    const token = await generarJWT(uid, dbUser.name);

    return res.json({
        ok: true,
        uid,
        name:dbUser.name,
        email:dbUser.email,
        token
    });

}

const getAllUsers = async (req, res = response) => {
    try {
        const users = await Usuario.find({});

        const allUser = users.map(u => {
            let user = u.toObject();
            delete user.password;
            delete user.__v
            return user;
        })

        return res.status(201).json({
            ok: true,
            msg: 'users',
            users: allUser
        });

    } catch (error) {
        return res.status(404).json({
            ok: false,
            msg: 'Not found'
        });
    }
};

const getOne = async (req, res = response) => {
    const { id } = req.params;
    try {
        let user = await Usuario.findById(id);

        if (!user) {
            return res.status(404).json({
                ok: false,
                msg: "El usuario no existe"
            });
        }

        user = user.toObject();
        delete user.password;
        delete user.__v

        return res.status(200).json({
            ok: true,
            msg: 'Usuario',
            user
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor'
        });
    }
};

const sendPasswordResetEmail = async (req, res) => {
    const { email } = req.body;

    try {
        // Busca el usuario por su correo electrónico
        const usuario = await Usuario.findOne({ email });

        if (!usuario) {
            return res.status(400).json({
                ok: false,
                msg: 'El usuario no existe con ese correo electrónico',
            });
        }

        // Configura el correo electrónico
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.CLIENT_MAIL, // Cambia esto
                pass: process.env.CODE_MAIL,   // Cambia esto
            },
        });

        const token = await generarJWT(usuario.id, usuario.name);

        // Contexto que se pasa a la plantilla HTML (Handlebars) para mostrar
        const host = process.env.SERVER_CLIENT || 'http://localhost:4200';
        const endPoint = 'account/recovery-password'; // Cambiado el nombre del endpoint
        const idusu = `${usuario.id}&${usuario.name}`;
        
        const objectContext = {
            host,
            endPoint,
            idusu,
            token
        };
        const userData = {
            id: idusu,
            token: token
        };
        // Codifica la cadena JSON en base64 utilizando Buffer
        const encodedData = Buffer.from(JSON.stringify(userData)).toString('base64');

        // Configuración del contenido del correo electrónico
        const mailOptions = {
            from: 'petitpatisserie18@gmail.com',
            to: email,
            subject: 'Recuperación de contraseña',
            html: `<p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p><a href=${host}/${endPoint}/${encodedData}>Restablecer Contraseña</a>`,
        };

        // Envía el correo electrónico
        const info = await transporter.sendMail(mailOptions);

        res.status(200).json({
            ok: true,
            msg: 'Correo electrónico de recuperación de contraseña enviado',
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

const editarPassword = async (req, res = response) => {
    const { id } = req.params;
    const { password } = req.body;

    try {
        let user = await Usuario.findById(id);

        if (!user) {
            return res.status(404).json({
                ok: false,
                msg: "El usuario no existe"
            });
        }

        const salt = bcrypt.genSaltSync();
        let pass = bcrypt.hashSync(password, salt);

        await Usuario.findByIdAndUpdate(
            id,
            { password:pass },
            { new: true }
        )

        return res.status(200).json({
            ok: true,
            msg: 'Contraseña actualizada exitosamente',
        });
    } catch (error) {
        console.error('Error en la función editarPassword:', error);
        return res.status(500).json({
            ok: false,
            msg: 'Error en el servidor',
        });
    }
};

module.exports = {
    crearUsuario,
    loginUsuario,
    revalidarToken,
    getAllUsers,
    getOne,
    sendPasswordResetEmail,
    editarPassword
}