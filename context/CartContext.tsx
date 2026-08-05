"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  addCartLines,
  createCart,
  getCart,
  isShopifyConfigured,
  removeCartLine,
  updateCartLine,
} from "@/lib/shopify";
import type { ShopifyCart, ShopifyProduct } from "@/lib/types";

const CART_ID_KEY = "nestwarm_cart_id";

interface CartContextValue {
  cart: ShopifyCart | null;
  isOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    variantId: string,
    quantity: number,
    product: ShopifyProduct
  ) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  totalQuantity: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

/** Builds a local, non-persisted mock cart so the UI is fully demoable
 *  without a connected Shopify store. */
function buildMockCart(
  existing: ShopifyCart | null,
  product: ShopifyProduct,
  variantId: string,
  quantity: number
): ShopifyCart {
  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const lines = existing ? [...existing.lines] : [];
  const idx = lines.findIndex((l) => l.merchandise.id === variantId);

  if (idx >= 0) {
    lines[idx] = {
      ...lines[idx],
      quantity: lines[idx].quantity + quantity,
      cost: {
        totalAmount: {
          amount: (
            parseFloat(variant.price.amount) *
            (lines[idx].quantity + quantity)
          ).toFixed(2),
          currencyCode: variant.price.currencyCode,
        },
      },
    };
  } else {
    lines.push({
      id: `mock-line-${variantId}`,
      quantity,
      merchandise: {
        id: variant.id,
        title: variant.title,
        product: {
          title: product.title,
          handle: product.handle,
          featuredImage: product.featuredImage,
        },
        price: variant.price,
        compareAtPrice: variant.compareAtPrice,
      },
      cost: {
        totalAmount: {
          amount: (parseFloat(variant.price.amount) * quantity).toFixed(2),
          currencyCode: variant.price.currencyCode,
        },
      },
    });
  }

  const totalQuantity = lines.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = lines.reduce(
    (sum, l) => sum + parseFloat(l.cost.totalAmount.amount),
    0
  );

  return {
    id: "mock-cart",
    checkoutUrl: "#",
    totalQuantity,
    lines,
    cost: {
      subtotalAmount: { amount: subtotal.toFixed(2), currencyCode: "USD" },
      totalAmount: { amount: subtotal.toFixed(2), currencyCode: "USD" },
    },
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isShopifyConfigured) return;
    const cartId =
      typeof window !== "undefined"
        ? window.localStorage.getItem(CART_ID_KEY)
        : null;
    if (!cartId) return;
    getCart(cartId)
      .then((c) => c && setCart(c))
      .catch(() => {
        window.localStorage.removeItem(CART_ID_KEY);
      });
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    async (variantId: string, quantity: number, product: ShopifyProduct) => {
      setIsLoading(true);
      try {
        if (isShopifyConfigured) {
          let next: ShopifyCart | null;
          if (cart?.id) {
            next = await addCartLines(cart.id, variantId, quantity);
          } else {
            next = await createCart(variantId, quantity);
            if (next && typeof window !== "undefined") {
              window.localStorage.setItem(CART_ID_KEY, next.id);
            }
          }
          if (next) setCart(next);
        } else {
          setCart((prev) => buildMockCart(prev, product, variantId, quantity));
        }
        setIsOpen(true);
      } finally {
        setIsLoading(false);
      }
    },
    [cart?.id]
  );

  const updateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (isShopifyConfigured && cart?.id) {
        setIsLoading(true);
        try {
          if (quantity <= 0) {
            const next = await removeCartLine(cart.id, lineId);
            if (next) setCart(next);
          } else {
            const next = await updateCartLine(cart.id, lineId, quantity);
            if (next) setCart(next);
          }
        } finally {
          setIsLoading(false);
        }
      } else {
        setCart((prev) => {
          if (!prev) return prev;
          const lines =
            quantity <= 0
              ? prev.lines.filter((l) => l.id !== lineId)
              : prev.lines.map((l) =>
                  l.id === lineId
                    ? {
                        ...l,
                        quantity,
                        cost: {
                          totalAmount: {
                            amount: (
                              parseFloat(l.merchandise.price.amount) *
                              quantity
                            ).toFixed(2),
                            currencyCode: l.merchandise.price.currencyCode,
                          },
                        },
                      }
                    : l
                );
          const totalQuantity = lines.reduce((s, l) => s + l.quantity, 0);
          const subtotal = lines.reduce(
            (s, l) => s + parseFloat(l.cost.totalAmount.amount),
            0
          );
          return {
            ...prev,
            lines,
            totalQuantity,
            cost: {
              subtotalAmount: {
                amount: subtotal.toFixed(2),
                currencyCode: "USD",
              },
              totalAmount: { amount: subtotal.toFixed(2), currencyCode: "USD" },
            },
          };
        });
      }
    },
    [cart?.id]
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      await updateQuantity(lineId, 0);
    },
    [updateQuantity]
  );

  const totalQuantity = cart?.totalQuantity ?? 0;

  const value = useMemo(
    () => ({
      cart,
      isOpen,
      isLoading,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      totalQuantity,
    }),
    [
      cart,
      isOpen,
      isLoading,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      totalQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
