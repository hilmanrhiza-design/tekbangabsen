import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, UserCheck, UserX, Clock } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  rfidCard: string;
  class: string;
  attendanceTime?: string;
  status: 'present' | 'absent';
  photo?: string;
}

interface AttendanceListProps {
  onNavigate: (page: string) => void;
  type: 'present' | 'absent';
}

export default function AttendanceList({ onNavigate, type }: AttendanceListProps) {
  const [students] = useState<Student[]>([
    // Sample data - in real app this would come from props or API
    { id: '001', name: 'Ahmad Rizki Pratama', rfidCard: 'RF101001', class: '10-TBSM', status: 'present', attendanceTime: '07:15:23' },
    { id: '002', name: 'Siti Nurhaliza', rfidCard: 'RF101002', class: '10-TBSM', status: 'absent' },
    { id: '003', name: 'Budi Santoso', rfidCard: 'RF101003', class: '10-TKR', status: 'present', attendanceTime: '07:20:15' },
    { id: '004', name: 'Dewi Sartika', rfidCard: 'RF111001', class: '11-TBSM', status: 'absent' },
    { id: '005', name: 'Andi Kusuma', rfidCard: 'RF111002', class: '11-TKR', status: 'present', attendanceTime: '07:18:45' },
  ]);

  const filteredStudents = students.filter(s => s.status === type);
  const isPresent = type === 'present';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={() => onNavigate('dashboard')} variant="outline" size="sm">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Dashboard
        </Button>
        <div className="flex items-center gap-2">
          {isPresent ? (
            <UserCheck className="h-6 w-6 text-green-600" />
          ) : (
            <UserX className="h-6 w-6 text-red-600" />
          )}
          <h2 className="text-3xl font-bold text-gray-800">
            Siswa yang {isPresent ? 'Hadir' : 'Tidak Hadir'} Hari Ini
          </h2>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>
              {isPresent ? 'Daftar Kehadiran' : 'Daftar Ketidakhadiran'} - {new Date().toLocaleDateString('id-ID')}
            </span>
            <Badge variant={isPresent ? 'default' : 'destructive'} className="text-lg px-3 py-1">
              {filteredStudents.length} siswa
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredStudents.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">No</TableHead>
                  <TableHead>Nama Siswa</TableHead>
                  <TableHead>Kelas</TableHead>
                  <TableHead>Kartu RFID</TableHead>
                  {isPresent && <TableHead>Waktu Hadir</TableHead>}
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student, index) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.class}</TableCell>
                    <TableCell>{student.rfidCard}</TableCell>
                    {isPresent && (
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-600" />
                          {student.attendanceTime}
                        </div>
                      </TableCell>
                    )}
                    <TableCell>
                      <Badge 
                        variant={isPresent ? 'default' : 'destructive'}
                        className={isPresent 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                        }
                      >
                        {isPresent ? 'Hadir' : 'Tidak Hadir'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <div className="mb-4">
                {isPresent ? (
                  <UserCheck className="h-16 w-16 mx-auto text-gray-300" />
                ) : (
                  <UserX className="h-16 w-16 mx-auto text-gray-300" />
                )}
              </div>
              <p className="text-lg">
                Tidak ada siswa yang {isPresent ? 'hadir' : 'tidak hadir'} hari ini
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}