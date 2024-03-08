const { Router } = require('express');
const {createOrder,receiveWebhook, payEmail, }=require('../controllers/paymentController')
const { validarJWT } = require('../middlewares/validar-jwt');

const router=Router();

router.post("/create-order", createOrder);
router.post("/create-order-email", payEmail);

router.post("/webhook", receiveWebhook);

router.get("/success", (req, res) => res.send("success"));
router.get("/failure", (req, res) => res.send("failure"));
router.get("/pending", (req, res) => res.send("pending"));

module.exports = router;