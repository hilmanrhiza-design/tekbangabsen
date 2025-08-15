import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LogIn, School } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(username, password)) {
      // Login successful - will be handled by App component
    } else {
      setError('Username atau password salah!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <School className="h-12 w-12 text-blue-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Login Admin
          </CardTitle>
          <p className="text-gray-600">Sistem Kehadiran Siswa</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                required
              />
            </div>

            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-700">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full">
              <LogIn className="h-4 w-4 mr-2" />
              Login
            </Button>
            
            <Button 
              type="button" 
              variant="outline" 
              className="w-full mt-3"
              onClick={() => window.location.href = '/'}
            >
              Kembali Ke HOME
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t text-sm text-gray-600">
            <p className="font-semibold mb-2">Akun Demo:</p>
            <div className="space-y-1">
              <p>• Operator: username=<code className="bg-gray-100 px-1 rounded">operator</code>, password=<code className="bg-gray-100 px-1 rounded">operator123</code></p>
              <p>• Kepala Sekolah: username=<code className="bg-gray-100 px-1 rounded">kepala_sekolah</code>, password=<code className="bg-gray-100 px-1 rounded">kepala123</code></p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}