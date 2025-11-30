import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import StatCard from '@/components/StatCard';

const EmployeeDashboard = ({ user }) => {
  const [todayStatus, setTodayStatus] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState({
    present: 18,
    absent: 2,
    late: 3,
    totalHours: 156
  });
  const [recentAttendance, setRecentAttendance] = useState([
    { date: '2025-01-29', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: '2025-01-28', status: 'present', checkIn: '08:55 AM', checkOut: '05:55 PM', hours: 9 },
    { date: '2025-01-27', status: 'late', checkIn: '09:45 AM', checkOut: '06:45 PM', hours: 9 },
    { date: '2025-01-26', status: 'present', checkIn: '09:05 AM', checkOut: '06:05 PM', hours: 9 },
    { date: '2025-01-25', status: 'present', checkIn: '08:50 AM', checkOut: '05:50 PM', hours: 9 },
  ]);

  useEffect(() => {
    // Check if already checked in today
    const storedStatus = localStorage.getItem('todayStatus');
    if (storedStatus) {
      setTodayStatus(JSON.parse(storedStatus));
    }
  }, []);

  const handleCheckIn = () => {
    const now = new Date();
    const status = {
      checkedIn: true,
      checkInTime: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: now.toLocaleDateString()
    };
    setTodayStatus(status);
    localStorage.setItem('todayStatus', JSON.stringify(status));
    toast.success('Checked in successfully!');
  };

  const handleCheckOut = () => {
    const now = new Date();
    const updatedStatus = {
      ...todayStatus,
      checkedOut: true,
      checkOutTime: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    setTodayStatus(updatedStatus);
    localStorage.setItem('todayStatus', JSON.stringify(updatedStatus));
    toast.success('Checked out successfully!');
  };

  return (
    <div className="page-container fade-in" data-testid="employee-dashboard">
      <div className="mb-8">
        <h1 className="section-title">Welcome back, {user.name}!</h1>
        <p className="text-gray-600 text-lg">Here's your attendance overview for today</p>
      </div>

      {/* Quick Check In/Out */}
      <Card className="mb-8 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white" data-testid="check-in-out-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Today's Attendance</span>
          </CardTitle>
          <CardDescription>Mark your check-in and check-out time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              {!todayStatus ? (
                <div className="text-center md:text-left">
                  <p className="text-2xl font-bold text-gray-900 mb-1">Not Checked In</p>
                  <p className="text-gray-600">Start your day by checking in</p>
                </div>
              ) : todayStatus.checkedOut ? (
                <div className="text-center md:text-left">
                  <p className="text-2xl font-bold text-green-600 mb-1">Day Complete</p>
                  <p className="text-gray-600">Check In: {todayStatus.checkInTime} • Check Out: {todayStatus.checkOutTime}</p>
                </div>
              ) : (
                <div className="text-center md:text-left">
                  <p className="text-2xl font-bold text-blue-600 mb-1">Checked In</p>
                  <p className="text-gray-600">Check In Time: {todayStatus.checkInTime}</p>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {!todayStatus ? (
                <Button size="lg" onClick={handleCheckIn} className="px-8" data-testid="check-in-button">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Check In
                </Button>
              ) : !todayStatus.checkedOut ? (
                <Button size="lg" onClick={handleCheckOut} variant="outline" className="px-8" data-testid="check-out-button">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Check Out
                </Button>
              ) : (
                <Button size="lg" disabled className="px-8">
                  Completed
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Present Days"
          value={monthlyStats.present}
          icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          color="green"
          trend="+2 from last month"
        />
        <StatCard
          title="Absent Days"
          value={monthlyStats.absent}
          icon="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          color="red"
          trend="-1 from last month"
        />
        <StatCard
          title="Late Arrivals"
          value={monthlyStats.late}
          icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          color="yellow"
          trend="Same as last month"
        />
        <StatCard
          title="Total Hours"
          value={`${monthlyStats.totalHours}h`}
          icon="M13 10V3L4 14h7v7l9-11h-7z"
          color="blue"
          trend="+8h from last month"
        />
      </div>

      {/* Recent Attendance */}
      <Card data-testid="recent-attendance-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Attendance</CardTitle>
              <CardDescription>Your attendance for the last 7 days</CardDescription>
            </div>
            <Link to="/my-attendance">
              <Button variant="outline" data-testid="view-full-history-button">
                View Full History
              </Button>
            </Link>
          </div>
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
                {recentAttendance.map((record, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 transition-colors" data-testid={`attendance-row-${index}`}>
                    <td className="py-3 px-4">{new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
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
    </div>
  );
};

export default EmployeeDashboard;
