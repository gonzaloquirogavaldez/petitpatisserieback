const { res } = require('express');
const mercadopage = require('mercadopago');
const nodemailer = require('nodemailer');

const createOrder = async (req, res) => {
  try {
    // Validar si existe el access token
    if (!process.env.MERCADOPAGO_API_KEY) {
      return res.status(400).json({ message: "Missing access token" });
    }

    //console.log(process.env.MERCADOPAGO_API_KEY)

    // Configurar MercadoPago con el access token proporcionado
    mercadopage.configure({
      access_token: process.env.MERCADOPAGO_API_KEY,
    });

    // Extraer información de productos y usuario del cuerpo de la solicitud
    const { items, user } = req.body;

    // Validar si hay productos en la orden
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in the order" });
    }

    // Validar si se proporcionó información de usuario
    if (!user || !user.nombreApellido || !user.correo || !user.telefono) {
      return res.status(400).json({ message: "Incomplete user information" });
    }

    // Validar que el teléfono sea un número con código de área
    const telefono = user.telefono.toString(); // Convertir a cadena en caso de ser un número
    const match = telefono.match(/^(\d{2})(\d{8,9})$/); // Expresión regular para separar código de área y número


    const codigoArea = match[1]; // Capturar el código de área
    const numero = parseInt(match[2]); // Capturar el número de teléfono

    // Mapear productos a un formato compatible con MercadoPago
    const mappedItems = items.map(p => ({
      title: p.product.title,
      unit_price: p.product.prize,
      currency_id: "ARS",
      quantity: p.quantity,
    }));

    // Construir objeto de pagador (payer) con la información del usuario
    const payer = {
      name: user.nombreApellido,
      email: user.correo,
      phone: {
        area_code: codigoArea,
        number: numero,
      },
    };

    // Crear preferencia de pago en MercadoPago
    const result = await mercadopage.preferences.create({
      items: mappedItems,
      payer: payer,
      back_urls: {
        success: `${process.env.SERVER_CLIENT}`,
        pending: `${process.env.SERVER_CLIENT}`,
        failure: `${process.env.SERVER_CLIENT}/error`,
      },
    });

    // Retornar URL de redirección y mensaje de éxito
    return res.status(200).json({
      status: "success",
      message: "Orden creada exitosamente.",
      redirectUrl: result.response.init_point,
    });
  } catch (error) {
    // Manejar errores
    console.error("Error creating order:", error);
    return res.status(500).json({ message: "Algo salió mal." });
  }
};

