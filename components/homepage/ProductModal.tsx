import { useEffect, useState } from "react";
import Button from "../shared/Button";
import { useRouter } from "next/navigation";
import Card from "../shared/Card";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { IMAGE_BASE } from "../admin/AdminProducts";

const ProductModal = ({
  product,
  handleClose,
  cartItems,
  handleAddToCart,
}: any) => {
  const { user } = useSelector((state: RootState) => state.auth);

  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  console.log(cartItems);

  const cartItem = cartItems?.find(
    (item: any) =>
      String(item.product?._id ?? item.product) === String(product._id),
  );

  useEffect(() => {
    const onKeydown = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    document.addEventListener("keydown", onKeydown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeydown);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="transition-all duration-300 fixed inset-0 z-30 flex items-center justify-center bg-black/70 p-4"
      onClick={handleClose}
    >
      <div
        className="relative max-w-2xl w-full overflow-hidden z-40"
        onClick={(e) => e.stopPropagation()}
      >
        <Card
          key={product._id}
          className="bg-indigo-200 border-2 border-blue-100"
        >
          {/* image + description */}
          <div className="grid grid-cols-4 items-center gap-2">
            {/* All images */}
            <div className="col-span-1 space-y-2">
              {product.images.map((image: any, index: number) => (
                <button
                  key={index}
                  className={cn(
                    "w-full h-20 overflow-hidden rounded-xl",
                    `${selectedImage === index ? "ring-4 ring-indigo-400" : "opacity-80 hover:opacity-95"}`,
                  )}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={`${IMAGE_BASE}/${image}`}
                    alt={`image-${index}`}
                    width={480}
                    height={200}
                    className={cn("w-full h-auto object-cover")}
                    loading="eager"
                  />
                </button>
              ))}
            </div>
            <div className="col-span-3">
              {/* single image */}
              <div className="w-full h-80 overflow-hidden rounded-xl">
                <Image
                  src={`${IMAGE_BASE}/${product.images[selectedImage]}`}
                  alt="image"
                  width={480}
                  height={200}
                  className="w-full h-auto object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
          {/* product info */}
          <div className="text-black space-y-2">
            <div className="flex flex-row items-center justify-between gap-2 mt-4">
              <div className="space-y-2">
                <h2
                  className="line-clamp-1 text-xl text-gray-700 font-semibold"
                  title={product.name}
                >
                  {product.name}
                </h2>
                <p
                  className="text-sm line-clamp-3 text-gray-500"
                  title={product.description}
                >
                  {product.description}
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-gray-500">
                  Price:{" "}
                  <span className="font-semibold text-gray-700 text-sm">
                    ${product.price}
                  </span>
                </span>
                <span className="text-xs text-gray-500">
                  <span className="line-through">${product.price}</span>
                  (${product.discount}%Off)
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Button
              onClick={() => {
                !user
                  ? router.push("/auth/signup")
                  : user.role === "admin"
                    ? router.push(`/admin/products/${product._id}/edit`)
                    : cartItem
                      ? null
                      : handleAddToCart(product._id);
              }}
              className={cn(
                "mt-2",
                cartItem && "bg-rose-500 hover:bg-rose-600",
              )}
            >
              {!user
                ? "Get Started"
                : user.role === "admin"
                  ? "Edit Details"
                  : cartItem
                    ? "Added To Cart"
                    : "Add To Cart"}
            </Button>
            <Button
              className="bg-gray-500 hover:bg-gray-700"
              onClick={handleClose}
            >
              Cancel
            </Button>
          </div>
        </Card>
        <button
          onClick={handleClose}
          className="absolute text-white bg-indigo-500 top-0 right-0 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer active:scale-95 hover:ring-2 hover:ring-indigo-600"
        >
          X
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
