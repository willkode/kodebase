import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, ArrowLeft, Loader2, ShoppingCart } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useCart } from '@/components/useCart';
import SEO from '@/components/SEO';

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, clearCart } = useCart();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [formData, setFormData] = useState({ full_name: '', email: '' });
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'intake', 'payment', 'booking'
  const [intakeData, setIntakeData] = useState({});

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
        if (currentUser) {
          setFormData({ full_name: currentUser.full_name, email: currentUser.email });
        }
      } catch (err) {
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleProceedToIntake = () => {
    setCheckoutStep('intake');
  };

  const handleIntakeSubmit = async () => {
    if (!intakeData.full_name || !intakeData.email) {
      alert('Please fill in required fields');
      return;
    }
    setCheckoutStep('payment');
  };

  const handlePayment = async () => {
    if (!user) {
      alert('Please sign in to continue');
      return;
    }

    if (items.length === 0) {
      alert('Your cart is empty');
      return;
    }

    setCheckoutLoading(true);

    try {
      const item = items[0]; // Process first item
      const { redirectToStripeCheckout } = await import('@/components/services/useStripeCheckout');
      
      // Store intake data for post-payment
      localStorage.setItem('checkoutIntakeData', JSON.stringify(intakeData));
      localStorage.setItem('checkoutItem', JSON.stringify(item));
      
      await redirectToStripeCheckout({
        service_name: item.service_name || item.serviceType,
        amount_cents: item.amount_cents || 0,
        customer_email: user.email,
        customer_name: user.full_name,
        metadata: { 
          service_type: item.serviceType, 
          cart_item_id: item.id,
          checkout_step: 'payment'
        },
      });
    } catch (err) {
      console.error('Payment error:', err);
      alert('Payment failed. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!formData.full_name || !formData.email) {
      alert('Please fill in all fields');
      return;
    }
    base44.auth.redirectToLogin();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-red-500" />
      </div>
    );
  }

  const total = items.reduce((sum, item) => sum + (item.amount_cents || 0), 0);

  return (
    <>
      <SEO pageName="Cart" title="Shopping Cart" />
      <div className="min-h-screen bg-[#0a0e17] text-white pt-24">
        <div className="container mx-auto px-6 max-w-2xl">
          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-2 mb-12">
            {['cart', 'intake', 'payment'].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  checkoutStep === step ? 'bg-red-600 text-white' : 
                  ['cart', 'intake', 'payment'].indexOf(checkoutStep) > i ? 'bg-green-600 text-white' : 
                  'bg-gray-700 text-gray-400'
                }`}>
                  {i + 1}
                </div>
                <span className="text-sm capitalize text-gray-400">{step}</span>
                {i < 2 && <div className={`w-8 h-0.5 ${['cart', 'intake', 'payment'].indexOf(checkoutStep) > i ? 'bg-green-600' : 'bg-gray-700'}`} />}
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => {
                if (checkoutStep !== 'cart') {
                  setCheckoutStep('cart');
                } else {
                  navigate('/');
                }
              }}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              {checkoutStep === 'cart' ? 'Continue Shopping' : 'Back to Cart'}
            </button>
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-red-500" />
              {checkoutStep === 'cart' && 'Shopping Cart'}
              {checkoutStep === 'intake' && 'Your Details'}
              {checkoutStep === 'payment' && 'Payment'}
            </h1>
          </div>

          {checkoutStep === 'cart' && (
            items.length === 0 ? (
            // Empty cart
            <div className="bg-[#111827] border border-gray-800 rounded-xl p-12 text-center">
              <ShoppingCart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-300 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-6">Add services to get started</p>
              <Button onClick={() => navigate('/services')} className="bg-red-600 hover:bg-red-700">
                Browse Services
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map(item => (
                  <div key={item.id} className="bg-[#111827] border border-gray-800 rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white">{item.service_name || item.serviceType}</h3>
                        {item.description && <p className="text-sm text-gray-400 mt-1">{item.description}</p>}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    {item.details && (
                      <div className="text-sm text-gray-400 space-y-1 mb-4 bg-[#0d1117] p-3 rounded">
                        {Object.entries(item.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="capitalize">{key}:</span>
                            <span className="text-gray-300">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        ${((item.amount_cents || 0) / 100).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary & Checkout */}
              <div className="lg:col-span-1">
                <div className="bg-[#111827] border border-gray-800 rounded-xl p-6 sticky top-24">
                  <h2 className="text-lg font-semibold text-white mb-6">Order Summary</h2>

                  <div className="space-y-2 mb-6 pb-6 border-b border-gray-800">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span>${(total / 100).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-white">
                      <span>Total</span>
                      <span>${(total / 100).toFixed(2)}</span>
                    </div>
                  </div>

                  {!user ? (
                    // Sign in form
                    <div className="space-y-4 mb-6">
                      <h3 className="font-semibold text-white text-sm">Sign in to checkout</h3>
                      <Input
                        placeholder="Full Name"
                        className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500"
                        value={formData.full_name}
                        onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                      />
                      <Input
                        type="email"
                        placeholder="Email"
                        className="bg-[#0d1117] border-gray-700 text-white placeholder:text-gray-500"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      />
                      <Button
                        onClick={handleSignup}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Create Account
                      </Button>
                      <p className="text-xs text-gray-500 text-center">
                        Already have an account?{' '}
                        <button
                          onClick={() => base44.auth.redirectToLogin()}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          Sign in
                        </button>
                      </p>
                    </div>
                  ) : (
                    // Signed in - show user info
                    <div className="bg-[#0d1117] rounded-lg p-4 mb-6">
                      <p className="text-sm text-gray-400">Signed in as:</p>
                      <p className="font-semibold text-white">{user.full_name}</p>
                      <p className="text-sm text-gray-400">{user.email}</p>
                      <button
                        onClick={() => base44.auth.logout()}
                        className="text-xs text-gray-500 hover:text-gray-300 mt-2"
                      >
                        Sign out
                      </button>
                    </div>
                  )}

                  <Button
                    onClick={handleCheckout}
                    disabled={checkoutLoading || !user || items.length === 0}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold disabled:opacity-50"
                  >
                    {checkoutLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Proceed to Checkout'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}