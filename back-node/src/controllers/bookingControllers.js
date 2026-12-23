const { response } = require('express');
const nodemailer = require('nodemailer');

const escapeHtml = (value = '') => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');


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
    const user = process.env.CLIENT_MAIL?.trim();
    const pass = process.env.CODE_MAIL?.replace(/\s/g, '');
    if (!user || !pass) {
        console.error('Reservas: falta CLIENT_MAIL o CODE_MAIL');
        return res.status(503).json({ ok: false, msg: 'Servicio de reservas no disponible' });
    }

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user, pass },
            connectionTimeout: 10000,
            greetingTimeout: 10000,
            socketTimeout: 20000,
        });
        const formattedDate = new Intl.DateTimeFormat('es-AR', {
            day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC'
        }).format(new Date(diaSeleccionado));
        const mailOptions = {
            from: user,
            replyTo: correo,
            to: process.env.BOOKING_TO?.trim() || 'doblebepaginasweb@gmail.com',
            subject: 'Solicitud de Reserva Petit Patisserie',
            html: `
                <ul>
                    <li><strong>Cantidad de Comensales:</strong> ${escapeHtml(cantidadComensales)}</li>
                    <li><strong>Nombre y Apellido:</strong> ${escapeHtml(nombreApellido)}</li>
                    <li><strong>Correo Electrónico:</strong> ${escapeHtml(correo)}</li>
                    <li><strong>DNI:</strong> ${escapeHtml(dni)}</li>
                    <li><strong>Teléfono:</strong> ${escapeHtml(telefono)}</li>
                    <li><strong>Edad de los Niños:</strong> ${escapeHtml(edadNinos)}</li>
                    <li><strong>¿Es un Festejo?:</strong> ${escapeHtml(esFestejo)}</li>
                    <li><strong>Hora Seleccionada:</strong> ${escapeHtml(horaSeleccionada)}</li>
                    <li><strong>Lugar Deseado:</strong> ${escapeHtml(lugarSeleccionado)}</li>
                    <li><strong>Motivo:</strong> ${escapeHtml(motivo)}</li>
                    <li><strong>¿Visita Específica?:</strong> ${escapeHtml(visitaEspecifica)}</li>
                    <li><strong>¿Visitan Niños?:</strong> ${escapeHtml(visitaNinos)}</li>
                    <li><strong>Fecha Seleccionada:</strong> ${escapeHtml(formattedDate)}</li>
                </ul>
            `,
        };

        // Envía el correo electrónico
        await transporter.sendMail(mailOptions);

        res.status(200).json({
            ok: true,
            msg: 'Solicitud de reserva enviada',
        });

    } catch (error) {
        console.error('Error SMTP de reservas', error.code, error.command, error.responseCode);
        res.status(502).json({
            ok: false,
            msg: 'Error al enviar el correo electrónico',
        });
    }
};

const contactMe = async (req, res = response) => {
    const { correo, nombreApellido, telefono, mensaje, servicio, empresa, fechaEvento, cantidadPersonas, modalidad } = req.body;
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: process.env.CLIENT_MAIL, pass: process.env.CODE_MAIL },
        });
        const mailOptions = {
            from: process.env.CLIENT_MAIL,
            replyTo: correo,
            to: process.env.CLIENT_MAIL,
            subject: `Consulta Petit Patisserie: ${escapeHtml(servicio || 'general')}`,
            html: `
                <h2>Nueva consulta desde la web</h2>
                <p><strong>Tipo de consulta:</strong> ${escapeHtml(servicio || 'Consulta general')}</p>
                <p><strong>Nombre:</strong> ${escapeHtml(nombreApellido)}</p>
                <p><strong>Teléfono:</strong> ${escapeHtml(telefono)}</p>
                <p><strong>Correo:</strong> ${escapeHtml(correo)}</p>
                <p><strong>Empresa:</strong> ${escapeHtml(empresa || 'No indicada')}</p>
                <p><strong>Fecha tentativa:</strong> ${escapeHtml(fechaEvento || 'No indicada')}</p>
                <p><strong>Personas:</strong> ${escapeHtml(cantidadPersonas || 'No indicado')}</p>
                <p><strong>Modalidad:</strong> ${escapeHtml(modalidad || 'No indicada')}</p>
                <p><strong>Mensaje:</strong></p>
                <p>${escapeHtml(mensaje).replace(/\r?\n/g, '<br>')}</p>
            `,
        };
        await transporter.sendMail(mailOptions);
        res.status(200).json({ ok: true, msg: 'Consulta enviada al propietario del café' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, msg: 'Error al enviar el correo electrónico' });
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