const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
    try {
        const sessionId = event.queryStringParameters.session_id;

        if (!sessionId) {
            return { statusCode: 400, body: JSON.stringify({ error: "Missing session_id" }) };
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId);

        return {
            statusCode: 200,
            body: JSON.stringify(session),
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};
