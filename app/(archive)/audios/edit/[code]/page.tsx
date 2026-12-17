import AdminEmployeeGuard from "@/app/components/admin/AdminEmployeeGuard";
import EditAudioPage from "@/app/components/audios/Edit-Audio/EditAudioPage";


export default function Page() {
  return (
    <AdminEmployeeGuard>
      <EditAudioPage />
    </AdminEmployeeGuard> 
  )
}
