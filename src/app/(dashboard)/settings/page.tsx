import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Pengaturan</h1>
        <p className="text-muted-foreground">
          Konfigurasi aplikasi
        </p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Notifikasi</CardTitle>
            <CardDescription>
              Konfigurasi waktu dan format notifikasi push
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Waktu Default Notifikasi</Label>
              <Input type="time" defaultValue="06:00" />
            </div>
            <div className="space-y-2">
              <Label>Judul Notifikasi</Label>
              <Input defaultValue="Kata Mutiara Hari Ini" />
            </div>
            <Button>Simpan Pengaturan</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Firebase Configuration</CardTitle>
            <CardDescription>
              Konfigurasi Firebase Cloud Messaging
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Project ID</Label>
              <Input
                type="text"
                placeholder="your-project-id"
                value={process.env.FIREBASE_ADMIN_PROJECT_ID || ''}
                disabled
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Konfigurasi Firebase diatur melalui environment variables
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Database</CardTitle>
            <CardDescription>
              Informasi database
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Database: PostgreSQL
              <br />
              Status: Connected
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
