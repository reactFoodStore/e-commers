import "dotenv/config";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const jsonHeaders = {
    "Content-Type": "application/json",
};

export const handler = async (event) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            headers: jsonHeaders,
            body: JSON.stringify({ error: "Method Not Allowed" }),
        };
    }

    try {
        const { items } = JSON.parse(event.body || "{}");

        if (!Array.isArray(items) || items.length === 0) {
            return {
                statusCode: 400,
                headers: jsonHeaders,
                body: JSON.stringify({ error: "Cart is empty" }),
            };
        }

        const lineItems = items.map((item) => {
            const unitAmount = Math.round(Number(item.totalPrice) * 100);
            const quantity = Number(item.quantity);

            if (
                !item.currentProduct ||
                !Number.isFinite(unitAmount) ||
                unitAmount <= 0 ||
                !Number.isInteger(quantity) ||
                quantity <= 0
            ) {
                throw new Error("Invalid cart item");
            }

            return {
                quantity,
                price_data: {
                    currency: "gbp",
                    unit_amount: Math.round(unitAmount / quantity),
                    product_data: {
                        name: item.currentProduct,
                        description: item.package?.package
                            ? `Package: ${item.package.package}`
                            : undefined,
                    },
                },
            };
        });

        const origin =
            event.headers.origin ||
            event.headers["client-name"] ||
            process.env.URL ||
            "http://localhost:8888";

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            line_items: lineItems,
            shipping_address_collection: {
                allowed_countries: ["GB"],
            },
            success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/cancel`,
        });

        return {
            statusCode: 200,
            headers: jsonHeaders,
            body: JSON.stringify({ id: session.id }),
        };
    } catch (error) {
        console.error("Checkout session error:", error);
        return {
            statusCode: 500,
            headers: jsonHeaders,
            body: JSON.stringify({ error: "Unable to create checkout session" }),
        };
    }
};
