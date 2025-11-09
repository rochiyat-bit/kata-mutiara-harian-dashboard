import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/auth-options';
import User from '@/lib/db/models/User';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils/format-date';

const roleColors = {
  super_admin: 'bg-purple-500',
  admin: 'bg-blue-500',
  editor: 'bg-green-500',
};

const roleLabels = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  editor: 'Editor',
};

export default async function UsersPage() {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== 'super_admin') {
    redirect('/dashboard');
  }

  const users = await User.findAll({
    order: [['createdAt', 'DESC']],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Manajemen Pengguna</h1>
        <p className="text-muted-foreground">
          Kelola akses pengguna dashboard
        </p>
      </div>

      <div className="grid gap-4">
        {users.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{user.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <div className="flex gap-2">
                  <Badge className={roleColors[user.role]}>
                    {roleLabels[user.role]}
                  </Badge>
                  {user.isActive ? (
                    <Badge className="bg-green-500">Aktif</Badge>
                  ) : (
                    <Badge className="bg-gray-500">Nonaktif</Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                Dibuat: {formatDate(user.createdAt)}
                {user.lastLogin && (
                  <span className="ml-4">
                    Login terakhir: {formatDate(user.lastLogin)}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
