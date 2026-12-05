"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import httpRequest from "@/lib/http-request/axios-http-request";
import ProductForm, { ExistingProduct } from "./ProductForm";
import ProductNotFound from "../shared/ProductNotFound";
import FullScreenLoader from "../shared/FullScreenLoader";

export default function EditProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<ExistingProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        const { data } = await httpRequest.get(`/product/${productId}`);
        if (data.success) {
          setProduct(data.product);
        } else {
          setError(data.message || "Failed to load product");
        }
      } catch (err: any) {
        setError(err?.response?.data?.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) return <FullScreenLoader size="medium" />;
  if (error) return <p className="mt-4 text-red-600">{error}</p>;
  if (!product) return <ProductNotFound />;

  // key forces a fresh form if the URL id changes
  return <ProductForm key={product._id} product={product} />;
}
