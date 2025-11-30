import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { addMonths, subMonths, format, isSameDay } from 'date-fns';

const MyAttendanceHistory = ({ user }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' or 'table'
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Mock attendance data
  const attendanceData = [
    { date: new Date(2025, 0, 29), status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: new Date(2025, 0, 28), status: 'present', checkIn: '08:55 AM', checkOut: '05:55 PM', hours: 9 },
    { date: new Date(2025, 0, 27), status: 'late', checkIn: '09:45 AM', checkOut: '06:45 PM', hours: 9 },
    { date: new Date(2025, 0, 26), status: 'present', checkIn: '09:05 AM', checkOut: '06:05 PM', hours: 9 },
    { date: new Date(2025, 0, 25), status: 'present', checkIn: '08:50 AM', checkOut: '05:50 PM', hours: 9 },
    { date: new Date(2025, 0, 24), status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: new Date(2025, 0, 23), status: 'late', checkIn: '09:30 AM', checkOut: '06:30 PM', hours: 9 },
    { date: new Date(2025, 0, 22), status: 'present', checkIn: '08:45 AM', checkOut: '05:45 PM', hours: 9 },
    { date: new Date(2025, 0, 21), status: 'present', checkIn: '09:10 AM', checkOut: '06:10 PM', hours: 9 },
    { date: new Date(2025, 0, 20), status: 'absent', checkIn: '-', checkOut: '-', hours: 0 },
    { date: new Date(2025, 0, 19), status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: new Date(2025, 0, 18), status: 'halfday', checkIn: '09:00 AM', checkOut: '01:00 PM', hours: 4 },
  ];

  const getAttendanceForDate = (date) => {
    return attendanceData.find(record => isSameDay(record.date, date));
  };

  const getDayClassName = (date) => {
    const record = getAttendanceForDate(date);
    if (!record) return '';
    
    const baseClass = 'relative font-semibold';
    switch (record.status) {
      case 'present':
        return `${baseClass} text-green-700 bg-green-100 hover:bg-green-200`;
      case 'absent':
        return `${baseClass} text-red-700 bg-red-100 hover:bg-red-200`;
      case 'late':
        return `${baseClass} text-yellow-700 bg-yellow-100 hover:bg-yellow-200`;
      case 'halfday':
        return `${baseClass} text-purple-700 bg-purple-100 hover:bg-purple-200`;
      default:
        return baseClass;
    }
  };

  const selectedRecord = selectedDate ? getAttendanceForDate(selectedDate) : null;

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const monthlyStats = {
    present: attendanceData.filter(r => r.status === 'present').length,
    absent: attendanceData.filter(r => r.status === 'absent').length,
    late: attendanceData.filter(r => r.status === 'late').length,
    halfday: attendanceData.filter(r => r.status === 'halfday').length,
  };

  return (
    <div className="page-container fade-in" data-testid="my-attendance-history-page">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="section-title">My Attendance History</h1>
          <p className="text-gray-600 text-lg">View your attendance records and patterns</p>
        </div>
        <Select value={viewMode} onValueChange={setViewMode}>
          <SelectTrigger className="w-40" data-testid="view-mode-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="calendar">Calendar View</SelectItem>
            <SelectItem value="table">Table View</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Monthly Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="stat-card bg-gradient-to-br from-green-50 to-white border-2 border-green-200" data-testid="stat-present">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Present</p>
              <p className="text-3xl font-bold text-green-600">{monthlyStats.present}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="stat-card bg-gradient-to-br from-red-50 to-white border-2 border-red-200" data-testid="stat-absent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Absent</p>
              <p className="text-3xl font-bold text-red-600">{monthlyStats.absent}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="stat-card bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200" data-testid="stat-late">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Late</p>
              <p className="text-3xl font-bold text-yellow-600">{monthlyStats.late}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="stat-card bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200" data-testid="stat-halfday">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Half Day</p>
              <p className="text-3xl font-bold text-purple-600">{monthlyStats.halfday}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'calendar' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <Card className="lg:col-span-2" data-testid="calendar-view">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Attendance Calendar</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={handlePrevMonth} data-testid="prev-month-button">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </Button>
                  <span className="text-sm font-semibold">{format(currentMonth, 'MMMM yyyy')}</span>
                  <Button variant="outline" size="sm" onClick={handleNextMonth} data-testid="next-month-button">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </div>
              </div>
              <CardDescription>Click on a date to view details</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                modifiers={{
                  present: (date) => getAttendanceForDate(date)?.status === 'present',
                  absent: (date) => getAttendanceForDate(date)?.status === 'absent',
                  late: (date) => getAttendanceForDate(date)?.status === 'late',
                  halfday: (date) => getAttendanceForDate(date)?.status === 'halfday',
                }}
                modifiersClassNames={{
                  present: 'text-green-700 bg-green-100 hover:bg-green-200 font-semibold',
                  absent: 'text-red-700 bg-red-100 hover:bg-red-200 font-semibold',
                  late: 'text-yellow-700 bg-yellow-100 hover:bg-yellow-200 font-semibold',
                  halfday: 'text-purple-700 bg-purple-100 hover:bg-purple-200 font-semibold',
                }}
                className="rounded-lg border"
              />
              {/* Legend */}
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-green-200"></div>
                  <span className="text-sm text-gray-600">Present</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-red-200"></div>
                  <span className="text-sm text-gray-600">Absent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-yellow-200"></div>
                  <span className="text-sm text-gray-600">Late</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-purple-200"></div>
                  <span className="text-sm text-gray-600">Half Day</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Panel */}
          <Card data-testid="details-panel">
            <CardHeader>
              <CardTitle>Details</CardTitle>
              <CardDescription>Selected date information</CardDescription>
            </CardHeader>
            <CardContent>
              {selectedRecord ? (
                <div className="space-y-4">
                  <div className="text-center pb-4 border-b">
                    <p className="text-sm text-gray-600 mb-2">Date</p>
                    <p className="text-lg font-bold text-gray-900">{format(selectedDate, 'MMMM dd, yyyy')}</p>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Status</p>
                      <span className={`status-badge status-${selectedRecord.status}`}>
                        {selectedRecord.status.charAt(0).toUpperCase() + selectedRecord.status.slice(1)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Check In</p>
                      <p className="text-lg font-semibold text-gray-900">{selectedRecord.checkIn}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Check Out</p>
                      <p className="text-lg font-semibold text-gray-900">{selectedRecord.checkOut}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Hours</p>
                      <p className="text-lg font-semibold text-gray-900">{selectedRecord.hours} hours</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p>Select a date to view details</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Table View */
        <Card data-testid="table-view">
          <CardHeader>
            <CardTitle>Attendance Records</CardTitle>
            <CardDescription>Complete list of your attendance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Check In</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Check Out</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((record, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50 transition-colors" data-testid={`table-row-${index}`}>
                      <td className="py-3 px-4">{format(record.date, 'MMM dd, yyyy')}</td>
                      <td className="py-3 px-4">
                        <span className={`status-badge status-${record.status}`}>
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{record.checkIn}</td>
                      <td className="py-3 px-4 text-gray-700">{record.checkOut}</td>
                      <td className="py-3 px-4 font-semibold text-gray-900">{record.hours}h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MyAttendanceHistory;
