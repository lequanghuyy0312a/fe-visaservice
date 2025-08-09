import { ArrivalDepartureCMS } from '@/components/admin/airport-services/airport-services-cms'

export default function AdminNationalPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
 

          <div className="flex h-[calc(100vh-73px)]">
        <main className="flex-1 overflow-y-auto p-6">
      <ArrivalDepartureCMS />

        </main>
         </div>
    </div>
  );
}
