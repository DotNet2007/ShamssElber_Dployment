import AdminGuard from "@/app/components/admin/AdminGuard";

export default function AdminLayout({ children } : { children: React.ReactNode; }) {
  return (
    <AdminGuard>
      {children}
    </AdminGuard>
  );
}