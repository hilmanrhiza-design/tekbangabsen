import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, UserCheck, UserX, Clock, CreditCard } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  rfidCard: string;
  class: string;
  attendanceTime?: string;
  status: 'present' | 'absent';
}

export default function AttendancePage() {
  const [students, setStudents] = useState<Student[]>([
    // Tingkat 1 (Kelas 10)
    { id: '001', name: 'Ahmad Rizki Pratama', rfidCard: 'RF101001', class: '10A', status: 'absent' },
    { id: '002', name: 'Siti Nurhaliza', rfidCard: 'RF101002', class: '10A', status: 'absent' },
    { id: '003', name: 'Budi Santoso', rfidCard: 'RF101003', class: '10B', status: 'absent' },
    
    // Tingkat 2 (Kelas 11)
    { id: '004', name: 'Dewi Sartika', rfidCard: 'RF111001', class: '11A', status: 'absent' },
    { id: '005', name: 'Andi Kusuma', rfidCard: 'RF111002', class: '11A', status: 'absent' },
    { id: '006', name: 'Maya Indira Sari', rfidCard: 'RF111003', class: '11B', status: 'absent' },
    
    // Tingkat 3 (Kelas 12)
    { id: '007', name: 'Reza Firmansyah', rfidCard: 'RF121001', class: '12A', status: 'absent' },
    { id: '008', name: 'Putri Ayu Lestari', rfidCard: 'RF121002', class: '12A', status: 'absent' },
    { id: '009', name: 'Dika Ramadhan', rfidCard: 'RF121003', class: '12B', status: 'absent' },
  ]);

  const [rfidInput, setRfidInput] = useState('');
  const [message, setMessage] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate attendance statistics
  const presentStudents = students.filter(s => s.status === 'present');
  const absentStudents = students.filter(s => s.status === 'absent');
  const totalStudents = students.length;

  // Handle RFID card input
  const handleRfidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfidInput.trim()) return;

    const student = students.find(s => s.rfidCard === rfidInput.trim());
    
    if (student) {
      if (student.status === 'present') {
        setMessage(`${student.name} sudah tercatat hadir sebelumnya!`);
      } else {
        const now = new Date();
        const timeString = now.toLocaleTimeString('id-ID', { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        });
        
        setStudents(prev => prev.map(s => 
          s.id === student.id 
            ? { ...s, status: 'present' as const, attendanceTime: timeString }
            : s
        ));
        
        setMessage(`✅ ${student.name} berhasil dicatat hadir pada ${timeString}`);
      }
    } else {
      setMessage('❌ Kartu RFID tidak terdaftar!');
    }
    
    setRfidInput('');
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(''), 3000);
  };

  // Simulate RFID card scan (for demo purposes)
  const simulateRfidScan = (rfidCard: string) => {
    setRfidInput(rfidCard);
    // Auto submit after setting the input
    setTimeout(() => {
      const student = students.find(s => s.rfidCard === rfidCard);
      if (student && student.status === 'absent') {
        const now = new Date();
        const timeString = now.toLocaleTimeString('id-ID', { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        });
        
        setStudents(prev => prev.map(s => 
          s.id === student.id 
            ? { ...s, status: 'present' as const, attendanceTime: timeString }
            : s
        ));
        
        setMessage(`✅ ${student.name} berhasil dicatat hadir pada ${timeString}`);
        setRfidInput('');
        setTimeout(() => setMessage(''), 3000);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Sistem Kehadiran Siswa
          </h1>
          <p className="text-lg text-gray-600">
            SMA Negeri 1 Jakarta
          </p>
          <div className="mt-4 text-sm text-gray-500">
            {currentTime.toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} - {currentTime.toLocaleTimeString('id-ID')}
          </div>
        </div>

        {/* RFID Input Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Input Kartu RFID
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRfidSubmit} className="space-y-4">
              <div className="flex gap-4">
                <Input
                  type="text"
                  placeholder="Tempelkan kartu RFID atau masukkan nomor kartu..."
                  value={rfidInput}
                  onChange={(e) => setRfidInput(e.target.value)}
                  className="flex-1"
                  autoFocus
                />
                <Button type="submit" className="px-8">
                  Catat Kehadiran
                </Button>
              </div>
            </form>
            
            {message && (
              <Alert className="mt-4">
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}

            {/* Demo buttons for testing */}
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-600 mb-2">Demo - Klik untuk simulasi scan kartu:</p>
              <div className="flex flex-wrap gap-2">
                {students.slice(0, 3).map((student) => (
                  <Button
                    key={student.id}
                    variant="outline"
                    size="sm"
                    onClick={() => simulateRfidScan(student.rfidCard)}
                    className="text-xs"
                  >
                    {student.name} ({student.rfidCard})
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="flex items-center p-6">
              <Users className="h-8 w-8 text-blue-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">Total Siswa</p>
                <p className="text-2xl font-bold text-gray-800">{totalStudents}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <UserCheck className="h-8 w-8 text-green-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">Hadir</p>
                <p className="text-2xl font-bold text-green-600">{presentStudents.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <UserX className="h-8 w-8 text-red-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">Tidak Hadir</p>
                <p className="text-2xl font-bold text-red-600">{absentStudents.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Clock className="h-8 w-8 text-purple-600 mr-4" />
              <div>
                <p className="text-sm font-medium text-gray-600">Persentase Kehadiran</p>
                <p className="text-2xl font-bold text-purple-600">
                  {totalStudents > 0 ? Math.round((presentStudents.length / totalStudents) * 100) : 0}%
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Students Present Today */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-green-600" />
              Siswa yang Hadir Hari Ini ({presentStudents.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {presentStudents.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>No</TableHead>
                    <TableHead>Nama Siswa</TableHead>
                    <TableHead>Kelas</TableHead>
                    <TableHead>Kartu RFID</TableHead>
                    <TableHead>Waktu Kehadiran</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {presentStudents.map((student, index) => (
                    <TableRow key={student.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.rfidCard}</TableCell>
                      <TableCell>{student.attendanceTime}</TableCell>
                      <TableCell>
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Hadir
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Belum ada siswa yang hadir hari ini</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Students by Grade Level */}
        <div className="space-y-6">
          {/* Tingkat 1 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Users className="h-5 w-5" />
                Tingkat 1 (Kelas 10)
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
                    <TableHead>Waktu Kehadiran</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.filter(s => s.class.startsWith('10')).map((student, index) => (
                    <TableRow key={student.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.rfidCard}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={student.status === 'present' ? 'default' : 'secondary'}
                          className={student.status === 'present' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                          }
                        >
                          {student.status === 'present' ? 'Hadir' : 'Belum Hadir'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {student.attendanceTime || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Tingkat 2 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <Users className="h-5 w-5" />
                Tingkat 2 (Kelas 11)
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
                    <TableHead>Waktu Kehadiran</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.filter(s => s.class.startsWith('11')).map((student, index) => (
                    <TableRow key={student.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.rfidCard}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={student.status === 'present' ? 'default' : 'secondary'}
                          className={student.status === 'present' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                          }
                        >
                          {student.status === 'present' ? 'Hadir' : 'Belum Hadir'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {student.attendanceTime || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Tingkat 3 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-700">
                <Users className="h-5 w-5" />
                Tingkat 3 (Kelas 12)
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
                    <TableHead>Waktu Kehadiran</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.filter(s => s.class.startsWith('12')).map((student, index) => (
                    <TableRow key={student.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell>{student.rfidCard}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={student.status === 'present' ? 'default' : 'secondary'}
                          className={student.status === 'present' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                          }
                        >
                          {student.status === 'present' ? 'Hadir' : 'Belum Hadir'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {student.attendanceTime || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}