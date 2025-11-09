import NotificationLog from '@/lib/db/models/NotificationLog';
import Quote from '@/lib/db/models/Quote';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDateTime } from '@/lib/utils/format-date';

const statusColors = {
  pending: 'bg-yellow-500',
  processing: 'bg-blue-500',
  completed: 'bg-green-500',
  failed: 'bg-red-500',
};

const statusLabels = {
  pending: 'Menunggu',
  processing: 'Proses',
  completed: 'Selesai',
  failed: 'Gagal',
};

export default async function NotificationsPage() {
  const logs = await NotificationLog.findAll({
    include: [{ model: Quote, as: 'quote' }],
    order: [['sentAt', 'DESC']],
    limit: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Log Notifikasi</h1>
        <p className="text-muted-foreground">
          Riwayat pengiriman notifikasi push
        </p>
      </div>

      <div className="grid gap-4">
        {logs.map((log: any) => (
          <Card key={log.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">
                  {log.quote?.content.substring(0, 100)}...
                </CardTitle>
                <Badge className={statusColors[log.status]}>
                  {statusLabels[log.status]}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Waktu Kirim</p>
                  <p className="font-medium">{formatDateTime(log.sentAt)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Terkirim</p>
                  <p className="font-medium">{log.totalSent}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Berhasil</p>
                  <p className="font-medium text-green-600">{log.successCount}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Gagal</p>
                  <p className="font-medium text-red-600">{log.failedCount}</p>
                </div>
              </div>
              {log.errorMessage && (
                <p className="mt-2 text-sm text-red-600">{log.errorMessage}</p>
              )}
            </CardContent>
          </Card>
        ))}

        {logs.length === 0 && (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-muted-foreground">
                Belum ada log notifikasi
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
