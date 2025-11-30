import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import StatCard from '@/components/StatCard';

const ManagerDashboard = ({ user }) => {
  const [stats] = useState({
    totalEmployees: 45,
    presentToday: 38,
    absentToday: 5,
    lateToday: 2
  });

  const [absentEmployees] = useState([
    { id: 'EMP012', name: 'Sarah Johnson', department: 'Marketing', reason: 'Sick Leave' },
    { id: 'EMP023', name: 'Michael Chen', department: 'Engineering', reason: 'Personal Leave' },
    { id: 'EMP034', name: 'Emily Davis', department: 'HR', reason: 'Vacation' },
    { id: 'EMP045', name: 'James Wilson', department: 'Sales', reason: 'Remote Work' },
    { id: 'EMP056', name: 'Lisa Anderson', department: 'Finance', reason: 'Sick Leave' },
  ]);

  const [lateArrivals] = useState([
    { id: 'EMP007', name: 'David Brown', department: 'Engineering', checkIn: '09:45 AM', delay: '45 mins' },
    { id: 'EMP019', name: 'Amanda Taylor', department: 'Marketing', checkIn: '09:30 AM', delay: '30 mins' },
  ]);

  const [weeklyTrend] = useState([
    { day: 'Mon', present: 42, absent: 3 },
    { day: 'Tue', present: 41, absent: 4 },
    { day: 'Wed', present: 43, absent: 2 },
    { day: 'Thu', present: 40, absent: 5 },
    { day: 'Fri', present: 38, absent: 7 },
  ]);

  const [departmentStats] = useState([
    { name: 'Engineering', total: 15, present: 13, percentage: 87 },
    { name: 'Marketing', total: 10, present: 9, percentage: 90 },
    { name: 'Sales', total: 12, present: 10, percentage: 83 },
    { name: 'HR', total: 5, present: 4, percentage: 80 },
    { name: 'Finance', total: 3, present: 2, percentage: 67 },
  ]);

  return (
    <div className="page-container fade-in" data-testid="manager-dashboard">
      <div className="mb-8">
        <h1 className="section-title">Team Overview</h1>
        <p className="text-gray-600 text-lg">Monitor your team's attendance and performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Employees"
          value={stats.totalEmployees}
          icon="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
          color="blue"
          trend="Active workforce"
        />
        <StatCard
          title="Present Today"
          value={stats.presentToday}
          icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          color="green"
          trend={`${Math.round((stats.presentToday / stats.totalEmployees) * 100)}% attendance rate`}
        />
        <StatCard
          title="Absent Today"
          value={stats.absentToday}
          icon="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          color="red"
          trend="Requires attention"
        />
        <StatCard
          title="Late Arrivals"
          value={stats.lateToday}
          icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          color="yellow"
          trend="Today"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Weekly Attendance Trend */}
        <Card data-testid="weekly-trend-card">
          <CardHeader>
            <CardTitle>Weekly Attendance Trend</CardTitle>
            <CardDescription>This week's attendance pattern</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyTrend.map((day, index) => (
                <div key={index} className="flex items-center space-x-4" data-testid={`trend-day-${day.day}`}>
                  <div className="w-12 text-sm font-semibold text-gray-700">{day.day}</div>
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-end pr-3 text-white text-xs font-semibold transition-all"
                        style={{ width: `${(day.present / stats.totalEmployees) * 100}%` }}
                      >
                        {day.present}
                      </div>
                    </div>
                  </div>
                  <div className="w-16 text-sm text-gray-600">{Math.round((day.present / stats.totalEmployees) * 100)}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Department-wise Attendance */}
        <Card data-testid="department-stats-card">
          <CardHeader>
            <CardTitle>Department-wise Attendance</CardTitle>
            <CardDescription>Today's attendance by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentStats.map((dept, index) => (
                <div key={index} className="space-y-2" data-testid={`dept-${dept.name.toLowerCase()}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">{dept.name}</span>
                    <span className="text-sm text-gray-600">{dept.present}/{dept.total}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        dept.percentage >= 85 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                        dept.percentage >= 70 ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                        'bg-gradient-to-r from-red-500 to-rose-500'
                      }`}
                      style={{ width: `${dept.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Absent Employees */}
        <Card data-testid="absent-employees-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Absent Employees Today</CardTitle>
                <CardDescription>{absentEmployees.length} employees are absent</CardDescription>
              </div>
              <Link to="/all-attendance">
                <Button variant="outline" size="sm" data-testid="view-all-attendance-button">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {absentEmployees.map((emp, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100" data-testid={`absent-employee-${index}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-red-500 flex items-center justify-center text-white font-semibold">
                      {emp.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{emp.name}</p>
                      <p className="text-sm text-gray-600">{emp.id} • {emp.department}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-red-200 text-red-800 px-3 py-1 rounded-full font-semibold">{emp.reason}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Late Arrivals */}
        <Card data-testid="late-arrivals-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Late Arrivals Today</CardTitle>
                <CardDescription>{lateArrivals.length} employees arrived late</CardDescription>
              </div>
              <Link to="/all-attendance">
                <Button variant="outline" size="sm" data-testid="view-late-arrivals-button">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lateArrivals.length > 0 ? (
                lateArrivals.map((emp, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-100" data-testid={`late-employee-${index}`}>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center text-white font-semibold">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{emp.name}</p>
                        <p className="text-sm text-gray-600">{emp.id} • {emp.department}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{emp.checkIn}</p>
                      <p className="text-xs text-yellow-700">{emp.delay} late</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>No late arrivals today!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ManagerDashboard;
