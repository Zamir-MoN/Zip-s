"use client";

import React, { useEffect, useState } from "react";
import { MENU_ITEMS, MenuItem, TILE_BG } from "@/data/cafeData";
import { RollButton } from "./RollButton";

interface OrderDrawerProps {
  open: boolean;
  initialDish: MenuItem | null;
  onClose: () => void;
}

export function OrderDrawer({ open, initialDish, onClose }: OrderDrawerProps) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderSent, setOrderSent] = useState(false);

  useEffect(() => {
    if (open && initialDish) {
      setCart((prev) => ({
        ...prev,
        [initialDish.id]: (prev[initialDish.id] ?? 0) + 1,
      }));
      setOrderSent(false);
    }
  }, [open, initialDish]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateQty = (id: string, delta: number) => {
    setOrderSent(false);
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      const copy = { ...prev };
      if (nextQty <= 0) delete copy[id];
      else copy[id] = nextQty;
      return copy;
    });
  };

  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Zip's Pickup Order Menu"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu drawer"
        className="absolute inset-0 bg-[#0d3f87]/45 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-[460px] h-full bg-[#efe6d2] shadow-[-20px_0_50px_rgba(9,32,69,0.28)] flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#0d3f87]/15">
          <div>
            <h2 className="font-display text-[#0d3f87] uppercase text-[42px] leading-none">
              Order for pickup
            </h2>
            <p className="text-[13px] text-[#5f5d59] mt-1">
              Ready at the counter on Main Street in ~15 minutes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-full border border-[#0d3f87]/30 text-[#0d3f87] flex items-center justify-center hover:bg-[#0d3f87] hover:text-[#efe6d2] transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {MENU_ITEMS.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <div
                key={item.id}
                className="flex items-center gap-4 pb-4 border-b border-[#0d3f87]/10"
              >
                <div
                  className="w-16 h-16 shrink-0 mask-organic-tile flex items-center justify-center p-1"
                  style={{ backgroundColor: TILE_BG[item.tileColor] }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[#0d3f87] font-medium text-[15px] leading-tight truncate">
                      {item.name}
                    </p>
                    <span className="font-display text-[#0d3f87] text-[22px] leading-none">
                      ${item.price}
                    </span>
                  </div>
                  <p className="text-[#5f5d59] text-[12px] leading-snug mt-0.5 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {qty > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                        className="w-7 h-7 rounded-full border border-[#0d3f87]/35 text-[#0d3f87] text-[14px] flex items-center justify-center hover:bg-[#0d3f87] hover:text-[#efe6d2] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-[14px] font-medium text-[#0d3f87]">
                        {qty}
                      </span>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    aria-label={`Add ${item.name}`}
                    className="w-7 h-7 rounded-full bg-[#0d3f87] text-[#efe6d2] text-[14px] flex items-center justify-center hover:bg-[#144c9e] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-5 bg-[#e6dcc4] border-t border-[#0d3f87]/15">
          {orderSent ? (
            <div className="text-center space-y-2">
              <p className="font-display text-[#0d3f87] uppercase text-[32px] leading-none">
                Got it! Firing your order
              </p>
              <p className="text-[13px] text-[#5f5d59]">
                Pay at the counter when you swing by 214 Main Street.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCart({});
                  setOrderSent(false);
                  onClose();
                }}
                className="text-[13px] font-medium text-[#0d3f87] underline underline-offset-4 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#5f5d59]">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </p>
                <p className="font-display text-[#0d3f87] text-[36px] leading-none">
                  ${subtotal}
                </p>
              </div>
              <RollButton
                label="Place pickup order"
                onClick={() => {
                  if (totalItems > 0) setOrderSent(true);
                }}
                variant="cobalt"
                size="md"
                className={totalItems === 0 ? "opacity-45 pointer-events-none" : ""}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