const payEmail = async (req, res) => {
  const {
    nombreApellido,
    correo,
    piso,
    telefono,
    direccion,
    departamento,
    comentario,
    diaSeleccionado,
    horaSeleccionada,
    tipoEnvio,
    direccion2,
    tipoPago,
    order,
  } = req.body;
  const { items, totalPrice, totalCount } = order;

  const fechaUTC = new Date(diaSeleccionado);
  const dia = fechaUTC.getDate().toString().padStart(2, '0'); // Obtener día y asegurarse de que tenga dos dígitos
  const mes = (fechaUTC.getMonth() + 1).toString().padStart(2, '0'); // Obtener mes (se suma 1 porque los meses empiezan en 0)
  const anio = fechaUTC.getFullYear(); // Obtener año

  const fechaFormateada = `${dia}-${mes}-${anio}`;

  try {
    //Configura el correo electrónico
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.CLIENT_MAIL, // Cambia esto
        pass: process.env.CODE_MAIL,   // Cambia esto
      },
    });

    const mailOptions = {
      from: process.env.CLIENT_MAIL,
      to: correo,
      subject: 'Confirmación de Orden de Compra',
      cc: process.env.CLIENT_MAIL,
      html: `
      <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Confirmación de Orden de Compra</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 0;
                    background-color: #f4f4f4;
                }

                .logo {
                    display: flex;
                    justify-content: center;
                }

                .logo img {
                    height: 40px;
                }


                .container {
                    max-width: 600px;
                    margin: 20px auto;
                    padding: 20px;
                    background-color: #fff;
                    border-radius: 5px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }

                h3 {
                    font-family: Inter;
                    font-size: 30px;
                    font-weight: 600;
                    line-height: 36px;
                    letter-spacing: 0em;
                    color: #666666;
                }

                h2 {
                    font-family: Inter;
                    font-size: 24px;
                    font-weight: 600;
                    line-height: 36px;
                    letter-spacing: 0em;
                    color: #666666;
                }

                p {
                    margin: 10px 0;
                    font-size: 1;
                    color: #8C8B73
                }

                ul {
                    padding: 0;
                    margin: 10px 0;
                }

                li {
                    list-style-type: none;
                    margin-bottom: 5px;
                }

                .footer {
                    margin-top: 20px;
                    text-align: center;
                    font-size: 0.8em;
                    color: #777;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <div class="logo">
                    <svg width="78" height="36" viewBox="0 0 78 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_1332_33302)">
                            <path
                                d="M20.9663 7.90721C20.9663 12.3805 16.9673 15.7123 11.6353 15.7123H4.0752V22.7286C4.0752 23.6938 4.55127 24.659 5.24634 25.1601H0C0.476074 24.659 0.809326 23.6938 0.809326 22.7286V2.54294C0.809326 1.57775 0.476074 0.612549 0 0.111389H11.6448C16.9673 0.111389 20.9758 3.44318 20.9758 7.91649L20.9663 7.90721ZM17.5481 7.90721C17.5481 3.64735 14.9392 0.816726 10.9402 0.816726H4.0752V14.9884H10.9402C14.9392 14.9884 17.5481 12.1578 17.5481 7.89793V7.90721Z"
                                fill="#9C3E65" />
                            <path
                                d="M40.6565 20.9002C40.6565 23.4802 37.2002 25.522 32.9441 25.522C27.0312 25.522 22.8418 21.4756 22.8418 16.2134C22.8418 10.9512 27.0693 6.90485 32.3157 6.90485C37.562 6.90485 41.0183 10.7007 41.0183 15.6009H26.26V15.8886C26.26 21.4014 29.0879 24.6589 33.5344 24.6589C35.8101 24.6589 38.1999 23.768 38.1999 22.2645C38.1999 21.4014 37.4287 20.7981 36.2195 20.7981C36.2195 19.6195 37.1716 18.6543 38.4951 18.6543C39.8186 18.6543 40.666 19.6195 40.666 20.9095L40.6565 20.9002ZM26.2981 14.8863H37.7524C37.6096 10.5522 35.5815 7.61946 32.2109 7.61946C28.8403 7.61946 26.5933 10.5522 26.2981 14.8863Z"
                                fill="#9C3E65" />
                            <path
                                d="M55.491 23.0905C55.053 24.4826 53.0344 25.522 50.8635 25.522C47.9595 25.522 45.6838 23.5916 45.6838 21.0116V7.98144H43.332V7.61949C45.4268 6.97912 47.6643 4.93736 48.9497 2.49652V7.26682H54.5293V7.98144H48.9497V21.587C48.9497 23.2668 50.197 24.5568 51.8538 24.5568C53.1011 24.5568 54.5007 23.768 54.9006 22.7657L55.491 23.0905Z"
                                fill="#9C3E65" />
                            <path
                                d="M58.5378 22.7285V10.3759C58.5378 9.37355 58.2427 8.40835 57.7285 7.94432L61.8037 7.08121V22.7285C61.8037 23.6937 62.137 24.6589 62.613 25.1601H57.7285C58.2427 24.6589 58.5378 23.6937 58.5378 22.7285ZM58.1379 1.96752C58.1379 0.825986 59.0234 0 60.2327 0C61.3752 0 62.2131 0.825986 62.2131 1.96752C62.2131 3.10905 61.3657 3.93503 60.2327 3.93503C59.0234 3.93503 58.1379 3.07193 58.1379 1.96752Z"
                                fill="#9C3E65" />
                            <path
                                d="M78.0007 23.0905C77.5627 24.4826 75.5442 25.522 73.3733 25.522C70.4692 25.522 68.1936 23.5916 68.1936 21.0116V7.98144H65.8418V7.61949C67.9365 6.97912 70.1741 4.93736 71.4595 2.49652V7.26682H77.0391V7.98144H71.4595V21.587C71.4595 23.2668 72.7068 24.5568 74.3635 24.5568C75.6108 24.5568 77.0105 23.768 77.4104 22.7657L78.0007 23.0905Z"
                                fill="#9C3E65" />
                            <path
                                d="M20.2715 32.5476C20.2715 33.4292 19.4907 34.0789 18.4434 34.0789H16.958V35.4524C16.958 35.638 17.0532 35.8329 17.1865 35.9257H16.1582C16.2534 35.8237 16.3201 35.638 16.3201 35.4524V31.4896C16.3201 31.3039 16.2534 31.109 16.1582 31.0162H18.4434C19.4907 31.0162 20.2715 31.6659 20.2715 32.5476ZM19.605 32.5476C19.605 31.7123 19.0908 31.1554 18.3101 31.1554H16.958V33.9397H18.3101C19.0908 33.9397 19.605 33.3828 19.605 32.5476Z"
                                fill="#9C3E65" />
                            <path
                                d="M24.614 35.2483L24.2712 34.478H21.7576L21.4529 35.1554C21.3101 35.471 21.3481 35.7773 21.5481 35.935H20.6816C20.853 35.8329 21.0625 35.5452 21.2434 35.1369L23.1001 31.0162H23.3857L25.3091 35.3132C25.4424 35.5916 25.6042 35.8329 25.7376 35.935H24.595C24.7283 35.8051 24.7473 35.536 24.614 35.2575V35.2483ZM24.2141 34.3387L23.0144 31.6566L21.8147 34.3387H24.2046H24.2141Z"
                                fill="#9C3E65" />
                            <path
                                d="M30.0408 31.0162V31.8979C29.8408 31.4524 29.4314 31.1647 29.022 31.1647H28.3364V35.4617C28.3364 35.6473 28.4031 35.8422 28.4983 35.935H27.5366C27.6318 35.8329 27.6985 35.6473 27.6985 35.4617V31.1647H27.0129C26.6035 31.1647 26.1941 31.4617 25.9941 31.8979V31.0162H30.0408Z"
                                fill="#9C3E65" />
                            <path
                                d="M31.6501 35.4524V31.4896C31.6501 31.3039 31.5835 31.109 31.4883 31.0162H32.45C32.3547 31.1183 32.2881 31.3039 32.2881 31.4896V35.4524C32.2881 35.638 32.3547 35.8329 32.45 35.9257H31.4883C31.5835 35.8237 31.6501 35.638 31.6501 35.4524Z"
                                fill="#9C3E65" />
                            <path
                                d="M34.0879 34.9234C34.0879 34.6357 34.2783 34.4594 34.5164 34.4594C34.7544 34.4594 34.9448 34.6357 34.9448 34.8677C34.7258 34.8677 34.583 34.9977 34.583 35.2018C34.583 35.5916 35.0972 35.8515 35.8113 35.8515C36.6777 35.8515 37.2585 35.4617 37.2585 34.9234C37.2585 34.3295 36.592 34.0603 35.8208 33.7633C35.0972 33.4849 34.2117 33.1322 34.2117 32.2784C34.2117 31.4988 34.9543 30.9513 35.9541 30.9513C36.8682 30.9513 37.5728 31.406 37.5728 31.9721C37.5728 32.2506 37.4014 32.4176 37.1538 32.4176C36.9063 32.4176 36.7253 32.2413 36.7253 32.0093C36.9729 32.0093 37.1252 31.8979 37.1252 31.6937C37.1252 31.3411 36.6682 31.0998 36.0588 31.0998C35.2686 31.0998 34.7068 31.5081 34.7068 32.0371C34.7068 32.6404 35.4304 32.9373 36.1445 33.2065C36.9824 33.5127 37.7727 33.819 37.7727 34.6543C37.7727 35.4895 37.011 36 35.9351 36C34.8591 36 34.0974 35.5174 34.0974 34.9141L34.0879 34.9234Z"
                                fill="#9C3E65" />
                            <path
                                d="M39.209 34.9234C39.209 34.6357 39.3994 34.4594 39.6375 34.4594C39.8755 34.4594 40.0659 34.6357 40.0659 34.8677C39.8469 34.8677 39.7041 34.9977 39.7041 35.2018C39.7041 35.5916 40.2183 35.8515 40.9324 35.8515C41.7988 35.8515 42.3796 35.4617 42.3796 34.9234C42.3796 34.3295 41.7131 34.0603 40.9419 33.7633C40.2183 33.4849 39.3328 33.1322 39.3328 32.2784C39.3328 31.4988 40.0754 30.9513 41.0752 30.9513C41.9893 30.9513 42.6938 31.406 42.6938 31.9721C42.6938 32.2506 42.5225 32.4176 42.2749 32.4176C42.0273 32.4176 41.8464 32.2413 41.8464 32.0093C42.094 32.0093 42.2463 31.8979 42.2463 31.6937C42.2463 31.3411 41.7893 31.0998 41.1799 31.0998C40.3896 31.0998 39.8279 31.5081 39.8279 32.0371C39.8279 32.6404 40.5515 32.9373 41.2656 33.2065C42.1035 33.5127 42.8938 33.819 42.8938 34.6543C42.8938 35.4895 42.1321 36 41.0562 36C39.9802 36 39.2185 35.5174 39.2185 34.9141L39.209 34.9234Z"
                                fill="#9C3E65" />
                            <path
                                d="M48.188 35.0626V35.935H44.4746C44.5698 35.8329 44.6365 35.6473 44.6365 35.4617V31.4988C44.6365 31.3132 44.5698 31.1183 44.4746 31.0255H48.1118V31.8886C47.9119 31.4524 47.4929 31.1647 47.0835 31.1647H45.2744V33.3735H46.7407C47.0549 33.3735 47.3787 33.2158 47.531 32.9652V33.9211C47.3691 33.6798 47.0549 33.5128 46.7407 33.5128H45.2744V35.7958H47.1597C47.5691 35.7958 47.988 35.5081 48.188 35.0626Z"
                                fill="#9C3E65" />
                            <path
                                d="M54.1487 35.935H53.425C53.2251 35.8329 53.0442 35.6566 52.9299 35.4617L52.2063 34.2181C52.1016 34.0603 51.9587 33.9118 51.7683 33.8283H50.54V35.4617C50.54 35.6473 50.6067 35.8422 50.7019 35.935H49.7402C49.8354 35.8329 49.9021 35.6473 49.9021 35.4617V31.4988C49.9021 31.3132 49.8354 31.1183 49.7402 31.0255H51.8826C52.9299 31.0255 53.7107 31.6195 53.7107 32.4269C53.7107 33.1601 53.0823 33.7169 52.1968 33.819C52.5395 33.9211 52.8252 34.0974 52.968 34.3387L53.6155 35.4153C53.7488 35.6473 53.9582 35.8608 54.1487 35.9536V35.935ZM50.54 33.6891H51.7588C52.53 33.6891 53.0442 33.1879 53.0442 32.4269C53.0442 31.6659 52.53 31.1647 51.7588 31.1647H50.54V33.6891Z"
                                fill="#9C3E65" />
                            <path
                                d="M55.5486 35.4524V31.4896C55.5486 31.3039 55.4819 31.109 55.3867 31.0162H56.3484C56.2532 31.1183 56.1865 31.3039 56.1865 31.4896V35.4524C56.1865 35.638 56.2532 35.8329 56.3484 35.9257H55.3867C55.4819 35.8237 55.5486 35.638 55.5486 35.4524Z"
                                fill="#9C3E65" />
                            <path
                                d="M61.8423 35.0626V35.935H58.1289C58.2241 35.8329 58.2908 35.6473 58.2908 35.4617V31.4988C58.2908 31.3132 58.2241 31.1183 58.1289 31.0255H61.7661V31.8886C61.5662 31.4524 61.1472 31.1647 60.7378 31.1647H58.9287V33.3735H60.395C60.7092 33.3735 61.033 33.2158 61.1853 32.9652V33.9211C61.0234 33.6798 60.7092 33.5128 60.395 33.5128H58.9287V35.7958H60.814C61.2234 35.7958 61.6423 35.5081 61.8423 35.0626Z"
                                fill="#9C3E65" />
                        </g>
                        <defs>
                            <clipPath id="clip0_1332_33302">
                                <rect width="78" height="36" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                </div>
                <h3>Confirmación de Orden de Compra</h3>
                <p>Estimado/a ${nombreApellido},</p>
                <p>Gracias por tu compra en nuestro sitio web.</p>
                ${tipoPago != "cbu" ?
          `<p>Para abonar en efectivo, por favor acércate a nuestro local ubicado en San Martin 7898, Luján de Cuyo,
                    Mendoza, en nuestros horarios de atención. Presenta este correo electrónico y tu DNI al momento de realizar
                    el pago.</p>`:
          `<p>Para abonar a travez de transferencia bancaria o depósito bancario PETIT PATISSERIE.</p>
                <ul>
                    <li><strong>Número de cuenta:</strong> Cuenta Corriente en Pesos 283-0102059</li>
                    <li><strong>Número de CBU:</strong> 0170283720000001020593</li>
                    <li><strong>ALIAS:</strong> NAVE.CIFRA.MARCHA</li>
                    <li><strong>Titular de la cuenta:</strong> Petit Pasteleria SA</li>
                    <li><strong>CUIT</strong> 33717044539</li>
                    <li><strong>Banco BBVA</strong></li>
                    <li><strong>Sucursal 283</strong></li>
                </ul>

                <p>Envianos a nuestro <strong>whatsapp 2612344300 </strong>el comprobante de pago para completar la compra.</p>
                `}
                <p>¡Te esperamos!</p>
                <p>A continuación adjuntaremos el detalle completo de tu compra.</p>

                <h3>Detalle de la orden:</h3>
                <ul>
                    <li><strong>Nombre:</strong> ${nombreApellido}</li>
                    <li><strong>Correo:</strong> ${correo}</li>
                    <li><strong>Teléfono:</strong> ${telefono}</li>
                    <li><strong>Dirección:</strong> ${direccion}</li>
                    ${piso != '' ? `<li><strong>Piso:</strong> ${piso}</li>` : ''}
                    <li><strong>Departamento:</strong> ${departamento}</li>
                    <li><strong>Día Seleccionado:</strong> ${fechaFormateada}</li>
                    <li><strong>Hora Seleccionada:</strong> ${horaSeleccionada}</li>
                    ${tipoEnvio === "local" ?
          `<li><strong>Retiro:</strong> ${tipoEnvio}</li>` :
          `<li><strong>Tipo de envio:</strong> ${tipoEnvio}</li>`
        }
                    ${tipoEnvio != "local" ? `<li><strong>Dirección de envio:</strong> ${direccion2}</li>` : ''}
                    <li><strong>Tipo de Pago:</strong> ${(tipoPago === 'cbu') ? 'Transferencia Bancaria' : tipoPago}</li>
                    ${comentario != '' ? `<li><strong>Comentario:</strong> ${comentario}</li>` : ''}
                </ul>

                <h3>Productos:</h3>
                <ul>
                    ${items.map(item => `
                    <li style="color:#666666">${item.product.title} x ${item.quantity} - $${item.price} c/u</li>
                    `).join("")}
                </ul>
                <p style="color: #000;"><strong>Total a pagar: $ ${totalPrice}</strong></p>
                <div class="footer">
                    <p>Saludos cordiales,</p>
                    <div class="logo">
                        <svg width="78" height="36" viewBox="0 0 78 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_1332_33302)">
                                <path
                                    d="M20.9663 7.90721C20.9663 12.3805 16.9673 15.7123 11.6353 15.7123H4.0752V22.7286C4.0752 23.6938 4.55127 24.659 5.24634 25.1601H0C0.476074 24.659 0.809326 23.6938 0.809326 22.7286V2.54294C0.809326 1.57775 0.476074 0.612549 0 0.111389H11.6448C16.9673 0.111389 20.9758 3.44318 20.9758 7.91649L20.9663 7.90721ZM17.5481 7.90721C17.5481 3.64735 14.9392 0.816726 10.9402 0.816726H4.0752V14.9884H10.9402C14.9392 14.9884 17.5481 12.1578 17.5481 7.89793V7.90721Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M40.6565 20.9002C40.6565 23.4802 37.2002 25.522 32.9441 25.522C27.0312 25.522 22.8418 21.4756 22.8418 16.2134C22.8418 10.9512 27.0693 6.90485 32.3157 6.90485C37.562 6.90485 41.0183 10.7007 41.0183 15.6009H26.26V15.8886C26.26 21.4014 29.0879 24.6589 33.5344 24.6589C35.8101 24.6589 38.1999 23.768 38.1999 22.2645C38.1999 21.4014 37.4287 20.7981 36.2195 20.7981C36.2195 19.6195 37.1716 18.6543 38.4951 18.6543C39.8186 18.6543 40.666 19.6195 40.666 20.9095L40.6565 20.9002ZM26.2981 14.8863H37.7524C37.6096 10.5522 35.5815 7.61946 32.2109 7.61946C28.8403 7.61946 26.5933 10.5522 26.2981 14.8863Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M55.491 23.0905C55.053 24.4826 53.0344 25.522 50.8635 25.522C47.9595 25.522 45.6838 23.5916 45.6838 21.0116V7.98144H43.332V7.61949C45.4268 6.97912 47.6643 4.93736 48.9497 2.49652V7.26682H54.5293V7.98144H48.9497V21.587C48.9497 23.2668 50.197 24.5568 51.8538 24.5568C53.1011 24.5568 54.5007 23.768 54.9006 22.7657L55.491 23.0905Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M58.5378 22.7285V10.3759C58.5378 9.37355 58.2427 8.40835 57.7285 7.94432L61.8037 7.08121V22.7285C61.8037 23.6937 62.137 24.6589 62.613 25.1601H57.7285C58.2427 24.6589 58.5378 23.6937 58.5378 22.7285ZM58.1379 1.96752C58.1379 0.825986 59.0234 0 60.2327 0C61.3752 0 62.2131 0.825986 62.2131 1.96752C62.2131 3.10905 61.3657 3.93503 60.2327 3.93503C59.0234 3.93503 58.1379 3.07193 58.1379 1.96752Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M78.0007 23.0905C77.5627 24.4826 75.5442 25.522 73.3733 25.522C70.4692 25.522 68.1936 23.5916 68.1936 21.0116V7.98144H65.8418V7.61949C67.9365 6.97912 70.1741 4.93736 71.4595 2.49652V7.26682H77.0391V7.98144H71.4595V21.587C71.4595 23.2668 72.7068 24.5568 74.3635 24.5568C75.6108 24.5568 77.0105 23.768 77.4104 22.7657L78.0007 23.0905Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M20.2715 32.5476C20.2715 33.4292 19.4907 34.0789 18.4434 34.0789H16.958V35.4524C16.958 35.638 17.0532 35.8329 17.1865 35.9257H16.1582C16.2534 35.8237 16.3201 35.638 16.3201 35.4524V31.4896C16.3201 31.3039 16.2534 31.109 16.1582 31.0162H18.4434C19.4907 31.0162 20.2715 31.6659 20.2715 32.5476ZM19.605 32.5476C19.605 31.7123 19.0908 31.1554 18.3101 31.1554H16.958V33.9397H18.3101C19.0908 33.9397 19.605 33.3828 19.605 32.5476Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M24.614 35.2483L24.2712 34.478H21.7576L21.4529 35.1554C21.3101 35.471 21.3481 35.7773 21.5481 35.935H20.6816C20.853 35.8329 21.0625 35.5452 21.2434 35.1369L23.1001 31.0162H23.3857L25.3091 35.3132C25.4424 35.5916 25.6042 35.8329 25.7376 35.935H24.595C24.7283 35.8051 24.7473 35.536 24.614 35.2575V35.2483ZM24.2141 34.3387L23.0144 31.6566L21.8147 34.3387H24.2046H24.2141Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M30.0408 31.0162V31.8979C29.8408 31.4524 29.4314 31.1647 29.022 31.1647H28.3364V35.4617C28.3364 35.6473 28.4031 35.8422 28.4983 35.935H27.5366C27.6318 35.8329 27.6985 35.6473 27.6985 35.4617V31.1647H27.0129C26.6035 31.1647 26.1941 31.4617 25.9941 31.8979V31.0162H30.0408Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M31.6501 35.4524V31.4896C31.6501 31.3039 31.5835 31.109 31.4883 31.0162H32.45C32.3547 31.1183 32.2881 31.3039 32.2881 31.4896V35.4524C32.2881 35.638 32.3547 35.8329 32.45 35.9257H31.4883C31.5835 35.8237 31.6501 35.638 31.6501 35.4524Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M34.0879 34.9234C34.0879 34.6357 34.2783 34.4594 34.5164 34.4594C34.7544 34.4594 34.9448 34.6357 34.9448 34.8677C34.7258 34.8677 34.583 34.9977 34.583 35.2018C34.583 35.5916 35.0972 35.8515 35.8113 35.8515C36.6777 35.8515 37.2585 35.4617 37.2585 34.9234C37.2585 34.3295 36.592 34.0603 35.8208 33.7633C35.0972 33.4849 34.2117 33.1322 34.2117 32.2784C34.2117 31.4988 34.9543 30.9513 35.9541 30.9513C36.8682 30.9513 37.5728 31.406 37.5728 31.9721C37.5728 32.2506 37.4014 32.4176 37.1538 32.4176C36.9063 32.4176 36.7253 32.2413 36.7253 32.0093C36.9729 32.0093 37.1252 31.8979 37.1252 31.6937C37.1252 31.3411 36.6682 31.0998 36.0588 31.0998C35.2686 31.0998 34.7068 31.5081 34.7068 32.0371C34.7068 32.6404 35.4304 32.9373 36.1445 33.2065C36.9824 33.5127 37.7727 33.819 37.7727 34.6543C37.7727 35.4895 37.011 36 35.9351 36C34.8591 36 34.0974 35.5174 34.0974 34.9141L34.0879 34.9234Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M39.209 34.9234C39.209 34.6357 39.3994 34.4594 39.6375 34.4594C39.8755 34.4594 40.0659 34.6357 40.0659 34.8677C39.8469 34.8677 39.7041 34.9977 39.7041 35.2018C39.7041 35.5916 40.2183 35.8515 40.9324 35.8515C41.7988 35.8515 42.3796 35.4617 42.3796 34.9234C42.3796 34.3295 41.7131 34.0603 40.9419 33.7633C40.2183 33.4849 39.3328 33.1322 39.3328 32.2784C39.3328 31.4988 40.0754 30.9513 41.0752 30.9513C41.9893 30.9513 42.6938 31.406 42.6938 31.9721C42.6938 32.2506 42.5225 32.4176 42.2749 32.4176C42.0273 32.4176 41.8464 32.2413 41.8464 32.0093C42.094 32.0093 42.2463 31.8979 42.2463 31.6937C42.2463 31.3411 41.7893 31.0998 41.1799 31.0998C40.3896 31.0998 39.8279 31.5081 39.8279 32.0371C39.8279 32.6404 40.5515 32.9373 41.2656 33.2065C42.1035 33.5127 42.8938 33.819 42.8938 34.6543C42.8938 35.4895 42.1321 36 41.0562 36C39.9802 36 39.2185 35.5174 39.2185 34.9141L39.209 34.9234Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M48.188 35.0626V35.935H44.4746C44.5698 35.8329 44.6365 35.6473 44.6365 35.4617V31.4988C44.6365 31.3132 44.5698 31.1183 44.4746 31.0255H48.1118V31.8886C47.9119 31.4524 47.4929 31.1647 47.0835 31.1647H45.2744V33.3735H46.7407C47.0549 33.3735 47.3787 33.2158 47.531 32.9652V33.9211C47.3691 33.6798 47.0549 33.5128 46.7407 33.5128H45.2744V35.7958H47.1597C47.5691 35.7958 47.988 35.5081 48.188 35.0626Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M54.1487 35.935H53.425C53.2251 35.8329 53.0442 35.6566 52.9299 35.4617L52.2063 34.2181C52.1016 34.0603 51.9587 33.9118 51.7683 33.8283H50.54V35.4617C50.54 35.6473 50.6067 35.8422 50.7019 35.935H49.7402C49.8354 35.8329 49.9021 35.6473 49.9021 35.4617V31.4988C49.9021 31.3132 49.8354 31.1183 49.7402 31.0255H51.8826C52.9299 31.0255 53.7107 31.6195 53.7107 32.4269C53.7107 33.1601 53.0823 33.7169 52.1968 33.819C52.5395 33.9211 52.8252 34.0974 52.968 34.3387L53.6155 35.4153C53.7488 35.6473 53.9582 35.8608 54.1487 35.9536V35.935ZM50.54 33.6891H51.7588C52.53 33.6891 53.0442 33.1879 53.0442 32.4269C53.0442 31.6659 52.53 31.1647 51.7588 31.1647H50.54V33.6891Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M55.5486 35.4524V31.4896C55.5486 31.3039 55.4819 31.109 55.3867 31.0162H56.3484C56.2532 31.1183 56.1865 31.3039 56.1865 31.4896V35.4524C56.1865 35.638 56.2532 35.8329 56.3484 35.9257H55.3867C55.4819 35.8237 55.5486 35.638 55.5486 35.4524Z"
                                    fill="#9C3E65" />
                                <path
                                    d="M61.8423 35.0626V35.935H58.1289C58.2241 35.8329 58.2908 35.6473 58.2908 35.4617V31.4988C58.2908 31.3132 58.2241 31.1183 58.1289 31.0255H61.7661V31.8886C61.5662 31.4524 61.1472 31.1647 60.7378 31.1647H58.9287V33.3735H60.395C60.7092 33.3735 61.033 33.2158 61.1853 32.9652V33.9211C61.0234 33.6798 60.7092 33.5128 60.395 33.5128H58.9287V35.7958H60.814C61.2234 35.7958 61.6423 35.5081 61.8423 35.0626Z"
                                    fill="#9C3E65" />
                            </g>
                            <defs>
                                <clipPath id="clip0_1332_33302">
                                    <rect width="78" height="36" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </div>
                </div>
            </div>
        </body>

        </html>
      `,
    };

    // Envía el correo electrónico
    const info = await transporter.sendMail(mailOptions);

    res.status(200).json({
      ok: true,
      msg: 'Confirmación de Orden de Compra',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      msg: 'Error al enviar el correo electrónico',
    });
  }
}


const receiveWebhook = async (req, res) => {
  try {
    const payment = req.query;
    if (payment.type === "payment") {
      const data = await mercadopage.payment.findById(payment["data.id"]);
      const status = data.status;
      //console.log(status);
    }
    return res.sendStatus(204);
  } catch (error) {
    return res.status(500).json({ message: 'Algo salió mal.' });
  }
};
module.exports = {
  createOrder,
  payEmail,
  receiveWebhook
};
