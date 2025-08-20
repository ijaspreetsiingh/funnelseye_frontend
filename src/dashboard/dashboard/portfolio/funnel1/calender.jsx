// import React, { useState, forwardRef, useEffect } from 'react';
// import { FiTrash2, FiCalendar, FiClock, FiChevronDown } from 'react-icons/fi';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import { motion, AnimatePresence } from 'framer-motion';

// // Custom Input for DatePicker with animations
// const CustomDatePickerInput = forwardRef(({ value, onClick, placeholder }, ref) => (
//   <motion.div
//     className="input-with-icon-right"
//     whileHover={{ scale: 1.01 }}
//     whileTap={{ scale: 0.98 }}
//   >
//     <input
//       type="text"
//       className="styled-input datepicker-input"
//       onClick={onClick}
//       value={value}
//       ref={ref}
//       readOnly
//       placeholder={placeholder}
//     />
//     <FiCalendar className="input-icon" />
//   </motion.div>
// ));

// const AppointmentCalendar = ({ initialStartDate, initialEndDate, onApply, onCancel, onChange }) => {
//   const [appointmentData, setAppointmentData] = useState({
//     calendarEmbedCode: '',
//     appointmentHeadline: 'Schedule a Call With Us',
//     availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
//     availableFromTime: '09:00',
//     availableToTime: '17:00',
//     slotDuration: 30,
//     timeZone: 'UTC+05:30',
//     blockedDates: [],
//   });

//   const [startDate, setStartDate] = useState(
//   initialStartDate ? (typeof initialStartDate === 'string' ? new Date(initialStartDate) : initialStartDate) : null
// );
//  const [endDate, setEndDate] = useState(
//   initialEndDate ? (typeof initialEndDate === 'string' ? new Date(initialEndDate) : initialEndDate) : null
// );
//   const [filteredDates, setFilteredDates] = useState([]);
//   const [validationError, setValidationError] = useState('');
//   const [blockDateInput, setBlockDateInput] = useState(null);

//   // Filter available dates based on selected range, available days, and blocked dates
//   useEffect(() => {
//     if (startDate && endDate) {
//       const datesInRange = getDatesInRange(startDate, endDate);
//       const filtered = datesInRange.filter(date => {
//         const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
//         const dateStr = formatDateToYMD(date);

//         return (
//           appointmentData.availableDays.includes(dayName) &&
//           !appointmentData.blockedDates.includes(dateStr)
//         );
//       });
//       setFilteredDates(filtered);
//     } else {
//       setFilteredDates([]);
//     }
//   }, [startDate, endDate, appointmentData.availableDays, appointmentData.blockedDates]);

//   const getDatesInRange = (start, end) => {
//     const date = new Date(start);
//     date.setHours(0, 0, 0, 0);
//     const dates = [];

//     const endDate = new Date(end);
//     endDate.setHours(0, 0, 0, 0);

//     while (date <= endDate) {
//       dates.push(new Date(date));
//       date.setDate(date.getDate() + 1);
//     }

//     return dates;
//   };

//   const formatDateToYMD = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     const updatedData = { ...appointmentData, [name]: value };
//     setAppointmentData(updatedData);
//     onChange(updatedData); // Notify parent component of the change
//     console.log(`Updated ${name}:`, value); // Log the updated field
//   };

//   const handleDayToggle = (day) => {
//     setAppointmentData(prev => {
//       const newDays = prev.availableDays.includes(day)
//         ? prev.availableDays.filter(d => d !== day)
//         : [...prev.availableDays, day];
//       return { ...prev, availableDays: newDays };
//     });
//   };

//   const handleBlockDate = (date) => {
//     if (date) {
//       const dateStr = formatDateToYMD(date);
//       if (startDate && endDate) {
//         const dateObj = new Date(dateStr);
//         const startObj = new Date(formatDateToYMD(startDate));
//         const endObj = new Date(formatDateToYMD(endDate));

//         if (dateObj < startObj || dateObj > endObj) {
//           setValidationError('Blocked date must be within the selected date range');
//           return;
//         }
//       }

//       if (appointmentData.blockedDates.includes(dateStr)) {
//         setValidationError('This date is already blocked');
//         return;
//       }

//       setValidationError('');
//       const updatedBlockedDates = [...appointmentData.blockedDates, dateStr].sort();
//       setAppointmentData(prev => ({
//         ...prev,
//         blockedDates: updatedBlockedDates
//       }));
//       onChange({ ...appointmentData, blockedDates: updatedBlockedDates }); // Notify parent component
//       setBlockDateInput(null);
//     }
//   };

//   const removeBlockedDate = (index) => {
//     setAppointmentData(prev => {
//       const updatedBlockedDates = prev.blockedDates.filter((_, i) => i !== index);
//       onChange({ ...prev, blockedDates: updatedBlockedDates }); // Notify parent component
//       return { ...prev, blockedDates: updatedBlockedDates };
//     });
//   };

//   const handleDateRangeChange = (dates) => {
//     const [start, end] = dates;
//     if (start && end) {
//       const startDate = new Date(start);
//       startDate.setHours(0, 0, 0, 0);

//       const endDate = new Date(end);
//       endDate.setHours(23, 59, 59, 999);

//       setStartDate(startDate);
//       setEndDate(endDate);
//     } else {
//       setStartDate(start);
//       setEndDate(null);
//     }
//     setValidationError('');
//   };

//   const handleApply = () => {
//     if (!startDate || !endDate) {
//       setValidationError('Please select a date range');
//       return;
//     }

//     if (startDate > endDate) {
//       setValidationError('End date must be after start date');
//       return;
//     }

//     if (appointmentData.availableDays.length === 0) {
//       setValidationError('Please select at least one available day');
//       return;
//     }

//     const finalData = {
//       ...appointmentData,
//       startDate,
//       endDate,
//       filteredDates,
//       totalAvailableSlots: calculateTotalSlots()
//     };

//     onApply(finalData); // Call onApply with the final data
//   };

//   const calculateTotalSlots = () => {
//     if (!filteredDates.length) return 0;

//     const fromTime = appointmentData.availableFromTime.split(':');
//     const toTime = appointmentData.availableToTime.split(':');
//     const slotDuration = parseInt(appointmentData.slotDuration);

//     const startHour = parseInt(fromTime[0]);
//     const startMin = parseInt(fromTime[1]);
//     const endHour = parseInt(toTime[0]);
//     const endMin = parseInt(toTime[1]);

