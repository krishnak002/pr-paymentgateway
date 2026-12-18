import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";


import { useNavigate } from "react-router-dom";


function Payment() {
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();
    const [elementReady, setElementReady] = useState(false);
    const [paymentError, setPaymentError] = useState('');
 
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements || !elementReady) return;
        setPaymentError('');
        try {
        const { error, paymentIntent } = await stripe.confirmPayment({elements,confirmParams: {
                return_url: "http://localhost:5173/success",
            },
            redirect: "if_required"
        });
        if (error) {
        setPaymentError(error.message || 'Payment could not be confirmed.');
        } else {
        if (paymentIntent.status === "succeeded") {
            alert("Payment Successful");
             navigate("/success");

             
        } else {
            alert(paymentIntent.status);
        }
        }
        } catch (error) {
            setPaymentError(error.message || 'Payment could not be confirmed.');
        }
    };
   
    return (
        <div
            style={{
                width: "400px",
                margin: "50px auto",
            }}
        >
            <h2>Stripe Demo</h2>


            <form onSubmit={handleSubmit}>


                <PaymentElement onReady={() => setElementReady(true)} onLoadError={(event) => {
                    setElementReady(false);
                    setPaymentError(event.error?.message || 'Could not load the payment form. Check your Stripe keys and server logs.');
                }} />
                {paymentError && <p role="alert">{paymentError}</p>}


                <button
                    style={{
                        marginTop: 20,
                        padding: 10,
                    }}
                    disabled={!stripe || !elementReady}
                >
                    Pay $10
                </button>
            </form>
        </div>
    );
}
export default Payment;
