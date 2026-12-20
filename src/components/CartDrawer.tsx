import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO, formatPkr } from '../data/catalog';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateQuantity,
    removeFromCart,
    itemCount,
    originalSubtotalPkr,
    productSavingsPkr,
    subtotalPkr,
    shippingPkr,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    BRAND_INFO.freeShippingThresholdPkr - subtotalPkr
  );
  const progressPercent = Math.min(
    100,
    Math.round((subtotalPkr / BRAND_INFO.freeShippingThresholdPkr) * 100)
  );

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF9F6] border-l border-[#E6E2D8] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E6E2D8] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#14453D]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              Shopping Bag <span className="text-base font-sans font-normal text-[#57534E] tabular-nums">({itemCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center rounded-md text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="px-5 py-3 bg-[#F3F1EC] border-b border-[#E6E2D8]">
            <p className="text-xs text-[#18181B]">
              {remainingForFreeShipping === 0
                ? 'Complimentary nationwide delivery unlocked.'
                : `Add ${formatPkr(remainingForFreeShipping)} more for free nationwide delivery.`}
            </p>
            <div className="mt-2 h-1.5 w-full bg-[#E6E2D8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#14453D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#57534E]/50 mb-3" />
              <p className="font-editorial text-2xl font-semibold text-[#18181B]">
                Your bag is empty
              </p>
              <p className="mt-1.5 text-sm text-[#57534E] max-w-xs">
                Explore the Soilee 3-Piece Embroidered or 2-Piece Vol-02 collections to add suites to
                your bag.
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 px-5 py-2.5 rounded-md bg-[#14453D] text-white text-sm font-medium hover:bg-[#0E332D] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartItemId}
                className="flex gap-3.5 p-3.5 bg-white border border-[#E6E2D8] rounded-lg"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover object-top rounded bg-[#F3F1EC] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#18181B] leading-snug truncate">
                        {item.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1 text-[#57534E] hover:text-red-700 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      {item.stitching === 'stitched'
                        ? `Custom Stitched · Size ${item.size}`
                        : 'Unstitched'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#E6E2D8] rounded">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] text-[#57534E] line-through tabular-nums leading-none">
                        {formatPkr(item.originalUnitPricePkr * item.quantity)}
                      </p>
                      <p className="text-sm font-semibold text-[#14453D] tabular-nums mt-0.5 leading-tight">
                        {formatPkr(item.unitPricePkr * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E6E2D8] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#57534E]">
                <span>Subtotal (Before Discount)</span>
                <span className="tabular-nums line-through">{formatPkr(originalSubtotalPkr)}</span>
              </div>
              <div className="flex justify-between text-[#14453D] font-medium">
                <span>Product Discount Savings</span>
                <span className="tabular-nums">- {formatPkr(productSavingsPkr)}</span>
              </div>
              <div className="flex justify-between text-[#57534E]">
                <span>Subtotal (After Discount)</span>
                <span className="tabular-nums text-[#18181B]">{formatPkr(subtotalPkr)}</span>
              </div>
              <div className="flex justify-between text-[#57534E]">
                <span>Nationwide Delivery</span>
                <span className="tabular-nums text-[#18181B]">
                  {shippingPkr === 0 ? 'Free' : formatPkr(shippingPkr)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6E2D8] text-base font-semibold text-[#18181B]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatPkr(subtotalPkr + shippingPkr)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-12 px-5 rounded-md bg-[#14453D] text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#0E332D] transition-colors cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