//     const totalMinutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
//     const slotsPerDay = Math.floor(totalMinutes / slotDuration);

//     return slotsPerDay * filteredDates.length;
//   };

//   const formatDisplayDate = (date) => {
//     if (!date) return '';
//     return date.toLocaleDateString('en-US', {
//       weekday: 'short',
//       month: 'short',
//       day: 'numeric',
//       year: 'numeric'
//     });
//   };

//   const getDayClassName = (date) => {
//     const dateStr = formatDateToYMD(date);
//     const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

//     if (appointmentData.blockedDates.includes(dateStr)) {
//       return "calendar-day blocked";
//     }
//     if (appointmentData.availableDays.includes(dayName)) {
//       return "calendar-day available";
//     }
//     return "calendar-day";
//   };

//   return (
//     <div className="content-section">
//       <h3 className="section-title">Appointment Calendar Settings</h3>

//       <div className="form-field">
//         <label>Appointment Headline</label>
//         <input
//           type="text"
//           name="appointmentHeadline"
//           value={appointmentData.appointmentHeadline}
//           onChange={handleInputChange}
//           className="styled-input"
//           placeholder="e.g., Schedule Your Free Consultation"
//         />
//       </div>

//       <div className="form-field">
//         <h4 className="subsection-title">Availability Settings</h4>
//         <p className="section-description">
//           Define when you are available for appointments.
//         </p>

//         <AnimatePresence>
//           {validationError && (
//             <motion.div
//               className="validation-error"
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.2 }}
//             >
//               {validationError}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       <div className="form-field calendar-container">
//         <label>Select Available Date Range</label>
//         <DatePicker
//           selected={startDate}
//           onChange={handleDateRangeChange}
//           startDate={startDate}
//           endDate={endDate}
//           selectsRange
//           inline
//           minDate={new Date()}
//           className="styled-datepicker"
//           calendarClassName="styled-calendar"
//           dayClassName={getDayClassName}
//           renderCustomHeader={({
//             date,
//             changeYear,
//             changeMonth,
//             decreaseMonth,
//             increaseMonth,
//             prevMonthButtonDisabled,
//             nextMonthButtonDisabled
//           }) => (
//             <div className="calendar-header">
//               <motion.button
//                 onClick={decreaseMonth}
//                 disabled={prevMonthButtonDisabled}
//                 className="calendar-nav-button"
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 {'<'}
//               </motion.button>
//               <div className="calendar-month-year">
//                 <select
//                   value={date.getMonth()}
//                   onChange={({ target: { value } }) => changeMonth(value)}
//                   className="calendar-select"
//                 >
//                   {Array.from({ length: 12 }, (_, i) => (
//                     <option key={i} value={i}>
//                       {new Date(date.getFullYear(), i).toLocaleString('default', { month: 'long' })}
//                     </option>
//                   ))}
//                 </select>
//                 <select
//                   value={date.getFullYear()}
//                   onChange={({ target: { value } }) => changeYear(value)}
//                   className="calendar-select"
//                 >
//                   {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 5 + i).map(
//                     (year) => (
//                       <option key={year} value={year}>
//                         {year}
//                       </option>
//                     )
//                   )}
//                 </select>
//               </div>
//               <motion.button
//                 onClick={increaseMonth}
//                 disabled={nextMonthButtonDisabled}
//                 className="calendar-nav-button"
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//               >
//                 {'>'}
//               </motion.button>
//             </div>
//           )}
//         />
//       </div>

//       {startDate && endDate && (
//         <motion.div
//           className="date-range-info"
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.3 }}
//         >
//           <div className="info-item">
//             <span className="info-label">Selected Range:</span>
//             <span className="info-value">
//               {formatDisplayDate(startDate)} to {formatDisplayDate(endDate)}
//             </span>
//           </div>
//           <div className="info-item">
//             <span className="info-label">Available Days:</span>
//             <span className="info-value">
//               {filteredDates.length} days ({appointmentData.availableDays.join(', ')})
//             </span>
//           </div>
//           <div className="info-item">
//             <span className="info-label">Total Available Slots:</span>
//             <span className="info-value">{calculateTotalSlots()} slots</span>
//           </div>
//         </motion.div>
//       )}

//       <div className="form-field">
//         <label>Available Days of the Week</label>
//         <div className="days-grid">
//           {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
//             <motion.label
//               key={day}
//               className={`day-pill ${appointmentData.availableDays.includes(day) ? 'active' : ''}`}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <input
//                 type="checkbox"
//                 checked={appointmentData.availableDays.includes(day)}
//                 onChange={() => handleDayToggle(day)}
//                 hidden
//               />
//               {day.substring(0, 3)}
//             </motion.label>
//           ))}
//         </div>
//       </div>

