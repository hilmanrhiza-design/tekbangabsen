import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface LogoUploadProps {
  onNavigate: (page: string) => void;
}

export default function LogoUpload({ onNavigate }: LogoUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [message, setMessage] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        setMessage('');
      } else {
        setMessage('❌ File harus berupa gambar (PNG, JPG, JPEG)');
      }
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setMessage('❌ Pilih file gambar terlebih dahulu');
      return;
    }

    // Simulate upload
    setMessage('✅ Logo berhasil diupload!');
    
    // Save to localStorage for persistence
    localStorage.setItem('schoolLogo', previewUrl);
    
    setTimeout(() => {
      onNavigate('students');
    }, 2000);
  };

  const resetLogo = () => {
    localStorage.removeItem('schoolLogo');
    setSelectedFile(null);
    setPreviewUrl('');
    setMessage('✅ Logo berhasil direset ke default!');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Ganti Logo Sekolah</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload Logo Baru
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="logo-upload">Pilih File Logo</Label>
              <Input
                id="logo-upload"
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="cursor-pointer"
              />
              <p className="text-sm text-gray-500">
                Format: PNG, JPG, JPEG. Ukuran maksimal: 2MB
              </p>
            </div>

            {previewUrl && (
              <div className="space-y-2">
                <Label>Preview Logo Baru</Label>
                <div className="border rounded-lg p-4 bg-gray-50">
                  <img
                    src={previewUrl}
                    alt="Preview logo"
                    className="h-20 w-auto object-contain"
                  />
                </div>
              </div>
            )}

            {message && (
              <Alert className={message.includes('✅') ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                <AlertDescription className={message.includes('✅') ? 'text-green-700' : 'text-red-700'}>
                  {message}
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-4">
              <Button onClick={handleUpload} disabled={!selectedFile}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Logo
              </Button>
              <Button onClick={resetLogo} variant="outline">
                Reset ke Default
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Current Logo Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              Logo Saat Ini
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg p-4 bg-gray-50 text-center">
              <img
                src={localStorage.getItem('schoolLogo') || 'https://via.placeholder.com/200x80/3B82F6/FFFFFF?text=LOGO+SEKOLAH'}
                alt="Logo sekolah saat ini"
                className="h-20 w-auto object-contain mx-auto"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x80/3B82F6/FFFFFF?text=LOGO+SEKOLAH';
                }}
              />
              <p className="text-sm text-gray-600 mt-2">Logo yang sedang digunakan</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}