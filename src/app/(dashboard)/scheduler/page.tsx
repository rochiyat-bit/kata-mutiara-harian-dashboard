import Quote from '@/lib/db/models/Quote';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils/format-date';
import { Calendar } from 'lucide-react';

export default async function SchedulerPage() {
  const scheduledQuotes = await Quote.findAll({
    where: { status: 'scheduled' },
    order: [['scheduledDate', 'ASC']],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Penjadwalan</h1>
        <p className="text-muted-foreground">
          Kelola jadwal publikasi kata mutiara
        </p>
      </div>

      <div className="grid gap-4">
        {scheduledQuotes.map((quote) => (
          <Card key={quote.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">
                    {quote.content}
                  </CardTitle>
                  {quote.author && (
                    <p className="text-sm text-muted-foreground mt-1">
                      — {quote.author}
                    </p>
                  )}
                </div>
                <Badge className="bg-blue-500">Dijadwalkan</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>
                  {formatDate(quote.scheduledDate || new Date())} {quote.scheduledTime || '06:00'}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}

        {scheduledQuotes.length === 0 && (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-muted-foreground">
                Belum ada kata mutiara yang dijadwalkan
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
