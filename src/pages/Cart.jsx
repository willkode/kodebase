import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Trash2, ArrowLeft, Loader2, ShoppingCart, ShieldCheck, Lock,
  CheckCircle2, CreditCard, User, Sparkles
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useCart } from '@/components/useCart';
import SEO from '@/components/SEO';
import { trackEvent } from '@/components/GoogleAnalytics';

const STEPS = [
  { id: 'cart', label: 'Cart', icon: ShoppingCart },
  { id: 'intake', label: 'Details', icon: User },
  { id: 'payment', label: 'Payment', icon: CreditCard },
];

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

  // GA4: view_cart — fire once when cart has items
  useEffect(() => {
    if (items.length === 0) return;
    try {
      const value = items.reduce((sum, i) => sum + (i.amount_cents || 0), 0) / 100;
      trackEvent('view_cart', {
        currency: 'USD',
        value,
        items: items.map(i => ({
          item_name: i.service_name || i.serviceType || 'Service',
          item_category: i.serviceType || 'service',
          quantity: 1,
          price: (i.amount_cents || 0) / 100,
        })),
      });
    } catch (_e) { /* non-blocking */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length === 0]);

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

      // GA4: add_payment_info — fired right before redirect to payment provider
      try {
        const value = (item.amount_cents || 0) / 100;
        const itemName = item.service_name || item.serviceType || 'Service';
        trackEvent('add_payment_info', {
          currency: 'USD',
          value,
          payment_type: 'square',
          // Top-level params so they show up in the standard GA4 Events report
          item_name: itemName,
          service_type: item.serviceType || '',
          package: item.description || '',
          items: [{
            item_id: item.serviceType || itemName,
            item_name: itemName,
            item_category: item.serviceType || 'service',
            item_variant: item.description || undefined,
            quantity: 1,
            price: value,
          }],
        });
      } catch (_e) { /* non-blocking */ }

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
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-red-500" />
      </div>
    );
  }

  const total = items.reduce((sum, item) => sum + (item.amount_cents || 0), 0);
  const currentStepIndex = STEPS.findIndex(s => s.id === checkoutStep);

  return (
    <>
      <SEO pageName="Cart" title="Shopping Cart" noindex />
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      <div className="min-h-screen bg-[#0a0e17] text-white">
        {/* Ambient background glow */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/8 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative container mx-auto px-6 pt-24 pb-16 max-w-5xl">
          {/* Back link */}
          <button
            onClick={() => {
              if (checkoutStep !== 'cart') {
                setCheckoutStep('cart');
              } else {
                navigate('/');
              }
            }}
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {checkoutStep === 'cart' ? 'Continue Shopping' : 'Back to Cart'}
          </button>

          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-red-500/10 border border-red-500/30">
              <Lock className="w-3 h-3 text-red-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-red-300">
                Secure Checkout
              </span>
            </div>
            <h1 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-3">
              {checkoutStep === 'cart' && 'Your cart'}
              {checkoutStep === 'intake' && 'A few quick details'}
              {checkoutStep === 'payment' && 'Confirm and pay'}
            </h1>
            <p className="font-h2v2 text-base text-gray-400 max-w-md mx-auto">
              {checkoutStep === 'cart' && 'Review your order before checkout.'}
              {checkoutStep === 'intake' && 'So we know how to deliver your service.'}
              {checkoutStep === 'payment' && "You'll be redirected to our secure payment page."}
            </p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-12">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = checkoutStep === step.id;
              const isComplete = currentStepIndex > i;
              return (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-red-600 text-white shadow-lg shadow-red-600/40 ring-2 ring-red-500/30'
                          : isComplete
                          ? 'bg-green-500/15 text-green-300 border border-green-500/30'
                          : 'bg-[#161b22] text-gray-500 border border-gray-800'
                      }`}
                    >
                      {isComplete ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isActive ? 'text-white' : isComplete ? 'text-green-300' : 'text-gray-500'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={`w-8 sm:w-16 h-0.5 mb-6 rounded-full transition-colors ${
                        isComplete ? 'bg-green-500/40' : 'bg-gray-800'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* CART STEP */}
          {checkoutStep === 'cart' && (items.length === 0 ? (
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-12 text-center max-w-xl mx-auto">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-red-400" />
              </div>
              <h2 className="font-h2v2 text-xl font-bold text-white mb-2">Your cart is empty</h2>
              <p className="text-sm text-gray-400 mb-6">Add a service to get started.</p>
              <Button
                onClick={() => navigate('/services')}
                className="bg-red-600 hover:bg-red-500 text-white font-semibold px-6 h-12 rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
              >
                Browse Services
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                  {items.length} {items.length === 1 ? 'item' : 'items'} in cart
                </div>
                {items.map(item => (
                  <div
                    key={item.id}
                    className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-h2v2 text-lg font-bold text-white mb-1">
                          {item.service_name || item.serviceType}
                        </h3>
                        {item.description && (
                          <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors p-2 rounded-lg shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {item.details && Object.keys(item.details).length > 0 && (
                      <div className="text-xs text-gray-400 space-y-1.5 mb-4 bg-[#0d1117] border border-gray-800 p-4 rounded-xl">
                        {Object.entries(item.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between gap-3">
                            <span className="capitalize text-gray-500">{key}</span>
                            <span className="text-gray-300 font-medium text-right">{String(value)}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</span>
                      <div className="font-h2v2 text-2xl font-bold text-white">
                        ${((item.amount_cents || 0) / 100).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary & Checkout */}
              <div className="lg:col-span-1">
                <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 sticky top-24 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500" />

                  <h2 className="font-h2v2 text-lg font-bold text-white mb-5">Order Summary</h2>

                  <div className="space-y-2 mb-5 pb-5 border-b border-gray-800">
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Subtotal</span>
                      <span>${(total / 100).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm font-semibold text-white">Total</span>
                      <span className="font-h2v2 text-2xl font-bold text-white">
                        ${(total / 100).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {!user && !guestMode ? (
                    <div className="space-y-3 mb-5">
                      <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                        Sign in to checkout
                      </h3>
                      <Button
                        onClick={() => base44.auth.redirectToLogin()}
                        className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold h-12 rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
                      >
                        Log In / Create Account
                      </Button>
                      <Button
                        onClick={() => setGuestMode(true)}
                        className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold h-12 rounded-xl border border-white/15 hover:border-white/30 transition-all"
                      >
                        Continue as Guest
                      </Button>
                    </div>
                  ) : !user && guestMode ? (
                    <div className="space-y-3 mb-5">
                      <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                        Guest Checkout
                      </h3>
                      <Input
                        placeholder="Full Name *"
                        className="bg-[#0d1117] border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder:text-gray-500 h-11 rounded-xl transition-colors"
                        value={formData.full_name}
                        onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                      />
                      <Input
                        type="email"
                        placeholder="Email *"
                        className="bg-[#0d1117] border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder:text-gray-500 h-11 rounded-xl transition-colors"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      />
                      <button
                        onClick={() => setGuestMode(false)}
                        className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        ← Back to sign in options
                      </button>
                    </div>
                  ) : (
                    <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4 mb-5">
                      <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-1">
                        Signed in as
                      </p>
                      <p className="font-semibold text-white text-sm">{user.full_name}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                      <button
                        onClick={() => base44.auth.logout()}
                        className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors mt-2"
                      >
                        Sign out
                      </button>
                    </div>
                  )}

                  <Button
                    onClick={handleProceedToIntake}
                    disabled={(!user && !guestMode) || (guestMode && (!formData.full_name || !formData.email)) || items.length === 0}
                    className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold h-14 text-base rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
                  >
                    Proceed to Checkout
                  </Button>

                  {/* Trust strip */}
                  <div className="mt-5 pt-5 border-t border-gray-800 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      <span>Secure payment via Square</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Lock className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      <span>SSL encrypted · 256-bit</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Sparkles className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>Direct from Will Kode · 30-yr dev</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* INTAKE STEP */}
          {checkoutStep === 'intake' && (
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8 max-w-xl mx-auto overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500" />

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <Input
                    placeholder="Jane Doe"
                    className="bg-[#0d1117] border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder:text-gray-500 h-12 rounded-xl transition-colors"
                    value={intakeData.full_name || ''}
                    onChange={(e) => setIntakeData(prev => ({ ...prev, full_name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="jane@example.com"
                    className="bg-[#0d1117] border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder:text-gray-500 h-12 rounded-xl transition-colors"
                    value={intakeData.email || ''}
                    onChange={(e) => setIntakeData(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">Receipt and deliverables will be sent here.</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Company <span className="text-gray-500 normal-case font-normal">(optional)</span>
                  </label>
                  <Input
                    placeholder="Acme, Inc."
                    className="bg-[#0d1117] border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder:text-gray-500 h-12 rounded-xl transition-colors"
                    value={intakeData.company || ''}
                    onChange={(e) => setIntakeData(prev => ({ ...prev, company: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                    Notes <span className="text-gray-500 normal-case font-normal">(optional)</span>
                  </label>
                  <textarea
                    placeholder="Anything we should know before starting?"
                    className="w-full bg-[#0d1117] border border-gray-700 hover:border-gray-600 focus:border-red-500 text-white placeholder:text-gray-500 rounded-xl p-3 min-h-[110px] focus:outline-none transition-colors text-sm leading-relaxed resize-none"
                    value={intakeData.notes || ''}
                    onChange={(e) => setIntakeData(prev => ({ ...prev, notes: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <Button
                  onClick={() => setCheckoutStep('cart')}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-white/30 h-13 py-3 font-semibold rounded-xl transition-all"
                >
                  Back
                </Button>
                <Button
                  onClick={handleIntakeSubmit}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white py-3 h-13 font-semibold rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {/* PAYMENT STEP */}
          {checkoutStep === 'payment' && (
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8 max-w-xl mx-auto overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500" />

              <h2 className="font-h2v2 text-xl font-bold text-white mb-5">Payment Summary</h2>

              <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-5 mb-6 space-y-3">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-baseline gap-3 text-sm text-gray-300">
                    <span className="truncate">{item.service_name || item.serviceType}</span>
                    <span className="font-semibold text-white shrink-0">
                      ${((item.amount_cents || 0) / 100).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-gray-800 pt-3 flex justify-between items-baseline">
                  <span className="text-sm font-semibold text-white">Total</span>
                  <span className="font-h2v2 text-2xl font-bold text-white">
                    ${(total / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Trust callout */}
              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-green-300 mb-0.5">Secure redirect to Square</p>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Your payment is processed securely via Square. We never see or store your card details.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <Button
                  onClick={() => setCheckoutStep('intake')}
                  disabled={checkoutLoading}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-white/30 py-3 h-13 font-semibold rounded-xl transition-all"
                >
                  Back
                </Button>
                <Button
                  onClick={handlePayment}
                  disabled={checkoutLoading}
                  className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 h-13 font-semibold rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/45 transition-all"
                >
                  {checkoutLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Pay ${(total / 100).toFixed(2)}
                    </>
                  )}
                </Button>
              </div>

              <p className="text-[11px] text-gray-500 text-center mt-5">
                By continuing, you agree to our terms and acknowledge the receipt of digital deliverables.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}