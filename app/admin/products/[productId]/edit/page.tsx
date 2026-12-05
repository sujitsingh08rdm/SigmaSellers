import EditProductPage from "@/components/admin/EditProductPage";
import ProductForm from "@/components/admin/ProductForm";

const EditProductRouter = () => {
  return (
    <div className="px-4 mt-8">
      <h2 className="text-2xl text-gray-700 font-bold">Edit Product</h2>
      <p className="text-sm text-muted-foreground font-semibold text-gray-500">
        Update your product information
      </p>
      <EditProductPage />
    </div>
  );
};

export default EditProductRouter;
