import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Reports = () => {
  const [dateRange, setDateRange] = useState('thisMonth');
  const [selectedEmployee, setSelectedEmployee] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const employees = [
    { id: 'all', name: 'All Employees' },
    { id: 'EMP001', name: 'Jane Employee' },
    { id: 'EMP002', name: 'John Smith' },
    { id: 'EMP003', name: 'Sarah Johnson' },
    { id: 'EMP004', name: 'Michael Chen' },
  ];

  const departments = ['all', 'Engineering', 'Marketing', 'Sales', 'HR', 'Finance'];

  // Mock report data
  const reportData = [
    { id: 'EMP001', name: 'Jane Employee', department: 'Engineering', present: 20, absent: 2, late: 1, totalHours: 180 },
    { id: 'EMP002', name: 'John Smith', department: 'Engineering', present: 21, absent: 1, late: 1, totalHours: 189 },
    { id: 'EMP003', name: 'Sarah Johnson', department: 'Marketing', present: 18, absent: 4, late: 1, totalHours: 162 },
    { id: 'EMP004', name: 'Michael Chen', department: 'Engineering', present: 19, absent: 2, late: 2, totalHours: 171 },
  ];

  const filteredData = reportData.filter(record => {
    const matchesEmployee = selectedEmployee === 'all' || record.id === selectedEmployee;
    const matchesDepartment = selectedDepartment === 'all' || record.department === selectedDepartment;
    return matchesEmployee && matchesDepartment;
  });

  const handleExportCSV = () => {
    // Create CSV content
    const headers = ['Employee ID', 'Name', 'Department', 'Present Days', 'Absent Days', 'Late Days', 'Total Hours'];
    const rows = filteredData.map(record => [
      record.id,
      record.name,
      record.department,
      record.present,
      record.absent,
      record.late,
      record.totalHours
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);

    toast.success('Report exported successfully!');
  };

  const handleExportPDF = () => {
    toast.info('PDF export functionality will be implemented with backend integration');
  };

  // Calculate totals
  const totals = filteredData.reduce((acc, record) => {
    acc.present += record.present;
    acc.absent += record.absent;
    acc.late += record.late;
    acc.totalHours += record.totalHours;
    return acc;
  }, { present: 0, absent: 0, late: 0, totalHours: 0 });

  return (
    <div className="page-container fade-in" data-testid="reports-page">
      <div className="mb-8">
        <h1 className="section-title">Reports & Analytics</h1>
        <p className="text-gray-600 text-lg">Generate and export attendance reports</p>
      </div>

      {/* Filters */}
      <Card className="mb-6" data-testid="report-filters-card">
        <CardHeader>
          <CardTitle>Report Filters</CardTitle>
          <CardDescription>Customize your report parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Date Range</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger data-testid="date-range-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="thisWeek">This Week</SelectItem>
                  <SelectItem value="thisMonth">This Month</SelectItem>
                  <SelectItem value="lastMonth">Last Month</SelectItem>
                  <SelectItem value="last3Months">Last 3 Months</SelectItem>
                  <SelectItem value="thisYear">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Employee</label>
              <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                <SelectTrigger data-testid="employee-select">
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
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Department</label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger data-testid="department-select">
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

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        <div className="stat-card bg-gradient-to-br from-green-50 to-white border-2 border-green-200" data-testid="report-total-present">
          <p className="text-sm font-medium text-gray-600 mb-1">Total Present</p>
          <p className="text-3xl font-bold text-green-600">{totals.present}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-red-50 to-white border-2 border-red-200" data-testid="report-total-absent">
          <p className="text-sm font-medium text-gray-600 mb-1">Total Absent</p>
          <p className="text-3xl font-bold text-red-600">{totals.absent}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200" data-testid="report-total-late">
          <p className="text-sm font-medium text-gray-600 mb-1">Total Late</p>
          <p className="text-3xl font-bold text-yellow-600">{totals.late}</p>
        </div>
        <div className="stat-card bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200" data-testid="report-total-hours">
          <p className="text-sm font-medium text-gray-600 mb-1">Total Hours</p>
          <p className="text-3xl font-bold text-blue-600">{totals.totalHours}h</p>
        </div>
      </div>

      {/* Report Table */}
      <Card className="mb-6" data-testid="report-table-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Attendance Report</CardTitle>
              <CardDescription>Showing {filteredData.length} employee(s)</CardDescription>
            </div>
            <div className="flex space-x-3">
              <Button onClick={handleExportCSV} data-testid="export-csv-button">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export CSV
              </Button>
              <Button variant="outline" onClick={handleExportPDF} data-testid="export-pdf-button">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Export PDF
              </Button>
            </div>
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
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Present</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Absent</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Late</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Total Hours</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((record, index) => {
                  const totalDays = record.present + record.absent + record.late;
                  const attendancePercentage = Math.round((record.present / totalDays) * 100);
                  return (
                    <tr key={index} className="border-b hover:bg-gray-50 transition-colors" data-testid={`report-row-${index}`}>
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
                      <td className="py-3 px-4 text-center">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                          {record.present}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                          {record.absent}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
                          {record.late}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-900">{record.totalHours}h</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                          attendancePercentage >= 90 ? 'bg-green-100 text-green-700' :
                          attendancePercentage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {attendancePercentage}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-gradient-to-br from-blue-50 to-white" data-testid="report-info-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Report Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start space-x-2">
              <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Reports are generated in real-time based on current attendance data</span>
            </li>
            <li className="flex items-start space-x-2">
              <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>CSV exports include all filtered data with detailed attendance information</span>
            </li>
            <li className="flex items-start space-x-2">
              <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Use filters to customize reports for specific employees, departments, or date ranges</span>
            </li>
            <li className="flex items-start space-x-2">
              <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Attendance percentage is calculated as (Present Days / Total Working Days) × 100</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
