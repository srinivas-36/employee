import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const AllEmployeesAttendance = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  // Mock employee attendance data
  const allAttendance = [
    { id: 'EMP001', name: 'Jane Employee', department: 'Engineering', date: '2025-01-29', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { id: 'EMP002', name: 'John Smith', department: 'Engineering', date: '2025-01-29', status: 'present', checkIn: '08:55 AM', checkOut: '05:55 PM', hours: 9 },
    { id: 'EMP003', name: 'Sarah Johnson', department: 'Marketing', date: '2025-01-29', status: 'absent', checkIn: '-', checkOut: '-', hours: 0 },
    { id: 'EMP004', name: 'Michael Chen', department: 'Engineering', date: '2025-01-29', status: 'late', checkIn: '09:45 AM', checkOut: '06:45 PM', hours: 9 },
    { id: 'EMP005', name: 'Emily Davis', department: 'HR', date: '2025-01-29', status: 'present', checkIn: '09:05 AM', checkOut: '06:05 PM', hours: 9 },
    { id: 'EMP006', name: 'David Brown', department: 'Engineering', date: '2025-01-29', status: 'late', checkIn: '09:30 AM', checkOut: '06:30 PM', hours: 9 },
    { id: 'EMP007', name: 'Amanda Taylor', department: 'Marketing', date: '2025-01-29', status: 'present', checkIn: '08:50 AM', checkOut: '05:50 PM', hours: 9 },
    { id: 'EMP008', name: 'James Wilson', department: 'Sales', date: '2025-01-29', status: 'absent', checkIn: '-', checkOut: '-', hours: 0 },
    { id: 'EMP009', name: 'Lisa Anderson', department: 'Finance', date: '2025-01-29', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { id: 'EMP010', name: 'Robert Martinez', department: 'Engineering', date: '2025-01-29', status: 'present', checkIn: '08:45 AM', checkOut: '05:45 PM', hours: 9 },
    { id: 'EMP011', name: 'Jennifer Lee', department: 'Marketing', date: '2025-01-29', status: 'halfday', checkIn: '09:00 AM', checkOut: '01:00 PM', hours: 4 },
    { id: 'EMP012', name: 'William Garcia', department: 'Sales', date: '2025-01-29', status: 'present', checkIn: '09:10 AM', checkOut: '06:10 PM', hours: 9 },
  ];

  const departments = ['all', 'Engineering', 'Marketing', 'Sales', 'HR', 'Finance'];

  // Filter attendance
  const filteredAttendance = allAttendance.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         record.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || record.department === departmentFilter;
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const stats = {
    total: filteredAttendance.length,
    present: filteredAttendance.filter(r => r.status === 'present').length,
    absent: filteredAttendance.filter(r => r.status === 'absent').length,
    late: filteredAttendance.filter(r => r.status === 'late').length,
    halfday: filteredAttendance.filter(r => r.status === 'halfday').length,
  };

  return (
    <div className="page-container fade-in" data-testid="all-employees-attendance-page">
      <div className="mb-8">
        <h1 className="section-title">All Employees Attendance</h1>
        <p className="text-gray-600 text-lg">View and manage team attendance records</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="stat-card bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200" data-testid="total-employees-stat">
          <p className="text-sm font-medium text-gray-600 mb-1">Total</p>
          <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-green-50 to-white border-2 border-green-200" data-testid="present-stat">
          <p className="text-sm font-medium text-gray-600 mb-1">Present</p>
          <p className="text-3xl font-bold text-green-600">{stats.present}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-red-50 to-white border-2 border-red-200" data-testid="absent-stat">
          <p className="text-sm font-medium text-gray-600 mb-1">Absent</p>
          <p className="text-3xl font-bold text-red-600">{stats.absent}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200" data-testid="late-stat">
          <p className="text-sm font-medium text-gray-600 mb-1">Late</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.late}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200" data-testid="halfday-stat">
          <p className="text-sm font-medium text-gray-600 mb-1">Half Day</p>
          <p className="text-3xl font-bold text-purple-600">{stats.halfday}</p>
        </div>
      </div>

      {/* Filters */}
      <Card className="mb-6" data-testid="filters-card">
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Search and filter attendance records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Search Employee</label>
              <Input
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="search-employee-input"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger data-testid="status-filter-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="present">Present</SelectItem>
                  <SelectItem value="absent">Absent</SelectItem>
                  <SelectItem value="late">Late</SelectItem>
                  <SelectItem value="halfday">Half Day</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Department</label>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger data-testid="department-filter-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card data-testid="attendance-table-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Attendance Records</CardTitle>
              <CardDescription>Showing {filteredAttendance.length} records</CardDescription>
            </div>
            <Button variant="outline" data-testid="refresh-button">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Employee ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Department</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Check In</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Check Out</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Hours</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendance.length > 0 ? (
                  filteredAttendance.map((record, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50 transition-colors" data-testid={`employee-row-${index}`}>
                      <td className="py-3 px-4 font-medium text-gray-900">{record.id}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center text-white text-sm font-semibold">
                            {record.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-gray-900">{record.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{record.department}</td>
                      <td className="py-3 px-4">
                        <span className={`status-badge status-${record.status}`}>
                          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{record.checkIn}</td>
                      <td className="py-3 px-4 text-gray-700">{record.checkOut}</td>
                      <td className="py-3 px-4 font-semibold text-gray-900">{record.hours}h</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="py-12 text-center text-gray-500">
                      <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                      <p>No records found</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AllEmployeesAttendance;
