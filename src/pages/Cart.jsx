import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, ArrowLeft, Loader2, ShoppingCart } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useCart } from '@/components/useCart';
import SEO from '@/components/SEO';
import { trackEvent } from '@/components/GoogleAnalytics';

export default function Cart() {
  const navigate = useNavigate();
  const { items, addToCart, removeFromCart, clearCart } = useCart();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [formData, setFormData] = useState({ full_name: '', email: '' });
  const [guestMode, setGuestMode] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [intakeData, setIntakeData] = useState({});
  const [adminBypassCode, setAdminBypassCode] = useState('');

  useEffect(() => {
    const pending = sessionStorage.getItem("serviceToOrder");
    if (pending) {
      try {
        const data = JSON.parse(pending);
        addToCart({
          serviceType: data.service,
          service_name: data.title,
          amount_cents: (data.price || 0) * 100,
          description: data.package,
        });
      } catch (e) {
        console.error("Failed to parse serviceToOrder:", e);
      }
      sessionStorage.removeItem("serviceToOrder");
    }
  }, []);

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

  // Auto-capture cart for logged-in users when they have items
  useEffect(() => {
    if (!user || items.length === 0) return;
    const t = setTimeout(() => {
      base44.functions.invoke('saveAbandonedCart', {
        email: user.email,
        full_name: user.full_name,
        items,
      }).catch(() => { /* non-blocking */ });
    }, 1500);
    return () => clearTimeout(t);
  }, [user, items]);

  // Auto-capture cart for guests when they enter a valid email
  useEffect(() => {
    if (user || !guestMode || items.length === 0) return;
    const email = (formData.email || '').trim();
    if (!email.includes('@') || email.length < 5) return;
    const t = setTimeout(() => {
      base44.functions.invoke('saveAbandonedCart', {
        email,
        full_name: formData.full_name || '',
        items,
      }).catch(() => { /* non-blocking */ });
    }, 1500);
    return () => clearTimeout(t);
  }, [user, guestMode, formData.email, formData.full_name, items]);

  const handleProceedToIntake = () => {
    if (user && !intakeData.full_name && !intakeData.email) {
      setIntakeData(prev => ({
        ...prev,
        full_name: user.full_name || '',
        email: user.email || '',
      }));
    } else if (!user && guestMode) {
      setIntakeData(prev => ({
        ...prev,
        full_name: formData.full_name || '',
        email: formData.email || '',
      }));
    }
    setCheckoutStep('intake');
  };

  const handleIntakeSubmit = async () => {
    if (!intakeData.full_name || !intakeData.email) {
      alert('Please fill in required fields');
      return;
    }
    // Capture abandoned cart at intent-to-checkout (works for guests too)
    try {
      await base44.functions.invoke('saveAbandonedCart', {
        email: intakeData.email,
        full_name: intakeData.full_name,
        items,
      });
    } catch (e) {
      // non-blocking
      console.error('saveAbandonedCart failed:', e);
    }
    setCheckoutStep('payment');
  };

  const handlePayment = async () => {
    if (!user && !guestMode) {
      alert('Please sign in or continue as guest');
      return;
    }

    if (items.length === 0) {
      alert('Your cart is empty');
      return;
    }

    // Admin bypass
    if (user?.role === 'admin' && adminBypassCode === 'admin') {
      const item = items[0];
      const contactEmail = intakeData.email || user?.email;
      let contactId;
      const existingContacts = await base44.entities.CRMContact.filter({ email: contactEmail });
      if (existingContacts.length > 0) {
        contactId = existingContacts[0].id;
      } else {
        const newContact = await base44.entities.CRMContact.create({
          first_name: (intakeData.full_name || user?.full_name || '').split(' ')[0],
          last_name: (intakeData.full_name || user?.full_name || '').split(' ').slice(1).join(' ') || '',
          full_name: intakeData.full_name || user?.full_name || '',
          email: contactEmail,
          company_name: intakeData.company || '',
          status: 'client',
        });
        contactId = newContact.id;
      }
      await base44.entities.CRMOrder.create({
        contact_id: contactId,
        contact_name: intakeData.full_name || user?.full_name || '',
        company_name: intakeData.company || '',
        order_type: item.serviceType,
        service: item.service_name || item.serviceType,
        value: item.amount_cents / 100,
        status: 'completed',
        notes: intakeData.notes || '',
        fulfillment_stage: item.description || '',
      });
      clearCart();
      trackEvent('purchase', {
        transaction_id: `admin-bypass-${Date.now()}`,
        value: item.amount_cents / 100,
        currency: 'USD',
        items: [{ item_name: item.service_name || item.serviceType, quantity: 1, price: item.amount_cents / 100 }],
      });
      navigate('/PaymentSuccess');
      return;
    }

    setCheckoutLoading(true);

    try {
      const item = items[0];

      if (!item.service_name && !item.serviceType) {
        throw new Error('Service name is missing');
      }
      if (!item.amount_cents || item.amount_cents <= 0) {
        throw new Error('Invalid price');
      }

      const { redirectToCheckout } = await import('@/components/services/usePaymentCheckout');

      // Only create CRM records if user is an admin
      if (user?.role === 'admin') {
        const contactEmail = intakeData.email || user.email;
        let contactId;
        const existingContacts = await base44.entities.CRMContact.filter({ email: contactEmail });

        if (existingContacts.length > 0) {
          contactId = existingContacts[0].id;
        } else {
          const newContact = await base44.entities.CRMContact.create({
            first_name: (intakeData.full_name || user.full_name || '').split(' ')[0],
            last_name: (intakeData.full_name || user.full_name || '').split(' ').slice(1).join(' ') || '',
            full_name: intakeData.full_name || user.full_name || '',
            email: contactEmail,
            company_name: intakeData.company || '',
            status: 'client',
          });
          contactId = newContact.id;
        }

        await base44.entities.CRMOrder.create({
          contact_id: contactId,
          contact_name: intakeData.full_name || user.full_name || '',
          company_name: intakeData.company || '',
          order_type: item.serviceType,
          service: item.service_name || item.serviceType,
          value: item.amount_cents / 100,
          status: 'pending',
          notes: intakeData.notes || '',
          fulfillment_stage: item.description || '',
        });
      }

      localStorage.setItem('checkoutIntakeData', JSON.stringify(intakeData));
      localStorage.setItem('checkoutItem', JSON.stringify(item));

      await redirectToCheckout({
        service_name: item.service_name || item.serviceType,
        amount_cents: item.amount_cents || 0,
        customer_email: intakeData.email || user?.email || '',
        customer_name: intakeData.full_name || user?.full_name || '',
        metadata: {
          service_type: item.serviceType,
          cart_item_id: item.id,
          checkout_step: 'payment',
          // Forward prompt-package-specific fields so the success page can
          // identify which PDF to deliver and whether this is DIY vs setup.
          mode: item.details?.mode,
          slug: item.details?.slug,
          package: item.details?.package,
        },
      });
    } catch (err) {
      console.error('Payment error:', err);
      alert('Payment failed. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-red-600 dark:text-red-500" />
      </div>
    );
  }

  const total = items.reduce((sum, item) => sum + (item.amount_cents || 0), 0);

  return (
    <>
      <SEO pageName="Cart" title="Shopping Cart" />
      <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white pt-24">
        <div className="container mx-auto px-6 max-w-2xl">
          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-2 mb-12">
            {['cart', 'intake', 'payment'].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  checkoutStep === step ? 'bg-red-600 text-white' :
                  ['cart', 'intake', 'payment'].indexOf(checkoutStep) > i ? 'bg-green-600 text-white' :
                  'bg-slate-200 text-slate-500 dark:bg-gray-700 dark:text-gray-400'
                }`}>
                  {i + 1}
                </div>
                <span className="text-sm capitalize text-slate-600 dark:text-gray-400">{step}</span>
                {i < 2 && <div className={`w-8 h-0.5 ${['cart', 'intake', 'payment'].indexOf(checkoutStep) > i ? 'bg-green-600' : 'bg-slate-200 dark:bg-gray-700'}`} />}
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
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              {checkoutStep === 'cart' ? 'Continue Shopping' : 'Back to Cart'}
            </button>
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-red-600 dark:text-red-500" />
              {checkoutStep === 'cart' && 'Shopping Cart'}
              {checkoutStep === 'intake' && 'Your Details'}
              {checkoutStep === 'payment' && 'Payment'}
            </h1>
          </div>

          {checkoutStep === 'cart' && (items.length === 0 ? (
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-12 text-center shadow-sm dark:shadow-none">
              <ShoppingCart className="w-16 h-16 text-slate-400 dark:text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-slate-700 dark:text-gray-300 mb-2">Your cart is empty</h2>
              <p className="text-slate-500 dark:text-gray-500 mb-6">Add services to get started</p>
              <Button onClick={() => navigate('/services')} className="bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700">
                Browse Services
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map(item => (
                  <div key={item.id} className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.service_name || item.serviceType}</h3>
                        {item.description && <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">{item.description}</p>}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    {item.details && (
                      <div className="text-sm text-slate-600 dark:text-gray-400 space-y-1 mb-4 bg-slate-50 dark:bg-[#0d1117] p-3 rounded">
                        {Object.entries(item.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="capitalize">{key}:</span>
                            <span className="text-slate-900 dark:text-gray-300">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-900 dark:text-white">
                        ${((item.amount_cents || 0) / 100).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary & Checkout */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-6 sticky top-24 shadow-sm dark:shadow-none">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Order Summary</h2>

                  <div className="space-y-2 mb-6 pb-6 border-b border-slate-200 dark:border-gray-800">
                    <div className="flex justify-between text-slate-600 dark:text-gray-400">
                      <span>Subtotal</span>
                      <span>${(total / 100).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-slate-900 dark:text-white">
                      <span>Total</span>
                      <span>${(total / 100).toFixed(2)}</span>
                    </div>
                  </div>

                  {!user && !guestMode ? (
                    <div className="space-y-3 mb-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Sign in to checkout</h3>
                      <Button
                        onClick={() => base44.auth.redirectToLogin()}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Log In / Create Account
                      </Button>
                      <Button
                        onClick={() => setGuestMode(true)}
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                      >
                        Continue as Guest
                      </Button>
                    </div>
                  ) : !user && guestMode ? (
                    <div className="space-y-4 mb-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Guest Checkout</h3>
                      <Input
                        placeholder="Full Name *"
                        className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500"
                        value={formData.full_name}
                        onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                      />
                      <Input
                        type="email"
                        placeholder="Email *"
                        className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      />
                      <button
                        onClick={() => setGuestMode(false)}
                        className="text-xs text-slate-500 hover:text-slate-700 dark:text-gray-500 dark:hover:text-gray-300"
                      >
                        ← Back to sign in options
                      </button>
                    </div>
                  ) : (
                    <div className="bg-slate-50 dark:bg-[#0d1117] rounded-lg p-4 mb-6">
                      <p className="text-sm text-slate-600 dark:text-gray-400">Signed in as:</p>
                      <p className="font-semibold text-slate-900 dark:text-white">{user.full_name}</p>
                      <p className="text-sm text-slate-600 dark:text-gray-400">{user.email}</p>
                      <button
                        onClick={() => base44.auth.logout()}
                        className="text-xs text-slate-500 hover:text-slate-700 dark:text-gray-500 dark:hover:text-gray-300 mt-2"
                      >
                        Sign out
                      </button>
                    </div>
                  )}

                  <Button
                    onClick={handleProceedToIntake}
                    disabled={(!user && !guestMode) || (guestMode && (!formData.full_name || !formData.email)) || items.length === 0}
                    className="w-full bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 text-white py-6 text-lg font-semibold disabled:opacity-50"
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {/* Intake Form Step */}
          {checkoutStep === 'intake' && (
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-8 max-w-xl mx-auto shadow-sm dark:shadow-none">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Your Information</h2>
              <div className="space-y-4 mb-8">
                <Input
                  placeholder="Full Name *"
                  className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500"
                  value={intakeData.full_name || ''}
                  onChange={(e) => setIntakeData(prev => ({ ...prev, full_name: e.target.value }))}
                  required
                />
                <Input
                  type="email"
                  placeholder="Email *"
                  className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500"
                  value={intakeData.email || ''}
                  onChange={(e) => setIntakeData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
                <Input
                  placeholder="Company (optional)"
                  className="bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500"
                  value={intakeData.company || ''}
                  onChange={(e) => setIntakeData(prev => ({ ...prev, company: e.target.value }))}
                />
                <textarea
                  placeholder="Additional notes (optional)"
                  className="w-full bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 dark:bg-[#0d1117] dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500 rounded-lg p-3 min-h-[100px] focus:outline-none focus:border-red-500"
                  value={intakeData.notes || ''}
                  onChange={(e) => setIntakeData(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => setCheckoutStep('cart')}
                  className="flex-1 bg-transparent border border-red-500 text-red-500 hover:bg-red-500/10 py-6 font-semibold"
                >
                  Back
                </Button>
                <Button
                  onClick={handleIntakeSubmit}
                  className="flex-1 bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 text-white py-6 font-semibold"
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {/* Payment Step */}
          {checkoutStep === 'payment' && (
            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-8 max-w-xl mx-auto shadow-sm dark:shadow-none">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Payment Summary</h2>

              <div className="bg-slate-50 dark:bg-[#0d1117] rounded-lg p-4 mb-6 space-y-3">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-slate-700 dark:text-gray-300">
                    <span>{item.service_name || item.serviceType}</span>
                    <span className="font-semibold">${((item.amount_cents || 0) / 100).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t border-slate-200 dark:border-gray-700 pt-3 flex justify-between text-slate-900 dark:text-white font-bold">
                  <span>Total</span>
                  <span>${(total / 100).toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20 rounded-lg p-4 mb-6">
                <p className="text-blue-800 dark:text-blue-300 text-sm">You'll be redirected to our secure payment page to complete your payment.</p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setCheckoutStep('intake')}
                  className="flex-1 bg-transparent border border-red-500 text-red-500 hover:bg-red-500/10 py-6 font-semibold"
                >
                  Back
                </Button>
                <Button
                  onClick={handlePayment}
                  disabled={checkoutLoading}
                  className="flex-1 bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-700 text-white py-6 font-semibold"
                >
                  {checkoutLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Pay Now'
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}