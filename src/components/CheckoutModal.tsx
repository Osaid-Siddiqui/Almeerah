import { Check, CheckCircle2, Copy, Lock, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useStore } from '../context/StoreContext';
import {
  BRAND_INFO,
  buildOrderWhatsAppMessage,
  formatPkr,
  getDirectWhatsAppUrl,
} from '../data/catalog';
import { CheckoutFormData, OrderRecord, PaymentMethod } from '../types/store';

const CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Hyderabad',
  'Sialkot',
  'Other',
];

export function CheckoutModal() {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    originalSubtotalPkr,
    productSavingsPkr,
    subtotalPkr,
    placeOrder,
    setIsOrderTrackerOpen,
  } = useStore();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Karachi',
    address: '',
    postalCode: '',
    notes: '',
    paymentMethod: 'cod',
    easypaisaTxnId: '',
  });

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const whatsappMessage = useMemo(
    () => (confirmedOrder ? buildOrderWhatsAppMessage(confirmedOrder) : ''),
    [confirmedOrder]
  );
  const whatsappOrderUrl = useMemo(
    () => (whatsappMessage ? getDirectWhatsAppUrl(whatsappMessage) : BRAND_INFO.whatsappLink),
    [whatsappMessage]
  );

  if (!isCheckoutOpen) return null;

  const discountPkr = appliedPromo === 'ALMEERAH10' ? Math.round(subtotalPkr * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotalPkr - discountPkr);
  const shippingPkr =
    discountedSubtotal === 0
      ? 0
      : discountedSubtotal >= BRAND_INFO.freeShippingThresholdPkr
      ? 0
      : BRAND_INFO.flatShippingPkr;
  const finalTotal = discountedSubtotal + shippingPkr;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'ALMEERAH10') {
      setAppliedPromo(code);
      setPromoFeedback('10% discount applied with code ALMEERAH10.');
    } else {
      setAppliedPromo(null);
      setPromoFeedback('Invalid promo code. Try ALMEERAH10 for 10% off.');
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid mobile number (e.g. 0300-1234567).';
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Enter a valid email address for receipt.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Enter complete street address & house number.';
    }
    if (!form.postalCode.trim()) {
      next.postalCode = 'Postal code is required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openWhatsAppLink = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) return;

    const order = placeOrder(form, appliedPromo ?? undefined);
    setConfirmedOrder(order);
    setCopiedMessage(false);

    const url = getDirectWhatsAppUrl(buildOrderWhatsAppMessage(order));
    openWhatsAppLink(url);
  };

  const handleCopyMessage = async () => {
    if (!whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setCopiedMessage(false);
    setIsCheckoutOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full sm:max-w-4xl max-h-[92vh] bg-[#FAF9F6] border border-[#E6E2D8] rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Top Bar */}
        <div className="px-5 py-4 bg-white border-b border-[#E6E2D8] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#14453D]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              {confirmedOrder ? 'Order Confirmation' : 'Secure Checkout'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="w-10 h-10 -mr-2 flex items-center justify-center rounded-md text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7">
          {confirmedOrder ? (
            <div className="max-w-xl mx-auto py-4 space-y-6">
              <div className="bg-white border border-[#E6E2D8] rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#14453D] mx-auto" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#14453D]">
                  {confirmedOrder.status}
                </p>
                <h3 className="font-editorial text-3xl font-semibold text-[#18181B] mt-1">
                  Order #{confirmedOrder.orderId}
                </h3>
                <p className="mt-2 text-sm text-[#57534E]">
                  Thank you, {confirmedOrder.customer.fullName}. Tap the button below to send your
                  order details directly to Almeerah on WhatsApp ({BRAND_INFO.whatsappDisplay}).
                </p>

                <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 h-12 rounded-md bg-[#128C7E] text-white text-sm font-medium hover:bg-[#0E6F64] transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4 shrink-0" />
                    <span>Send Order on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 px-4 h-12 rounded-md border border-[#E6E2D8] bg-[#FAF9F6] text-[#18181B] text-sm font-medium hover:border-[#18181B]/40 transition-colors cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4 text-[#14453D]" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Order Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#E6E2D8] rounded-lg p-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                  Order Summary
                </p>
                <div className="divide-y divide-[#E6E2D8]">
                  {confirmedOrder.items.map((item, idx) => (
                    <div key={`${item.sku}-${idx}`} className="py-3 flex justify-between gap-4 text-sm">
                      <div>
                        <p className="font-medium text-[#18181B]">{item.name}</p>
                        <p className="text-xs text-[#57534E]">
                          {item.pieceCount} ·{' '}
                          {item.stitching === 'stitched'
                            ? `Custom Stitched (${item.size})`
                            : 'Unstitched'}{' '}
                          · Qty {item.quantity} · {item.discountPercent}% off
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[11px] text-[#57534E] line-through tabular-nums leading-none">
                          {formatPkr(item.originalUnitPricePkr * item.quantity)}
                        </p>
                        <p className="font-medium text-[#14453D] tabular-nums mt-0.5">
                          {formatPkr(item.unitPricePkr * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#E6E2D8] space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#57534E]">
                    <span>Payment Method</span>
                    <span className="text-[#18181B] font-medium uppercase">
                      {confirmedOrder.customer.paymentMethod === 'cod'
                        ? 'Cash on Delivery'
                        : confirmedOrder.customer.paymentMethod === 'easypaisa'
                        ? 'Easypaisa'
                        : confirmedOrder.customer.paymentMethod === 'bank-transfer'
                        ? 'Bank Transfer (IBFT)'
                        : 'Card Payment'}
                    </span>
                  </div>
                  {confirmedOrder.customer.paymentMethod === 'easypaisa' &&
                    confirmedOrder.customer.easypaisaTxnId?.trim() && (
                      <div className="flex justify-between text-[#57534E]">
                        <span>Easypaisa Transaction ID</span>
                        <span className="text-[#18181B] font-medium tabular-nums">
                          {confirmedOrder.customer.easypaisaTxnId.trim()}
                        </span>
                      </div>
                    )}
                  <div className="flex justify-between text-[#57534E]">
                    <span>Subtotal (Before Discount)</span>
                    <span className="tabular-nums line-through">
                      {formatPkr(confirmedOrder.originalSubtotalPkr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#14453D] font-medium">
                    <span>Product Discounts Saved</span>
                    <span className="tabular-nums">
                      - {formatPkr(confirmedOrder.productSavingsPkr)}
                    </span>
                  </div>
                  {confirmedOrder.discountPkr > 0 && (
                    <div className="flex justify-between text-[#14453D]">
                      <span>Promo Discount ({confirmedOrder.promoCode})</span>
                      <span className="tabular-nums">- {formatPkr(confirmedOrder.discountPkr)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#57534E]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingPkr === 0
                        ? 'Free'
                        : formatPkr(confirmedOrder.shippingPkr)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E6E2D8] font-semibold text-base text-[#18181B]">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatPkr(confirmedOrder.totalPkr)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E6E2D8] rounded-lg p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-2">
                  WhatsApp Message Preview (To {BRAND_INFO.whatsappDisplay})
                </p>
                <pre className="text-xs leading-relaxed text-[#18181B] whitespace-pre-wrap break-words font-sans bg-[#FAF9F6] border border-[#E6E2D8] rounded-md p-3.5 max-h-48 overflow-y-auto">
                  {whatsappMessage}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    setIsOrderTrackerOpen(true);
                  }}
                  className="flex-1 h-11 px-5 rounded-md border border-[#18181B]/20 bg-white text-sm font-medium text-[#18181B] hover:border-[#18181B]/50 cursor-pointer"
                >
                  View in Order Tracker
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 h-11 px-5 rounded-md bg-[#14453D] text-white text-sm font-medium hover:bg-[#0E332D] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Customer Verification & Address Form */}
              <div className="lg:col-span-7 space-y-5">
                <div className="bg-white border border-[#E6E2D8] rounded-lg p-5 space-y-4">
                  <h3 className="font-editorial text-xl font-semibold text-[#18181B]">
                    Delivery Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#18181B] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Ayesha Khan"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#18181B] mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="0300-1234567"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                      />
                      {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#18181B] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                      />
                      {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#18181B] mb-1">
                        City *
                      </label>
                      <select
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                      >
                        {CITIES.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#18181B] mb-1">
                      Complete Street Address *
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="House / Flat No., Street, Sector / Block"
                      className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                    />
                    {errors.address && (
                      <p className="text-xs text-red-700 mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#18181B] mb-1">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="75300"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                      />
                      {errors.postalCode && (
                        <p className="text-xs text-red-700 mt-1">{errors.postalCode}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#18181B] mb-1">
                        Delivery Instructions (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Call before arrival"
                        className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white border border-[#E6E2D8] rounded-lg p-5 space-y-3">
                  <h3 className="font-editorial text-xl font-semibold text-[#18181B]">
                    Payment Method
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { id: 'cod', label: 'Cash on Delivery', sub: 'Pay upon delivery' },
                        { id: 'easypaisa', label: 'Easypaisa', sub: BRAND_INFO.easypaisaNumber },
                        { id: 'bank-transfer', label: 'Bank Transfer', sub: 'IBFT / Raast' },
                        { id: 'card', label: 'Debit / Credit Card', sub: 'Visa & Mastercard' },
                      ] as { id: PaymentMethod; label: string; sub: string }[]
                    ).map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setForm({ ...form, paymentMethod: option.id })}
                        className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                          form.paymentMethod === option.id
                            ? 'border-[#14453D] bg-[#FAF9F6] ring-1 ring-[#14453D]'
                            : 'border-[#E6E2D8] hover:border-[#18181B]/30'
                        }`}
                      >
                        <p className="text-sm font-medium text-[#18181B]">{option.label}</p>
                        <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">{option.sub}</p>
                      </button>
                    ))}
                  </div>

                  {form.paymentMethod === 'easypaisa' && (
                    <div className="mt-2 p-3.5 rounded-md bg-[#FAF9F6] border border-[#E6E2D8] space-y-2.5">
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        Send total amount via Easypaisa to{' '}
                        <span className="font-semibold text-[#18181B] tabular-nums">
                          {BRAND_INFO.easypaisaNumber}
                        </span>
                        . Enter your Transaction ID below (optional) or share the screenshot on
                        WhatsApp after placing your order.
                      </p>
                      <div>
                        <label className="block text-xs font-medium text-[#18181B] mb-1">
                          Easypaisa Transaction ID (Optional)
                        </label>
                        <input
                          type="text"
                          value={form.easypaisaTxnId ?? ''}
                          onChange={(e) => setForm({ ...form, easypaisaTxnId: e.target.value })}
                          placeholder="e.g. EP1234567890"
                          className="w-full px-3 py-2 text-sm bg-white border border-[#E6E2D8] rounded-md focus:outline-none focus:border-[#14453D]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E6E2D8] rounded-lg p-5 space-y-4">
                  <h3 className="font-editorial text-xl font-semibold text-[#18181B]">
                    Bag Summary
                  </h3>

                  <div className="divide-y divide-[#E6E2D8] max-h-56 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.cartItemId} className="py-2.5 flex items-center gap-3 text-sm">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-12 h-14 object-cover object-top rounded bg-[#F3F1EC] shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#18181B] truncate">{item.product.name}</p>
                          <p className="text-xs text-[#57534E]">
                            {item.stitching === 'stitched'
                              ? `Stitched (${item.size})`
                              : 'Unstitched'}{' '}
                            × {item.quantity} · {item.discountPercent}% off
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-[11px] text-[#57534E] line-through tabular-nums leading-none">
                            {formatPkr(item.originalUnitPricePkr * item.quantity)}
                          </p>
                          <p className="font-medium text-[#14453D] tabular-nums mt-0.5 leading-tight">
                            {formatPkr(item.unitPricePkr * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo Code */}
                  <div className="pt-2 border-t border-[#E6E2D8]">
                    <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                      Promo Code (Try <span className="font-semibold text-[#18181B]">ALMEERAH10</span>)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="ALMEERAH10"
                        className="flex-1 px-3 py-2 text-xs bg-[#FAF9F6] border border-[#E6E2D8] rounded-md uppercase focus:outline-none focus:border-[#14453D]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2 rounded-md border border-[#18181B]/20 text-xs font-medium text-[#18181B] hover:border-[#18181B]/50 cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p
                        className={`text-xs mt-1.5 ${
                          appliedPromo ? 'text-[#14453D]' : 'text-[#57534E]'
                        }`}
                      >
                        {promoFeedback}
                      </p>
                    )}
                  </div>

                  {/* Totals */}
                  <div className="pt-3 border-t border-[#E6E2D8] space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#57534E]">
                      <span>Subtotal (Before Discount)</span>
                      <span className="tabular-nums line-through">
                        {formatPkr(originalSubtotalPkr)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#14453D] font-medium">
                      <span>Product Discounts Saved</span>
                      <span className="tabular-nums">- {formatPkr(productSavingsPkr)}</span>
                    </div>
                    <div className="flex justify-between text-[#57534E]">
                      <span>Subtotal (After Discount)</span>
                      <span className="tabular-nums text-[#18181B]">{formatPkr(subtotalPkr)}</span>
                    </div>
                    {discountPkr > 0 && (
                      <div className="flex justify-between text-[#14453D]">
                        <span>Promo Discount (10%)</span>
                        <span className="tabular-nums">- {formatPkr(discountPkr)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#57534E]">
                      <span>Delivery</span>
                      <span className="tabular-nums text-[#18181B]">
                        {shippingPkr === 0 ? 'Free' : formatPkr(shippingPkr)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E6E2D8] text-base font-semibold text-[#18181B]">
                      <span>Total</span>
                      <span className="tabular-nums">{formatPkr(finalTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-md bg-[#128C7E] text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#0E6F64] transition-colors cursor-pointer"
                  >
                    <FaWhatsapp className="w-4 h-4 shrink-0" />
                    <span>Order via WhatsApp · {formatPkr(finalTotal)}</span>
                  </button>
                  <p className="text-[11px] text-[#57534E] text-center leading-snug">
                    Opens WhatsApp to {BRAND_INFO.whatsappDisplay} with your full form details and
                    selected items ready to send.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
