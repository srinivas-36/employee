import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { addMonths, subMonths, format, isSameDay } from 'date-fns';

const TeamCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedEmployee, setSelectedEmployee] = useState('all');

  // Mock team data
  const employees = [
    { id: 'all', name: 'All Employees' },
    { id: 'EMP001', name: 'Jane Employee' },
    { id: 'EMP002', name: 'John Smith' },
    { id: 'EMP003', name: 'Sarah Johnson' },
    { id: 'EMP004', name: 'Michael Chen' },
  ];

  // Mock attendance data for team
  const teamAttendance = [
    { employeeId: 'EMP001', date: new Date(2025, 0, 29), status: 'present' },
    { employeeId: 'EMP002', date: new Date(2025, 0, 29), status: 'present' },
    { employeeId: 'EMP003', date: new Date(2025, 0, 29), status: 'absent' },
    { employeeId: 'EMP004', date: new Date(2025, 0, 29), status: 'late' },
    { employeeId: 'EMP001', date: new Date(2025, 0, 28), status: 'present' },
    { employeeId: 'EMP002', date: new Date(2025, 0, 28), status: 'late' },
    { employeeId: 'EMP003', date: new Date(2025, 0, 28), status: 'present' },
    { employeeId: 'EMP004', date: new Date(2025, 0, 28), status: 'present' },
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const getAttendanceForDate = (date) => {
    return teamAttendance.filter(record => {
      const matchesDate = isSameDay(record.date, date);
      const matchesEmployee = selectedEmployee === 'all' || record.employeeId === selectedEmployee;
      return matchesDate && matchesEmployee;
    });
  };

  const getDayClassName = (date) => {
    const records = getAttendanceForDate(date);
    if (records.length === 0) return '';
    
    // Count statuses
    const statusCounts = records.reduce((acc, record) => {
      acc[record.status] = (acc[record.status] || 0) + 1;
      return acc;
    }, {});

    // Determine dominant status
    const maxStatus = Object.entries(statusCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    
    const baseClass = 'relative font-semibold';
    switch (maxStatus) {
      case 'present':
        return `${baseClass} text-green-700 bg-green-100 hover:bg-green-200`;
      case 'absent':
        return `${baseClass} text-red-700 bg-red-100 hover:bg-red-200`;
      case 'late':
        return `${baseClass} text-yellow-700 bg-yellow-100 hover:bg-yellow-200`;
      default:
        return baseClass;
    }
  };

  const selectedDayRecords = selectedDate ? getAttendanceForDate(selectedDate) : [];

  // Calculate stats for selected employee/all
  const relevantAttendance = selectedEmployee === 'all' 
    ? teamAttendance 
    : teamAttendance.filter(r => r.employeeId === selectedEmployee);

  const stats = {
    present: relevantAttendance.filter(r => r.status === 'present').length,
    absent: relevantAttendance.filter(r => r.status === 'absent').length,
    late: relevantAttendance.filter(r => r.status === 'late').length,
  };

  return (
    <div className="page-container fade-in" data-testid="team-calendar-page">
      <div className="mb-8">
        <h1 className="section-title">Team Calendar</h1>
        <p className="text-gray-600 text-lg">Visual overview of team attendance</p>
      </div>

      {/* Employee Filter */}
      <Card className="mb-6" data-testid="employee-filter-card">
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">View attendance for:</label>
            <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger className="w-64" data-testid="employee-filter-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {employees.map(emp => (
                  <SelectItem key={emp.id} value={emp.id}>
                    {emp.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="stat-card bg-gradient-to-br from-green-50 to-white border-2 border-green-200" data-testid="calendar-stat-present">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Present Days</p>
              <p className="text-3xl font-bold text-green-600">{stats.present}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="stat-card bg-gradient-to-br from-red-50 to-white border-2 border-red-200" data-testid="calendar-stat-absent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Absent Days</p>
              <p className="text-3xl font-bold text-red-600">{stats.absent}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="stat-card bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200" data-testid="calendar-stat-late">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Late Days</p>
              <p className="text-3xl font-bold text-yellow-600">{stats.late}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2" data-testid="team-calendar-view">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Attendance Calendar</CardTitle>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={handlePrevMonth} data-testid="calendar-prev-month">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Button>
                <span className="text-sm font-semibold">{format(currentMonth, 'MMMM yyyy')}</span>
                <Button variant="outline" size="sm" onClick={handleNextMonth} data-testid="calendar-next-month">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </div>
            <CardDescription>Click on a date to see who was present/absent</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              month={currentMonth}
              onMonthChange={setCurrentMonth}
              modifiers={{
                hasAttendance: (date) => getAttendanceForDate(date).length > 0,
              }}
              modifiersClassNames={{
                hasAttendance: 'font-semibold border-2 border-blue-300',
              }}
              className="rounded-lg border"
            />
            {/* Legend */}
            <div className="mt-6 space-y-2">
              <p className="text-sm font-semibold text-gray-700 mb-3">Legend:</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-green-200"></div>
                  <span className="text-sm text-gray-600">Mostly Present</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-red-200"></div>
                  <span className="text-sm text-gray-600">Mostly Absent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-yellow-200"></div>
                  <span className="text-sm text-gray-600">Mostly Late</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details Panel */}
        <Card data-testid="calendar-details-panel">
          <CardHeader>
            <CardTitle>Date Details</CardTitle>
            <CardDescription>
              {selectedDate ? format(selectedDate, 'MMMM dd, yyyy') : 'Select a date'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedDayRecords.length > 0 ? (
              <div className="space-y-4">
                <div className="text-sm font-semibold text-gray-700 mb-3">
                  {selectedEmployee === 'all' 
                    ? `${selectedDayRecords.length} employee(s) records` 
                    : 'Employee status'}
                </div>
                <div className="space-y-2">
                  {selectedDayRecords.map((record, index) => {
                    const employee = employees.find(e => e.id === record.employeeId);
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg" data-testid={`calendar-detail-${index}`}>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center text-white text-xs font-semibold">
                            {employee?.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{employee?.name}</p>
                            <p className="text-xs text-gray-500">{record.employeeId}</p>
                          </div>
                        </div>
                        <span className={`status-badge status-${record.status}`}>
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>No records for this date</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeamCalendar;
