"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Bot, Send, LoaderCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";

import httpRequest from "@/lib/http-request/axios-http-request";
import { catchError } from "@/lib/catch-error";

import { cn } from "@/lib/utils";

import Button from "../shared/Button";
import { useRouter } from "next/navigation";

const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

interface Product {
  _id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  discount: number;
  category: string;
  stocks: number;
  threshold: number;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  products?: Product[];
}

const UserAiChat = () => {
  const [input, setInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm your shopping assistant. Tell me what you're looking for, and I'll find matching products for you.",
    },
  ]);

  // Search products using AI
  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = input.trim();

    if (!query || isSearching) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: query,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsSearching(true);

    try {
      const { data } = await httpRequest.get("/product/ai-search", {
        params: {
          keyword: query,
        },
      });

      if (!data.success) {
        throw new Error(data.message || "Unable to search products");
      }

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          data.result || data.message || "Here are the products I found.",
        products: data.products ?? [],
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      catchError(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Sorry, I couldn't find products right now. Please try again.",
        },
      ]);
    } finally {
      setIsSearching(false);
    }
  };

  const getDiscountedPrice = (product: Product) => {
    return product.price - (product.price * product.discount) / 100;
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Hi! I'm your shopping assistant. What are you looking for today?",
      },
    ]);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50">
      <div className="mx-auto flex h-[calc(100vh-80px)] max-w-6xl flex-col">
        {/* Header */}
        <header className="flex items-center justify-between border-b bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <Bot size={28} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800">
                AI Shopping Assistant
              </h1>
              <p className="text-sm text-gray-500">
                Find products using natural language
              </p>
            </div>
          </div>

          <button
            onClick={clearChat}
            className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-indigo-50"
          >
            New Chat
          </button>
        </header>

        {/* Chat Messages */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-10">
          <div className="mx-auto max-w-4xl space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                {message.role === "assistant" && (
                  <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-100 p-2 text-indigo-600">
                    <Bot size={20} />
                  </div>
                )}

                <div className="max-w-[90%] md:max-w-[85%]">
                  {/* Message */}
                  <div className="text-gray-700 prose prose-sm max-w-none break-words dark:prose-invert">
                    <ReactMarkdown
                      components={{
                        a: ({ ...props }) => (
                          <a
                            {...props}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          />
                        ),
                        ul: ({ ...props }) => (
                          <ul {...props} className="my-2 list-disc pl-5" />
                        ),
                        ol: ({ ...props }) => (
                          <ol {...props} className="my-2 list-decimal pl-5" />
                        ),
                        p: ({ ...props }) => (
                          <p {...props} className="mb-2 last:mb-0" />
                        ),
                        h2: ({ ...props }) => (
                          <h2
                            {...props}
                            className="mb-2 mt-3 text-base font-semibold"
                          />
                        ),
                        h3: ({ ...props }) => (
                          <h3
                            {...props}
                            className="mb-2 mt-3 text-sm font-semibold"
                          />
                        ),
                        strong: ({ ...props }) => (
                          <strong {...props} className="font-semibold" />
                        ),
                        code: ({ ...props }) => (
                          <code
                            {...props}
                            className="rounded bg-gray-200 px-1 py-0.5 text-xs dark:bg-gray-700"
                          />
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>

                  {/* Products */}
                  {message.products && message.products.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {message.products.map((product) => {
                        console.log(product);

                        const discountedPrice = getDiscountedPrice(product);

                        return (
                          <div
                            key={product._id}
                            className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
                          >
                            <button type="button" className="w-full text-left">
                              <div className="relative h-48 bg-gray-100">
                                {product.images?.[0] && (
                                  <Image
                                    src={`${IMAGE_BASE}/${product.images[0]}`}
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 400px"
                                    className="object-cover"
                                  />
                                )}

                                {product.discount > 0 && (
                                  <span className="absolute left-3 top-3 rounded-md bg-green-600 px-2 py-1 text-xs font-bold text-white">
                                    {product.discount}% OFF
                                  </span>
                                )}
                              </div>

                              <div className="p-4">
                                <h3 className="font-semibold text-gray-800">
                                  {product.name}
                                </h3>

                                <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                                  {product.description}
                                </p>

                                <div className="mt-3 flex items-center gap-2">
                                  <span className="text-lg font-bold text-indigo-700">
                                    ₹{discountedPrice.toFixed(2)}
                                  </span>

                                  {product.discount > 0 && (
                                    <span className="text-sm text-gray-400 line-through">
                                      ₹{product.price}
                                    </span>
                                  )}
                                </div>

                                <p
                                  className={cn(
                                    "mt-2 text-xs font-medium",
                                    product.stocks === 0
                                      ? "text-red-600"
                                      : product.stocks < product.threshold
                                        ? "text-orange-600"
                                        : "text-green-600",
                                  )}
                                >
                                  {product.stocks === 0
                                    ? "Out of Stock"
                                    : `${product.stocks} available`}
                                </p>
                              </div>
                            </button>

                            <div className="px-4 pb-4">
                              <Button
                                onClick={() => {
                                  router.replace(
                                    `/app/products/${product._id}`,
                                  );
                                }}
                                className="w-full"
                              >
                                More Details
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {message.role === "assistant" &&
                    message.products?.length === 0 && (
                      <p className="mt-3 text-sm text-gray-500">
                        No matching products found. Try another search.
                      </p>
                    )}
                </div>
              </div>
            ))}

            {/* Loading */}
            {isSearching && (
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-indigo-100 p-2 text-indigo-600">
                  <Bot size={20} />
                </div>

                <div className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm text-gray-600">
                  <LoaderCircle size={17} className="animate-spin" />
                  Searching your products...
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Search Input */}
        <footer className="border-t bg-white px-4 py-5 md:px-10">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-4xl items-center gap-3 rounded-2xl border bg-gray-50 p-2 focus-within:border-indigo-400"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something like 'mujhe pant chahiye'..."
              disabled={isSearching}
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-700 outline-none"
            />

            <button
              type="submit"
              disabled={!input.trim() || isSearching}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {isSearching ? (
                <LoaderCircle size={20} className="animate-spin" />
              ) : (
                <Send size={20} />
              )}
            </button>
          </form>

          <p className="mt-2 text-center text-xs text-gray-400">
            AI Shopping Assistant · Find products faster
          </p>
        </footer>
      </div>
    </div>
  );
};

export default UserAiChat;
