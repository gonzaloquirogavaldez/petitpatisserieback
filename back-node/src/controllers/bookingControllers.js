const { response } = require('express');
const nodemailer = require('nodemailer');


const createBooking = async (req, res = response) => {
    const {
        cantidadComensales,
        correo,
        diaSeleccionado,
        dni,
        edadNinos,
        esFestejo,
        horaSeleccionada,
        lugarSeleccionado,
        motivo,
        nombreApellido,
        telefono,
        visitaEspecifica,
        visitaNinos
    } = req.body;
    try {

        // Configura el correo electrónico
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.CLIENT_MAIL, // Cambia esto
                pass: process.env.CODE_MAIL,   // Cambia esto
            },
        });
        const formattedDate = new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(diaSeleccionado));
        // Estructura el cuerpo del correo con los datos de la reserva
        const mailOptions = {
            from: correo, // Cambia esto por tu dirección de correo
            to: process.env.CLIENT_MAIL, // Cambia esto por el correo del dueño del café
            cc: correo,
            subject: 'Solicitud de Reserva Petit Patisserie',
            html: `
                <p>Estimada Belén,</p>

                <p>Quisiera realizar una reserva para visitar su establecimiento. A continuación, detallo la información necesaria:</p>
                <ul>
                    <li><strong>Cantidad de Comensales:</strong> ${cantidadComensales}</li>
                    <li><strong>Nombre y Apellido:</strong> ${nombreApellido}</li>
                    <li><strong>Correo Electrónico:</strong> ${correo}</li>
                    <li><strong>DNI:</strong> ${dni}</li>
                    <li><strong>Teléfono:</strong> ${telefono}</li>
                    <li><strong>Edad de los Niños:</strong> ${edadNinos}</li>
                    <li><strong>¿Es un Festejo?:</strong> ${esFestejo}</li>
                    <li><strong>Hora Seleccionada:</strong> ${horaSeleccionada}</li>
                    <li><strong>Lugar Deseado:</strong> ${lugarSeleccionado}</li>
                    <li><strong>Motivo:</strong> ${motivo}</li>
                    <li><strong>¿Visita Específica?:</strong> ${visitaEspecifica}</li>
                    <li><strong>¿Visitan Niños?:</strong> ${visitaNinos}</li>
                    <li><strong>Fecha Seleccionada:</strong> ${formattedDate}</li>
                </ul>

               <p> Agradecería mucho si pudiera confirmarme la disponibilidad para la fecha y hora indicada.</p>

               <p>Quedo a la espera de su pronta respuesta.</p>

               <p>¡Muchas gracias!</p>

               <p>Atentamente,</p>

               <p>${nombreApellido}</p>
            `,
        };

        // Envía el correo electrónico
        const info = await transporter.sendMail(mailOptions);

        res.status(200).json({
            ok: true,
            msg: 'Correo electrónico de solicitud de reserva enviado al propietario del café',
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al enviar el correo electrónico',
        });
    }
};

const contactMe = async (req, res = response) => {
    const {
        correo,
        nombreApellido,
        telefono,
        mensaje
    } = req.body;
    try {

        // Configura el correo electrónico
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.CLIENT_MAIL, // Cambia esto
                pass: process.env.CODE_MAIL,   // Cambia esto
            },
        });

        const mailOptions = {
            from: correo,
            to: process.env.CLIENT_MAIL,
            subject: 'Solicitud de Contacto Petit Patisserie',
            html: `
                <p>Estimada Belén,</p>

                <p>Quisiera contactarme con ustedes:</p>

                <p><strong>Nombre:</strong> ${nombreApellido}</p>
                <p><strong>Teléfono:</strong> ${telefono}</p>
                <p><strong>Correo Electrónico:</strong> ${correo}</p>
                <p><strong>Mensaje:</strong></p>
                 <p>${mensaje}</p>
            
               <p>Quedo a la espera de su pronta respuesta.</p>

               <p>¡Muchas gracias!</p>

               <p>Atentamente,</p>

               <p>${nombreApellido}</p>
            `,
        };

        // Envía el correo electrónico
        const info = await transporter.sendMail(mailOptions);

        res.status(200).json({
            ok: true,
            msg: 'Correo electrónico de de contacto enviado al propietario del café',
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al enviar el correo electrónico',
        });
    }
};

const news = async (req, res = response) => {
    const {
        name,
        email
    } = req.body;
    try {

        // Configura el correo electrónico
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.CLIENT_MAIL, // Cambia esto
                pass: process.env.CODE_MAIL,   // Cambia esto
            },
        });

        const mailOptions = {
            from: email,
            to: process.env.CLIENT_MAIL,
            subject: 'Solicitud de Noticias Petit Patisserie',
            html: `
                <p>Estimada Belén,</p>

                <p>Me gustaria recibir noticias semanales.</p>

               <p>Quedo a la espera de su pronta respuesta.</p>

               <p>¡Muchas gracias!</p>

               <p>Atentamente,</p>

               <p>${name}</p>
            `,
        };

        // Envía el correo electrónico
        const info = await transporter.sendMail(mailOptions);

        res.status(200).json({
            ok: true,
            msg: 'Correo electrónico de de contacto enviado al propietario del café',
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al enviar el correo electrónico',
        });
    }
};


module.exports = {
    createBooking,
    contactMe,
    news
}