import Quote from '@/lib/db/models/Quote';
import FCMToken from '@/lib/db/models/FCMToken';
import NotificationLog from '@/lib/db/models/NotificationLog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, Bell, TrendingUp, Eye, Share2 } from 'lucide-react';

export default async function AnalyticsPage() {
  const [
    totalQuotes,
    publishedQuotes,
    activeDevices,
    totalViews,
    totalShares,
    totalNotifications,
    topQuotes,
  ] = await Promise.all([
    Quote.count(),
    Quote.count({ where: { status: 'published' } }),
    FCMToken.count({ where: { isActive: true } }),
    Quote.sum('viewCount'),
    Quote.sum('shareCount'),
    NotificationLog.sum('successCount'),
    Quote.findAll({
      where: { status: 'published' },
      order: [['viewCount', 'DESC']],
      limit: 5,
    }),
  ]);

  const stats = [
    { title: 'Total Kata Mutiara', value: totalQuotes, icon: FileText },
    { title: 'Dipublikasi', value: publishedQuotes, icon: FileText },
    { title: 'Perangkat Aktif', value: activeDevices, icon: Users },
    { title: 'Total Views', value: totalViews || 0, icon: Eye },
    { title: 'Total Shares', value: totalShares || 0, icon: Share2 },
    { title: 'Notifikasi Terkirim', value: totalNotifications || 0, icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analitik</h1>
        <p className="text-muted-foreground">
          Statistik dan performa aplikasi
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top 5 Kata Mutiara (By Views)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topQuotes.map((quote, index) => (
              <div key={quote.id} className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium line-clamp-2">{quote.content}</p>
                  {quote.author && (
                    <p className="text-sm text-muted-foreground">— {quote.author}</p>
                  )}
                  <div className="flex gap-4 mt-1 text-sm text-muted-foreground">
                    <span>{quote.viewCount} views</span>
                    <span>{quote.shareCount} shares</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
