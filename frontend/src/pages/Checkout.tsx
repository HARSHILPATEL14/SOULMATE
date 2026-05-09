import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Loader2, ArrowLeft } from 'lucide-react';
import axios from 'axios';

// Initialize Stripe outside to avoid recreating object
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_dummy_key');

const CheckoutForm = ({ amount }: { amount: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required"
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive"
      });
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      toast({
        title: "Order Placed Successfully",
        description: "Thank you for your purchase!"
      });
      clearCart();
      navigate('/');
    }

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        variant="hero" 
        className="w-full h-12 text-lg rounded-xl mt-4" 
        disabled={isLoading || !stripe || !elements}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing
          </>
        ) : (
          `Pay ₹${amount.toLocaleString('en-IN')}`
        )}
      </Button>
    </form>
  );
};

export default function Checkout() {
  const { items, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();
  const [clientSecret, setClientSecret] = useState('');
  const [isInitializing, setIsInitializing] = useState(true);
  const [errorString, setErrorString] = useState<string | null>(null);

  useEffect(() => {
    if (cartCount === 0) {
      navigate('/products');
      return;
    }

    const fetchPaymentIntent = async () => {
      try {
        const { data } = await axios.post('http://localhost:5000/api/payments/create-payment-intent', {
          items,
          amount: cartTotal
        });
        setClientSecret(data.clientSecret);
      } catch (err: any) {
        console.error("Failed to fetch payment intent", err);
        setErrorString(err.response?.data?.message || err.message || "Could not initialize payment gateway");
      } finally {
        setIsInitializing(false);
      }
    };

    fetchPaymentIntent();
  }, [items, cartTotal, cartCount, navigate]);

  const appearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary: '#FFffff',
      colorBackground: '#1a1a1a',
      colorText: '#ffffff',
    },
  };

  if (cartCount === 0) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-12 w-full px-6 flex justify-center">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Left Column: Order Summary */}
          <div className="space-y-8 animate-fade-up">
            <div>
              <button 
                onClick={() => navigate(-1)} 
                className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </button>
              <h1 className="text-3xl font-bold tracking-tight mb-2">Order Summary</h1>
              <p className="text-muted-foreground">Review your items before final payment.</p>
            </div>

            <div className="bg-secondary/20 rounded-3xl p-6 border border-border">
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover bg-secondary" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground uppercase">{item.brand}</p>
                      <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-bold text-sm">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border mt-6 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 mt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Payment Details */}
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-card rounded-3xl p-8 border border-border shadow-soft h-full">
              <h2 className="text-2xl font-bold mb-6">Payment Details</h2>

              {isInitializing ? (
                <div className="h-64 flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Securely loading payment gateway...</p>
                </div>
              ) : errorString ? (
                <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-sm border border-destructive/20">
                  <p className="font-semibold mb-1">Initialization Failed</p>
                  <p>{errorString}</p>
                </div>
              ) : clientSecret ? (
                <Elements stripe={stripePromise} options={{ clientSecret, appearance }}>
                  <CheckoutForm amount={cartTotal} />
                </Elements>
              ) : null}

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
