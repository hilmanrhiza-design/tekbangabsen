import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Users, UserCheck, UserX, CreditCard } from 'lucide-react';
import AdminButton from '@/components/AdminButton';

interface Student {
  id: string;
  name: string;
  rfidCard: string;
  class: string;
  attendanceTime?: string;
  status: 'present' | 'absent';
  photo?: string;
}

export default function FrontendPage() {
  const [students, setStudents] = useState<Student[]>([
    // Tingkat 1 (Kelas 10)
    { id: '001', name: 'Ahmad Rizki Pratama', rfidCard: 'RF101001', class: '10-TBSM', status: 'absent', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
    { id: '002', name: 'Siti Nurhaliza', rfidCard: 'RF101002', class: '10-TBSM', status: 'absent', photo: '/images/portrait.jpg' },
    { id: '003', name: 'Budi Santoso', rfidCard: 'RF101003', class: '10-TKR', status: 'absent', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
    { id: '010', name: 'Maya Sari', rfidCard: 'RF101004', class: '10-RPL', status: 'absent', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' },
    
    // Tingkat 2 (Kelas 11)
    { id: '004', name: 'Dewi Sartika', rfidCard: 'RF111001', class: '11-TBSM', status: 'absent', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
    { id: '005', name: 'Andi Kusuma', rfidCard: 'RF111002', class: '11-TKR', status: 'absent', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
    { id: '006', name: 'Maya Indira Sari', rfidCard: 'RF111003', class: '11-RPL', status: 'absent', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' },
    
    // Tingkat 3 (Kelas 12)
    { id: '007', name: 'Reza Firmansyah', rfidCard: 'RF121001', class: '12-TBSM', status: 'absent', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face' },
    { id: '008', name: 'Putri Ayu Lestari', rfidCard: 'RF121002', class: '12-TKR', status: 'absent', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face' },
    { id: '009', name: 'Dika Ramadhan', rfidCard: 'RF121003', class: '12-RPL', status: 'absent', photo: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face' },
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
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-blue-100 to-cyan-200 p-6">
      {/* Logo Area */}
      <div className="fixed top-4 left-4 z-50">
        <img
          src={localStorage.getItem('schoolLogo') || 'https://via.placeholder.com/120x48/3B82F6/FFFFFF?text=LOGO'}
          alt="Logo Sekolah"
          className="h-12 w-auto object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/120x48/3B82F6/FFFFFF?text=LOGO';
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8 relative pt-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-800 via-sky-700 to-cyan-700 bg-clip-text text-transparent mb-2">
            Sistem Kehadiran Siswa
          </h1>
          <p className="text-lg text-blue-800">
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
          
          {/* Login Button */}
          <div className="absolute top-0 right-0">
            <AdminButton />
          </div>
        </div>

        {/* RFID Input Section */}
        <Card className="mb-6 border-blue-300 shadow-xl shadow-blue-200 bg-gradient-to-b from-white to-sky-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-center text-xl">
              <CreditCard className="h-6 w-6" />
              Tempelkan Kartu RFID
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRfidSubmit} className="space-y-4">
              <div className="flex gap-4">
                <Input
                  type="text"
                  placeholder="Tempelkan kartu RFID..."
                  value={rfidInput}
                  onChange={(e) => setRfidInput(e.target.value)}
                  className="flex-1 text-lg py-6"
                  autoFocus
                />
                <Button type="submit" className="px-8 py-6 text-lg">
                  Catat Kehadiran
                </Button>
              </div>
            </form>
            
            {message && (
              <Alert className="mt-4">
                <AlertDescription className="text-center text-lg font-medium">
                  {message}
                </AlertDescription>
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

        {/* Students Present Today with Photos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-center">
              <UserCheck className="h-5 w-5 text-green-600" />
              Siswa yang Hadir Hari Ini
            </CardTitle>
          </CardHeader>
          <CardContent>
            {presentStudents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {presentStudents.map((student) => (
                  <div key={student.id} className="flex flex-col items-center p-4 border rounded-lg bg-white shadow-sm">
                    <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-4 border-green-200">
                      <img 
                        src={student.photo} 
                        alt={student.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=10b981&color=fff&size=80`;
                        }}
                      />
                    </div>
                    <h3 className="font-semibold text-center text-sm">{student.name}</h3>
                    <p className="text-xs text-gray-600">{student.class}</p>
                    <p className="text-xs text-green-600 font-medium">{student.attendanceTime}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">Belum ada siswa yang hadir hari ini</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Total Siswa</p>
              <p className="text-2xl font-bold text-gray-800">{totalStudents}</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <UserCheck className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Hadir</p>
              <p className="text-2xl font-bold text-green-600">{presentStudents.length}</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <UserX className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Tidak Hadir</p>
              <p className="text-2xl font-bold text-red-600">{absentStudents.length}</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="h-8 w-8 text-purple-600 mx-auto mb-2 flex items-center justify-center text-lg font-bold">%</div>
              <p className="text-sm text-gray-600">Persentase</p>
              <p className="text-2xl font-bold text-purple-600">
                {totalStudents > 0 ? Math.round((presentStudents.length / totalStudents) * 100) : 0}%
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}