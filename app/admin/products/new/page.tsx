import ProductForm from "@/components/admin/ProductForm";

const AddProductRouter = () => {
  return (
    <div className="px-4 mt-8">
      <h2 className="text-2xl font-bold text-gray-700">Edit Product</h2>
      <p className="text-sm text-muted-foreground font-semibold text-gray-500">
        Update your product information
      </p>
      <ProductForm />
    </div>
  );
};

export default AddProductRouter;
