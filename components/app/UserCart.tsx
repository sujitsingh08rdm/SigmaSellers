"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useSWR, { useSWRConfig } from "swr";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "react-toastify";

import { IMAGE_BASE } from "./UserProducts";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import httpRequest from "@/lib/http-request/axios-http-request";
import { catchError } from "@/lib/catch-error";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";
import Button from "../shared/Button";
import { CART_COUNT_KEY, CART_KEY } from "@/lib/constants";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface ModifiedRazorpayInterface extends RazorpayOrderOptions {
  notes: any;
}

interface CartProduct {
  _id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  discount: number;
  stocks: number;
}

interface CartItem {
  _id: string;
  product: CartProduct;
  quantity: number;
}

interface CartResponse {
  success: boolean;
  cartQuantity: CartItem[];
}

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

const UserCart = () => {
  const { mutate } = useSWRConfig();
  const { Razorpay } = useRazorpay();
  const { user } = useSelector((state: RootState) => state.auth);
  const { data, isLoading, error } = useSWR<CartResponse>(CART_KEY, Fetcher);

  const [updatingCartId, setUpdatingCartId] = useState<string | null>(null);
  const [removingCartId, setRemovingCartId] = useState<string | null>(null);
  const [isPaymentFailed, setIsPaymentFailed] = useState(false);
  const router = useRouter();

  const cartItems = data?.cartQuantity ?? [];

  // calculate price after discount
  const getDiscountedPrice = (product: CartProduct) => {
    return product.price - (product.price * product.discount) / 100;
  };

  // original subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  // total discount
  const totalDiscount = cartItems.reduce(
    (total, item) =>
      total +
      (item.product.price - getDiscountedPrice(item.product)) * item.quantity,
    0,
  );

  const total = subtotal - totalDiscount;

  // refresh cart and navbar count
  const refreshCart = async () => {
    await Promise.all([mutate(CART_KEY), mutate(CART_COUNT_KEY)]);
  };

  // update quantity
  const handleUpdateQuantity = async (cartId: string, quantity: number) => {
    if (quantity < 1) return;

    try {
      setUpdatingCartId(cartId);

      const { data } = await httpRequest.put(`/cart/update/${cartId}`, {
        quantity,
      });

      if (data.success) {
        await refreshCart();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      catchError(error);
    } finally {
      setUpdatingCartId(null);
    }
  };

  // remove item
  const handleRemoveItem = async (cartId: string) => {
    try {
      setRemovingCartId(cartId);

      const { data } = await httpRequest.delete(`/cart/${cartId}`);

      if (data.success) {
        toast.success(data.message);
        await refreshCart();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      catchError(error);
    } finally {
      setRemovingCartId(null);
    }
  };

  const handlePayment = async (cartData: any) => {
    const getOrderPayload = () => {
      const products = [];
      const prices = [];
      const discounts = [];
      const quantities = [];
      const stocks = [];

      const isArr = Array.isArray(cartData);

      if (!isArr) {
        return {
          products: [cartData.product._id],
          prices: [cartData.product.price],
          discounts: [cartData.product.discount],
          quantities: [1],
          stocks: [1],
        };
      }

      for (let item of cartData) {
        products.push(item.product._id);
        prices.push(item.product.price);
        discounts.push(item.product.discount);
        quantities.push(item.quantity);
        stocks.push(item.product.stocks);
      }

      return {
        products,
        prices,
        discounts,
        quantities,
        stocks,
      };
    };

    try {
      const { data } = await httpRequest.post(
        `/payment/razorpay/order/create`,
        {
          amount: total,
        },
      );

      const options: ModifiedRazorpayInterface = {
        name: "SigmaSellers",
        description: "Bulk Order",
        amount: data.order.amount,
        order_id: data.id,
        currency: "INR",
        notes: {
          name: user?.name as string,
          user: user?.id,
          orders: JSON.stringify(getOrderPayload()),
        },
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        handler: () => router.replace("/app/orders"),
      };
      const rzp = new Razorpay(options);
      rzp.open();

      rzp.on("payment.failed", () => {
        console.log("failed");
        setIsPaymentFailed(true);
      });
    } catch (error) {
      if (error instanceof Error) {
        console.log(error);
      }
    }
  };

  if (isLoading) return <FullScreenLoader />;

  if (error) {
    return (
      <NoDataFound title="Something went Wrong" description={error.message} />
    );
  }

  if (!cartItems.length) {
    return (
      <div className="mt-8 px-4 relative">
        <div className="min-h-[60vh] flex flex-col items-center justify-center bg-indigo-100 rounded-xl gap-4">
          <ShoppingBag size={64} className="text-indigo-400" />

          <h2 className="text-2xl font-bold text-gray-700">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link href="/app/products">
            <Button className="px-6">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  console.log(user);

  return (
    <div className="mt-8 px-4 text-gray-700">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
        <span className="text-lg font-medium text-gray-500 ml-2">
          ({cartItems.length} items)
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Cart Products */}
        <div className="lg:col-span-3 space-y-4">
          {cartItems.map((item) => {
            const product = item.product;
            const discountedPrice = getDiscountedPrice(product);

            const isUpdating = updatingCartId === item._id;
            const isRemoving = removingCartId === item._id;

            return (
              <div
                key={item._id}
                className="bg-indigo-200 rounded-xl border-2 border-indigo-100 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Product information */}
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative w-28 h-28 md:w-36 md:h-36 shrink-0 overflow-hidden rounded-xl bg-white">
                    {product.images?.[0] && (
                      <Image
                        src={`${IMAGE_BASE}/${product.images[0]}`}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 112px, 144px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  <div className="space-y-2 min-w-0">
                    <h2
                      className="text-lg md:text-xl font-semibold text-gray-700 line-clamp-1"
                      title={product.name}
                    >
                      {product.name}
                    </h2>

                    <p className="text-sm text-gray-500 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg font-bold text-gray-800">
                        {formatPrice(discountedPrice)}
                      </span>

                      {product.discount > 0 && (
                        <>
                          <span className="text-sm text-gray-500 line-through">
                            {formatPrice(product.price)}
                          </span>

                          <span className="text-xs font-semibold text-green-700">
                            {product.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>

                    {product.stocks === 0 && (
                      <p className="text-sm text-red-600 font-semibold">
                        Out of Stock
                      </p>
                    )}
                  </div>
                </div>

                {/* Quantity and remove */}
                <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                  <div className="flex items-center gap-3 border border-indigo-400 rounded-lg p-1 bg-indigo-100">
                    <button
                      type="button"
                      disabled={item.quantity <= 1 || isUpdating || isRemoving}
                      onClick={() =>
                        handleUpdateQuantity(item._id, item.quantity - 1)
                      }
                      className="p-2 rounded-md hover:bg-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="font-semibold min-w-5 text-center">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      disabled={
                        item.quantity >= product.stocks ||
                        isUpdating ||
                        isRemoving
                      }
                      onClick={() =>
                        handleUpdateQuantity(item._id, item.quantity + 1)
                      }
                      className="p-2 rounded-md hover:bg-indigo-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={isRemoving || isUpdating}
                    onClick={() => handleRemoveItem(item._id)}
                    className="flex items-center gap-1 text-red-600 hover:text-red-800 font-semibold text-sm cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 size={17} />
                    {isRemoving ? "Removing..." : "Remove"}
                  </button>
                </div>

                {/* Item total */}
                <div className="md:hidden text-right font-semibold text-gray-700">
                  Item Total: {formatPrice(discountedPrice * item.quantity)}
                </div>

                <div className="hidden md:block text-right min-w-24">
                  <p className="text-xs text-gray-500">Item Total</p>
                  <p className="font-bold text-gray-800">
                    {formatPrice(discountedPrice * item.quantity)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-indigo-200 border-2 border-indigo-100 rounded-xl p-5 sticky top-4">
            <h2 className="text-xl font-bold text-gray-800 border-b border-indigo-300 pb-4">
              Order Summary
            </h2>

            <div className="space-y-4 mt-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Items</span>
                <span className="font-semibold">{cartItems.length}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Discount</span>
                <span className="font-semibold text-green-700">
                  -{formatPrice(totalDiscount)}
                </span>
              </div>

              <div className="border-t border-indigo-300 pt-4 flex justify-between">
                <span className="font-bold text-gray-800">Total</span>
                <span className="text-xl font-bold text-indigo-800">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            {/* <Button
              className={cn(
                "w-full mt-6",
                user?.contactNo === "" && "cursor-not-allowed",
              )}
              onClick={() => handlePayment(data?.cartQuantity)}
              disabled={user?.contactNo === ""}
            >
              Pay Now
            </Button> */}

            <div className="relative group w-full mt-6">
              {!user?.contactNo && (
                <span
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2
      whitespace-nowrap rounded-md bg-gray-800 px-3 py-2 text-xs
      text-white opacity-0 invisible group-hover:opacity-100
      group-hover:visible transition-all z-50"
                >
                  Please add address before proceeding.
                </span>
              )}

              <Button
                className={cn(
                  "w-full",
                  !user?.contactNo && "cursor-not-allowed opacity-60",
                )}
                onClick={() => handlePayment(data?.cartQuantity)}
                disabled={!user?.contactNo}
              >
                Pay Now
              </Button>
            </div>
            <Link
              href="/app/products"
              className="block text-center text-sm text-indigo-700 hover:text-indigo-900 font-semibold mt-4"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
      {isPaymentFailed && (
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
          <div className="w-150 bg-indigo-100 p-8 rounded-lg shadow-lg">
            <h2 className="p-2 text-2xl font-bold">
              Payment Failed, Please try after sometime...
            </h2>
            <div className="flex flex-col items-center justify-center gap-2">
              <Link href="/app/cart">
                <Button onClick={() => setIsPaymentFailed(false)}>
                  Re-Try Payment
                </Button>
              </Link>
              <div>
                <Button
                  onClick={() => setIsPaymentFailed(false)}
                  className="bg-gray-400 hover:bg-gray-500"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCart;
