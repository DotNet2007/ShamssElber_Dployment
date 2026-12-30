import AdminEmployeeGuard from "@/app/components/admin/AdminEmployeeGuard";
import EditBtsPage from "@/app/components/bts/Edit-BTS/page";

export default function Page() {
  return (
    <AdminEmployeeGuard>
      <EditBtsPage />
    </AdminEmployeeGuard>
  );
}