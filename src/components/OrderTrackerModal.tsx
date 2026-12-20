import { PackageCheck, Search, X } from 'lucide-react';
import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useStore } from '../context/StoreContext';
import {
  BRAND_INFO,
  buildOrderWhatsAppMessage,
  formatPkr,
  getDirectWhatsAppUrl,
} from '../data/catalog';
import { OrderRecord } from '../types/store';

export function OrderTrackerModal() {
  const { isOrderTrackerOpen, setIsOrderTrackerOpen, orders, findOrderById } = useStore();
  const [lookupId, setLookupId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<OrderRecord | null | undefined>(undefined);

  if (!isOrderTrackerOpen) return null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupId.trim()) return;
    const found = findOrderById(lookupId);
    setSearchedOrder(found ?? null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Track Order"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={() => setIsOrderTrackerOpen(false)}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full sm:max-w-2xl max-h-[90vh] bg-[#FAF9F6] border border-[#E6E2D8] rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden flex flex-col">
        <div className="px-5 py-4 bg-white border-b border-[#E6E2D8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-4 h-4 text-[#14453D]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              Order Status &amp; History
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOrderTrackerOpen(false)}
            aria-label="Close order tracker"
            className="w-10 h-10 -mr-2 flex items-center justify-center rounded-md text-[#18181B] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Lookup Input */}
          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter Order ID (e.g. ALM-2026-1042)"
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-[#E6E2D8] rounded-md uppercase focus:outline-none focus:border-[#14453D]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-[#14453D] text-white text-sm font-medium hover:bg-[#0E332D] cursor-pointer"
            >
              Track
            </button>
          </form>

          {searchedOrder === null && (
            <div className="p-4 bg-white border border-[#E6E2D8] rounded-md text-sm text-[#57534E]">
              No order found matching <span className="font-semibold text-[#18181B]">{lookupId}</span>.
            </div>
          )}

          {searchedOrder && (
            <div className="p-4 bg-white border border-[#14453D] rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#18181B]">Order #{searchedOrder.orderId}</p>
                <span className="text-xs font-medium text-[#14453D]">{searchedOrder.status}</span>
              </div>
              <p className="text-xs text-[#57534E]">
                Recipient: {searchedOrder.customer.fullName} · {searchedOrder.customer.city}
              </p>
              <p className="text-sm font-semibold text-[#18181B] tabular-nums">
                Total: {formatPkr(searchedOrder.totalPkr)}
                {searchedOrder.productSavingsPkr > 0 && (
                  <span className="ml-2 text-xs font-medium text-[#14453D]">
                    (Saved {formatPkr(searchedOrder.productSavingsPkr)})
                  </span>
                )}
              </p>
              <a
                href={getDirectWhatsAppUrl(buildOrderWhatsAppMessage(searchedOrder))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14453D] hover:underline underline-offset-4"
              >
                <FaWhatsapp className="w-4 h-4 shrink-0" />
                <span>Send Order on WhatsApp ({BRAND_INFO.whatsappDisplay})</span>
              </a>
            </div>
          )}

          {/* Recent Saved Orders */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-3">
              Your Recent Orders ({orders.length})
            </p>
            {orders.length === 0 ? (
              <div className="p-8 bg-white border border-[#E6E2D8] rounded-lg text-center text-sm text-[#57534E]">
                You haven&apos;t placed an order in this browser yet. Complete checkout to track
                your shipment here.
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="p-4 bg-white border border-[#E6E2D8] rounded-lg space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#18181B]">
                        Order #{order.orderId}
                      </p>
                      <span className="text-xs font-medium text-[#14453D]">{order.status}</span>
                    </div>
                    <p className="text-xs text-[#57534E]">
                      {new Date(order.createdAt).toLocaleDateString('en-PK', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      · {order.customer.fullName} · {order.customer.city}
                    </p>
                    <div className="pt-2 border-t border-[#E6E2D8] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-[#57534E]">
                        {order.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                        {order.productSavingsPkr > 0 && (
                          <span className="text-[#14453D] ml-1.5">
                            · Saved {formatPkr(order.productSavingsPkr)}
                          </span>
                        )}
                      </span>
                      <div className="flex items-center gap-3">
                        <a
                          href={getDirectWhatsAppUrl(buildOrderWhatsAppMessage(order))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#14453D] hover:underline underline-offset-4"
                        >
                          <FaWhatsapp className="w-3.5 h-3.5 shrink-0" />
                          <span>WhatsApp</span>
                        </a>
                        <span className="font-semibold text-[#18181B] tabular-nums">
                          {formatPkr(order.totalPkr)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
