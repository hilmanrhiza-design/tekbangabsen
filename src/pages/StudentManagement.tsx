import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, Plus, UserPlus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface Student {
  id: string;
  name: string;
  nis: string;
  rfidCard: string;
  class: string;
  status: 'active' | 'inactive';
}

interface Admin {
  id: string;
  name: string;
  username: string;
  role: 'operator' | 'kepala_sekolah';
  status: 'active' | 'inactive';
}

interface StudentManagementProps {
  onNavigate: (page: string) => void;
}

export default function StudentManagement({ onNavigate }: StudentManagementProps) {
  const { user } = useAuth();
  const [students] = useState<Student[]>([
    // Tingkat 1 (Kelas 10)
    { id: '001', name: 'Ahmad Rizki Pratama', nis: '2024101001', rfidCard: 'RF101001', class: '10-TBSM', status: 'active' },
    { id: '002', name: 'Siti Nurhaliza', nis: '2024101002', rfidCard: 'RF101002', class: '10-TBSM', status: 'active' },
    { id: '003', name: 'Budi Santoso', nis: '2024101003', rfidCard: 'RF101003', class: '10-TKR', status: 'active' },
    { id: '010', name: 'Maya Sari', nis: '2024101004', rfidCard: 'RF101004', class: '10-RPL', status: 'active' },
    
    // Tingkat 2 (Kelas 11)
    { id: '004', name: 'Dewi Sartika', nis: '2024111001', rfidCard: 'RF111001', class: '11-TBSM', status: 'active' },
    { id: '005', name: 'Andi Kusuma', nis: '2024111002', rfidCard: 'RF111002', class: '11-TKR', status: 'active' },
    { id: '006', name: 'Maya Indira Sari', nis: '2024111003', rfidCard: 'RF111003', class: '11-RPL', status: 'active' },
    
    // Tingkat 3 (Kelas 12)
    { id: '007', name: 'Reza Firmansyah', nis: '2024121001', rfidCard: 'RF121001', class: '12-TBSM', status: 'active' },
    { id: '008', name: 'Putri Ayu Lestari', nis: '2024121002', rfidCard: 'RF121002', class: '12-TKR', status: 'active' },
    { id: '009', name: 'Dika Ramadhan', nis: '2024121003', rfidCard: 'RF121003', class: '12-RPL', status: 'active' },
  ]);

  const [admins] = useState<Admin[]>([
    { id: '1', name: 'Admin Operator', username: 'operator', role: 'operator', status: 'active' },
    { id: '2', name: 'Kepala Sekolah', username: 'kepala_sekolah', role: 'kepala_sekolah', status: 'active' },
  ]);

  // Group students by grade level
  const tingkat1Students = students.filter(s => s.class.startsWith('10'));
  const tingkat2Students = students.filter(s => s.class.startsWith('11'));
  const tingkat3Students = students.filter(s => s.class.startsWith('12'));

  const handleEdit = (studentId: string) => {
    if (user?.role === 'kepala_sekolah') {
      alert('Kepala Sekolah hanya dapat melihat data, tidak dapat melakukan perubahan.');
      return;
    }
    onNavigate(`edit-student-${studentId}`);
  };

  const handleDelete = (studentId: string, studentName: string) => {
    if (user?.role === 'kepala_sekolah') {
      alert('Kepala Sekolah hanya dapat melihat data, tidak dapat melakukan perubahan.');
      return;
    }
    
    if (confirm(`Yakin data ${studentName} akan di hapus?`)) {
      if (confirm('Ya, hapus saja?')) {
        alert('Data berhasil dihapus!');
      }
    }
  };

  const renderStudentTable = (studentList: Student[], tingkat: string, color: string) => (
    <Card>
      <CardHeader>
        <CardTitle className={`flex items-center gap-2 ${color}`}>
          <Users className="h-5 w-5" />
          {tingkat} ({studentList.length} siswa)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No</TableHead>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Kartu RFID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {studentList.map((student, index) => (
              <TableRow key={student.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>{student.class}</TableCell>
                <TableCell>{student.rfidCard}</TableCell>
                <TableCell>
                  <Badge 
                    variant={student.status === 'active' ? 'default' : 'secondary'}
                    className={student.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                    }
                  >
                    {student.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEdit(student.id)}
                      disabled={user?.role === 'kepala_sekolah'}
                    >
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDelete(student.id, student.name)}
                      disabled={user?.role === 'kepala_sekolah'}
                    >
                      Hapus
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Manajemen Data</h2>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 items-center">
        <Button 
          onClick={() => onNavigate('add-student')} 
          className="flex items-center gap-2"
          disabled={user?.role === 'kepala_sekolah'}
        >
          <Plus className="h-4 w-4" />
          Tambah Siswa
        </Button>
        <Button 
          onClick={() => onNavigate('add-admin')} 
          variant="outline" 
          className="flex items-center gap-2"
          disabled={user?.role === 'kepala_sekolah'}
        >
          <UserPlus className="h-4 w-4" />
          Tambah Admin
        </Button>
        {user?.role === 'kepala_sekolah' && (
          <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
            Mode Tampilan - Kepala Sekolah hanya dapat melihat data
          </div>
        )}
      </div>

      {/* Students by Grade Level */}
      <div className="space-y-6">
        {renderStudentTable(tingkat1Students, 'Tingkat 1 (Kelas 10)', 'text-blue-700')}
        {renderStudentTable(tingkat2Students, 'Tingkat 2 (Kelas 11)', 'text-green-700')}
        {renderStudentTable(tingkat3Students, 'Tingkat 3 (Kelas 12)', 'text-purple-700')}
      </div>

      {/* Admins Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Data Admin ({admins.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admins.map((admin, index) => (
                <TableRow key={admin.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">{admin.name}</TableCell>
                  <TableCell>{admin.username}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {admin.role === 'operator' ? 'Operator' : 'Kepala Sekolah'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={admin.status === 'active' ? 'default' : 'secondary'}
                      className={admin.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                      }
                    >
                      {admin.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        disabled={user?.role === 'kepala_sekolah'}
                      >
                        Edit
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        disabled={user?.role === 'kepala_sekolah'}
                      >
                        Hapus
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}