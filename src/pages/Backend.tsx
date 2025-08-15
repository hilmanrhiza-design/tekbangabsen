import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, UserCheck, UserX, Clock, LogOut, School, BarChart3, Settings, Image as ImageIcon } from 'lucide-react';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import StudentManagement from './StudentManagement';
import AddStudent from './AddStudent';
import AddAdmin from './AddAdmin';
import AttendanceRecap from './AttendanceRecap';
import LogoUpload from '@/components/LogoUpload';
import EditStudent from './EditStudent';

interface Student {
  id: string;
  name: string;
  rfidCard: string;
  class: string;
  attendanceTime?: string;
  status: 'present' | 'absent';
}

export default function BackendPage() {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>([
    // Tingkat 1 (Kelas 10)
    { id: '001', name: 'Ahmad Rizki Pratama', rfidCard: 'RF101001', class: '10-TBSM', status: 'present', attendanceTime: '07:15:23' },
    { id: '002', name: 'Siti Nurhaliza', rfidCard: 'RF101002', class: '10-TBSM', status: 'absent' },
    { id: '003', name: 'Budi Santoso', rfidCard: 'RF101003', class: '10-TKR', status: 'present', attendanceTime: '07:22:45' },
    { id: '010', name: 'Maya Sari', rfidCard: 'RF101004', class: '10-RPL', status: 'absent' },
    
    // Tingkat 2 (Kelas 11)
    { id: '004', name: 'Dewi Sartika', rfidCard: 'RF111001', class: '11-TBSM', status: 'present', attendanceTime: '07:18:12' },
    { id: '005', name: 'Andi Kusuma', rfidCard: 'RF111002', class: '11-TKR', status: 'absent' },
    { id: '006', name: 'Maya Indira Sari', rfidCard: 'RF111003', class: '11-RPL', status: 'absent' },
    
    // Tingkat 3 (Kelas 12)
    { id: '007', name: 'Reza Firmansyah', rfidCard: 'RF121001', class: '12-TBSM', status: 'absent' },
    { id: '008', name: 'Putri Ayu Lestari', rfidCard: 'RF121002', class: '12-TKR', status: 'present', attendanceTime: '07:25:33' },
    { id: '009', name: 'Dika Ramadhan', rfidCard: 'RF121003', class: '12-RPL', status: 'absent' },
  ]);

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

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderContent = () => {
    if (currentPage.startsWith('edit-student-')) {
      const studentId = currentPage.replace('edit-student-', '');
      return <EditStudent onNavigate={handleNavigate} studentId={studentId} />;
    }
    
    switch (currentPage) {
      case 'students':
        return <StudentManagement onNavigate={handleNavigate} />;
      case 'add-student':
        return <AddStudent onNavigate={handleNavigate} />;
      case 'add-admin':
        return <AddAdmin onNavigate={handleNavigate} />;
      case 'attendance-recap':
        return <AttendanceRecap onNavigate={handleNavigate} />;
      case 'logo-upload':
        return <LogoUpload onNavigate={handleNavigate} />;
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => (
    <>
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
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex">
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

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4 pt-20">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
            <p className="text-sm text-gray-600">SMA Negeri 1 Jakarta</p>
          </div>
          
          <Sidebar>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        onClick={() => setCurrentPage('dashboard')}
                        isActive={currentPage === 'dashboard'}
                      >
                        <BarChart3 className="h-4 w-4" />
                        <span>Dashboard</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        onClick={() => setCurrentPage('students')}
                        isActive={currentPage.includes('student') || currentPage.includes('admin')}
                      >
                        <Settings className="h-4 w-4" />
                        <span>Manajemen Data</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        onClick={() => setCurrentPage('attendance-recap')}
                        isActive={currentPage === 'attendance-recap'}
                      >
                        <Users className="h-4 w-4" />
                        <span>Rekapitulasi Kehadiran</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {user?.role === 'operator' && (
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          onClick={() => setCurrentPage('logo-upload')}
                          isActive={currentPage === 'logo-upload'}
                        >
                          <ImageIcon className="h-4 w-4" />
                          <span>Ganti Logo</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          {/* User Info & Logout */}
          <div className="mt-auto pt-4 border-t">
            <div className="flex items-center gap-2 mb-3">
              <School className="h-4 w-4 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">{user?.name}</p>
                <Badge variant="outline" className="text-xs">
                  {user?.role === 'operator' ? 'Operator' : 'Kepala Sekolah'}
                </Badge>
              </div>
            </div>
            <Button onClick={logout} variant="outline" size="sm" className="w-full">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 pl-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {currentPage === 'dashboard' ? 'Dashboard Admin' : 
             currentPage === 'students' ? 'Manajemen Data' :
             currentPage === 'add-student' ? 'Tambah Siswa' :
             currentPage === 'add-admin' ? 'Tambah Admin' :
             currentPage === 'attendance-recap' ? 'Rekapitulasi Kehadiran' :
             currentPage === 'logo-upload' ? 'Ganti Logo Sekolah' :
             currentPage.startsWith('edit-student-') ? 'Edit Data Siswa' : 'Dashboard Admin'}
          </h1>
          <div className="text-sm text-gray-500">
            {currentTime.toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} - {currentTime.toLocaleTimeString('id-ID')}
          </div>
        </div>

        {renderContent()}
      </div>
    </div>
  );
}