import React, { useState } from 'react';
import { Clock, Save, X, Pencil, Plus } from 'lucide-react';
import { BUSINESS_HOURS } from '../../../utils/constant';

const OperatingHours = ({ businessData, setBusinessData }) => {
  const days = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' }
  ];

  const [showHolidaySection, setShowHolidaySection] = useState(false);
  const [holidays, setHolidays] = useState([]);
  const [holidayForm, setHolidayForm] = useState({ date: '', label: '', editIndex: null });

  const updateOperatingHours = (day, field, value) => {
    setBusinessData({
      ...businessData,
      operatingHours: {
        ...businessData.operatingHours,
        [day]: {
          ...businessData.operatingHours[day],
          [field]: value
        }
      }
    });
  };

  const handleSave = () => {
    console.log('Saving operating hours:', businessData.operatingHours);
    console.log('Special holidays:', holidays);
    alert('Operating hours and holidays saved successfully!');
  };

  const getMinSelectableDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 3);
    return today.toISOString().split('T')[0];
  }

  const handleAddOrUpdateHoliday = () => {
    if (!holidayForm.date || !holidayForm.label) return;

    const updatedHolidays = [...holidays];
    if (holidayForm.editIndex !== null) {
      updatedHolidays[holidayForm.editIndex] = {
        date: holidayForm.date,
        label: holidayForm.label
      };
    } else {
      updatedHolidays.push({ date: holidayForm.date, label: holidayForm.label });
    }
    setHolidays(updatedHolidays);
    setHolidayForm({ date: '', label: '', editIndex: null });
  };

  const handleEditHoliday = (index) => {
    const holiday = holidays[index];
    setHolidayForm({ date: holiday.date, label: holiday.label, editIndex: index });
  };

  const handleDeleteHoliday = (index) => {
    const updatedHolidays = holidays.filter((_, i) => i !== index);
    setHolidays(updatedHolidays);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Operating Hours</h3>
        </div>
        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Regular Operating Hours */}
      <div className="space-y-4">
        {days.map((day) => {
          const dayHours = businessData.operatingHours[day.key];

          return (
            <div key={day.key} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
              <div className="w-24">
                <span className="font-medium text-gray-900">{day.label}</span>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={dayHours.isOpen}
                  onChange={(e) => updateOperatingHours(day.key, 'isOpen', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label className="text-sm text-gray-600">Open</label>
              </div>

              {dayHours.isOpen ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <label className="text-sm text-gray-600">From:</label>
                    <select
                      value={dayHours.openTime}
                      onChange={(e) => updateOperatingHours(day.key, 'openTime', e.target.value)}
                      className="px-3 py-1 border border-gray-300 rounded text-sm"
                    >
                      {BUSINESS_HOURS.map((time) => (
                        <option key={time} value={time}>
                          {new Date(`2000-01-01T${time}`).toLocaleTimeString([], {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          })}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <label className="text-sm text-gray-600">To:</label>
                    <select
                      value={dayHours.closeTime}
                      onChange={(e) => updateOperatingHours(day.key, 'closeTime', e.target.value)}
                      className="px-3 py-1 border border-gray-300 rounded text-sm"
                    >
                      {BUSINESS_HOURS.map((time) => (
                        <option key={time} value={time}>
                          {new Date(`2000-01-01T${time}`).toLocaleTimeString([], {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          })}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <span className="text-gray-500 text-sm">Closed</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Holiday Section */}
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
        <h4 className="font-medium text-yellow-900 mb-2">Special Hours & Holidays</h4>
        <p className="text-sm text-yellow-700 mb-3">Set special hours for holidays and special occasions</p>
        <button
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg text-sm"
          onClick={() => setShowHolidaySection(!showHolidaySection)}
        >
          {showHolidaySection ? 'Close Holiday Section' : 'Manage Special Hours'}
        </button>

        {showHolidaySection && (
          <div className="mt-4 space-y-4">
            {/* Add/Edit Holiday Form */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="date"
                value={holidayForm.date}
                onChange={(e) => setHolidayForm({ ...holidayForm, date: e.target.value })}
                className="border border-gray-300 rounded px-3 py-1 text-sm"
                min={getMinSelectableDate()}
              />
              <input
                type="text"
                placeholder="Holiday Label"
                value={holidayForm.label}
                onChange={(e) => setHolidayForm({ ...holidayForm, label: e.target.value })}
                className="border border-gray-300 rounded px-3 py-1 text-sm"
              />
              <button
                onClick={handleAddOrUpdateHoliday}
                className="flex items-center bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                {holidayForm.editIndex !== null ? 'Update' : 'Add'}
              </button>
            </div>

            {/* List of Holidays */}
            {holidays.length > 0 && (
              <ul className="space-y-2">
                {holidays.map((holiday, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between bg-white border border-gray-200 rounded p-2"
                  >
                    <span className="text-sm text-gray-800">
                      {holiday.date} — {holiday.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEditHoliday(index)} className="text-blue-600 hover:underline text-sm">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteHoliday(index)} className="text-red-600 hover:underline text-sm">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OperatingHours;
