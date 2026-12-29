import AdminEmployeeGuard from "@/app/components/admin/AdminEmployeeGuard";
import AddBtsPage from "@/app/components/bts/Add-BTS/AddBTSPage";

export default function Page() {
  return (
    <AdminEmployeeGuard>
      <AddBtsPage />
    </AdminEmployeeGuard>
  );
}