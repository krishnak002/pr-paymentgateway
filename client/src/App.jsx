import { useState } from 'react'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import axios from 'axios'
import Payment from './payment.jsx'


const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

function App() {
  const [clientSecret, setClientSecret] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post("http://localhost:5000/create-payment-intent", { amount: 500 });
      setClientSecret(res.data.clientSecret)
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Could not start checkout.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      {!publishableKey ?
        <p role="alert">Set VITE_STRIPE_PUBLISHABLE_KEY in client/.env.local to the publishable key from the same Stripe account as the server secret key.</p> :
      clientSecret === '' ?
        <>
          <button onClick={handlePayment} disabled={loading}>{loading ? 'Starting checkout…' : 'Checkout'}</button>
          {error && <p role="alert">{error}</p>}
        </> :
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <h1>Stripe</h1>
          <Payment />
        </Elements>
      }
    </div>
  )
}
export default App
