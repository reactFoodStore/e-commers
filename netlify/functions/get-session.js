import "dotenv/config";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const handler = async (event) => {
    try {
        const sessionId = event.queryStringParameters?.session_id;

        if (!sessionId || !/^cs_(test_|live_)?[A-Za-z0-9]+$/.test(sessionId)) {
            return { statusCode: 400, body: JSON.stringify({ error: "Missing session_id" }) };
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId);

        return {
            statusCode: 200,
            body: JSON.stringify({
                payment_status: session.payment_status,
                amount_total: session.amount_total,
                payment_intent: session.payment_intent,
            }),
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};