//       <div className="form-grid">
//         <div className="form-field">
//           <label>Available From</label>
//           <div className="input-with-icon-right">
//             <input
//               type="time"
//               name="availableFromTime"
//               value={appointmentData.availableFromTime}
//               onChange={handleInputChange}
//               className="styled-input"
//             />
//             <FiClock className="input-icon" />
//           </div>
//         </div>
//         <div className="form-field">
//           <label>Available To</label>
//           <div className="input-with-icon-right">
//             <input
//               type="time"
//               name="availableToTime"
//               value={appointmentData.availableToTime}
//               onChange={handleInputChange}
//               className="styled-input"
//             />
//             <FiClock className="input-icon" />
//           </div>
//         </div>
//         <div className="form-field">
//           <label>Slot Duration</label>
//           <div className="custom-select-wrapper">
//             <select
//               name="slotDuration"
//               value={appointmentData.slotDuration}
//               onChange={handleInputChange}
//               className="styled-select"
//             >
//               <option value="15">15 minutes</option>
//               <option value="30">30 minutes</option>
//               <option value="45">45 minutes</option>
//               <option value="60">60 minutes</option>
//             </select>
//             <FiChevronDown className="select-icon" />
//           </div>
//         </div>
//         <div className="form-field">
//           <label>Time Zone</label>
//           <div className="custom-select-wrapper">
//             <select
//               name="timeZone"
//               value={appointmentData.timeZone}
//               onChange={handleInputChange}
//               className="styled-select"
//             >
//               <option value="UTC-12:00">UTC-12:00 (Baker Island)</option>
//               <option value="UTC-11:00">UTC-11:00 (Samoa Time)</option>
//               <option value="UTC-10:00">UTC-10:00 (Hawaii-Aleutian Standard Time)</option>
//               <option value="UTC-09:00">UTC-09:00 (Alaska Standard Time)</option>
//               <option value="UTC-08:00">UTC-08:00 (Pacific Standard Time)</option>
//               <option value="UTC-07:00">UTC-07:00 (Mountain Standard Time)</option>
//               <option value="UTC-06:00">UTC-06:00 (Central Standard Time)</option>
//               <option value="UTC-05:00">UTC-05:00 (Eastern Standard Time)</option>
//               <option value="UTC-04:00">UTC-04:00 (Atlantic Standard Time)</option>
//               <option value="UTC-03:30">UTC-03:30 (Newfoundland Standard Time)</option>
//               <option value="UTC-03:00">UTC-03:00 (Argentina Standard Time)</option>
//               <option value="UTC-02:00">UTC-02:00 (South Georgia Standard Time)</option>
//               <option value="UTC-01:00">UTC-01:00 (Azores Standard Time)</option>
//               <option value="UTC+00:00">UTC+00:00 (Greenwich Mean Time)</option>
//               <option value="UTC+01:00">UTC+01:00 (Central European Time)</option>
//               <option value="UTC+02:00">UTC+02:00 (Eastern European Time)</option>
//               <option value="UTC+03:00">UTC+03:00 (Moscow Standard Time)</option>
//               <option value="UTC+03:30">UTC+03:30 (Iran Standard Time)</option>
//               <option value="UTC+04:00">UTC+04:00 (Gulf Standard Time)</option>
//               <option value="UTC+04:30">UTC+04:30 (Afghanistan Standard Time)</option>
//               <option value="UTC+05:00">UTC-05:00 (Pakistan Standard Time)</option>
//               <option value="UTC+05:30">UTC+05:30 (Indian Standard Time)</option>
//               <option value="UTC+05:45">UTC+05:45 (Nepal Standard Time)</option>
//               <option value="UTC+06:00">UTC+06:00 (Bangladesh Standard Time)</option>
//               <option value="UTC+06:30">UTC+06:30 (Myanmar Standard Time)</option>
//               <option value="UTC+07:00">UTC+07:00 (Indochina Time)</option>
//               <option value="UTC+08:00">UTC+08:00 (China Standard Time)</option>
//               <option value="UTC+08:45">UTC+08:45 (Australian Central Western Standard Time)</option>
//               <option value="UTC+09:00">UTC+09:00 (Japan Standard Time)</option>
//               <option value="UTC+09:30">UTC+09:30 (Australian Central Standard Time)</option>
//               <option value="UTC+10:00">UTC+10:00 (Australian Eastern Standard Time)</option>
//               <option value="UTC+10:30">UTC+10:30 (Lord Howe Standard Time)</option>
//               <option value="UTC+11:00">UTC+11:00 (Solomon Islands Time)</option>
//               <option value="UTC+12:00">UTC+12:00 (New Zealand Standard Time)</option>
//               <option value="UTC+12:45">UTC+12:45 (Chatham Standard Time)</option>
//               <option value="UTC+13:00">UTC+13:00 (Phoenix Islands Time)</option>
//               <option value="UTC+14:00">UTC+14:00 (Line Islands Time)</option>
//             </select>
//             <FiChevronDown className="select-icon" />
//           </div>
//         </div>
//       </div>

//       <div className="form-field">
//         <label>Block Specific Dates</label>
//         <div className="input-with-icon-right">
//           <DatePicker
//             selected={blockDateInput}
//             placeholderText="Click to add blocked date"
//             onChange={(date) => {
//               setBlockDateInput(date);
//               handleBlockDate(date);
//             }}
//             minDate={startDate}
//             maxDate={endDate}
//             className="styled-input datepicker-input"
//             customInput={<CustomDatePickerInput placeholder="Click to add blocked date" />}
//           />
//           <FiCalendar className="input-icon" />
//         </div>
//         <div className="blocked-dates-list">
//           {appointmentData.blockedDates.length > 0 ? (
//             <ul>
//               {appointmentData.blockedDates.map((dateStr, index) => (
//                 <motion.li
//                   key={dateStr}
//                   className="blocked-date-item"
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: 10 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   <span>{formatDisplayDate(new Date(dateStr))}</span>
//                   <motion.button
//                     type="button"
//                     onClick={() => removeBlockedDate(index)}
//                     className="remove-item-button"
//                     whileHover={{ scale: 1.1 }}
//                     whileTap={{ scale: 0.9 }}
//                   >
//                     <FiTrash2 />
//                   </motion.button>
//                 </motion.li>
//               ))}
//             </ul>
//           ) : (
//             <p className="field-note">No dates blocked yet.</p>
//           )}
//         </div>
//       </div>

//       <div className="content-actions">
//         <motion.button
//           type="button"
//           onClick={handleApply}
//           className="button-primary"
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//         >
//           Apply Settings
//         </motion.button>
//         <motion.button
//           type="button"
//           onClick={onCancel}
//         >
//           Cancel
//         </motion.button>
//       </div>
  
//       <style jsx>{`
//         .content-section {
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
//           color: #333;
//         }
        
//         .section-title {
//           font-size: 1.5rem;
//           font-weight: 600;
//           margin-bottom: 1.5rem;
//           color: #2d3748;
//         }
        
//         .subsection-title {
//           font-size: 1.1rem;
//           font-weight: 600;
//           margin: 1.5rem 0 0.5rem;
//           color: #2d3748;
//         }
        
//         .section-description {
//           color: #718096;
//           font-size: 0.9rem;
//           margin-bottom: 1rem;
//         }
        
//         .form-field {
//           margin-bottom: 1.5rem;
//         }
        
//         label {
//           display: block;
//           font-weight: 500;
//           margin-bottom: 0.5rem;
//           color: #4a5568;
//           font-size: 0.9rem;
//         }
        
//         .styled-input {
//           width: 100%;
//           padding: 0.75rem;
//           border: 1px solid #e2e8f0;
//           border-radius: 0.5rem;
//           background-color: #fff;
//           transition: all 0.2s ease;
//           font-size: 0.9rem;
//           box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
//         }
        
//         .styled-input:focus {
//           outline: none;
//           border-color: #4299e1;
//           box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.2);
//         }
        
//         .input-with-icon-right {
//           position: relative;
//         }
        
