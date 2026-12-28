import { X } from 'lucide-react';
import type { AdminOrder as Order } from './order';

// Use order-time amounts even if catalogue prices have changed.
export default function OrderDetails({
  selectedOrder,
  close,
}: {
  selectedOrder: Order;
  close: () => void;
}) {
  return (
    <div className="flex items-center justify-center [overflow-wrap:anywhere]">
      <div className="bg-[#fcfbf7] rounded-3xl border border-[#d8c7a3] max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-amber-100 pb-3">
          <div>
            <span className="text-[11px] font-mono text-amber-800 font-bold">
              {selectedOrder.orderNumber}
            </span>
            <h3 className="font-serif text-xl font-extrabold text-stone-900">Order Details</h3>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg hover:bg-[#f7f2e8] text-stone-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 text-xs bg-[#f7f2e8]/60 p-4 rounded-2xl border border-[#d8c7a3]">
          <p className="font-bold text-stone-900">{selectedOrder.shippingAddress?.fullName}</p>
          <p className="text-stone-700">
            {[
              selectedOrder.shippingAddress?.addressLine1,
              selectedOrder.shippingAddress?.addressLine2,
              selectedOrder.shippingAddress?.landmark,
            ]
              .filter(Boolean)
              .join(', ')}
            , {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} -{' '}
            {selectedOrder.shippingAddress?.pincode}
          </p>
          <p className="text-stone-600">
            Phone: {selectedOrder.shippingAddress?.phone} • Email: {selectedOrder.shippingAddress?.email}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500">Items Ordered</p>
          <div className="divide-y divide-amber-100 border border-[#d8c7a3] rounded-xl overflow-hidden">
            {selectedOrder.items?.map((item, idx) => (
              <div key={idx} className="p-3 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-stone-900">{item.displayName}</p>
                  <p className="text-[11px] text-stone-500">
                    Qty: {item.quantity} • Size: {item.selectedSize}
                  </p>
                </div>
                <span className="font-bold text-stone-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-amber-100 flex items-center justify-between text-sm font-extrabold text-stone-900">
          <span>Order total ({selectedOrder.paymentMethod})</span>
          <span className="font-serif text-xl text-amber-900">₹{selectedOrder.total}</span>
        </div>
      </div>
    </div>
  );
}
