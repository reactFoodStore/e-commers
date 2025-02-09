require('dotenv').config();  // За да заредим ключовете от .env файла
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); // Използваме Stripe секретния ключ от .env
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;  // Използваме webhook секретния ключ от .env

module.exports = (req, res) => {
    const sig = req.headers['stripe-signature'];

    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
        console.log(`Webhook error: ${err.message}`);
        return res.status(400).send(`Webhook error: ${err.message}`);
    }

    // Обработване на събитията от Stripe
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        console.log(`Payment for session ${session.id} was successful.`);
    }

    res.status(200).json({ received: true });
};