//         .input-icon {
//           position: absolute;
//           right: 0.75rem;
//           top: 50%;
//           transform: translateY(-50%);
//           color: #a0aec0;
//           pointer-events: none;
//         }
        
//         .calendar-container {
//           margin-top: 1.5rem;
//         }
        
//         .styled-datepicker {
//           width: 100%;
//           border-radius: 0.75rem;
//           box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//           padding: 1.25rem;
//           background: white;
//           border: 1px solid #e2e8f0;
//         }
        
//         .styled-calendar {
//           border: none;
//           font-family: inherit;
//           width: 100%;
//         }
        
//         .calendar-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 1rem;
//           padding: 0 0.5rem;
//         }
        
//         .calendar-month-year {
//           display: flex;
//           gap: 0.75rem;
//         }
        
//         .calendar-nav-button {
//           background: none;
//           border: none;
//           font-size: 1rem;
//           cursor: pointer;
//           color: #4a5568;
//           padding: 0.5rem;
//           border-radius: 0.5rem;
//           transition: all 0.2s ease;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 2rem;
//           height: 2rem;
//           background-color: #f7fafc;
//         }
        
//         .calendar-nav-button:hover {
//           background-color: #edf2f7;
//           color: #2d3748;
//         }
        
//         .calendar-nav-button:disabled {
//           opacity: 0.5;
//           cursor: not-allowed;
//         }
        
//         .calendar-select {
//           border: 1px solid #e2e8f0;
//           border-radius: 0.5rem;
//           padding: 0.375rem 0.75rem;
//           font-size: 0.875rem;
//           background-color: white;
//           color: #4a5568;
//           cursor: pointer;
//           font-weight: 500;
//           box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
//         }
        
//         .calendar-select:focus {
//           outline: none;
//           border-color: #4299e1;
//         }
        
//         .react-datepicker__month-container {
//           width: 100%;
//         }
        
//         .react-datepicker__header {
//           background-color: white;
//           border-bottom: 1px solid #e2e8f0;
//           padding-top: 0;
//         }
        
//         .react-datepicker__day-names {
//           display: flex;
//           justify-content: space-between;
//           margin-top: 1rem;
//           padding: 0 0.5rem;
//         }
        
//         .react-datepicker__day-name {
//           color: #718096;
//           font-weight: 500;
//           font-size: 0.8rem;
//           width: 2.25rem;
//           line-height: 2.25rem;
//         }
        
//         .react-datepicker__week {
//           display: flex;
//           justify-content: space-between;
//           padding: 0.25rem 0.5rem;
//         }
        
//         .calendar-day {
//           padding: 0.375rem;
//           border-radius: 50%;
//           text-align: center;
//           cursor: pointer;
//           width: 2.25rem;
//           height: 2.25rem;
//           line-height: 1.5rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin: 0.125rem;
//           font-size: 0.875rem;
//           transition: all 0.2s ease;
//           border: 2px solid transparent;
//         }
        
//         .calendar-day:hover {
//           background-color: #edf2f7;
//         }
        
//         .calendar-day.available {
//           background-color: #ebf8ff;
//           color: #3182ce;
//           font-weight: 500;
//         }
        
//         .calendar-day.blocked {
//           background-color: #fed7d7;
//           color: #e53e3e;
//           text-decoration: line-through;
//           opacity: 0.7;
//         }
        
//         .react-datepicker__day--selected, 
//         .react-datepicker__day--in-selecting-range, 
//         .react-datepicker__day--in-range {
//           background-color: #3182ce;
//           color: white;
//           font-weight: 600;
//         }
        
//         .react-datepicker__day--disabled {
//           color: #cbd5e0;
//           cursor: not-allowed;
//         }
        
//         .react-datepicker__day--outside-month {
//           color: #cbd5e0;
//         }
        
//         .date-range-info {
//           background-color: #f7fafc;
//           padding: 1.25rem;
//           border-radius: 0.75rem;
//           margin: 1.5rem 0;
//           border: 1px solid #e2e8f0;
//           box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
//         }
        
//         .info-item {
//           display: flex;
//           justify-content: space-between;
//           margin-bottom: 0.75rem;
//           font-size: 0.9rem;
//         }
        
//         .info-label {
//           font-weight: 500;
//           color: #718096;
//         }
        
//         .info-value {
//           font-weight: 600;
//           color: #2d3748;
//         }
        
//         .days-grid {
//           display: grid;
//           grid-template-columns: repeat(7, 1fr);
//           gap: 0.5rem;
//           margin-top: 0.5rem;
//         }
        
//         .day-pill {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 0.5rem;
//           border-radius: 0.5rem;
//           background-color: #f7fafc;
//           color: #718096;
//           cursor: pointer;
//           font-size: 0.875rem;
//           transition: all 0.2s ease;
//           border: 1px solid #e2e8f0;
//         }
        
//         .day-pill.active {
//           background-color: #ebf8ff;
//           color: #3182ce;
//           font-weight: 600;
//           border-color: #bee3f8;
//           box-shadow: 0 1px 2px 0 rgba(66, 153, 225, 0.2);
//         }
        
//         .blocked-dates-list {
//           margin-top: 1rem;
//         }
        
//         .blocked-dates-list ul {
//           padding: 0;
//           margin: 0;
//           list-style: none;
//         }
        
//         .blocked-date-item {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding: 0.75rem 1rem;
//           background-color: #fff5f5;
//           border-radius: 0.5rem;
//           margin-bottom: 0.5rem;
//           border: 1px solid #fed7d7;
//           font-size: 0.875rem;
//         }
        
//         .remove-item-button {
//           background: none;
//           border: none;
//           color: #e53e3e;
//           cursor: pointer;
//           padding: 0.25rem;
//           border-radius: 0.25rem;
//           transition: all 0.2s ease;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }
        
//         .remove-item-button:hover {
//           background-color: #fed7d7;
//         }
        
//         .validation-error {
//           color: #e53e3e;
//           background-color: #fff5f5;
//           padding: 0.75rem 1rem;
//           border-radius: 0.5rem;
//           margin-bottom: 1rem;
//           font-size: 0.875rem;
//           border: 1px solid #fed7d7;
//         }
        
//         .form-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 1rem;
//           margin-bottom: 1.5rem;
//         }
        
//         .custom-select-wrapper {
//           position: relative;
//         }
        
