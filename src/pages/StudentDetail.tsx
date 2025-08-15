import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, User, CreditCard, GraduationCap, Phone, Users } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  rfidCard: string;
  class: string;
  status: 'active' | 'inactive';
  nis: string;
  parentName: string;
  parentPhone: string;
  photo?: string;
}

interface StudentDetailProps {
  onNavigate: (page: string) => void;
  studentId: string;
}

export default function StudentDetail({ onNavigate, studentId }: StudentDetailProps) {
  // In real app, this would fetch student data by ID
  const getStudentById = (id: string): Student | null => {
    const students = [
      { id: '001', name: 'Ahmad Rizki Pratama', rfidCard: 'RF101001', class: '10-TBSM', status: 'active' as const, nis: '2024101001', parentName: 'Budi Pratama', parentPhone: '081234567890' },
      { id: '002', name: 'Siti Nurhaliza', rfidCard: 'RF101002', class: '10-TBSM', status: 'active' as const, nis: '2024101002', parentName: 'Ahmad Nurdin', parentPhone: '081234567891' },
      { id: '003', name: 'Budi Santoso', rfidCard: 'RF101003', class: '10-TKR', status: 'active' as const, nis: '2024101003', parentName: 'Santoso Wijaya', parentPhone: '081234567892' },
    ];
    return students.find(s => s.id === id) || null;
  };

  const student = getStudentById(studentId);

  if (!student) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button onClick={() => onNavigate('students')} variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </Button>
          <h2 className="text-3xl font-bold text-gray-800">Data Siswa Tidak Ditemukan</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={() => onNavigate('students')} variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>
        <h2 className="text-3xl font-bold text-gray-800">Detail Data Siswa</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profil Siswa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-blue-200">
                <img
                  src={student.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=3b82f6&color=fff&size=128`}
                  alt={student.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800">{student.name}</h3>
              <p className="text-gray-600">{student.class}</p>
              <Badge 
                variant={student.status === 'active' ? 'default' : 'secondary'}
                className={student.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
                }
              >
                {student.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Details Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Informasi Detail
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Nama Lengkap</label>
                  <p className="text-lg font-medium text-gray-800">{student.name}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Nomor Induk Siswa</label>
                  <p className="text-lg font-medium text-gray-800">{student.nis}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Kelas/Jurusan</label>
                  <p className="text-lg font-medium text-gray-800">{student.class}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Kartu RFID</label>
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-blue-600" />
                    <p className="text-lg font-medium text-gray-800">{student.rfidCard}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <div className="mt-1">
                    <Badge 
                      variant={student.status === 'active' ? 'default' : 'secondary'}
                      className={student.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                      }
                    >
                      {student.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Parent Info Card */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Informasi Orang Tua
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-500">Nama Orang Tua</label>
                <p className="text-lg font-medium text-gray-800">{student.parentName}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Nomor HP Orang Tua</label>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-green-600" />
                  <p className="text-lg font-medium text-gray-800">{student.parentPhone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}