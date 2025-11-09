import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/auth-options';
import Quote from '@/lib/db/models/Quote';
import FCMToken from '@/lib/db/models/FCMToken';
import NotificationLog from '@/lib/db/models/NotificationLog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, Bell, TrendingUp } from 'lucide-react';
import { Op } from 'sequelize';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalQuotes,
    publishedQuotes,
    scheduledQuotes,
    activeUsers,
    todayNotifications,
  ] = await Promise.all([
    Quote.count(),
    Quote.count({ where: { status: 'published' } }),
    Quote.count({ where: { status: 'scheduled' } }),
    FCMToken.count({ where: { isActive: true } }),
    NotificationLog.count({
      where: {
        sentAt: {
          [Op.gte]: today,
        },
      },
    }),
  ]);

  const stats = [
    {
      title: 'Total Kata Mutiara',
      value: totalQuotes,
      icon: FileText,
      description: `${publishedQuotes} dipublikasi, ${scheduledQuotes} dijadwalkan`,
      color: 'text-blue-600',
    },
    {
      title: 'Pengguna Aktif',
      value: activeUsers,
      icon: Users,
      description: 'Perangkat terdaftar',
      color: 'text-green-600',
    },
    {
      title: 'Notifikasi Hari Ini',
      value: todayNotifications,
      icon: Bell,
      description: 'Terkirim hari ini',
      color: 'text-yellow-600',
    },
    {
      title: 'Engagement',
      value: '87%',
      icon: TrendingUp,
      description: 'Rata-rata buka notifikasi',
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Selamat datang kembali, {session?.user.name}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Aktivitas Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Belum ada aktivitas terbaru
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
