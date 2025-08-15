import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Edit, Trash2, Download, Users } from 'lucide-react';

interface AttendanceRecord {
  id: string;
  name: string;
  class: string;
  month: string;
  year: number;
  presentDays: number;
  absentDays: number;
  totalDays: number;
  percentage: number;
}

interface AttendanceRecapProps {
  onNavigate: (page: string) => void;
}

export default function AttendanceRecap({ onNavigate }: AttendanceRecapProps) {
  const [selectedMonth, setSelectedMonth] = useState('12');
  const [selectedYear, setSelectedYear] = useState('2024');

  const [attendanceData] = useState<AttendanceRecord[]>([
    // Tingkat 1 (Kelas 10)
    { id: '001', name: 'Ahmad Rizki Pratama', class: '10-TBSM', month: 'Desember', year: 2024, presentDays: 18, absentDays: 4, totalDays: 22, percentage: 82 },
    { id: '002', name: 'Siti Nurhaliza', class: '10-TBSM', month: 'Desember', year: 2024, presentDays: 20, absentDays: 2, totalDays: 22, percentage: 91 },
    { id: '003', name: 'Budi Santoso', class: '10-TKR', month: 'Desember', year: 2024, presentDays: 19, absentDays: 3, totalDays: 22, percentage: 86 },
    { id: '010', name: 'Maya Sari', class: '10-RPL', month: 'Desember', year: 2024, presentDays: 21, absentDays: 1, totalDays: 22, percentage: 95 },
    
    // Tingkat 2 (Kelas 11)
    { id: '004', name: 'Dewi Sartika', class: '11-TBSM', month: 'Desember', year: 2024, presentDays: 21, absentDays: 1, totalDays: 22, percentage: 95 },
    { id: '005', name: 'Andi Kusuma', class: '11-TKR', month: 'Desember', year: 2024, presentDays: 17, absentDays: 5, totalDays: 22, percentage: 77 },
    { id: '006', name: 'Maya Indira Sari', class: '11-RPL', month: 'Desember', year: 2024, presentDays: 22, absentDays: 0, totalDays: 22, percentage: 100 },
    
    // Tingkat 3 (Kelas 12)
    { id: '007', name: 'Reza Firmansyah', class: '12-TBSM', month: 'Desember', year: 2024, presentDays: 16, absentDays: 6, totalDays: 22, percentage: 73 },
    { id: '008', name: 'Putri Ayu Lestari', class: '12-TKR', month: 'Desember', year: 2024, presentDays: 20, absentDays: 2, totalDays: 22, percentage: 91 },
    { id: '009', name: 'Dika Ramadhan', class: '12-RPL', month: 'Desember', year: 2024, presentDays: 19, absentDays: 3, totalDays: 22, percentage: 86 },
  ]);

  const months = [
    { value: '01', label: 'Januari' },
    { value: '02', label: 'Februari' },
    { value: '03', label: 'Maret' },
    { value: '04', label: 'April' },
    { value: '05', label: 'Mei' },
    { value: '06', label: 'Juni' },
    { value: '07', label: 'Juli' },
    { value: '08', label: 'Agustus' },
    { value: '09', label: 'September' },
    { value: '10', label: 'Oktober' },
    { value: '11', label: 'November' },
    { value: '12', label: 'Desember' }
  ];

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-green-100 text-green-800';
    if (percentage >= 75) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus data kehadiran ${name}?`)) {
      alert('Data berhasil dihapus!');
    }
  };

  const handleEdit = (id: string, name: string) => {
    alert(`Edit data kehadiran ${name} (fitur akan segera hadir)`);
  };

  const handleExport = () => {
    alert('Export data kehadiran (fitur akan segera hadir)');
  };

  // Group attendance data by grade and class
  const tingkat1Data = attendanceData.filter(s => s.class.startsWith('10'));
  const tingkat2Data = attendanceData.filter(s => s.class.startsWith('11'));
  const tingkat3Data = attendanceData.filter(s => s.class.startsWith('12'));

  const tbsmData = attendanceData.filter(s => s.class.includes('TBSM'));
  const tkrData = attendanceData.filter(s => s.class.includes('TKR'));
  const rplData = attendanceData.filter(s => s.class.includes('RPL'));

  // Calculate totals
  const totalStudents = attendanceData.length;
  const totalPresentDays = attendanceData.reduce((sum, item) => sum + item.presentDays, 0);
  const totalAbsentDays = attendanceData.reduce((sum, item) => sum + item.absentDays, 0);
  const avgPercentage = Math.round(attendanceData.reduce((sum, item) => sum + item.percentage, 0) / totalStudents);

  const renderAttendanceTable = (dataList: AttendanceRecord[], title: string, color: string) => (
    <Card>
      <CardHeader>
        <CardTitle className={`flex items-center gap-2 ${color}`}>
          <Users className="h-5 w-5" />
          {title} ({dataList.length} siswa)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No</TableHead>
              <TableHead>Nama Siswa</TableHead>
              <TableHead>Kelas</TableHead>
              <TableHead>Hari Hadir</TableHead>
              <TableHead>Hari Tidak Hadir</TableHead>
              <TableHead>Persentase</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dataList.map((record, index) => (
              <TableRow key={record.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium">{record.name}</TableCell>
                <TableCell>{record.class}</TableCell>
                <TableCell className="text-green-600 font-medium">{record.presentDays}</TableCell>
                <TableCell className="text-red-600 font-medium">{record.absentDays}</TableCell>
                <TableCell>
                  <Badge className={getPercentageColor(record.percentage)}>
                    {record.percentage}%
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEdit(record.id, record.name)}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDelete(record.id, record.name)}
                    >
                      <Trash2 className="h-3 w-3" />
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
        <h2 className="text-3xl font-bold text-gray-800">Rekapitulasi Kehadiran</h2>
        <Button onClick={handleExport} className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export Data
        </Button>
      </div>

      {/* Filter Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Filter Data
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="space-y-2">
              <label className="text-sm font-medium">Bulan</label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Tahun</label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button>Filter</Button>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{totalStudents}</div>
            <p className="text-sm text-gray-600">Total Siswa</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{totalPresentDays}</div>
            <p className="text-sm text-gray-600">Total Hari Hadir</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{totalAbsentDays}</div>
            <p className="text-sm text-gray-600">Total Hari Tidak Hadir</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{avgPercentage}%</div>
            <p className="text-sm text-gray-600">Rata-rata Kehadiran</p>
          </CardContent>
        </Card>
      </div>

      {/* Attendance by Grade Level */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800">Rekapitulasi per Tingkat</h3>
        {renderAttendanceTable(tingkat1Data, 'Tingkat 1 (Kelas 10)', 'text-blue-700')}
        {renderAttendanceTable(tingkat2Data, 'Tingkat 2 (Kelas 11)', 'text-green-700')}
        {renderAttendanceTable(tingkat3Data, 'Tingkat 3 (Kelas 12)', 'text-purple-700')}
      </div>

      {/* Attendance by Major/Class */}  
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800">Rekapitulasi per Jurusan</h3>
        {renderAttendanceTable(tbsmData, 'Jurusan TBSM (Teknik dan Bisnis Sepeda Motor)', 'text-orange-700')}
        {renderAttendanceTable(tkrData, 'Jurusan TKR (Teknik Kendaraan Ringan)', 'text-cyan-700')}
        {renderAttendanceTable(rplData, 'Jurusan RPL (Rekayasa Perangkat Lunak)', 'text-pink-700')}
      </div>
    </div>
  );
}