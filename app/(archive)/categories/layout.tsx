import AdminGuard from "@/app/components/admin/AdminGuard";

export default function CategoriesLayout({ children } : { children: React.ReactNode; }) {
  return (
    <AdminGuard>
      {children}
    </AdminGuard>
  );
}