require('dotenv').config();
const express = require('express');

const port = process.env.PORT || 5000;

const Stripe = require('stripe');

const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.post('/create-payment-intent', async (req, res) => {
    const amount = req.body?.amount;
    if (!Number.isSafeInteger(amount) || amount < 1) {
        return res.status(400).json({ error: 'amount must be a positive integer in the smallest currency unit (for USD, cents).' });
    }

    try {
        const customer = await stripe.customers.create({
            name: 'Krishna Kanjani',
            email: 'krishnakanjani2@gmail.com',
            address: {
                line1: '123 Main Street',
                city: 'Navsari',
                state: 'Gujarat',
                postal_code: '396445',
                country: 'India'
            },
        });

        const paymentAmount = await stripe.paymentIntents.create({
            amount: amount,
            currency: 'usd',
            customer: customer.id,
            description: "Purchase of React Course",
            automatic_payment_methods: {
                enabled: true,
            },
        })
        return res.json({
            clientSecret: paymentAmount.client_secret,
        })
    }
 

    catch (error) {
    console.error('Failed to create payment intent:', error.message);
    res.status(500).json({ error: 'Unable to create payment intent. Check the server logs for details.' });
}
});

app.listen(port, (err) => {
    if (err) {
        console.error(`Error occurred while starting the server:`, err);
        return false;
    }
    console.log(`Server is running on port `, port);

});
