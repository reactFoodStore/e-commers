require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

exports.handler = async function (event, context) {
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: 'Method Not Allowed',
        };
    }

    const sig = event.headers['stripe-signature'];
    let body = event.body;

    // Netlify може да подава тялото като base64 — декодиране:
    if (event.isBase64Encoded) {
        body = Buffer.from(body, 'base64').toString('utf8');
    }

    let stripeEvent;

    try {
        stripeEvent = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } catch (err) {
        console.log(`⚠️  Webhook error: ${err.message}`);
        return {
            statusCode: 400,
            body: `Webhook error: ${err.message}`,
        };
    }

    // Обработка на събития
    if (stripeEvent.type === 'checkout.session.completed') {
        const session = stripeEvent.data.object;
        console.log(`✅ Плащане успешно за session: ${session.id}`);
        // Тук можеш да добавиш още логика (имейл, база, и т.н.)
    }

    return {
        statusCode: 200,
        body: JSON.stringify({ received: true }),
    };
};

