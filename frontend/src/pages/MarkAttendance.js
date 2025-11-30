import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const MarkAttendance = ({ user }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [todayStatus, setTodayStatus] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Check stored status
    const storedStatus = localStorage.getItem('todayStatus');
    if (storedStatus) {
      setTodayStatus(JSON.parse(storedStatus));
    }

    return () => clearInterval(timer);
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
    toast.success('Checked in successfully! Have a productive day!');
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
    toast.success('Checked out successfully! See you tomorrow!');
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="page-container fade-in" data-testid="mark-attendance-page">
      <div className="mb-8">
        <h1 className="section-title">Mark Attendance</h1>
        <p className="text-gray-600 text-lg">Record your check-in and check-out time</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Current Time Display */}
        <Card className="bg-gradient-to-br from-blue-50 via-white to-green-50 border-2 border-blue-200" data-testid="current-time-card">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-gray-600 text-lg">{formatDate(currentTime)}</p>
              <p className="text-6xl font-bold text-gray-900 font-mono" data-testid="current-time-display">{formatTime(currentTime)}</p>
            </div>
          </CardContent>
        </Card>

        {/* Status Card */}
        <Card className="border-2" data-testid="status-card">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Today's Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Check In Section */}
              <div className="flex items-center justify-between p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    todayStatus?.checkedIn ? 'bg-gradient-to-br from-green-500 to-emerald-500' : 'bg-gradient-to-br from-gray-300 to-gray-400'
                  }`}>
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">Check In</p>
                    {todayStatus?.checkedIn ? (
                      <p className="text-2xl font-bold text-green-600" data-testid="check-in-time">{todayStatus.checkInTime}</p>
                    ) : (
                      <p className="text-gray-500">Not checked in yet</p>
                    )}
                  </div>
                </div>
                {!todayStatus?.checkedIn && (
                  <Button size="lg" onClick={handleCheckIn} className="px-8" data-testid="check-in-action-button">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Check In Now
                  </Button>
                )}
                {todayStatus?.checkedIn && (
                  <div className="flex items-center space-x-2 text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Completed</span>
                  </div>
                )}
              </div>

              {/* Check Out Section */}
              <div className="flex items-center justify-between p-6 bg-purple-50 rounded-xl border-2 border-purple-200">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    todayStatus?.checkedOut ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-gradient-to-br from-gray-300 to-gray-400'
                  }`}>
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">Check Out</p>
                    {todayStatus?.checkedOut ? (
                      <p className="text-2xl font-bold text-purple-600" data-testid="check-out-time">{todayStatus.checkOutTime}</p>
                    ) : (
                      <p className="text-gray-500">Not checked out yet</p>
                    )}
                  </div>
                </div>
                {todayStatus?.checkedIn && !todayStatus?.checkedOut && (
                  <Button size="lg" onClick={handleCheckOut} variant="outline" className="px-8 border-2" data-testid="check-out-action-button">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Check Out Now
                  </Button>
                )}
                {!todayStatus?.checkedIn && (
                  <span className="text-gray-500 text-sm">Check in first</span>
                )}
                {todayStatus?.checkedOut && (
                  <div className="flex items-center space-x-2 text-purple-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Completed</span>
                  </div>
                )}
              </div>

              {/* Summary */}
              {todayStatus?.checkedIn && todayStatus?.checkedOut && (
                <div className="p-6 bg-green-50 rounded-xl border-2 border-green-200 text-center" data-testid="day-complete-summary">
                  <svg className="w-16 h-16 mx-auto mb-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Day Complete!</h3>
                  <p className="text-gray-600">You've successfully completed your attendance for today.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="bg-gradient-to-br from-gray-50 to-white" data-testid="info-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Important Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>Check in before 9:00 AM to be marked as on-time</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>Check in between 9:01 AM - 9:30 AM will be marked as late</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>Remember to check out at the end of your workday</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 mt-0.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>Your attendance data is automatically saved and synced</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarkAttendance;
