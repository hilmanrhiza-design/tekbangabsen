import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, Save, Upload } from 'lucide-react';

interface AddStudentProps {
  onNavigate: (page: string) => void;
}

export default function AddStudent({ onNavigate }: AddStudentProps) {
  const [formData, setFormData] = useState({
    name: '',
    nis: '',
    rfidCard: '',
    class: '',
    grade: '',
    parentName: '',
    parentPhone: '',
    photo: null as File | null
  });
  const [message, setMessage] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.nis || !formData.rfidCard || !formData.class || !formData.grade || !formData.parentName || !formData.parentPhone) {
      setMessage('Semua field harus diisi!');
      return;
    }

    // Simulate save
    setMessage('✅ Data siswa berhasil disimpan!');
    setTimeout(() => {
      onNavigate('students');
    }, 2000);
  };

  const handleInputChange = (field: string, value: string | File) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, photo: file }));
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={() => onNavigate('students')} variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>
        <h2 className="text-3xl font-bold text-gray-800">Tambah Siswa Baru</h2>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Form Siswa Baru</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Masukkan nama lengkap siswa"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nis">Nomor Induk Siswa</Label>
                <Input
                  id="nis"
                  value={formData.nis}
                  onChange={(e) => handleInputChange('nis', e.target.value)}
                  placeholder="2024101001"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rfidCard">Nomor Kartu RFID</Label>
                <Input
                  id="rfidCard"
                  value={formData.rfidCard}
                  onChange={(e) => handleInputChange('rfidCard', e.target.value)}
                  placeholder="RF101001"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grade">Tingkat</Label>
                <Select onValueChange={(value) => handleInputChange('grade', value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tingkat" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">Tingkat 1 (Kelas 10)</SelectItem>
                    <SelectItem value="11">Tingkat 2 (Kelas 11)</SelectItem>
                    <SelectItem value="12">Tingkat 3 (Kelas 12)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="class">Jurusan</Label>
                <Select onValueChange={(value) => handleInputChange('class', value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih jurusan" />
                  </SelectTrigger>
                  <SelectContent>
                    {formData.grade && (
                      <>
                        <SelectItem value={`${formData.grade}-TBSM`}>{formData.grade}-TBSM</SelectItem>
                        <SelectItem value={`${formData.grade}-TKR`}>{formData.grade}-TKR</SelectItem>
                        <SelectItem value={`${formData.grade}-RPL`}>{formData.grade}-RPL</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentName">Nama Orang Tua</Label>
                <Input
                  id="parentName"
                  value={formData.parentName}
                  onChange={(e) => handleInputChange('parentName', e.target.value)}
                  placeholder="Nama orang tua/wali"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentPhone">Nomor HP Orang Tua</Label>
                <Input
                  id="parentPhone"
                  value={formData.parentPhone}
                  onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                  placeholder="081234567890"
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="photo">Foto Siswa</Label>
                <Input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="cursor-pointer"
                />
                <p className="text-sm text-gray-500">
                  Format: PNG, JPG, JPEG. Ukuran maksimal: 2MB
                </p>
                
                {photoPreview && (
                  <div className="mt-4">
                    <Label>Preview Foto</Label>
                    <div className="border rounded-lg p-4 bg-gray-50 text-center">
                      <img
                        src={photoPreview}
                        alt="Preview foto siswa"
                        className="h-32 w-32 rounded-full object-cover mx-auto border-4 border-blue-200"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {message && (
              <Alert className={message.includes('✅') ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                <AlertDescription className={message.includes('✅') ? 'text-green-700' : 'text-red-700'}>
                  {message}
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-4 pt-4">
              <Button type="submit" className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Simpan Data
              </Button>
              <Button type="button" variant="outline" onClick={() => onNavigate('students')}>
                Batal
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}