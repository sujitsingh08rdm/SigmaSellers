import AdminLayout from "@/components/admin/AdminLayout";
import { ChildrenInterface } from "@/interface/children-interface";

const AdminLayoutRouter = ({ children }: ChildrenInterface) => {
  return <AdminLayout>{children}</AdminLayout>;
};

export default AdminLayoutRouter;