//         .styled-select {
//           width: 100%;
//           padding: 0.75rem;
//           border: 1px solid #e2e8f0;
//           border-radius: 0.5rem;
//           background-color: #fff;
//           appearance: none;
//           font-size: 0.9rem;
//           color: #4a5568;
//           box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
//         }
        
//         .select-icon {
//           position: absolute;
//           right: 0.75rem;
//           top: 50%;
//           transform: translateY(-50%);
//           color: #a0aec0;
//           pointer-events: none;
//         }
        
//         .content-actions {
//           display: flex;
//           justify-content: flex-end;
//           gap: 1rem;
//           margin-top: 2rem;
//         }
        
//         .button-primary {
//           background-color: #3182ce;
//           color: white;
//           border: none;
//           padding: 0.75rem 1.5rem;
//           border-radius: 0.5rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s ease;
//           box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
//         }
        
//         .button-primary:hover {
//           background-color: #2b6cb0;
//         }
        
//         .button-secondary {
//           background-color: white;
//           color: #3182ce;
//           border: 1px solid #3182ce;
//           padding: 0.75rem 1.5rem;
//           border-radius: 0.5rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s ease;
//           box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
//         }
        
//         .button-secondary:hover {
//           background-color: #ebf8ff;
//         }
        
//         .field-note {
//           color: #a0aec0;
//           font-size: 0.8rem;
//           margin-top: 0.5rem;
//         }
        
//         @media (max-width: 768px) {
//           .form-grid {
//             grid-template-columns: 1fr;
//           }
          
//           .days-grid {
//             grid-template-columns: repeat(4, 1fr);
//           }
          
//           .content-actions {
//             flex-direction: column;
//           }
          
//           .button-primary, .button-secondary {
//             width: 100%;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AppointmentCalendar;


