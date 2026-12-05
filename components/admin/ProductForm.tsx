"use client";

import {
  ChangeEvent,
  SyntheticEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { catchError } from "next/error";
import { toast } from "react-toastify";
import FormField from "../shared/FormField";
import Button from "../shared/Button";
import httpRequest from "@/lib/http-request/axios-http-request";

const CATEGORIES = ["cloths", "electronics", "groceries", "household"];
const SLOTS = 4;
const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL; // where your server serves uploads

export type ExistingProduct = {
  _id: string;
  name: string;
  description: string;
  price: number;
  discount?: number;
  category?: string;
  stocks: number;
  images: string[];
};

type Props = { product?: ExistingProduct };

const ProductForm = ({ product }: Props) => {
  const router = useRouter();
  const isEdit = !!product;

  const [productData, setProductData] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    price: product ? String(product.price) : "",
    discount: product?.discount != null ? String(product.discount) : "",
    category: product?.category ?? "",
    stocks: product ? String(product.stocks) : "",
  });

  // existing (already uploaded) images by slot. null = empty or replaced/removed
  const [existingImages, setExistingImages] = useState<(string | null)[]>(
    Array.from({ length: SLOTS }, (_, i) => product?.images?.[i] ?? null),
  );
  // newly picked files by slot
  const [newImages, setNewImages] = useState<(File | null)[]>(
    Array(SLOTS).fill(null),
  );

  // object URLs created once per change, and revoked on cleanup
  const previews = useMemo(
    () => newImages.map((f) => (f ? URL.createObjectURL(f) : null)),
    [newImages],
  );
  useEffect(() => {
    return () => previews.forEach((url) => url && URL.revokeObjectURL(url));
  }, [previews]);

  const handleFormChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setProductData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setNewImages((prev) => prev.map((f, i) => (i === index ? file : f)));
    // this slot is being replaced, so don't keep the old image
    setExistingImages((prev) =>
      prev.map((img, i) => (i === index ? null : img)),
    );
  };

  const handleRemoveImage = (index: number) => {
    setNewImages((prev) => prev.map((f, i) => (i === index ? null : f)));
    setExistingImages((prev) =>
      prev.map((img, i) => (i === index ? null : img)),
    );
  };

  const getPreview = (index: number) => {
    if (previews[index]) return previews[index]!;
    if (existingImages[index]) return `${IMAGE_BASE}/${existingImages[index]}`;
    return "/uploadArea.png";
  };

  const hasImage = (index: number) =>
    !!newImages[index] || !!existingImages[index];

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!Array.from({ length: SLOTS }).some((_, i) => hasImage(i))) {
      toast.error("Add at least one product image");
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(productData).forEach(([key, value]) =>
        formData.append(key, value),
      );

      // append new files; remember which slot each one belongs to
      const newImageSlots: number[] = [];
      newImages.forEach((file, i) => {
        if (file) {
          formData.append("images", file);
          newImageSlots.push(i); // same order as the files appended
        }
      });

      if (isEdit) {
        formData.append("existingImages", JSON.stringify(existingImages));
        formData.append("newImageSlots", JSON.stringify(newImageSlots));
      }

      // no manual Content-Type: axios sets multipart with the right boundary
      const { data } = isEdit
        ? await httpRequest.put(`/product/${product!._id}`, formData)
        : await httpRequest.post("/product/create", formData);

      if (data.success) {
        toast.success(
          isEdit
            ? "Product Updated Successfully"
            : "Product Added Successfully",
        );
        if (isEdit) router.push("/admin/products"); // change to your list route
        setProductData({
          name: "",
          description: "",
          price: "",
          discount: "",
          category: "",
          stocks: "",
        });
        setExistingImages([]);
        setNewImages([]);
      } else {
        toast.error(data.message);
      }
    } catch (error: any) {
      console.log(error.message);
      catchError(error);
    }
  };

  return (
    <div className="mt-4 w-120">
      <form
        onSubmit={handleSubmit}
        className="border border-indigo-100 p-4 rounded-xl shadow-lg"
      >
        <FormField
          label="Name"
          name="name"
          type="text"
          placeholder="Denim Shirt"
          value={productData.name}
          onChange={handleFormChange}
        />
        <FormField
          label="Description"
          name="description"
          type="text"
          placeholder="A timeless staple with a structured look."
          value={productData.description}
          onChange={handleFormChange}
        />

        <div className="flex flex-row gap-4">
          <div className="flex-1">
            <FormField
              label="Price"
              type="number"
              name="price"
              placeholder="3699"
              value={productData.price}
              onChange={handleFormChange}
            />
          </div>
          <div className="flex-1">
            <FormField
              label="Discount"
              type="number"
              name="discount"
              placeholder="30"
              value={productData.discount}
              onChange={handleFormChange}
            />
          </div>
        </div>

        <div className="flex flex-row gap-4">
          <div className="flex-1">
            <label className="mb-2 mt-2 block text-sm font-semibold text-zinc-700">
              Category
            </label>
            <select
              value={productData.category}
              className="w-full bg-inherit text-gray-700 rounded-lg border border-zinc-300 md:px-4 md:py-2 px-2 py-1 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 capitalize"
              onChange={handleFormChange}
              name="category"
            >
              <option value="" disabled>
                Select a category
              </option>
              {CATEGORIES.map((category) => (
                <option className="capitalize" key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <FormField
              label="Stocks"
              type="number"
              name="stocks"
              placeholder="1"
              value={productData.stocks}
              onChange={handleFormChange}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label className="mb-2 mt-2 block text-sm font-semibold text-zinc-700">
            Product Images
          </label>
          <div className="flex gap-4 items-center justify-between px-2">
            {Array.from({ length: SLOTS }).map((_, index) => (
              <div key={index} className="relative">
                <label htmlFor={`image${index}`}>
                  <input
                    id={`image${index}`}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, index)}
                  />
                  <Image
                    src={getPreview(index)}
                    unoptimized // needed for blob: URLs and non-whitelisted hosts
                    width={100}
                    height={100}
                    alt={`product-image-${index}`}
                    className="max-w-24 rounded-md cursor-pointer opacity-90 hover:opacity-100"
                  />
                </label>
                {hasImage(index) && (
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-red-500 text-white text-xs leading-5 text-center cursor-pointer"
                    aria-label={`Remove image ${index + 1}`}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <Button>{isEdit ? "Update Product" : "Add Product"}</Button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
