const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event, context) => {
    try {
        const { items, totalAmount } = JSON.parse(event.body);

        // Проверка на данни
        console.log("Received event body:", event.body);

        // Създаване на Stripe Checkout сесия
        const session = await stripe.checkout.sessions.create({
            payment_method_types: [
                'card', // Стандартни карти
                'paypal', // PayPal
              
            ],
            line_items: items.map(item => ({
                price_data: {
                    currency: 'gbp',
                    product_data: {
                        name: item.currentProduct,
                        description: item.package.package,
                    },
                    unit_amount: Math.round(parseFloat(item.package.price) * 100),
                },
                quantity: item.quantity,
            })),
            mode: 'payment',
            success_url: `${process.env.BASE_URL}/success`,
            cancel_url: `${process.env.BASE_URL}/cancel`,
            billing_address_collection: 'required', // Изисква адрес
            phone_number_collection: {
                enabled: true, // Изисква телефонен номер
            },
        });


        console.log("✅ Session created:", session.url);

        return {
            statusCode: 200,
            body: JSON.stringify({ id: session.id }),
        };
    } catch (error) {
        console.error("Error creating session:", error.message);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};

