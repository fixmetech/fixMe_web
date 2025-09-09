import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STATUS_COLORS } from '../../../utils/constant';
import { formatTime } from '../../../utils/helpers';
import { Edit, Trash2 } from 'lucide-react';

const Calendar = ({ appointments, onEdit, onDelete }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const previousMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const getAppointmentsForDate = (day) => {
    const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.filter(apt => apt.date === dateString);
  };

  const renderCalendarDays = () => {
    const days = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-32 border border-gray-200"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayAppointments = getAppointmentsForDate(day);
      const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();

      days.push(
        <div
          key={day}
          className={`h-32 border border-gray-200 p-2 overflow-y-auto relative ${
            isToday ? 'bg-blue-50 border-blue-300' : 'bg-white hover:bg-gray-50'
          } transition-colors`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className={`text-sm font-medium ${isToday ? 'text-blue-700' : 'text-gray-900'}`}>
              {day}
            </span>
            {dayAppointments.length > 0 && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {dayAppointments.length}
              </span>
            )}
          </div>

          <div className="space-y-1">
            {dayAppointments.map((appointment) => {
              // Get left border color based on status
              const statusKey = appointment.status.toLowerCase();
              const borderColor = STATUS_COLORS[statusKey]?.border || 'border-gray-200';

              return (
                <div
                  key={appointment.id}
                  className={`text-xs p-1 rounded-md bg-white shadow-sm hover:shadow-md transition-shadow relative border-l-4 ${borderColor}`}
                >
                  <div className="font-medium text-gray-900 truncate">{formatTime(appointment.time)}</div>
                  <div className="text-gray-600 truncate">{appointment.customerName}</div>
                  <div className="text-gray-500 truncate">{appointment.serviceName}</div>

                  {appointment.type === "task" && (
                      <div className="absolute top-1 right-1 flex space-x-1">
                        <button onClick={() => onEdit(appointment)} className="p-1 hover:bg-gray-100 rounded">
                          <Edit className="w-3 h-3 text-blue-500" />
                        </button>
                        <button onClick={() => onDelete(appointment.id)} className="p-1 hover:bg-gray-100 rounded">
                          <Trash2 className="w-3 h-3 text-red-500" />
                        </button>
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="p-3">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Calendar</h1>
          <p className="text-gray-600">View and manage appointments in calendar format</p>
        </div>
        <div className="flex space-x-2">
          <button onClick={previousMonth} className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextMonth} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-200">
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((day) => (
            <div key={day} className="p-4 text-center font-medium text-gray-700 bg-gray-50 border-r border-gray-200 last:border-r-0">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">{renderCalendarDays()}</div>
      </div>

      {/* Status Legend */}
      {/* Status Legend */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Guide</h3>
        <div className="flex flex-wrap gap-4">
          {Object.entries(STATUS_COLORS).map(([status, colors]) => (
            <div key={status} className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${colors.bg} border ${colors.border}`}></div>
              <span className={`text-sm ${colors.text}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Calendar;
