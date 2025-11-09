import Link from 'next/link';
import Quote from '@/lib/db/models/Quote';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { formatDate } from '@/lib/utils/format-date';

const statusColors = {
  draft: 'bg-gray-500',
  scheduled: 'bg-blue-500',
  published: 'bg-green-500',
};

const statusLabels = {
  draft: 'Draf',
  scheduled: 'Dijadwalkan',
  published: 'Dipublikasi',
};

export default async function QuotesPage() {
  const quotes = await Quote.findAll({
    order: [['createdAt', 'DESC']],
    limit: 50,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Kata Mutiara</h1>
          <p className="text-muted-foreground">
            Kelola konten kata mutiara harian
          </p>
        </div>
        <Link href="/quotes/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Baru
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {quotes.map((quote) => (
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
                <Badge className={statusColors[quote.status]}>
                  {statusLabels[quote.status]}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {quote.category && (
                  <span className="px-2 py-1 bg-muted rounded">
                    {quote.category}
                  </span>
                )}
                <span>{formatDate(quote.createdAt)}</span>
                {quote.scheduledDate && (
                  <span>Dijadwalkan: {formatDate(quote.scheduledDate)}</span>
                )}
                <span>{quote.viewCount} views</span>
                <span>{quote.shareCount} shares</span>
              </div>
              <div className="flex gap-2 mt-4">
                <Link href={`/quotes/${quote.id}/edit`}>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}

        {quotes.length === 0 && (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-muted-foreground">
                Belum ada kata mutiara. Tambahkan yang pertama!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
