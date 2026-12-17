import AddAudioPage from "@/app/components/audios/Add-Audio/AddAudioPage";
import AdminEmployeeGuard from "@/app/components/admin/AdminEmployeeGuard";

export default function Page() {
  return (
    <AdminEmployeeGuard>
      <AddAudioPage />
    </AdminEmployeeGuard>
  );
}