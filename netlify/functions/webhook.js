import "dotenv/config";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export const handler = async function (event, context) {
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

        const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 10 });

        const items = lineItems.data
            .map(item => `${item.quantity} x ${item.description}`)
            .join('\n');

        // 🏠 Адрес за доставка (ако съществува)
        const addressObj = session.shipping_details?.address;
        const shippingAddress = addressObj
            ? `${addressObj.line1 || ''}, ${addressObj.line2 || ''}\n${addressObj.postal_code || ''} ${addressObj.city || ''}\n${addressObj.state || ''}, ${addressObj.country || ''}`
            : 'Няма адрес';

        const payload = {
            access_key: process.env.WEB3FORMS_ACCESS_KEY,
            subject: `✅ Успешно плащане | Session ID: ${session.id}`,
            name: session.customer_details?.name || "Неизвестно",
            email: session.customer_details?.email || "Няма имейл",
            message: `
            🧍‍♂️ Име на клиент: ${session.customer_details?.name || "Неизвестно"}
            📧 Имейл: ${session.customer_details?.email || "Няма"}
            🛒 Поръчани продукти:
            ${items}
            🏠 Адрес за доставка:
            ${shippingAddress}
            💳 Общо платено: ${(session.amount_total / 100).toFixed(2)} ${session.currency.toUpperCase()}
            `
        };

        await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: JSON.stringify(payload)
        });
    }

    return {
        statusCode: 200,
        body: JSON.stringify({ received: true }),
    };
};

