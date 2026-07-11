import { useEffect, useState } from 'react';
import { Plus, Trash2, CheckCircle, XCircle } from 'lucide-react';

const STUDENT_API_URL = 'http://localhost:5000/api/students';
const ATTENDANCE_API_URL = 'http://localhost:5000/api/attendance';

const Attendance = () => {
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    attendanceDate: new Date().toISOString().split('T')[0],
    status: 'Present',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    void loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    setError('');

    try {
      await Promise.all([fetchStudents(), fetchRecords()]);
    } catch (err) {
      console.error(err);
      setError('Failed to load data. Please refresh the page.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStudents = async () => {
    const response = await fetch(STUDENT_API_URL);
    if (!response.ok) {
      throw new Error('Unable to load students');
    }
    const data = await response.json();
    setStudents(data);
    if (!formData.studentId && data.length > 0) {
      setFormData((prev) => ({ ...prev, studentId: data[0]._id }));
    }
  };

  const fetchRecords = async () => {
    const response = await fetch(ATTENDANCE_API_URL);
    if (!response.ok) {
      throw new Error('Unable to load attendance records');
    }
    const data = await response.json();
    setRecords(data);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');

    try {
      const payload = {
        studentid: formData.studentId,
        attendanceDate: formData.attendanceDate,
        status: formData.status,
      };

      const response = await fetch(ATTENDANCE_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.message || 'Unable to save attendance');
      }

      await fetchRecords();
      setFormData((prev) => ({ ...prev, attendanceDate: new Date().toISOString().split('T')[0], status: 'Present' }));
      if (students.length > 0) {
        setFormData((prev) => ({ ...prev, studentId: students[0]._id }));
      }
    } catch (err) {
      console.error(err);
      setError('Failed to save attendance. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const updateAttendanceStatus = async (attendanceId, status) => {
    setError('');
    try {
      const response = await fetch(`${ATTENDANCE_API_URL}/${attendanceId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error('Unable to update attendance status');
      }

      await fetchRecords();
    } catch (err) {
      console.error(err);
      setError('Failed to update attendance status. Please try again.');
    }
  };

  const deleteAttendance = async (attendanceId) => {
    const confirmed = window.confirm('Delete this attendance record?');
    if (!confirmed) return;

    setError('');
    try {
      const response = await fetch(`${ATTENDANCE_API_URL}/${attendanceId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Unable to delete attendance record');
      }

      await fetchRecords();
    } catch (err) {
      console.error(err);
      setError('Failed to delete attendance record. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Attendance Records</h1>

      {error && (
        <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b pb-2">Mark New Attendance</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Student</label>
                <select
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                >
                  <option value="" disabled>
                    -- Select a Student --
                  </option>
                  {students.map((student) => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.rollno})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  name="attendanceDate"
                  value={formData.attendanceDate}
                  onChange={handleInputChange}
                  required
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="Present"
                      checked={formData.status === 'Present'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Present</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="Absent"
                      checked={formData.status === 'Absent'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-rose-600 border-gray-300 focus:ring-rose-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Absent</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSaving || students.length === 0}
                className="w-full btn-primary mt-4 flex justify-center items-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Plus size={18} /> {isSaving ? 'Saving...' : 'Mark Attendance'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white/50 divide-y divide-gray-200">
                  {isLoading ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                        Loading attendance records...
                      </td>
                    </tr>
                  ) : records.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                        No attendance records yet.
                      </td>
                    </tr>
                  ) : (
                    records.map((record) => (
                      <tr key={record._id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{record.studentid?.name || 'Unknown'}</div>
                          <div className="text-xs text-gray-500">{record.studentid?.rollno || ''}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {formatDate(record.attendanceDate)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {record.status === 'Present' ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                              <CheckCircle size={12} /> Present
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-100">
                              <XCircle size={12} /> Absent
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end gap-2 items-center">
                            <select
                              value={record.status}
                              className="text-xs border-gray-300 rounded focus:ring-primary-500 focus:border-primary-500 py-1 pl-2 pr-6"
                              onChange={(e) => updateAttendanceStatus(record._id, e.target.value)}
                            >
                              <option value="Present">Present</option>
                              <option value="Absent">Absent</option>
                            </select>
                            <button
                              onClick={() => deleteAttendance(record._id)}
                              className="text-red-600 hover:text-red-900 p-1.5 rounded-md hover:bg-red-50 transition-colors ml-1"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