import React, { useState, forwardRef, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { FiTrash2, FiCalendar, FiClock, FiChevronDown, FiAlertCircle, FiCheckCircle, FiCode } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { motion, AnimatePresence } from 'framer-motion';

// Redux se user details aur token laane ke liye imports
import { selectUser, selectToken } from '../../../../redux/authSlice';

// --- Helper Functions (Sahayak Functions) ---
const dayNameToIndex = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
const dayIndexToName = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const formatDateToYMD = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// --- Custom UI Components (Khaas UI Components) ---
const CustomDatePickerInput = forwardRef(({ value, onClick, placeholder }, ref) => (
    <motion.div className="input-with-icon-right" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
        <input
            type="text"
            className="styled-input datepicker-input"
            onClick={onClick}
            value={value}
            ref={ref}
            readOnly
            placeholder={placeholder}
        />
        <FiCalendar className="input-icon" />
    </motion.div>
));

const ApiFeedback = ({ status, message }) => {
    if (status === 'idle' || !message) return null;
    const Icon = status === 'success' ? FiCheckCircle : FiAlertCircle;
    const colorClass = status === 'success' ? 'success' : 'error';
    return (
        <motion.div
            className={`api-feedback ${colorClass}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
        >
            <Icon className="feedback-icon" />
            <span>{message}</span>
        </motion.div>
    );
};

// --- Main Component (Mukhya Component) ---
const AppointmentCalendar = ({ onCancel }) => {
    const user = useSelector(selectUser);
    const token = useSelector(selectToken);
    const funnelId = useSelector(state => state.funnel?.funnelId);

    // State ko manage karne ke liye initial settings
    const [settings, setSettings] = useState({
        workingHours: [],
        unavailableSlots: [],
        defaultAppointmentDuration: 30,
        bufferTime: 0,
        timeZone: 'Asia/Kolkata',
    });

    const [blockDateInput, setBlockDateInput] = useState(null);
    const [apiStatus, setApiStatus] = useState('idle');
    const [apiMessage, setApiMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    
    // NEW: Debugging ke liye state. Yeh last bheje gaye payload ko store karega.
    const [lastPayload, setLastPayload] = useState(null);

    // API se coach ki availability settings fetch karne ka function
    const fetchAvailability = useCallback(async () => {
        if (!user?.id || !token) {
            console.log('User ID ya token nahi mila.');
            setIsLoading(false);
            return;
        }

        setApiStatus('loading');
        setApiMessage('Aapki settings load ho rahi hain...');
        setIsLoading(true);

        try {
            const response = await fetch(`https://api.funnelseye.com/api/coach/${user.id}/availability`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            const result = await response.json();
            console.log('Fetched availability data:', result);

            if (!response.ok) {
                if (response.status === 404) {
                    setApiMessage('Aapki koi settings nahi mili. Kripya apni availability set karein.');
                    setSettings({
                        workingHours: [{ dayOfWeek: 1, startTime: '09:00', endTime: '17:00' }],
                        unavailableSlots: [],
                        defaultAppointmentDuration: 30,
                        bufferTime: 0,
                        timeZone: 'Asia/Kolkata',
                    });
                } else {
                    throw new Error(result.message || `HTTP ${response.status}: ${response.statusText}`);
                }
                setApiStatus('idle');
                return;
            }
            
            const data = result.data || result;

            if (data) {
                let funnelSpecificSetting = null;
                if (funnelId && data.funnelSpecificSettings && Array.isArray(data.funnelSpecificSettings)) {
                    funnelSpecificSetting = data.funnelSpecificSettings.find(s => s.funnelId?.toString() === funnelId?.toString());
                }

                const unavailableSlots = (data.unavailableSlots || []).map(slot => ({
                    start: new Date(slot.start),
                    end: new Date(slot.end),
                    reason: slot.reason || 'Time Off'
                }));

                setSettings({
                    workingHours: data.workingHours?.length ? data.workingHours : [{ dayOfWeek: 1, startTime: '09:00', endTime: '17:00' }],
                    unavailableSlots: unavailableSlots,
                    defaultAppointmentDuration: funnelSpecificSetting?.defaultAppointmentDuration || data.defaultAppointmentDuration || 30,
                    bufferTime: funnelSpecificSetting?.bufferTime || data.bufferTime || 0,
                    timeZone: data.timeZone || 'Asia/Kolkata',
                });

                setApiStatus('success');
                setApiMessage('Settings safaltapoorvak load ho gayi.');
            }

        } catch (error) {
            console.error('Availability fetch karne mein error:', error);
            setApiStatus('error');
            setApiMessage(`Settings load karne mein विफल: ${error.message}`);
        } finally {
            setIsLoading(false);
            setTimeout(() => {
                setApiMessage('');
                setApiStatus('idle');
            }, 3000);
        }
    }, [user?.id, token, funnelId]);

    useEffect(() => {
        fetchAvailability();
    }, [fetchAvailability]);

    // Form submit karne par data backend ko bhejne ka function
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user?.id || !token) {
            setApiStatus('error');
            setApiMessage('Authentication zaroori hai. Kripya dobara login karein.');
            return;
        }

        setApiStatus('loading');
        setApiMessage('Settings save ki jaa rahi hain...');
        setIsLoading(true);

        const payload = {
            workingHours: settings.workingHours.map(wh => ({
                dayOfWeek: parseInt(wh.dayOfWeek, 10),
                startTime: wh.startTime,
                endTime: wh.endTime
            })),
            unavailableSlots: settings.unavailableSlots.map(slot => ({
                start: slot.start.toISOString(),
                end: slot.end.toISOString(),
                reason: slot.reason || 'Time Off'
            })),
            defaultAppointmentDuration: parseInt(settings.defaultAppointmentDuration, 10),
            bufferTime: parseInt(settings.bufferTime, 10),
            timeZone: settings.timeZone,
        };

        if (funnelId) {
            payload.funnelSpecificSettings = [{
                funnelId: funnelId,
                defaultAppointmentDuration: parseInt(settings.defaultAppointmentDuration, 10),
                bufferTime: parseInt(settings.bufferTime, 10)
            }];
        }

        // NEW: Payload ko state mein save karein taaki UI mein dikha sakein
        setLastPayload(JSON.stringify(payload, null, 2));
        console.log('Final payload jo backend ko jaa raha hai:', JSON.stringify(payload, null, 2));

        try {
            const response = await fetch(`https://api.funnelseye.com/api/coach/availability`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorText = await response.text();
                let errorMessage = `HTTP ${response.status}: Settings save nahi hui`;
                try {
                    const errorData = JSON.parse(errorText);
                    errorMessage = errorData.message || errorMessage;
                } catch (parseError) {
                    errorMessage = errorText || errorMessage;
                }
                throw new Error(errorMessage);
            }

            const result = await response.json();
            setApiStatus('success');
            setApiMessage(result.message || 'Settings safaltapoorvak save ho gayi!');
            setTimeout(fetchAvailability, 1000);

        } catch (error) {
            console.error('Availability save karne mein error:', error);
            setApiStatus('error');
            setApiMessage(error.message);
        } finally {
            setIsLoading(false);
            setTimeout(() => {
                setApiMessage('');
                setApiStatus('idle');
            }, 5000);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        const val = ['defaultAppointmentDuration', 'bufferTime'].includes(name) ? parseInt(value, 10) : value;
        setSettings(prev => ({ ...prev, [name]: val }));
    };

    const handleWorkingHoursChange = (dayIndex, field, value) => {
        setSettings(prev => ({
            ...prev,
            workingHours: prev.workingHours.map(wh =>
                wh.dayOfWeek === dayIndex ? { ...wh, [field]: value } : wh
            )
        }));
    };

    const handleDayToggle = (dayIndex) => {
        setSettings(prev => {
            const isDayActive = prev.workingHours.some(d => d.dayOfWeek === dayIndex);
            const newWorkingHours = isDayActive
                ? prev.workingHours.filter(d => d.dayOfWeek !== dayIndex)
                : [...prev.workingHours, { dayOfWeek: dayIndex, startTime: '09:00', endTime: '17:00' }]
                    .sort((a, b) => a.dayOfWeek - b.dayOfWeek);
            return { ...prev, workingHours: newWorkingHours };
        });
    };

    const handleBlockDate = (date) => {
        if (!date) return;
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);
        const dateStr = formatDateToYMD(startOfDay);

        const isAlreadyBlocked = settings.unavailableSlots.some(slot => formatDateToYMD(slot.start) === dateStr);
        if (isAlreadyBlocked) {
            setApiMessage('Yeh date pehle se hi block hai.');
            setApiStatus('error');
            setTimeout(() => { setApiStatus('idle'); setApiMessage(''); }, 3000);
            return;
        }

        const newSlot = { start: startOfDay, end: endOfDay, reason: 'Time Off' };
        setSettings(prev => ({ ...prev, unavailableSlots: [...prev.unavailableSlots, newSlot] }));
        setBlockDateInput(null);
        setApiMessage('Date block ho gayi. Changes apply karne ke liye "Save Settings" par click karein.');
        setApiStatus('success');
        setTimeout(() => { setApiMessage(''); setApiStatus('idle'); }, 3000);
    };

    const removeBlockedDate = (dateToRemove) => {
        const dateStrToRemove = formatDateToYMD(dateToRemove);
        setSettings(prev => ({
            ...prev,
            unavailableSlots: prev.unavailableSlots.filter(slot => formatDateToYMD(slot.start) !== dateStrToRemove)
        }));
        setApiMessage('Date unblock ho gayi. Changes apply karne ke liye "Save Settings" par click karein.');
        setApiStatus('success');
        setTimeout(() => { setApiMessage(''); setApiStatus('idle'); }, 3000);
    };

    return (
        <form onSubmit={handleSubmit} className="content-section">
            <div className="section-header">
                <h3 className="section-title">
                    {funnelId ? `Funnel-Specific Availability` : 'Global Availability Settings'}
                </h3>
                <p className="section-description">
                    {funnelId
                        ? `Yeh settings aapki global availability ko is funnel (ID: ${funnelId}) ke liye override karti hain.`
                        : 'Apni default availability set karein. Yeh settings sabhi funnels par lagu hongi jab tak override na ki jaayein.'
                    }
                </p>
            </div>

            <AnimatePresence>
                {apiMessage && (
                    <div className="api-feedback-wrapper">
                        <ApiFeedback status={apiStatus} message={apiMessage} />
                    </div>
                )}
            </AnimatePresence>

            {isLoading ? (
                <div className="loading-indicator">Loading settings...</div>
            ) : (
                <>
                    {/* Available Days & Times */}
                    <div className="form-field">
                        <label>Available Days & Times</label>
                        <p className="field-note">Appointments ke liye apne available din chunein</p>
                        <div className="days-grid">
                            {Object.keys(dayNameToIndex).map(dayName => (
                                <motion.label
                                    key={dayName}
                                    className={`day-pill ${settings.workingHours.some(d => d.dayOfWeek === dayNameToIndex[dayName]) ? 'active' : ''}`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <input
                                        type="checkbox"
                                        checked={settings.workingHours.some(d => d.dayOfWeek === dayNameToIndex[dayName])}
                                        onChange={() => handleDayToggle(dayNameToIndex[dayName])}
                                        hidden
                                    />
                                    {dayName.substring(0, 3)}
                                </motion.label>
                            ))}
                        </div>
                    </div>

                    {/* Time Settings for Active Days */}
                    <AnimatePresence>
                        {settings.workingHours.sort((a, b) => a.dayOfWeek - b.dayOfWeek).map(({ dayOfWeek, startTime, endTime }) => (
                            <motion.div
                                key={dayOfWeek}
                                className="time-row"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                            >
                                <span className="day-label">{dayIndexToName[dayOfWeek]}</span>
                                <div className="input-with-icon-right">
                                    <input
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => handleWorkingHoursChange(dayOfWeek, 'startTime', e.target.value)}
                                        className="styled-input"
                                    />
                                    <FiClock className="input-icon" />
                                </div>
                                <span>to</span>
                                <div className="input-with-icon-right">
                                    <input
                                        type="time"
                                        value={endTime}
                                        onChange={(e) => handleWorkingHoursChange(dayOfWeek, 'endTime', e.target.value)}
                                        className="styled-input"
                                    />
                                    <FiClock className="input-icon" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Appointment Settings Grid */}
                    <div className="form-grid">
                        <div className="form-field">
                            <label>Appointment Duration</label>
                            <p className="field-note">Har appointment ki default avadhi</p>
                            <div className="custom-select-wrapper">
                                <select
                                    name="defaultAppointmentDuration"
                                    value={settings.defaultAppointmentDuration}
                                    onChange={handleInputChange}
                                    className="styled-select"
                                >
                                    <option value="15">15 minutes</option>
                                    <option value="30">30 minutes</option>
                                    <option value="45">45 minutes</option>
                                    <option value="60">60 minutes</option>
                                    <option value="90">90 minutes</option>
                                    <option value="120">120 minutes</option>
                                </select>
                                <FiChevronDown className="select-icon" />
                            </div>
                        </div>

                        <div className="form-field">
                            <label>Buffer Time</label>
                            <p className="field-note">Appointments ke beech ka samay</p>
                            <div className="custom-select-wrapper">
                                <select
                                    name="bufferTime"
                                    value={settings.bufferTime}
                                    onChange={handleInputChange}
                                    className="styled-select"
                                >
                                    <option value="0">No buffer</option>
                                    <option value="5">5 minutes</option>
                                    <option value="10">10 minutes</option>
                                    <option value="15">15 minutes</option>
                                    <option value="30">30 minutes</option>
                                </select>
                                <FiChevronDown className="select-icon" />
                            </div>
                        </div>

                        <div className="form-field">
                            <label>Time Zone</label>
                            <p className="field-note">Aapka working time zone</p>
                            <div className="custom-select-wrapper">
                                <select
                                    name="timeZone"
                                    value={settings.timeZone}
                                    onChange={handleInputChange}
                                    className="styled-select"
                                >
                                    <option value="Asia/Kolkata">India Standard Time (IST)</option>
                                    <option value="America/New_York">Eastern Time (US & Canada)</option>
                                    <option value="America/Chicago">Central Time (US & Canada)</option>
                                    <option value="America/Denver">Mountain Time (US & Canada)</option>
                                    <option value="America/Los_Angeles">Pacific Time (US & Canada)</option>
                                    <option value="Europe/London">London, Dublin (GMT/BST)</option>
                                    <option value="Europe/Berlin">Central European Time</option>
                                </select>
                                <FiChevronDown className="select-icon" />
                            </div>
                        </div>
                    </div>

                    {/* Block Dates Section */}
                    <div className="form-field">
                        <label>Block Dates (Time Off)</label>
                        <p className="field-note">Aap jin taareekhon par anuplabdh hain, unhein chunein</p>
                        <div className="input-with-icon-right">
                            <DatePicker
                                selected={blockDateInput}
                                onChange={handleBlockDate}
                                minDate={new Date()}
                                customInput={<CustomDatePickerInput placeholder="Block karne ke liye date chunein" />}
                                excludeDates={settings.unavailableSlots.map(slot => slot.start)}
                                dateFormat="yyyy-MM-dd"
                                placeholderText="Block karne ke liye date chunein"
                            />
                        </div>

                        <div className="blocked-dates-list">
                            {settings.unavailableSlots.length > 0 ? (
                                <div>
                                    <h4>Blocked Dates:</h4>
                                    <ul>
                                        {settings.unavailableSlots
                                            .sort((a, b) => a.start - b.start)
                                            .map((slot, index) => (
                                                <motion.li
                                                    key={`${formatDateToYMD(slot.start)}-${index}`}
                                                    className="blocked-date-item"
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                >
                                                    <div className="blocked-date-info">
                                                        <span className="blocked-date">{formatDateToYMD(slot.start)}</span>
                                                        <span className="blocked-reason">({slot.reason || 'Time Off'})</span>
                                                    </div>
                                                    <motion.button
                                                        type="button"
                                                        onClick={() => removeBlockedDate(slot.start)}
                                                        className="remove-item-button"
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                    >
                                                        <FiTrash2 />
                                                    </motion.button>
                                                </motion.li>
                                            ))}
                                    </ul>
                                </div>
                            ) : (
                                <p className="field-note no-blocked-dates">Abhi koi date block nahi hai.</p>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="content-actions">
                        <motion.button
                            type="button"
                            onClick={onCancel}
                            className="button-secondary"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isLoading}
                        >
                            Cancel
                        </motion.button>
                        <motion.button
                            type="submit"
                            className="button-primary"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Saving...' : 'Save Settings'}
                        </motion.button>
                    </div>
                </>
            )}

            {/* NEW: Debugging Visualizer */}
            {lastPayload && (
                <div className="debug-visualizer">
                    <h4 className="debug-title">
                        <FiCode /> Last Sent Data (For Debugging)
                    </h4>
                    <p className="debug-description">
                        Yeh woh data hai jo aapke browser se backend ko bheja gaya tha. Agar ismein 'unavailableSlots' sahi hai, lekin save nahi ho raha, to samasya backend mein hai.
                    </p>
                    <pre className="debug-payload">{lastPayload}</pre>
                </div>
            )}

            <style jsx>{`
                .content-section { 
                    font-family: 'Inter', sans-serif; 
                    color: #333; 
                    max-width: 900px; 
                    margin: 0 auto; 
                    padding: 2rem; 
                    background: #fff; 
                    border-radius: 1rem; 
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); 
                }
                .section-header { margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #e2e8f0; }
                .section-title { font-size: 1.75rem; font-weight: 600; margin-bottom: 0.5rem; color: #2d3748; }
                .section-description { color: #718096; margin-bottom: 1rem; line-height: 1.5; }
                .api-feedback-wrapper { margin-bottom: 1.5rem; }
                .form-field { margin-bottom: 2rem; }
                label { display: block; font-weight: 600; margin-bottom: 0.5rem; color: #2d3748; font-size: 1rem; }
                .field-note { color: #718096; font-size: 0.875rem; margin-bottom: 0.75rem; line-height: 1.4; }
                .styled-input, .styled-select { width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 0.5rem; font-size: 1rem; transition: all 0.2s ease; background-color: #fff; font-family: inherit; }
                .styled-input:focus, .styled-select:focus { outline: none; border-color: #4299e1; box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1); }
                .input-with-icon-right { position: relative; }
                .input-icon { position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%); color: #a0aec0; font-size: 1.1rem; pointer-events: none; }
                .days-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem; margin-bottom: 1rem; }
                .day-pill { display: flex; align-items: center; justify-content: center; padding: 0.75rem 0.5rem; border-radius: 0.5rem; background-color: #f7fafc; cursor: pointer; border: 1px solid #e2e8f0; font-weight: 500; transition: all 0.2s ease; user-select: none; font-size: 0.875rem; }
                .day-pill.active { background-color: #ebf8ff; color: #3182ce; border-color: #3182ce; font-weight: 600; }
                .day-pill:hover { background-color: #edf2f7; transform: translateY(-1px); }
                .time-row { display: grid; grid-template-columns: 100px 1fr auto 1fr; gap: 1rem; align-items: center; margin-bottom: 0.75rem; padding: 1rem; background-color: #f7fafc; border-radius: 0.5rem; border: 1px solid #e2e8f0; }
                .day-label { font-weight: 600; color: #4a5568; font-size: 0.875rem; }
                .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0; }
                .custom-select-wrapper { position: relative; }
                .styled-select { -webkit-appearance: none; -moz-appearance: none; appearance: none; cursor: pointer; padding-right: 2.5rem; }
                .select-icon { position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%); color: #a0aec0; pointer-events: none; font-size: 1.2rem; }
                .blocked-dates-list { margin-top: 1rem; }
                .blocked-dates-list h4 { font-size: 1rem; font-weight: 600; color: #4a5568; margin-bottom: 0.75rem; }
                .blocked-dates-list ul { padding: 0; list-style: none; margin: 0; }
                .blocked-date-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 1rem; background-color: #fff5f5; border: 1px solid #fed7d7; border-radius: 0.5rem; margin-bottom: 0.5rem; }
                .blocked-date-info { display: flex; flex-direction: column; gap: 0.25rem; }
                .blocked-date { font-weight: 600; color: #2d3748; }
                .blocked-reason { font-size: 0.75rem; color: #718096; }
                .remove-item-button { background: transparent; border: none; color: #e53e3e; cursor: pointer; padding: 0.5rem; border-radius: 0.25rem; transition: all 0.2s ease; display: flex; align-items: center; font-size: 1.1rem; }
                .remove-item-button:hover { background-color: #fed7d7; color: #c53030; }
                .no-blocked-dates { font-style: italic; text-align: center; padding: 1rem; background-color: #f7fafc; border-radius: 0.5rem; border: 1px dashed #cbd5e0; }
                .content-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #e2e8f0; }
                .button-primary { background-color: #3182ce; color: #fff; border: none; padding: 0.75rem 2rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: all 0.2s ease; min-width: 150px; text-align: center; font-size: 1rem; }
                .button-primary:hover:not(:disabled) { background-color: #2c5aa0; }
                .button-primary:disabled { background-color: #a0aec0; cursor: not-allowed; }
                .button-secondary { background-color: #fff; color: #4a5568; border: 1px solid #e2e8f0; padding: 0.75rem 2rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: all 0.2s ease; font-size: 1rem; }
                .button-secondary:hover:not(:disabled) { background-color: #f7fafc; border-color: #cbd5e0; }
                .button-secondary:disabled { background-color: #f7fafc; color: #a0aec0; cursor: not-allowed; }
                .api-feedback { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: 0.5rem; font-weight: 500; border: 1px solid; flex-grow: 1; }
                .api-feedback.success { background-color: #f0fff4; color: #38a169; border-color: #9ae6b4; }
                .api-feedback.error { background-color: #fff5f5; color: #e53e3e; border-color: #feb2b2; }
                .loading-indicator { text-align: center; padding: 3rem; font-size: 1.2rem; color: #718096; }
                
                /* NEW: Debugging Visualizer Styles */
                .debug-visualizer {
                    margin-top: 2.5rem;
                    padding: 1.5rem;
                    background-color: #2d3748; /* Dark background */
                    color: #e2e8f0; /* Light text */
                    border-radius: 0.75rem;
                    border: 1px solid #4a5568;
                }
                .debug-title {
                    font-size: 1.2rem;
                    font-weight: 600;
                    color: #fff;
                    margin-bottom: 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .debug-description {
                    font-size: 0.875rem;
                    color: #a0aec0;
                    margin-bottom: 1rem;
                    line-height: 1.5;
                }
                .debug-payload {
                    background-color: #1a202c; /* Even darker background for code */
                    padding: 1rem;
                    border-radius: 0.5rem;
                    white-space: pre-wrap; /* Ensures long lines wrap */
                    word-break: break-all;
                    font-family: 'Fira Code', 'Courier New', monospace;
                    font-size: 0.85rem;
                }

                @media (max-width: 768px) {
                    .content-section { padding: 1rem; }
                    .time-row { grid-template-columns: 1fr; gap: 0.75rem; text-align: center; }
                    .form-grid { grid-template-columns: 1fr; }
                    .content-actions { flex-direction: column-reverse; }
                    .button-primary, .button-secondary { width: 100%; }
                    .days-grid { grid-template-columns: repeat(auto-fit, minmax(70px, 1fr)); }
                    .blocked-date-item { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
                    .remove-item-button { align-self: flex-end; }
                }
            `}</style>
        </form>
    );
};

export default AppointmentCalendar;
