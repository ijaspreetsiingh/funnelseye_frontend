// import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import { useSelector } from 'react-redux';
// import './ComprehensiveCoachCalendar.css';

// // Fixed Timezone handling utility
// const convertTZ = (date, tzString) => {
//   if (!date || !tzString) return new Date();
  
//   try {
//     // If date is already a Date object, use it, otherwise parse string
//     const dateObj = typeof date === "string" ? new Date(date) : date;
    
//     // Create a new date in the target timezone
//     const utc = dateObj.getTime() + (dateObj.getTimezoneOffset() * 60000);
//     const targetTime = new Date(utc + (getTimezoneOffset(tzString) * 60000));
    
//     return targetTime;
//   } catch (error) {
//     console.error('Timezone conversion error:', error);
//     return new Date(date);
//   }
// };

// // Get timezone offset in milliseconds
// const getTimezoneOffset = (timezone) => {
//   const now = new Date();
//   const utc = new Date(now.getTime() + (now.getTimezoneOffset() * 60000));
//   const target = new Date(utc.toLocaleString("en-US", {timeZone: timezone}));
//   return target.getTime() - utc.getTime();
// };

// // Fixed time formatting with proper timezone conversion
// const formatTimeWithTimezone = (date, timeZone) => {
//   if (!date || !timeZone) return '';
  
//   try {
//     const dateObj = new Date(date);
    
//     // Use Intl.DateTimeFormat for proper timezone conversion
//     const formatter = new Intl.DateTimeFormat('en-IN', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true,
//       timeZone: timeZone
//     });
    
//     return formatter.format(dateObj);
//   } catch (error) {
//     console.error('Time formatting error:', error);
//     return new Date(date).toLocaleTimeString('en-IN', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true
//     });
//   }
// };

// // Convert UTC time to local timezone for display
// const formatTimeForDisplay = (utcTimeString, timezone = 'Asia/Kolkata') => {
//   if (!utcTimeString) return 'Invalid Time';
  
//   try {
//     const utcDate = new Date(utcTimeString);
    
//     // Use Intl API for proper timezone conversion
//     const localTime = new Intl.DateTimeFormat('en-IN', {
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true,
//       timeZone: timezone
//     }).format(utcDate);
    
//     return localTime;
//   } catch (error) {
//     console.error('Display time formatting error:', error);
//     return 'Invalid Time';
//   }
// };

// const ComprehensiveCoachCalendar = () => {
//   const auth = useSelector(state => state.auth);
//   const coachId = auth.user?.id;
//   const token = auth.token;

//   // Enhanced State Management
//   const [calendarData, setCalendarData] = useState([]);
//   const [availability, setAvailability] = useState(null);
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [viewType, setViewType] = useState('month');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(null);
//   const [filterStatus, setFilterStatus] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');
  
//   // Modal States
//   const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
//   const [showBookingModal, setShowBookingModal] = useState(false);
//   const [showAppointmentDetails, setShowAppointmentDetails] = useState(false);
//   const [showRecoveryModal, setShowRecoveryModal] = useState(false);
//   const [showDayDetailsModal, setShowDayDetailsModal] = useState(false);
//   const [selectedAppointment, setSelectedAppointment] = useState(null);
//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [selectedAppointments, setSelectedAppointments] = useState([]);
//   const [selectedDayEvents, setSelectedDayEvents] = useState(null);

//   // Enhanced Form States with your provided data
//   const [availabilityForm, setAvailabilityForm] = useState({
//     workingHours: [],
//     unavailableSlots: [],
//     defaultAppointmentDuration: 30,
//     bufferTime: 10,
//     timeZone: 'Asia/Kolkata'
//   });

//   const [bookingForm, setBookingForm] = useState({
//     leadId: '',
//     startTime: '2025-08-30T09:00:00.000Z',
//     duration: 30,
//     notes: '',
//     timeZone: 'Asia/Kolkata'
//   });

//   // Enhanced Statistics
//   const [stats, setStats] = useState({
//     totalAppointments: 0,
//     totalAvailableSlots: 0,
//     utilizationRate: 0,
//     upcomingAppointments: 0,
//     weeklyBookings: 0,
//     monthlyRevenue: 0,
//     averageSessionDuration: 0,
//     canceledAppointments: 0,
//     noShowRate: 0,
//     popularTimeSlots: []
//   });

//   // Recovery States
//   const [recoveryData, setRecoveryData] = useState([]);
//   const [recoveryStats, setRecoveryStats] = useState({
//     pendingSessions: 0,
//     recoveredBookings: 0,
//     recoveryRate: 0
//   });

//   const BASE_URL = 'https://api.funnelseye.com';

//   // Enhanced Utility Functions
//   const showMessage = useCallback((message, type = 'success') => {
//     if (type === 'success') {
//       setSuccess(message);
//       setError(null);
//     } else {
//       setError(message);
//       setSuccess(null);
//     }
//     setTimeout(() => {
//       setSuccess(null);
//       setError(null);
//     }, 5000);
//   }, []);

//   const getCurrentMonthRange = useCallback(() => {
//     const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
//     const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
//     return {
//       startDate: startOfMonth.toISOString().split('T')[0],
//       endDate: endOfMonth.toISOString().split('T')[0]
//     };
//   }, [currentDate]);

//   // Fixed API Functions with better timezone handling
//   const fetchCalendarData = useCallback(async () => {
//     if (!coachId || !token) {
//       console.warn('Missing coachId or token for calendar data fetch');
//       return;
//     }
    
//     setLoading(true);
//     setError(null);
    
//     try {
//       const range = getCurrentMonthRange();
//       const url = new URL(`${BASE_URL}/api/coach/${coachId}/calendar`);
//       url.searchParams.append('startDate', range.startDate);
//       url.searchParams.append('endDate', range.endDate);
      
//       console.log('Fetching calendar data from:', url.toString());

//       const response = await fetch(url, {
//         method: 'GET',
//         headers: { 
//           'Authorization': `Bearer ${token}`, 
//           'Accept': 'application/json',
//           'Content-Type': 'application/json' 
//         }
//       });

//       console.log('Calendar API Response Status:', response.status);

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('Calendar API Error Response:', errorText);
//         throw new Error(`Failed to fetch calendar data: ${response.status} - ${errorText}`);
//       }
      
//       const result = await response.json();
//       console.log('Calendar API Result:', result);
      
//       if (result.success) {
//         const data = Array.isArray(result.data) ? result.data : 
//                     result.data && Array.isArray(result.data.calendar) ? result.data.calendar :
//                     [];
        
//         // Process calendar data with proper timezone conversion
//         const processedData = data.map(day => ({
//           ...day,
//           appointments: (day.appointments || []).map(apt => ({
//             ...apt,
//             // Keep original UTC time for API calls, add display time
//             displayTime: formatTimeForDisplay(apt.startTime, availability?.timeZone || 'Asia/Kolkata'),
//             localStartTime: apt.startTime // Keep UTC for backend
//           })),
//           availableSlots: (day.availableSlots || []).map(slot => ({
//             ...slot,
//             // Keep original UTC time for API calls, add display time
//             displayTime: formatTimeForDisplay(slot.startTime, availability?.timeZone || 'Asia/Kolkata'),
//             localStartTime: slot.startTime // Keep UTC for backend
//           }))
//         }));
        
//         console.log('Processed Calendar Data with timezone:', processedData);
//         setCalendarData(processedData);
//         calculateEnhancedStats(processedData);
        
//         if (processedData.length > 0) {
//           showMessage(`Calendar updated successfully! Loaded ${processedData.length} days of data.`);
//         }
//       } else {
//         throw new Error(result.message || 'Failed to fetch calendar data - Invalid response format');
//       }
//     } catch (err) {
//       console.error('Calendar fetch error:', err);
//       setCalendarData([]);
//       showMessage(`Calendar fetch failed: ${err.message}`, 'error');
//     } finally {
//       setLoading(false);
//     }
//   }, [coachId, token, getCurrentMonthRange, showMessage, availability?.timeZone]);

//   const fetchAvailability = useCallback(async () => {
//     if (!coachId || !token) {
//       console.warn('Missing coachId or token for availability fetch');
//       return;
//     }
    
//     try {
//       console.log('Fetching availability for coach:', coachId);
      
//       const response = await fetch(`${BASE_URL}/api/coach/${coachId}/availability`, {
//         method: 'GET',
//         headers: { 
//           'Authorization': `Bearer ${token}`, 
//           'Accept': 'application/json',
//           'Content-Type': 'application/json'
//         }
//       });

//       console.log('Availability API Response Status:', response.status);

//       if (!response.ok) {
//         if (response.status === 404) {
//           console.log('No availability settings found, using defaults');
//           setAvailability({
//             workingHours: [],
//             defaultAppointmentDuration: 30,
//             timeZone: 'Asia/Kolkata'
//           });
//           return;
//         }
//         throw new Error(`Failed to fetch availability: ${response.status}`);
//       }
      
//       const result = await response.json();
//       console.log('Availability Result:', result);
      
//       if (result.success && result.data) {
//         // Process working hours with proper timezone display
//         const convertedAvailability = {
//           ...result.data,
//           workingHours: (result.data.workingHours || []).map(wh => {
//             // Convert working hours to display format in local timezone
//             const startTime24 = wh.startTime; // e.g., "09:00"
//             const endTime24 = wh.endTime;     // e.g., "17:00"
            
//             // Create dummy dates to convert time format
//             const startDate = new Date(`1970-01-01T${startTime24}:00`);
//             const endDate = new Date(`1970-01-01T${endTime24}:00`);
            
//             const startTime12 = startDate.toLocaleTimeString('en-IN', {
//               hour: '2-digit',
//               minute: '2-digit',
//               hour12: true
//             });
            
//             const endTime12 = endDate.toLocaleTimeString('en-IN', {
//               hour: '2-digit',
//               minute: '2-digit',
//               hour12: true
//             });
            
//             return {
//               ...wh,
//               startTimeLocal: startTime12,
//               endTimeLocal: endTime12
//             };
//           })
//         };
        
//         console.log('Converted Availability:', convertedAvailability);
        
//         setAvailability(convertedAvailability);
//         setAvailabilityForm(prev => ({
//           ...prev,
//           workingHours: result.data.workingHours || [],
//           unavailableSlots: result.data.unavailableSlots || [],
//           defaultAppointmentDuration: result.data.defaultAppointmentDuration || 30,
//           bufferTime: result.data.bufferTime || 10,
//           timeZone: result.data.timeZone || 'Asia/Kolkata'
//         }));
        
//         showMessage('Availability settings loaded successfully');
//       } else {
//         // Set default availability if no data
//         setAvailability({
//           workingHours: [],
//           defaultAppointmentDuration: 30,
//           timeZone: 'Asia/Kolkata'
//         });
//       }
//     } catch (err) {
//       console.error('Availability fetch error:', err);
//       showMessage(`Failed to load availability: ${err.message}`, 'error');
//       // Set default availability on error
//       setAvailability({
//         workingHours: [],
//         defaultAppointmentDuration: 30,
//         timeZone: 'Asia/Kolkata'
//       });
//     }
//   }, [coachId, token, showMessage]);

//   const updateAvailability = useCallback(async () => {
//     if (!token) {
//       showMessage('Authentication required', 'error');
//       return;
//     }
    
//     setLoading(true);
//     try {
//       console.log('Updating availability with:', availabilityForm);
      
//       const response = await fetch(`${BASE_URL}/api/coach/availability`, {
//         method: 'POST',
//         headers: { 
//           'Authorization': `Bearer ${token}`, 
//           'Content-Type': 'application/json' 
//         },
//         body: JSON.stringify(availabilityForm)
//       });

//       console.log('Update Availability Response Status:', response.status);

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('Update Availability Error:', errorText);
//         throw new Error(`Failed to update availability: ${response.status}`);
//       }
      
//       const result = await response.json();
//       console.log('Update Availability Result:', result);
      
//       if (result.success) {
//         setAvailability(result.data);
//         setShowAvailabilityModal(false);
//         showMessage('Availability updated successfully!');
//         fetchCalendarData(); // Refresh calendar after availability update
//       } else {
//         throw new Error(result.message || 'Failed to update availability');
//       }
//     } catch (err) {
//       console.error('Availability update error:', err);
//       showMessage(`Update failed: ${err.message}`, 'error');
//     } finally {
//       setLoading(false);
//     }
//   }, [token, availabilityForm, showMessage, fetchCalendarData]);

//   const bookAppointment = useCallback(async () => {
//     if (!coachId || !token) {
//       showMessage('Authentication required', 'error');
//       return;
//     }
    
//     if (!bookingForm.leadId || !bookingForm.startTime) {
//       showMessage('Lead ID and Start Time are required', 'error');
//       return;
//     }
    
//     setLoading(true);
//     try {
//       const coachTimeZone = availability?.timeZone || "Asia/Kolkata";
      
//       // Use the provided startTime format (keep in UTC for API)
//       const startTime = bookingForm.startTime || "2025-08-30T09:00:00.000Z";
      
//       const payload = {
//         leadId: bookingForm.leadId.trim(),
//         startTime: startTime,
//         duration: bookingForm.duration || availability?.defaultAppointmentDuration || 30,
//         notes: bookingForm.notes.trim() || "Initial consultation",
//         timeZone: coachTimeZone
//       };

//       console.log('Booking appointment with payload:', payload);

//       const response = await fetch(`${BASE_URL}/api/coach/${coachId}/book`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//           'Accept': 'application/json'
//         },
//         body: JSON.stringify(payload)
//       });

//       console.log('Booking Response Status:', response.status);

//       const contentType = response.headers.get("content-type");
      
//       if (contentType && contentType.includes("application/json")) {
//         const result = await response.json();
//         console.log('Booking Result:', result);
        
//         if (response.ok && result.success) {
//           setShowBookingModal(false);
//           showMessage(result.message || 'Appointment booked successfully!');
//           resetBookingForm();
//           fetchCalendarData(); // Refresh calendar data
//         } else {
//           throw new Error(result.message || `Booking failed: ${response.status}`);
//         }
//       } else {
//         const textResponse = await response.text();
//         console.error('Non-JSON response:', textResponse);
//         const errorMatch = textResponse.match(/Error: (.+?)<br>/);
//         const errorMessage = errorMatch ? errorMatch[1] : `Server error (${response.status})`;
//         throw new Error(errorMessage);
//       }
//     } catch (err) {
//       console.error('Booking error:', err);
//       showMessage(
//         err.message.includes('fetch') 
//           ? 'Network error. Please check your connection and try again.' 
//           : err.message, 
//         'error'
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [coachId, token, bookingForm, availability, showMessage, fetchCalendarData]);

//   const fetchAvailableSlots = useCallback(async (date) => {
//     if (!coachId || !token || !availability) {
//       console.warn('Missing requirements for fetching available slots');
//       return [];
//     }
    
//     try {
//       const dateISO = date.toISOString();
//       const timeZone = availability.timeZone || "Asia/Kolkata";
      
//       const url = new URL(`${BASE_URL}/api/coach/${coachId}/available-slots`);
//       url.searchParams.append('date', dateISO);
//       url.searchParams.append('timeZone', encodeURIComponent(timeZone));

//       console.log('Fetching available slots from:', url.toString());

//       const response = await fetch(url, {
//         method: 'GET',
//         headers: { 
//           'Authorization': `Bearer ${token}`, 
//           'Accept': 'application/json',
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!response.ok) {
//         if (response.status === 404) {
//           console.log('No available slots found for date:', dateISO);
//           return [];
//         }
//         throw new Error(`Failed to fetch available slots: ${response.status}`);
//       }
      
//       const result = await response.json();
//       console.log('Available slots result:', result);
      
//       if (result.success && Array.isArray(result.slots)) {
//         const slots = result.slots.map(slot => ({
//           ...slot,
//           startTime: slot.startTime, // Keep UTC for backend
//           displayTime: formatTimeForDisplay(slot.startTime, timeZone), // Add display time
//           duration: slot.duration || availability.defaultAppointmentDuration || 30
//         }));
//         return slots;
//       } else {
//         return [];
//       }
//     } catch (err) {
//       console.error('Available slots fetch error:', err);
//       showMessage(`Failed to fetch available slots: ${err.message}`, 'error');
//       return [];
//     }
//   }, [coachId, token, availability, showMessage]);

//   const calculateEnhancedStats = useCallback((data) => {
//     if (!Array.isArray(data)) {
//       console.warn('Invalid data provided to calculateEnhancedStats');
//       return;
//     }

//     let totalAppointments = 0;
//     let totalAvailableSlots = 0;
//     let upcomingAppointments = 0;
//     let totalDuration = 0;
//     const timeSlotCounts = {};
//     const now = new Date();

//     data.forEach(day => {
//       if (!day || typeof day !== 'object') return;
      
//       const appointments = Array.isArray(day.appointments) ? day.appointments : [];
//       const slots = Array.isArray(day.availableSlots) ? day.availableSlots : [];
      
//       totalAppointments += appointments.length;
//       totalAvailableSlots += slots.length;
      
//       appointments.forEach(apt => {
//         if (!apt || !apt.startTime) return;
        
//         try {
//           if (new Date(apt.startTime) > now) {
//             upcomingAppointments++;
//           }
          
//           totalDuration += apt.duration || 30;
          
//           // Use display time for counting popular slots
//           const displayTime = apt.displayTime || formatTimeForDisplay(apt.startTime);
//           timeSlotCounts[displayTime] = (timeSlotCounts[displayTime] || 0) + 1;
//         } catch (error) {
//           console.error('Error processing appointment:', apt, error);
//         }
//       });
//     });

//     const utilizationRate = (totalAvailableSlots + totalAppointments) > 0 
//       ? ((totalAppointments / (totalAvailableSlots + totalAppointments)) * 100).toFixed(1)
//       : 0;

//     const averageSessionDuration = totalAppointments > 0 ? Math.round(totalDuration / totalAppointments) : 0;

//     const popularTimeSlots = Object.entries(timeSlotCounts)
//       .sort(([,a], [,b]) => b - a)
//       .slice(0, 3)
//       .map(([time, count]) => ({ time, count }));

//     const newStats = {
//       totalAppointments,
//       totalAvailableSlots,
//       utilizationRate: parseFloat(utilizationRate),
//       upcomingAppointments,
//       weeklyBookings: totalAppointments,
//       monthlyRevenue: totalAppointments * 150,
//       averageSessionDuration,
//       canceledAppointments: 0,
//       noShowRate: 0,
//       popularTimeSlots
//     };

//     console.log('Calculated stats:', newStats);
//     setStats(newStats);
//   }, []);

//   const resetBookingForm = useCallback(() => {
//     setBookingForm({
//       leadId: '',
//       startTime: '2025-08-30T09:00:00.000Z',
//       duration: 30,
//       notes: '',
//       timeZone: 'Asia/Kolkata'
//     });
//   }, []);

//   // Enhanced Event Handlers
//   const handleDateClick = useCallback((date) => {
//     setSelectedDate(date);
//     if (viewType === 'month') {
//       setViewType('day');
//     }
//   }, [viewType]);

//   const handleSlotClick = useCallback((slot) => {
//     setSelectedSlot(slot);
//     setBookingForm(prev => ({
//       ...prev,
//       startTime: slot.startTime, // Use UTC time for backend
//       duration: slot.duration || 30
//     }));
//     setShowBookingModal(true);
//   }, []);

//   const handleAppointmentClick = useCallback((appointment) => {
//     setSelectedAppointment(appointment);
//     setShowAppointmentDetails(true);
//   }, []);

//   const handleMoreEventsClick = useCallback((date) => {
//     const events = getEventsForDate(date);
//     console.log('More events clicked for date:', date, 'Events found:', events);
//     setSelectedDayEvents({
//       date,
//       appointments: events.appointments || [],
//       availableSlots: events.availableSlots || []
//     });
//     setShowDayDetailsModal(true);
//   }, []);

//   // Working Hours Management
//   const addWorkingHour = useCallback(() => {
//     setAvailabilityForm(prev => ({
//       ...prev,
//       workingHours: [...prev.workingHours, {
//         dayOfWeek: 1,
//         startTime: '09:00',
//         endTime: '17:00'
//       }]
//     }));
//   }, []);

//   const removeWorkingHour = useCallback((index) => {
//     setAvailabilityForm(prev => ({
//       ...prev,
//       workingHours: prev.workingHours.filter((_, i) => i !== index)
//     }));
//   }, []);

//   const updateWorkingHour = useCallback((index, field, value) => {
//     setAvailabilityForm(prev => ({
//       ...prev,
//       workingHours: prev.workingHours.map((wh, i) => 
//         i === index ? { ...wh, [field]: value } : wh
//       )
//     }));
//   }, []);

//   // Load availability first, then calendar data
//   useEffect(() => {
//     if (coachId && token) {
//       console.log('Loading availability first for coach:', coachId);
//       fetchAvailability();
//     } else {
//       console.warn('Missing coachId or token:', { coachId: !!coachId, token: !!token });
//     }
//   }, [coachId, token, fetchAvailability]);

//   // Load calendar data after availability is set
//   useEffect(() => {
//     if (coachId && token && availability) {
//       console.log('Loading calendar data with availability:', availability);
//       fetchCalendarData();
//     }
//   }, [coachId, token, availability, currentDate, fetchCalendarData]);

//   // Auto-refresh functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (coachId && token && !loading && availability) {
//         console.log('Auto-refreshing calendar data...');
//         fetchCalendarData();
//       }
//     }, 60000); // Refresh every minute

//     return () => clearInterval(interval);
//   }, [coachId, token, loading, availability, fetchCalendarData]);

//   // Calendar Navigation
//   const navigateMonth = useCallback((direction) => {
//     setCurrentDate(prev => {
//       const newDate = new Date(prev);
//       newDate.setMonth(prev.getMonth() + direction);
//       return newDate;
//     });
//   }, []);

//   const goToToday = useCallback(() => {
//     setCurrentDate(new Date());
//     setSelectedDate(new Date());
//   }, []);

//   // Calendar Grid Generation
//   const getDaysInMonth = useMemo(() => {
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
//     const firstDay = new Date(year, month, 1);
//     const lastDay = new Date(year, month + 1, 0);
//     const daysInMonth = lastDay.getDate();
//     const startingDayOfWeek = firstDay.getDay();

//     const days = [];
    
//     // Previous month days
//     for (let i = startingDayOfWeek - 1; i >= 0; i--) {
//       const prevDate = new Date(year, month, -i);
//       days.push({ date: prevDate, isCurrentMonth: false });
//     }
    
//     // Current month days
//     for (let day = 1; day <= daysInMonth; day++) {
//       days.push({ date: new Date(year, month, day), isCurrentMonth: true });
//     }
    
//     // Next month days
//     const remainingDays = 42 - days.length;
//     for (let day = 1; day <= remainingDays; day++) {
//       days.push({ date: new Date(year, month + 1, day), isCurrentMonth: false });
//     }
    
//     return days;
//   }, [currentDate]);

//   // Fixed getEventsForDate function with better error handling
//   const getEventsForDate = useCallback((date) => {
//     if (!date) return { appointments: [], availableSlots: [] };
    
//     try {
//       const dateStr = date.toISOString().split('T')[0];
//       const dayData = calendarData.find(d => d && d.date === dateStr);
      
//       const result = {
//         appointments: Array.isArray(dayData?.appointments) ? dayData.appointments : [],
//         availableSlots: Array.isArray(dayData?.availableSlots) ? dayData.availableSlots : []
//       };
      
//       return result;
//     } catch (error) {
//       console.error('Error getting events for date:', date, error);
//       return { appointments: [], availableSlots: [] };
//     }
//   }, [calendarData]);

//   const filteredAppointments = useMemo(() => {
//     if (!Array.isArray(calendarData)) return [];
    
//     return calendarData.flatMap(day => {
//       if (!day || !Array.isArray(day.appointments)) return [];
      
//       return day.appointments.filter(apt => {
//         if (!apt) return false;
//         if (filterStatus !== 'all' && apt.status !== filterStatus) return false;
//         if (searchQuery && apt.title && !apt.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
//         return true;
//       });
//     });
//   }, [calendarData, filterStatus, searchQuery]);

//   // Fixed Utility Functions with proper timezone handling
//   const formatTime = useCallback((timeString, useDisplayTime = false) => {
//     if (!timeString) return 'Invalid Time';
    
//     try {
//       // If this is an appointment/slot object with displayTime, use it
//       if (typeof timeString === 'object' && timeString.displayTime) {
//         return timeString.displayTime;
//       }
      
//       // If useDisplayTime is true and we have a display time property
//       if (useDisplayTime && typeof timeString === 'object' && timeString.startTime) {
//         return formatTimeForDisplay(timeString.startTime, availability?.timeZone || 'Asia/Kolkata');
//       }
      
//       // For string times, format with timezone
//       const timezone = availability?.timeZone || 'Asia/Kolkata';
//       return formatTimeForDisplay(timeString, timezone);
//     } catch (error) {
//       console.error('Error formatting time:', timeString, error);
//       return 'Invalid Time';
//     }
//   }, [availability]);

//   const formatDate = useCallback((dateString) => {
//     if (!dateString) return 'Invalid Date';
    
//     try {
//       return new Date(dateString).toLocaleDateString('en-IN', {
//         month: 'short',
//         day: 'numeric',
//         year: 'numeric'
//       });
//     } catch (error) {
//       console.error('Error formatting date:', dateString, error);
//       return 'Invalid Date';
//     }
//   }, []);

//   const isToday = useCallback((date) => {
//     if (!date) return false;
//     try {
//       const today = new Date();
//       return date.toDateString() === today.toDateString();
//     } catch (error) {
//       console.error('Error checking if date is today:', date, error);
//       return false;
//     }
//   }, []);

//   const isDayAvailable = useCallback((date) => {
//     if (!date || !availability?.workingHours) return false;
//     try {
//       return availability.workingHours.some(wh => wh.dayOfWeek === date.getDay());
//     } catch (error) {
//       console.error('Error checking day availability:', date, error);
//       return false;
//     }
//   }, [availability]);

//   const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
//   const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

//   // Debug information
//   useEffect(() => {
//     console.log('Component state update:', {
//       coachId,
//       hasToken: !!token,
//       calendarDataLength: calendarData.length,
//       availability: !!availability,
//       availabilityTimezone: availability?.timeZone,
//       loading,
//       error,
//       currentDate: currentDate.toISOString()
//     });
//   }, [coachId, token, calendarData.length, availability, loading, error, currentDate]);

//   return (
//     <div className="comprehensive-calendar">
//       {/* Enhanced Header */}
//       <div className="calendar-header">
//         <div className="header-content">
//           <div className="header-left">
//             <div className="header-title">
//               <div className="calendar-icon">
//                 <svg viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
//                 </svg>
//               </div>
//               <div className="title-text">
//                 <h1>Coach Calendar Management</h1>
//                 <p>Professional appointment scheduling and management system</p>
//                 {/* Debug info in development */}
//                 {process.env.NODE_ENV === 'development' && (
//                   <small style={{color: '#666', fontSize: '12px'}}>
//                     Coach: {coachId} | Data: {calendarData.length} days | TZ: {availability?.timeZone} | Loading: {loading ? 'Yes' : 'No'}
//                   </small>
//                 )}
//               </div>
//             </div>
//           </div>
          
//           <div className="header-right">
//             <div className="search-container">
//               <input
//                 type="text"
//                 placeholder="Search appointments..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="search-input"
//               />
//               <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
//               </svg>
//             </div>
            
//             <div className="filter-dropdown">
//               <select 
//                 value={filterStatus} 
//                 onChange={(e) => setFilterStatus(e.target.value)}
//                 className="filter-select"
//               >
//                 <option value="all">All Appointments</option>
//                 <option value="confirmed">Confirmed</option>
//                 <option value="pending">Pending</option>
//                 <option value="canceled">Canceled</option>
//                 <option value="completed">Completed</option>
//               </select>
//             </div>
            
//             <div className="header-actions">
//               <button 
//                 className="btn btn-secondary"
//                 onClick={() => setShowAvailabilityModal(true)}
//               >
//                 <svg viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
//                 </svg>
//                 Settings
//               </button>
              
//               <button 
//                 className="btn btn-primary"
//                 onClick={() => setShowBookingModal(true)}
//               >
//                 <svg viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"/>
//                 </svg>
//                 Book Appointment
//               </button>
              
//               <button 
//                 className="btn btn-success" 
//                 onClick={fetchCalendarData}
//                 disabled={loading}
//               >
//                 <svg viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0114.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
//                 </svg>
//                 {loading ? 'Loading...' : 'Refresh'}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Enhanced Statistics Dashboard */}
//       <div className="stats-dashboard">
//         <div className="stats-grid">
//           <div className="stat-card primary">
//             <div className="stat-icon">
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
//               </svg>
//             </div>
//             <div className="stat-content">
//               <span className="stat-number">{stats.totalAppointments}</span>
//               <span className="stat-label">Total Appointments</span>
//               <span className="stat-change positive">+12% this month</span>
//             </div>
//           </div>

//           <div className="stat-card success">
//             <div className="stat-icon">
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
//               </svg>
//             </div>
//             <div className="stat-content">
//               <span className="stat-number">{stats.totalAvailableSlots}</span>
//               <span className="stat-label">Available Slots</span>
//               <span className="stat-change neutral">Ready to book</span>
//             </div>
//           </div>

//           <div className="stat-card warning">
//             <div className="stat-icon">
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M10 2L3 7v11a1 1 0 001 1h12a1 1 0 001-1V7l-7-5zM8 15V9h4v6H8z" clipRule="evenodd"/>
//               </svg>
//             </div>
//             <div className="stat-content">
//               <span className="stat-number">{stats.utilizationRate}%</span>
//               <span className="stat-label">Utilization Rate</span>
//               <span className="stat-change positive">+5% from last week</span>
//             </div>
//           </div>

//           <div className="stat-card info">
//             <div className="stat-icon">
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
//                 <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
//               </svg>
//             </div>
//             <div className="stat-content">
//               <span className="stat-number">₹{stats.monthlyRevenue.toLocaleString()}</span>
//               <span className="stat-label">Monthly Revenue</span>
//               <span className="stat-change positive">+18% increase</span>
//             </div>
//           </div>

//           <div className="stat-card neutral">
//             <div className="stat-icon">
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
//               </svg>
//             </div>
//             <div className="stat-content">
//               <span className="stat-number">{stats.averageSessionDuration}min</span>
//               <span className="stat-label">Avg Session</span>
//               <span className="stat-change neutral">Standard duration</span>
//             </div>
//           </div>

//           <div className="stat-card danger">
//             <div className="stat-icon">
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
//               </svg>
//             </div>
//             <div className="stat-content">
//               <span className="stat-number">{stats.upcomingAppointments}</span>
//               <span className="stat-label">Upcoming</span>
//               <span className="stat-change positive">This week</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Messages */}
//       {success && (
//         <div className="message success">
//           <svg viewBox="0 0 20 20" fill="currentColor">
//             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
//           </svg>
//           {success}
//         </div>
//       )}
      
//       {error && (
//         <div className="message error">
//           <svg viewBox="0 0 20 20" fill="currentColor">
//             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
//           </svg>
//           {error}
//         </div>
//       )}

//       {/* Enhanced Navigation */}
//       <div className="calendar-nav">
//         <div className="nav-left">
//           <button className="btn btn-outline" onClick={goToToday}>
//             <svg viewBox="0 0 20 20" fill="currentColor">
//               <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V8z" clipRule="evenodd"/>
//             </svg>
//             Today
//           </button>
          
//           <div className="nav-controls">
//             <button className="nav-btn" onClick={() => navigateMonth(-1)}>
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
//               </svg>
//             </button>
//             <h2 className="current-period">
//               {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
//             </h2>
//             <button className="nav-btn" onClick={() => navigateMonth(1)}>
//               <svg viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
//               </svg>
//             </button>
//           </div>
//         </div>
        
//         <div className="nav-right">
//           <div className="view-selector">
//             <button 
//               className={`view-btn ${viewType === 'month' ? 'active' : ''}`}
//               onClick={() => setViewType('month')}
//             >
//               Month
//             </button>
//             <button 
//               className={`view-btn ${viewType === 'week' ? 'active' : ''}`}
//               onClick={() => setViewType('week')}
//             >
//               Week
//             </button>
//             <button 
//               className={`view-btn ${viewType === 'day' ? 'active' : ''}`}
//               onClick={() => setViewType('day')}
//             >
//               Day
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Calendar Display Info with corrected timezone display */}
//       {availability && (
//         <div className="calendar-info">
//           <div className="coach-info">
//             <p><strong>Timezone:</strong> {availability.timeZone}</p>
//             <p><strong>Working Hours:</strong> {
//               availability.workingHours && availability.workingHours.length > 0 
//                 ? availability.workingHours.map(wh => 
//                     `${dayNames[wh.dayOfWeek]}: ${wh.startTimeLocal || wh.startTime}-${wh.endTimeLocal || wh.endTime}`
//                   ).join(', ')
//                 : 'No working hours set'
//             }</p>
//           </div>
//         </div>
//       )}

//       {/* Enhanced Calendar Container with Fixed Time Display */}
//       <div className="calendar-container">
//         <div className="calendar-weekdays">
//           {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
//             <div key={day} className="weekday">
//               <span className="weekday-short">{day.substring(0, 3)}</span>
//               <span className="weekday-full">{day}</span>
//             </div>
//           ))}
//         </div>

//         {loading ? (
//           <div className="loading-container">
//             <div className="loading-spinner">
//               <div className="spinner"></div>
//             </div>
//             <p className="loading-text">Loading calendar data...</p>
//           </div>
//         ) : (
//           <div className="calendar-grid">
//             {getDaysInMonth.map((day, index) => {
//               const events = getEventsForDate(day.date);
//               const appointments = events.appointments || [];
//               const availableSlots = events.availableSlots || [];
//               const totalEvents = appointments.length + availableSlots.length;
//               const visibleEvents = Math.min(totalEvents, 3);
//               const isAvailable = isDayAvailable(day.date);

//               return (
//                 <div 
//                   key={index} 
//                   className={`calendar-day ${!day.isCurrentMonth ? 'other-month' : ''} ${isToday(day.date) ? 'today' : ''} ${selectedDate.toDateString() === day.date.toDateString() ? 'selected' : ''} ${isAvailable ? 'available-day' : 'unavailable-day'}`}
//                   onClick={() => handleDateClick(day.date)}
//                 >
//                   <div className="day-header">
//                     <div className="day-number">{day.date.getDate()}</div>
//                     {totalEvents > 0 && (
//                       <div className="event-count">{totalEvents}</div>
//                     )}
//                   </div>
                  
//                   <div className="day-events">
//                     {/* Appointments with corrected time display */}
//                     {appointments.slice(0, Math.min(appointments.length, visibleEvents)).map((apt, i) => (
//                       <div 
//                         key={`apt-${i}`} 
//                         className={`event appointment confirmed ${selectedAppointments.includes(apt._id) ? 'selected' : ''}`}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           if (e.shiftKey) {
//                             setSelectedAppointments(prev => 
//                               prev.includes(apt._id) 
//                                 ? prev.filter(id => id !== apt._id)
//                                 : [...prev, apt._id]
//                             );
//                           } else {
//                             handleAppointmentClick(apt);
//                           }
//                         }}
//                         title={`${apt.title || 'Appointment'} at ${apt.displayTime || formatTime(apt.startTime)}`}
//                       >
//                         <div className="event-time">{apt.displayTime || formatTime(apt.startTime)}</div>
//                         <div className="event-title">{apt.title || 'Appointment'}</div>
//                         <div className="event-duration">{apt.duration || 30}min</div>
//                       </div>
//                     ))}
                    
//                     {/* Available Slots with corrected time display */}
//                     {appointments.length < visibleEvents && availableSlots.slice(0, visibleEvents - appointments.length).map((slot, i) => (
//                       <div 
//                         key={`slot-${i}`} 
//                         className="event available-slot"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleSlotClick(slot);
//                         }}
//                         title={`Available slot at ${slot.displayTime || formatTime(slot.startTime)} (${slot.duration || 30} min)`}
//                       >
//                         <div className="event-time">{slot.displayTime || formatTime(slot.startTime)}</div>
//                         <div className="event-title">Available</div>
//                         <div className="event-duration">{slot.duration || 30}min</div>
//                       </div>
//                     ))}
                    
//                     {/* More events indicator */}
//                     {totalEvents > 3 && (
//                       <div 
//                         className="more-events" 
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleMoreEventsClick(day.date);
//                         }}
//                       >
//                         <span>+{totalEvents - 3} more</span>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* Rest of the modals remain the same as previous code... */}
//       {/* Day Details Modal */}
//       {showDayDetailsModal && selectedDayEvents && (
//         <div className="modal-overlay" onClick={() => setShowDayDetailsModal(false)}>
//           <div className="modal large" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3 className="modal-title">
//                 <svg viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
//                 </svg>
//                 Events for {selectedDayEvents.date ? formatDate(selectedDayEvents.date) : 'Selected Date'}
//               </h3>
//               <button className="close-btn" onClick={() => setShowDayDetailsModal(false)}>
//                 <svg viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
//                 </svg>
//               </button>
//             </div>
            
//             <div className="modal-body">
//               <div className="day-events-list">
//                 {/* All Appointments with corrected time display */}
//                 {selectedDayEvents.appointments && selectedDayEvents.appointments.length > 0 && (
//                   <div className="events-section">
//                     <h4>Appointments ({selectedDayEvents.appointments.length})</h4>
//                     <div className="events-grid">
//                       {selectedDayEvents.appointments.map((apt, i) => (
//                         <div 
//                           key={`modal-apt-${i}`} 
//                           className="event-item appointment confirmed"
//                           onClick={() => {
//                             handleAppointmentClick(apt);
//                             setShowDayDetailsModal(false);
//                           }}
//                         >
//                           <div className="event-header">
//                             <span className="event-time">{apt.displayTime || formatTime(apt.startTime)}</span>
//                             <span className="event-duration">{apt.duration || 30}min</span>
//                           </div>
//                           <div className="event-body">
//                             <div className="event-title">{apt.title || 'Appointment'}</div>
//                             {apt.notes && <div className="event-notes">{apt.notes}</div>}
//                             {apt.leadId && <div className="event-lead">Lead: {apt.leadId}</div>}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {/* All Available Slots with corrected time display */}
//                 {selectedDayEvents.availableSlots && selectedDayEvents.availableSlots.length > 0 && (
//                   <div className="events-section">
//                     <h4>Available Slots ({selectedDayEvents.availableSlots.length})</h4>
//                     <div className="events-grid">
//                       {selectedDayEvents.availableSlots.map((slot, i) => (
//                         <div 
//                           key={`modal-slot-${i}`} 
//                           className="event-item available-slot"
//                           onClick={() => {
//                             handleSlotClick(slot);
//                             setShowDayDetailsModal(false);
//                           }}
//                         >
//                           <div className="event-header">
//                             <span className="event-time">{slot.displayTime || formatTime(slot.startTime)}</span>
//                             <span className="event-duration">{slot.duration || 30}min</span>
//                           </div>
//                           <div className="event-body">
//                             <div className="event-title">Available for booking</div>
//                             <div className="event-action">Click to book</div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {/* No events state */}
//                 {(!selectedDayEvents.appointments || selectedDayEvents.appointments.length === 0) && 
//                  (!selectedDayEvents.availableSlots || selectedDayEvents.availableSlots.length === 0) && (
//                   <div className="empty-state">
//                     <svg viewBox="0 0 20 20" fill="currentColor">
//                       <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-7-9a7 7 0 1114 0H3z"/>
//                     </svg>
//                     <p>No events scheduled for this day.</p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" onClick={() => setShowDayDetailsModal(false)}>
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Availability Modal */}
//       {showAvailabilityModal && (
//         <div className="modal-overlay" onClick={() => setShowAvailabilityModal(false)}>
//           <div className="modal large" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3 className="modal-title">Availability Settings</h3>
//               <button className="close-btn" onClick={() => setShowAvailabilityModal(false)}>×</button>
//             </div>
//             <div className="modal-body">
//               <div className="form-section">
//                 <div className="section-header">
//                   <h4>Weekly Schedule</h4>
//                   <button className="btn btn-sm btn-primary" onClick={addWorkingHour}>
//                     Add Schedule
//                   </button>
//                 </div>
                
//                 <div className="working-hours-list">
//                   {availabilityForm.workingHours.map((wh, index) => (
//                     <div key={index} className="working-hour-item">
//                       <div className="form-row">
//                         <div className="form-group">
//                           <label className="form-label">Day</label>
//                           <select
//                             className="form-select"
//                             value={wh.dayOfWeek}
//                             onChange={(e) => updateWorkingHour(index, 'dayOfWeek', parseInt(e.target.value))}
//                           >
//                             {dayNames.map((day, i) => (
//                               <option key={i} value={i}>{day}</option>
//                             ))}
//                           </select>
//                         </div>
//                         <div className="form-group">
//                           <label className="form-label">Start Time</label>
//                           <input
//                             type="time"
//                             className="form-input"
//                             value={wh.startTime}
//                             onChange={(e) => updateWorkingHour(index, 'startTime', e.target.value)}
//                           />
//                         </div>
//                         <div className="form-group">
//                           <label className="form-label">End Time</label>
//                           <input
//                             type="time"
//                             className="form-input"
//                             value={wh.endTime}
//                             onChange={(e) => updateWorkingHour(index, 'endTime', e.target.value)}
//                           />
//                         </div>
//                         <div className="form-group">
//                           <button 
//                             className="btn btn-danger btn-sm" 
//                             onClick={() => removeWorkingHour(index)}
//                             title="Remove this schedule"
//                           >
//                             Remove
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
                  
//                   {availabilityForm.workingHours.length === 0 && (
//                     <div className="empty-state">
//                       <p>No working hours set. Add your schedule to start accepting appointments.</p>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="form-section">
//                 <h4>General Settings</h4>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label className="form-label">Default Duration</label>
//                     <select
//                       className="form-select"
//                       value={availabilityForm.defaultAppointmentDuration}
//                       onChange={(e) => setAvailabilityForm(prev => ({
//                         ...prev,
//                         defaultAppointmentDuration: parseInt(e.target.value)
//                       }))}
//                     >
//                       <option value={15}>15 minutes</option>
//                       <option value={30}>30 minutes</option>
//                       <option value={45}>45 minutes</option>
//                       <option value={60}>60 minutes</option>
//                       <option value={90}>90 minutes</option>
//                       <option value={120}>120 minutes</option>
//                     </select>
//                   </div>

//                   <div className="form-group">
//                     <label className="form-label">Time Zone</label>
//                     <select
//                       className="form-select"
//                       value={availabilityForm.timeZone}
//                       onChange={(e) => setAvailabilityForm(prev => ({
//                         ...prev,
//                         timeZone: e.target.value
//                       }))}
//                     >
//                       <option value="Asia/Kolkata">India Standard Time (IST)</option>
//                       <option value="America/New_York">Eastern Time (EST/EDT)</option>
//                       <option value="America/Chicago">Central Time (CST/CDT)</option>
//                       <option value="UTC">UTC</option>
//                     </select>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" onClick={() => setShowAvailabilityModal(false)}>
//                 Cancel
//               </button>
//               <button className="btn btn-primary" onClick={updateAvailability} disabled={loading}>
//                 {loading ? 'Saving...' : 'Save Settings'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Booking Modal */}
//       {showBookingModal && (
//         <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
//           <div className="modal large" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3 className="modal-title">Book New Appointment</h3>
//               <button className="close-btn" onClick={() => setShowBookingModal(false)}>×</button>
//             </div>
            
//             <div className="modal-body">
//               <div className="booking-form">
//                 {selectedSlot && (
//                   <div className="selected-slot-info">
//                     <h4>Selected Time Slot</h4>
//                     <p><strong>Time:</strong> {selectedSlot.displayTime || formatTime(selectedSlot.startTime)}</p>
//                     <p><strong>Duration:</strong> {selectedSlot.duration || availability?.defaultAppointmentDuration || 30} minutes</p>
//                   </div>
//                 )}

//                 <div className="form-section">
//                   <h4>Appointment Details</h4>
//                   <div className="form-row">
//                     <div className="form-group">
//                       <label className="form-label">Lead ID *</label>
//                       <input
//                         type="text"
//                         className="form-input"
//                         value={bookingForm.leadId}
//                         onChange={(e) => setBookingForm(prev => ({...prev, leadId: e.target.value}))}
//                         placeholder="Enter lead ID (required)"
//                         required
//                       />
//                     </div>
//                     <div className="form-group">
//                       <label className="form-label">Date & Time *</label>
//                       <input
//                         type="datetime-local"
//                         className="form-input"
//                         value={bookingForm.startTime ? new Date(bookingForm.startTime).toISOString().slice(0, 16) : ''}
//                         onChange={(e) => setBookingForm(prev => ({...prev, startTime: new Date(e.target.value).toISOString()}))}
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div className="form-row">
//                     <div className="form-group">
//                       <label className="form-label">Duration</label>
//                       <select
//                         className="form-select"
//                         value={bookingForm.duration}
//                         onChange={(e) => setBookingForm(prev => ({...prev, duration: parseInt(e.target.value)}))}
//                       >
//                         <option value={15}>15 minutes</option>
//                         <option value={30}>30 minutes</option>
//                         <option value={45}>45 minutes</option>
//                         <option value={60}>60 minutes</option>
//                         <option value={90}>90 minutes</option>
//                         <option value={120}>120 minutes</option>
//                       </select>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="form-section">
//                   <h4>Additional Information</h4>
//                   <div className="form-group">
//                     <label className="form-label">Notes</label>
//                     <textarea
//                       className="form-textarea"
//                       rows="4"
//                       value={bookingForm.notes}
//                       onChange={(e) => setBookingForm(prev => ({...prev, notes: e.target.value}))}
//                       placeholder="Add any special instructions..."
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" onClick={() => setShowBookingModal(false)}>
//                 Cancel
//               </button>
//               <button 
//                 className="btn btn-success" 
//                 onClick={bookAppointment} 
//                 disabled={loading || !bookingForm.leadId || !bookingForm.startTime}
//               >
//                 {loading ? 'Booking...' : 'Book Appointment'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Appointment Details Modal */}
//       {showAppointmentDetails && selectedAppointment && (
//         <div className="modal-overlay" onClick={() => setShowAppointmentDetails(false)}>
//           <div className="modal" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <h3 className="modal-title">Appointment Details</h3>
//               <button className="close-btn" onClick={() => setShowAppointmentDetails(false)}>×</button>
//             </div>
            
//             <div className="modal-body">
//               <div className="appointment-details confirmed">
//                 <div className="detail-sections">
//                   <div className="detail-section">
//                     <h4>Appointment Information</h4>
//                     <div className="detail-grid">
//                       <div className="detail-item">
//                         <label>Title</label>
//                         <span>{selectedAppointment.title || 'Appointment'}</span>
//                       </div>
//                       <div className="detail-item">
//                         <label>Date & Time</label>
//                         <span>{formatDate(selectedAppointment.startTime)} at {selectedAppointment.displayTime || formatTime(selectedAppointment.startTime)}</span>
//                       </div>
//                       <div className="detail-item">
//                         <label>Duration</label>
//                         <span>{selectedAppointment.duration || 30} minutes</span>
//                       </div>
//                       <div className="detail-item">
//                         <label>Lead ID</label>
//                         <span>{selectedAppointment.leadId}</span>
//                       </div>
//                     </div>
//                   </div>

//                   {selectedAppointment.notes && (
//                     <div className="detail-section">
//                       <h4>Notes</h4>
//                       <div className="notes-content">
//                         {selectedAppointment.notes}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" onClick={() => setShowAppointmentDetails(false)}>
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ComprehensiveCoachCalendar;
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import './ComprehensiveCoachCalendar.css';

// FIXED Timezone handling utilities
const getTimezoneOffset = (timezone) => {
  const timezoneOffsets = {
    'Asia/Kolkata': 5.5 * 60, // IST is UTC+5:30
    'America/New_York': -5 * 60, // EST is UTC-5
    'America/Chicago': -6 * 60, // CST is UTC-6
    'UTC': 0
  };
  return timezoneOffsets[timezone] || 0;
};

// FIXED: Proper timezone conversion
const convertToTimezone = (utcDateTime, timezone = 'Asia/Kolkata') => {
  if (!utcDateTime) return null;
  
  try {
    const date = new Date(utcDateTime);
    if (isNaN(date.getTime())) return null;
    
    // Use proper Intl.DateTimeFormat for timezone conversion
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  } catch (error) {
    console.error('Timezone conversion error:', error);
    return null;
  }
};

const formatTimeWithTimezone = (utcDateTime, timezone = 'Asia/Kolkata') => {
  if (!utcDateTime) return 'Invalid Time';
  
  try {
    const date = new Date(utcDateTime);
    if (isNaN(date.getTime())) return 'Invalid Time';
    
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: timezone
    }).format(date);
  } catch (error) {
    console.error('Time formatting error:', error);
    return 'Invalid Time';
  }
};

const formatDateWithTimezone = (utcDateTime, timezone = 'Asia/Kolkata') => {
  if (!utcDateTime) return 'Invalid Date';
  
  try {
    const date = new Date(utcDateTime);
    if (isNaN(date.getTime())) return 'Invalid Date';
    
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: timezone
    }).format(date);
  } catch (error) {
    console.error('Date formatting error:', error);
    return 'Invalid Date';
  }
};

// FIXED: Get proper local date string for comparison
const getLocalDateString = (date) => {
  if (!date) return null;
  
  try {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    if (isNaN(date.getTime())) return null;
    
    // Return YYYY-MM-DD format in local timezone
    return date.getFullYear() + '-' + 
           String(date.getMonth() + 1).padStart(2, '0') + '-' + 
           String(date.getDate()).padStart(2, '0');
  } catch (error) {
    console.error('Error getting local date string:', error);
    return null;
  }
};

const ComprehensiveCoachCalendar = () => {
  const auth = useSelector(state => state.auth);
  const coachId = auth.user?.id;
  const token = auth.token;

  // Enhanced State Management
  const [calendarData, setCalendarData] = useState([]);
  const [availability, setAvailability] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState('month');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal States
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAppointmentDetails, setShowAppointmentDetails] = useState(false);
  const [showDayDetailsModal, setShowDayDetailsModal] = useState(false);
  const [showLeadSearchModal, setShowLeadSearchModal] = useState(false);
  const [showEditAppointmentModal, setShowEditAppointmentModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDayEvents, setSelectedDayEvents] = useState(null);

  // Lead Management States
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [leadSearchQuery, setLeadSearchQuery] = useState('');
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [leadDetails, setLeadDetails] = useState(null);

  // Enhanced Form States
  const [availabilityForm, setAvailabilityForm] = useState({
    workingHours: [],
    unavailableSlots: [],
    defaultAppointmentDuration: 30,
    bufferTime: 10,
    timeZone: 'Asia/Kolkata'
  });

  const [bookingForm, setBookingForm] = useState({
    leadId: '',
    startTime: '',
    duration: 30,
    notes: '',
    timeZone: 'Asia/Kolkata'
  });

  // Edit Appointment Form
  const [editAppointmentForm, setEditAppointmentForm] = useState({
    id: '',
    leadId: '',
    startTime: '',
    duration: 30,
    notes: '',
    status: 'confirmed'
  });

  // Enhanced Statistics
  const [stats, setStats] = useState({
    totalAppointments: 0,
    totalAvailableSlots: 0,
    utilizationRate: 0,
    upcomingAppointments: 0,
    weeklyBookings: 0,
    monthlyRevenue: 0,
    averageSessionDuration: 0,
    canceledAppointments: 0,
    noShowRate: 0,
    popularTimeSlots: []
  });

  const BASE_URL = 'https://api.funnelseye.com';

  // Enhanced Utility Functions
  const showMessage = useCallback((message, type = 'success') => {
    if (type === 'success') {
      setSuccess(message);
      setError(null);
    } else {
      setError(message);
      setSuccess(null);
    }
    setTimeout(() => {
      setSuccess(null);
      setError(null);
    }, 5000);
  }, []);

  const getCurrentMonthRange = useCallback(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const startOfMonth = new Date(year, month, 1);
    const endOfMonth = new Date(year, month + 1, 0);
    
    return {
      startDate: startOfMonth.toISOString().split('T')[0],
      endDate: endOfMonth.toISOString().split('T')[0]
    };
  }, [currentDate]);

  // FIXED Lead API Functions
  const fetchLeads = useCallback(async (searchTerm = '') => {
    if (!token || !coachId) return;
    
    setLoadingLeads(true);
    try {
      const url = new URL(`${BASE_URL}/api/leads`);
      if (searchTerm) {
        url.searchParams.append('search', searchTerm);
      }
      url.searchParams.append('limit', '100');

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Coach-ID': coachId
        }
      });

      if (!response.ok) throw new Error(`Failed to fetch leads: ${response.status}`);
      
      const result = await response.json();
      if (result.success) {
        setLeads(Array.isArray(result.data) ? result.data : []);
      }
    } catch (err) {
      console.error('Leads fetch error:', err);
      showMessage(`Failed to fetch leads: ${err.message}`, 'error');
      setLeads([]);
    } finally {
      setLoadingLeads(false);
    }
  }, [token, coachId, showMessage]);

  const fetchSingleLead = useCallback(async (leadId) => {
    if (!token || !coachId || !leadId) return null;
    
    try {
      const response = await fetch(`${BASE_URL}/api/leads/${leadId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Coach-ID': coachId
        }
      });

      if (!response.ok) throw new Error(`Failed to fetch lead: ${response.status}`);
      
      const result = await response.json();
      if (result.success) {
        return result.data;
      }
      return null;
    } catch (err) {
      console.error('Single lead fetch error:', err);
      return null;
    }
  }, [token, coachId]);

  // FIXED Calendar Data Fetch with proper timezone handling
  const fetchCalendarData = useCallback(async () => {
    if (!coachId || !token) {
      console.warn('Missing coachId or token for calendar data fetch');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const range = getCurrentMonthRange();
      const timezone = availability?.timeZone || 'Asia/Kolkata';
      const url = new URL(`${BASE_URL}/api/coach/${coachId}/calendar`);
      url.searchParams.append('startDate', range.startDate);
      url.searchParams.append('endDate', range.endDate);
      url.searchParams.append('timeZone', timezone);
      
      console.log('Fetching calendar data from:', url.toString());

      const response = await fetch(url, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Accept': 'application/json',
          'Content-Type': 'application/json' 
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch calendar data: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Raw Calendar API Result:', result);
      
      if (result.success) {
        const rawData = Array.isArray(result.data) ? result.data : 
                        result.data && Array.isArray(result.data.calendar) ? result.data.calendar : [];
        
        // FIXED: Proper data processing with timezone conversion
        const processedData = rawData.map(day => {
          const processedDay = {
            ...day,
            appointments: [],
            availableSlots: []
          };

          // Process appointments with FIXED timezone conversion
          if (Array.isArray(day.appointments)) {
            processedDay.appointments = day.appointments.map(apt => {
              const localDateStr = convertToTimezone(apt.startTime, timezone);
              return {
                ...apt,
                displayTime: formatTimeWithTimezone(apt.startTime, timezone),
                displayDate: formatDateWithTimezone(apt.startTime, timezone),
                localDateString: localDateStr,
                originalStartTime: apt.startTime
              };
            });
          }

          // Process available slots with FIXED timezone conversion
          if (Array.isArray(day.availableSlots)) {
            processedDay.availableSlots = day.availableSlots.map(slot => {
              const localDateStr = convertToTimezone(slot.startTime, timezone);
              return {
                ...slot,
                displayTime: formatTimeWithTimezone(slot.startTime, timezone),
                displayDate: formatDateWithTimezone(slot.startTime, timezone),
                localDateString: localDateStr,
                originalStartTime: slot.startTime
              };
            });
          }

          return processedDay;
        });
        
        console.log('Processed Calendar Data:', processedData);
        setCalendarData(processedData);
        calculateEnhancedStats(processedData);
        
        if (processedData.length > 0) {
          showMessage(`Calendar updated successfully! Loaded ${processedData.length} days of data.`);
        }
      } else {
        throw new Error(result.message || 'Failed to fetch calendar data');
      }
    } catch (err) {
      console.error('Calendar fetch error:', err);
      setCalendarData([]);
      showMessage(`Calendar fetch failed: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [coachId, token, getCurrentMonthRange, showMessage, availability?.timeZone]);

  // FIXED Availability Fetch
  const fetchAvailability = useCallback(async () => {
    if (!coachId || !token) return;
    
    try {
      const response = await fetch(`${BASE_URL}/api/coach/${coachId}/availability`, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        if (response.status === 404) {
          const defaultAvailability = {
            workingHours: [],
            defaultAppointmentDuration: 30,
            timeZone: 'Asia/Kolkata'
          };
          setAvailability(defaultAvailability);
          setAvailabilityForm(prev => ({ ...prev, ...defaultAvailability }));
          return;
        }
        throw new Error(`Failed to fetch availability: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success && result.data) {
        setAvailability(result.data);
        setAvailabilityForm(prev => ({
          ...prev,
          workingHours: result.data.workingHours || [],
          unavailableSlots: result.data.unavailableSlots || [],
          defaultAppointmentDuration: result.data.defaultAppointmentDuration || 30,
          bufferTime: result.data.bufferTime || 10,
          timeZone: result.data.timeZone || 'Asia/Kolkata'
        }));
        
        showMessage('Availability settings loaded successfully');
      }
    } catch (err) {
      console.error('Availability fetch error:', err);
      const defaultAvailability = {
        workingHours: [],
        defaultAppointmentDuration: 30,
        timeZone: 'Asia/Kolkata'
      };
      setAvailability(defaultAvailability);
      showMessage(`Failed to load availability: ${err.message}`, 'error');
    }
  }, [coachId, token, showMessage]);

  // FIXED Appointment CRUD Operations
  const bookAppointment = useCallback(async () => {
    if (!coachId || !token) {
      showMessage('Authentication required', 'error');
      return;
    }
    
    if (!bookingForm.leadId || !bookingForm.startTime) {
      showMessage('Lead and appointment time are required', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const timezone = availability?.timeZone || "Asia/Kolkata";
      
      const payload = {
        leadId: bookingForm.leadId.trim(),
        startTime: bookingForm.startTime,
        duration: bookingForm.duration || availability?.defaultAppointmentDuration || 30,
        notes: bookingForm.notes.trim() || "Initial consultation",
        timeZone: timezone
      };

      console.log('Booking appointment with payload:', payload);

      const response = await fetch(`${BASE_URL}/api/coach/${coachId}/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setShowBookingModal(false);
          showMessage('Appointment booked successfully!');
          resetBookingForm();
          fetchCalendarData(); // Refresh calendar
        } else {
          throw new Error(result.message || 'Booking failed');
        }
      } else {
        const errorText = await response.text();
        throw new Error(`Booking failed: ${response.status}`);
      }
    } catch (err) {
      console.error('Booking error:', err);
      showMessage(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [coachId, token, bookingForm, availability, showMessage, fetchCalendarData]);

  const updateAppointment = useCallback(async () => {
    if (!token || !editAppointmentForm.id) {
      showMessage('Authentication or appointment ID required', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/appointments/${editAppointmentForm.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          leadId: editAppointmentForm.leadId,
          startTime: editAppointmentForm.startTime,
          duration: editAppointmentForm.duration,
          notes: editAppointmentForm.notes,
          status: editAppointmentForm.status
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setShowEditAppointmentModal(false);
          showMessage('Appointment updated successfully!');
          fetchCalendarData();
        } else {
          throw new Error(result.message || 'Update failed');
        }
      } else {
        throw new Error(`Update failed: ${response.status}`);
      }
    } catch (err) {
      console.error('Appointment update error:', err);
      showMessage(`Update failed: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [token, editAppointmentForm, showMessage, fetchCalendarData]);

  const deleteAppointment = useCallback(async (appointmentId) => {
    if (!token || !appointmentId) return;
    
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/appointments/${appointmentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          showMessage('Appointment deleted successfully!');
          fetchCalendarData();
          setShowAppointmentDetails(false);
          setShowDayDetailsModal(false);
        } else {
          throw new Error(result.message || 'Delete failed');
        }
      } else {
        throw new Error(`Delete failed: ${response.status}`);
      }
    } catch (err) {
      console.error('Delete error:', err);
      showMessage(`Delete failed: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [token, showMessage, fetchCalendarData]);

  const updateAvailability = useCallback(async () => {
    if (!token) {
      showMessage('Authentication required', 'error');
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/coach/availability`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`, 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify(availabilityForm)
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setAvailability(result.data);
          setShowAvailabilityModal(false);
          showMessage('Availability updated successfully!');
          fetchCalendarData();
        } else {
          throw new Error(result.message || 'Update failed');
        }
      } else {
        throw new Error(`Update failed: ${response.status}`);
      }
    } catch (err) {
      console.error('Availability update error:', err);
      showMessage(`Update failed: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [token, availabilityForm, showMessage, fetchCalendarData]);

  const calculateEnhancedStats = useCallback((data) => {
    if (!Array.isArray(data)) return;

    let totalAppointments = 0;
    let totalAvailableSlots = 0;
    let upcomingAppointments = 0;
    let totalDuration = 0;
    const timeSlotCounts = {};
    const now = new Date();

    data.forEach(day => {
      if (!day || typeof day !== 'object') return;
      
      const appointments = Array.isArray(day.appointments) ? day.appointments : [];
      const slots = Array.isArray(day.availableSlots) ? day.availableSlots : [];
      
      totalAppointments += appointments.length;
      totalAvailableSlots += slots.length;
      
      appointments.forEach(apt => {
        if (!apt || !apt.originalStartTime) return;
        
        try {
          if (new Date(apt.originalStartTime) > now) {
            upcomingAppointments++;
          }
          
          totalDuration += apt.duration || 30;
          
          const displayTime = apt.displayTime || 'Unknown';
          timeSlotCounts[displayTime] = (timeSlotCounts[displayTime] || 0) + 1;
        } catch (error) {
          console.error('Error processing appointment:', apt, error);
        }
      });
    });

    const utilizationRate = (totalAvailableSlots + totalAppointments) > 0 
      ? ((totalAppointments / (totalAvailableSlots + totalAppointments)) * 100).toFixed(1)
      : 0;

    const averageSessionDuration = totalAppointments > 0 ? Math.round(totalDuration / totalAppointments) : 0;

    const popularTimeSlots = Object.entries(timeSlotCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([time, count]) => ({ time, count }));

    setStats({
      totalAppointments,
      totalAvailableSlots,
      utilizationRate: parseFloat(utilizationRate),
      upcomingAppointments,
      weeklyBookings: totalAppointments,
      monthlyRevenue: totalAppointments * 150,
      averageSessionDuration,
      canceledAppointments: 0,
      noShowRate: 0,
      popularTimeSlots
    });
  }, []);

  const resetBookingForm = useCallback(() => {
    setBookingForm({
      leadId: '',
      startTime: '',
      duration: 30,
      notes: '',
      timeZone: 'Asia/Kolkata'
    });
    setSelectedLead(null);
    setLeadDetails(null);
    setSelectedSlot(null);
  }, []);

  // FIXED Event Handlers
  const handleDateClick = useCallback((date) => {
    setSelectedDate(date);
  }, []);

  const handleSlotClick = useCallback((slot) => {
    console.log('Slot clicked:', slot);
    setSelectedSlot(slot);
    setBookingForm(prev => ({
      ...prev,
      startTime: slot.originalStartTime || slot.startTime,
      duration: slot.duration || 30
    }));
    setShowLeadSearchModal(true);
  }, []);

  const handleAppointmentClick = useCallback(async (appointment) => {
    console.log('Appointment clicked:', appointment);
    setSelectedAppointment(appointment);
    
    // Fetch lead details if available
    if (appointment.leadId) {
      const leadData = await fetchSingleLead(appointment.leadId);
      if (leadData) {
        setLeadDetails(leadData);
      }
    }
    
    setShowAppointmentDetails(true);
  }, [fetchSingleLead]);

  const handleEditAppointment = useCallback((appointment) => {
    setEditAppointmentForm({
      id: appointment.id || appointment._id,
      leadId: appointment.leadId || '',
      startTime: appointment.originalStartTime || appointment.startTime,
      duration: appointment.duration || 30,
      notes: appointment.notes || '',
      status: appointment.status || 'confirmed'
    });
    setShowAppointmentDetails(false);
    setShowEditAppointmentModal(true);
  }, []);

  const handleLeadSelect = useCallback((lead) => {
    console.log('Lead selected:', lead);
    setSelectedLead(lead);
    setBookingForm(prev => ({
      ...prev,
      leadId: lead._id || lead.id
    }));
    setShowLeadSearchModal(false);
    setShowBookingModal(true);
  }, []);

  const handleMoreEventsClick = useCallback((date) => {
    const events = getEventsForDate(date);
    setSelectedDayEvents({
      date: date,
      appointments: events.appointments || [],
      availableSlots: events.availableSlots || []
    });
    setShowDayDetailsModal(true);
  }, []);

  // Working Hours Management
  const addWorkingHour = useCallback(() => {
    setAvailabilityForm(prev => ({
      ...prev,
      workingHours: [...prev.workingHours, {
        dayOfWeek: 1,
        startTime: '09:00',
        endTime: '17:00'
      }]
    }));
  }, []);

  const removeWorkingHour = useCallback((index) => {
    setAvailabilityForm(prev => ({
      ...prev,
      workingHours: prev.workingHours.filter((_, i) => i !== index)
    }));
  }, []);

  const updateWorkingHour = useCallback((index, field, value) => {
    setAvailabilityForm(prev => ({
      ...prev,
      workingHours: prev.workingHours.map((wh, i) => 
        i === index ? { ...wh, [field]: value } : wh
      )
    }));
  }, []);

  // Load availability first, then calendar data
  useEffect(() => {
    if (coachId && token) {
      fetchAvailability();
    }
  }, [coachId, token, fetchAvailability]);

  // Load calendar data after availability is set
  useEffect(() => {
    if (coachId && token && availability) {
      fetchCalendarData();
    }
  }, [coachId, token, availability, currentDate, fetchCalendarData]);

  // Auto-refresh functionality
  useEffect(() => {
    const interval = setInterval(() => {
      if (coachId && token && !loading && availability) {
        fetchCalendarData();
      }
    }, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, [coachId, token, loading, availability, fetchCalendarData]);

  // Calendar Navigation
  const navigateMonth = useCallback((direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  }, []);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  }, []);

  // FIXED Calendar Grid Generation
  const getDaysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Previous month days
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({ date: prevDate, isCurrentMonth: false });
    }
    
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ date: new Date(year, month, day), isCurrentMonth: true });
    }
    
    // Next month days to fill the grid
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push({ date: new Date(year, month + 1, day), isCurrentMonth: false });
    }
    
    return days;
  }, [currentDate]);

  // FIXED getEventsForDate function
  const getEventsForDate = useCallback((date) => {
    if (!date) return { appointments: [], availableSlots: [] };
    
    try {
      const targetDateStr = getLocalDateString(date);
      if (!targetDateStr) return { appointments: [], availableSlots: [] };

      const appointments = [];
      const availableSlots = [];

      calendarData.forEach(dayData => {
        if (!dayData) return;

        // Check appointments
        if (Array.isArray(dayData.appointments)) {
          dayData.appointments.forEach(apt => {
            if (apt && apt.localDateString === targetDateStr) {
              appointments.push(apt);
            }
          });
        }

        // Check available slots
        if (Array.isArray(dayData.availableSlots)) {
          dayData.availableSlots.forEach(slot => {
            if (slot && slot.localDateString === targetDateStr) {
              availableSlots.push(slot);
            }
          });
        }
      });

      return { appointments, availableSlots };
    } catch (error) {
      console.error('Error getting events for date:', date, error);
      return { appointments: [], availableSlots: [] };
    }
  }, [calendarData]);

  // Utility Functions
  const isToday = useCallback((date) => {
    if (!date) return false;
    try {
      const today = new Date();
      return getLocalDateString(date) === getLocalDateString(today);
    } catch (error) {
      return false;
    }
  }, []);

  const isDayAvailable = useCallback((date) => {
    if (!date || !availability?.workingHours) return false;
    try {
      const dayOfWeek = date.getDay();
      return availability.workingHours.some(wh => wh.dayOfWeek === dayOfWeek);
    } catch (error) {
      return false;
    }
  }, [availability]);

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="comprehensive-calendar">
      {/* Enhanced Header */}
      <div className="calendar-header">
        <div className="header-content">
          <div className="header-left">
            <div className="header-title">
              <div className="calendar-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
              </div>
              <div className="title-text">
                <h1>Coach Calendar Management</h1>
                <p>Professional appointment scheduling and management system</p>
              </div>
            </div>
          </div>
          
          <div className="header-right">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search appointments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
            
            <div className="filter-dropdown">
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Appointments</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="canceled">Canceled</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            
            <div className="header-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowAvailabilityModal(true)}
              >
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                </svg>
                Settings
              </button>
              
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setShowLeadSearchModal(true);
                  resetBookingForm(); // Reset form when opening new booking
                }}
              >
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"/>
                </svg>
                Book Appointment
              </button>
              
              <button 
                className="btn btn-success" 
                onClick={fetchCalendarData}
                disabled={loading}
              >
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
                </svg>
                {loading ? 'Loading...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Statistics Dashboard */}
      <div className="stats-dashboard">
        <div className="stats-grid">
          <div className="stat-card primary">
            <div className="stat-icon">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.totalAppointments}</span>
              <span className="stat-label">Total Appointments</span>
              <span className="stat-change positive">This month</span>
            </div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.totalAvailableSlots}</span>
              <span className="stat-label">Available Slots</span>
              <span className="stat-change neutral">Ready to book</span>
            </div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.utilizationRate}%</span>
              <span className="stat-label">Utilization Rate</span>
              <span className="stat-change positive">Optimal usage</span>
            </div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="stat-content">
              <span className="stat-number">{stats.upcomingAppointments}</span>
              <span className="stat-label">Upcoming</span>
              <span className="stat-change positive">Next 7 days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      {success && (
        <div className="message success">
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
          </svg>
          {success}
        </div>
      )}
      
      {error && (
        <div className="message error">
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
          </svg>
          {error}
        </div>
      )}

      {/* Enhanced Navigation */}
      <div className="calendar-nav">
        <div className="nav-left">
          <button className="btn btn-outline" onClick={goToToday}>
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V8z" clipRule="evenodd"/>
            </svg>
            Today
          </button>
          
          <div className="nav-controls">
            <button className="nav-btn" onClick={() => navigateMonth(-1)}>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
            </button>
            <h2 className="current-period">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button className="nav-btn" onClick={() => navigateMonth(1)}>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Display Info */}
      {availability && (
        <div className="calendar-info">
          <div className="coach-info">
            <p><strong>Timezone:</strong> {availability.timeZone}</p>
            <p><strong>Working Hours:</strong> {
              availability.workingHours && availability.workingHours.length > 0 
                ? availability.workingHours.map(wh => 
                    `${dayNames[wh.dayOfWeek]}: ${wh.startTime}-${wh.endTime}`
                  ).join(', ')
                : 'No working hours set'
            }</p>
          </div>
        </div>
      )}

      {/* Enhanced Calendar Container */}
      <div className="calendar-container">
        <div className="calendar-weekdays">
          {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
            <div key={day} className="weekday">
              <span className="weekday-short">{day.substring(0, 3)}</span>
              <span className="weekday-full">{day}</span>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
            <p className="loading-text">Loading calendar data...</p>
          </div>
        ) : (
          <div className="calendar-grid">
            {getDaysInMonth.map((day, index) => {
              const events = getEventsForDate(day.date);
              const appointments = events.appointments || [];
              const availableSlots = events.availableSlots || [];
              const totalEvents = appointments.length + availableSlots.length;
              const visibleEvents = Math.min(totalEvents, 3);
              const isAvailable = isDayAvailable(day.date);

              return (
                <div 
                  key={index} 
                  className={`calendar-day ${!day.isCurrentMonth ? 'other-month' : ''} ${isToday(day.date) ? 'today' : ''} ${getLocalDateString(selectedDate) === getLocalDateString(day.date) ? 'selected' : ''} ${isAvailable ? 'available-day' : 'unavailable-day'}`}
                  onClick={() => handleDateClick(day.date)}
                >
                  <div className="day-header">
                    <div className="day-number">{day.date.getDate()}</div>
                    {totalEvents > 0 && (
                      <div className="event-count">{totalEvents}</div>
                    )}
                  </div>
                  
                  <div className="day-events">
                    {/* Appointments */}
                    {appointments.slice(0, Math.min(appointments.length, visibleEvents)).map((apt, i) => (
                      <div 
                        key={`apt-${apt.id || i}`} 
                        className={`event appointment ${apt.status || 'confirmed'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAppointmentClick(apt);
                        }}
                        title={`${apt.title || 'Appointment'} at ${apt.displayTime}`}
                      >
                        <div className="event-time">{apt.displayTime}</div>
                        <div className="event-title">{apt.title || 'Appointment'}</div>
                        <div className="event-duration">{apt.duration || 30}min</div>
                      </div>
                    ))}
                    
                    {/* Available Slots */}
                    {appointments.length < visibleEvents && availableSlots.slice(0, visibleEvents - appointments.length).map((slot, i) => (
                      <div 
                        key={`slot-${slot.id || i}`} 
                        className="event available-slot"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSlotClick(slot);
                        }}
                        title={`Available slot at ${slot.displayTime} (${slot.duration || 30} min)`}
                      >
                        <div className="event-time">{slot.displayTime}</div>
                        <div className="event-title">Available</div>
                        <div className="event-duration">{slot.duration || 30}min</div>
                      </div>
                    ))}
                    
                    {/* More events indicator */}
                    {totalEvents > 3 && (
                      <div 
                        className="more-events" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoreEventsClick(day.date);
                        }}
                      >
                        <span>+{totalEvents - 3} more</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* FIXED Lead Search Modal */}
      {showLeadSearchModal && (
        <div className="modal-overlay" onClick={() => setShowLeadSearchModal(false)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
                </svg>
                Search and Select Lead
              </h3>
              <button className="close-btn" onClick={() => setShowLeadSearchModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="lead-search-container">
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Search leads by name, email, or phone..."
                    value={leadSearchQuery}
                    onChange={(e) => {
                      setLeadSearchQuery(e.target.value);
                    }}
                    className="form-input"
                    autoFocus
                  />
                  <button 
                    className="btn btn-primary" 
                    onClick={() => fetchLeads(leadSearchQuery)}
                    disabled={loadingLeads}
                  >
                    {loadingLeads ? 'Searching...' : 'Search'}
                  </button>
                </div>

                {/* Selected Slot Info */}
                {selectedSlot && (
                  <div className="selected-slot-info">
                    <h4>Selected Time Slot</h4>
                    <p><strong>Time:</strong> {selectedSlot.displayTime}</p>
                    <p><strong>Duration:</strong> {selectedSlot.duration || 30} minutes</p>
                  </div>
                )}

                {loadingLeads ? (
                  <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Searching leads...</p>
                  </div>
                ) : (
                  <div className="leads-list">
                    {leads.length > 0 ? (
                      leads.map((lead) => (
                        <div 
                          key={lead._id || lead.id} 
                          className="lead-item"
                          onClick={() => handleLeadSelect(lead)}
                        >
                          <div className="lead-avatar">
                            {lead.clientQuestions?.fullName ? 
                              lead.clientQuestions.fullName.charAt(0).toUpperCase() : 
                              lead.name ? lead.name.charAt(0).toUpperCase() : 'L'
                            }
                          </div>
                          <div className="lead-info">
                            <div className="lead-name">
                              {lead.clientQuestions?.fullName || lead.name || 'Unknown Lead'}
                            </div>
                            <div className="lead-details">
                              <span className="lead-email">
                                {lead.clientQuestions?.email || lead.email || 'No email'}
                              </span>
                              {lead.clientQuestions?.whatsappNumber && (
                                <span className="lead-phone">
                                  {lead.clientQuestions.whatsappNumber}
                                </span>
                              )}
                            </div>
                            <div className="lead-meta">
                              {lead.clientQuestions?.profession && (
                                <span className="lead-profession">
                                  {lead.clientQuestions.profession}
                                </span>
                              )}
                              {lead.clientQuestions?.cityCountry && (
                                <span className="lead-location">
                                  {lead.clientQuestions.cityCountry}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="lead-actions">
                            <svg viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                            </svg>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="empty-state">
                        <svg viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
                        </svg>
                        <p>No leads found. Try adjusting your search terms.</p>
                        <button 
                          className="btn btn-outline" 
                          onClick={() => fetchLeads()}
                        >
                          Load All Leads
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowLeadSearchModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FIXED Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Book New Appointment</h3>
              <button className="close-btn" onClick={() => setShowBookingModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="booking-form">
                {selectedSlot && (
                  <div className="selected-slot-info">
                    <h4>Selected Time Slot</h4>
                    <p><strong>Time:</strong> {selectedSlot.displayTime}</p>
                    <p><strong>Duration:</strong> {selectedSlot.duration || availability?.defaultAppointmentDuration || 30} minutes</p>
                  </div>
                )}

                {selectedLead && (
                  <div className="selected-lead-info">
                    <h4>Selected Lead</h4>
                    <div className="lead-summary">
                      <div className="lead-avatar">
                        {selectedLead.clientQuestions?.fullName ? 
                          selectedLead.clientQuestions.fullName.charAt(0).toUpperCase() : 
                          selectedLead.name ? selectedLead.name.charAt(0).toUpperCase() : 'L'
                        }
                      </div>
                      <div className="lead-details">
                        <div className="lead-name">
                          {selectedLead.clientQuestions?.fullName || selectedLead.name || 'Unknown Lead'}
                        </div>
                        <div className="lead-contact">
                          {selectedLead.clientQuestions?.email || selectedLead.email || 'No email'}
                        </div>
                        {selectedLead.clientQuestions?.whatsappNumber && (
                          <div className="lead-phone">
                            {selectedLead.clientQuestions.whatsappNumber}
                          </div>
                        )}
                      </div>
                      <button 
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setShowBookingModal(false);
                          setShowLeadSearchModal(true);
                        }}
                      >
                        Change Lead
                      </button>
                    </div>
                  </div>
                )}

                <div className="form-section">
                  <h4>Appointment Details</h4>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Lead ID *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={bookingForm.leadId}
                        onChange={(e) => setBookingForm(prev => ({...prev, leadId: e.target.value}))}
                        placeholder="Lead ID will be auto-filled when you select a lead"
                        readOnly={!!selectedLead}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date & Time *</label>
                      <input
                        type="datetime-local"
                        className="form-input"
                        value={bookingForm.startTime ? new Date(bookingForm.startTime).toISOString().slice(0, 16) : ''}
                        onChange={(e) => setBookingForm(prev => ({...prev, startTime: new Date(e.target.value).toISOString()}))}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Duration</label>
                      <select
                        className="form-select"
                        value={bookingForm.duration}
                        onChange={(e) => setBookingForm(prev => ({...prev, duration: parseInt(e.target.value)}))}
                      >
                        <option value={15}>15 minutes</option>
                        <option value={30}>30 minutes</option>
                        <option value={45}>45 minutes</option>
                        <option value={60}>60 minutes</option>
                        <option value={90}>90 minutes</option>
                        <option value={120}>120 minutes</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h4>Additional Information</h4>
                  <div className="form-group">
                    <label className="form-label">Notes</label>
                    <textarea
                      className="form-textarea"
                      rows="4"
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm(prev => ({...prev, notes: e.target.value}))}
                      placeholder="Add any special instructions or notes..."
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowBookingModal(false)}>
                Cancel
              </button>
              <button 
                className="btn btn-success" 
                onClick={bookAppointment} 
                disabled={loading || !bookingForm.leadId || !bookingForm.startTime}
              >
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Day Details Modal */}
      {showDayDetailsModal && selectedDayEvents && (
        <div className="modal-overlay" onClick={() => setShowDayDetailsModal(false)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                </svg>
                Events for {selectedDayEvents.date ? formatDateWithTimezone(selectedDayEvents.date) : 'Selected Date'}
              </h3>
              <button className="close-btn" onClick={() => setShowDayDetailsModal(false)}>
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="day-events-list">
                {/* Appointments */}
                {selectedDayEvents.appointments && selectedDayEvents.appointments.length > 0 && (
                  <div className="events-section">
                    <h4>Appointments ({selectedDayEvents.appointments.length})</h4>
                    <div className="events-grid">
                      {selectedDayEvents.appointments.map((apt, i) => (
                        <div 
                          key={`modal-apt-${i}`} 
                          className={`event-item appointment ${apt.status || 'confirmed'}`}
                        >
                          <div className="event-header">
                            <span className="event-time">{apt.displayTime}</span>
                            <span className="event-duration">{apt.duration || 30}min</span>
                            <span className={`event-status ${apt.status || 'confirmed'}`}>
                              {apt.status || 'confirmed'}
                            </span>
                          </div>
                          <div className="event-body">
                            <div className="event-title">{apt.title || 'Appointment'}</div>
                            {apt.notes && <div className="event-notes">{apt.notes}</div>}
                            {apt.leadId && <div className="event-lead">Lead: {apt.leadId}</div>}
                          </div>
                          <div className="event-actions">
                            <button 
                              className="btn btn-sm btn-primary"
                              onClick={() => {
                                handleAppointmentClick(apt);
                                setShowDayDetailsModal(false);
                              }}
                              title="View Details"
                            >
                              <svg viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                              </svg>
                            </button>
                            <button 
                              className="btn btn-sm btn-secondary"
                              onClick={() => {
                                handleEditAppointment(apt);
                                setShowDayDetailsModal(false);
                              }}
                              title="Edit Appointment"
                            >
                              <svg viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
                              </svg>
                            </button>
                            <button 
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteAppointment(apt.id || apt._id)}
                              title="Delete Appointment"
                            >
                              <svg viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd"/>
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available Slots */}
                {selectedDayEvents.availableSlots && selectedDayEvents.availableSlots.length > 0 && (
                  <div className="events-section">
                    <h4>Available Slots ({selectedDayEvents.availableSlots.length})</h4>
                    <div className="events-grid">
                      {selectedDayEvents.availableSlots.map((slot, i) => (
                        <div 
                          key={`modal-slot-${i}`} 
                          className="event-item available-slot"
                        >
                          <div className="event-header">
                            <span className="event-time">{slot.displayTime}</span>
                            <span className="event-duration">{slot.duration || 30}min</span>
                          </div>
                          <div className="event-body">
                            <div className="event-title">Available for booking</div>
                            <div className="event-action">Ready to schedule</div>
                          </div>
                          <div className="event-actions">
                            <button 
                              className="btn btn-sm btn-success"
                              onClick={() => {
                                handleSlotClick(slot);
                                setShowDayDetailsModal(false);
                              }}
                              title="Book This Slot"
                            >
                              <svg viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"/>
                              </svg>
                              Book
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* No events state */}
                {(!selectedDayEvents.appointments || selectedDayEvents.appointments.length === 0) && 
                 (!selectedDayEvents.availableSlots || selectedDayEvents.availableSlots.length === 0) && (
                  <div className="empty-state">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-7-9a7 7 0 1114 0H3z"/>
                    </svg>
                    <p>No events scheduled for this day.</p>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        setShowDayDetailsModal(false);
                        setShowLeadSearchModal(true);
                      }}
                    >
                      Create New Appointment
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowDayDetailsModal(false)}>
                Close
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setShowDayDetailsModal(false);
                  setShowLeadSearchModal(true);
                }}
              >
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"/>
                </svg>
                Add New Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Availability Modal */}
      {showAvailabilityModal && (
        <div className="modal-overlay" onClick={() => setShowAvailabilityModal(false)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Availability Settings</h3>
              <button className="close-btn" onClick={() => setShowAvailabilityModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-section">
                <div className="section-header">
                  <h4>Weekly Schedule</h4>
                  <button className="btn btn-sm btn-primary" onClick={addWorkingHour}>
                    Add Schedule
                  </button>
                </div>
                
                <div className="working-hours-list">
                  {availabilityForm.workingHours.map((wh, index) => (
                    <div key={index} className="working-hour-item">
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">Day</label>
                          <select
                            className="form-select"
                            value={wh.dayOfWeek}
                            onChange={(e) => updateWorkingHour(index, 'dayOfWeek', parseInt(e.target.value))}
                          >
                            {dayNames.map((day, i) => (
                              <option key={i} value={i}>{day}</option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Start Time</label>
                          <input
                            type="time"
                            className="form-input"
                            value={wh.startTime}
                            onChange={(e) => updateWorkingHour(index, 'startTime', e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">End Time</label>
                          <input
                            type="time"
                            className="form-input"
                            value={wh.endTime}
                            onChange={(e) => updateWorkingHour(index, 'endTime', e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <button 
                            className="btn btn-danger btn-sm" 
                            onClick={() => removeWorkingHour(index)}
                            title="Remove this schedule"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {availabilityForm.workingHours.length === 0 && (
                    <div className="empty-state">
                      <p>No working hours set. Add your schedule to start accepting appointments.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-section">
                <h4>General Settings</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Default Duration</label>
                    <select
                      className="form-select"
                      value={availabilityForm.defaultAppointmentDuration}
                      onChange={(e) => setAvailabilityForm(prev => ({
                        ...prev,
                        defaultAppointmentDuration: parseInt(e.target.value)
                      }))}
                    >
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>60 minutes</option>
                      <option value={90}>90 minutes</option>
                      <option value={120}>120 minutes</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Time Zone</label>
                    <select
                      className="form-select"
                      value={availabilityForm.timeZone}
                      onChange={(e) => setAvailabilityForm(prev => ({
                        ...prev,
                        timeZone: e.target.value
                      }))}
                    >
                      <option value="Asia/Kolkata">India Standard Time (IST)</option>
                      <option value="America/New_York">Eastern Time (EST/EDT)</option>
                      <option value="America/Chicago">Central Time (CST/CDT)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAvailabilityModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={updateAvailability} disabled={loading}>
                {loading ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Appointment Modal */}
      {showEditAppointmentModal && (
        <div className="modal-overlay" onClick={() => setShowEditAppointmentModal(false)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Edit Appointment</h3>
              <button className="close-btn" onClick={() => setShowEditAppointmentModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="booking-form">
                <div className="form-section">
                  <h4>Appointment Details</h4>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Lead ID *</label>
                      <input
                        type="text"
                        className="form-input"
                        value={editAppointmentForm.leadId}
                        onChange={(e) => setEditAppointmentForm(prev => ({...prev, leadId: e.target.value}))}
                        placeholder="Enter lead ID (required)"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date & Time *</label>
                      <input
                        type="datetime-local"
                        className="form-input"
                        value={editAppointmentForm.startTime ? new Date(editAppointmentForm.startTime).toISOString().slice(0, 16) : ''}
                        onChange={(e) => setEditAppointmentForm(prev => ({...prev, startTime: new Date(e.target.value).toISOString()}))}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Duration</label>
                      <select
                        className="form-select"
                        value={editAppointmentForm.duration}
                        onChange={(e) => setEditAppointmentForm(prev => ({...prev, duration: parseInt(e.target.value)}))}
                      >
                        <option value={15}>15 minutes</option>
                        <option value={30}>30 minutes</option>
                        <option value={45}>45 minutes</option>
                        <option value={60}>60 minutes</option>
                        <option value={90}>90 minutes</option>
                        <option value={120}>120 minutes</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Status</label>
                      <select
                        className="form-select"
                        value={editAppointmentForm.status}
                        onChange={(e) => setEditAppointmentForm(prev => ({...prev, status: e.target.value}))}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="canceled">Canceled</option>
                        <option value="completed">Completed</option>
                        <option value="no-show">No Show</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h4>Additional Information</h4>
                  <div className="form-group">
                    <label className="form-label">Notes</label>
                    <textarea
                      className="form-textarea"
                      rows="4"
                      value={editAppointmentForm.notes}
                      onChange={(e) => setEditAppointmentForm(prev => ({...prev, notes: e.target.value}))}
                      placeholder="Add any special instructions..."
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowEditAppointmentModal(false)}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={updateAppointment} 
                disabled={loading || !editAppointmentForm.leadId || !editAppointmentForm.startTime}
              >
                {loading ? 'Updating...' : 'Update Appointment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Details Modal */}
      {showAppointmentDetails && selectedAppointment && (
        <div className="modal-overlay" onClick={() => setShowAppointmentDetails(false)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Appointment Details</h3>
              <button className="close-btn" onClick={() => setShowAppointmentDetails(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className={`appointment-details ${selectedAppointment.status || 'confirmed'}`}>
                <div className="detail-sections">
                  <div className="detail-section">
                    <h4>Appointment Information</h4>
                    <div className="detail-grid">
                      <div className="detail-item">
                        <label>Title</label>
                        <span>{selectedAppointment.title || 'Appointment'}</span>
                      </div>
                      <div className="detail-item">
                        <label>Date & Time</label>
                        <span>{selectedAppointment.displayDate} at {selectedAppointment.displayTime}</span>
                      </div>
                      <div className="detail-item">
                        <label>Duration</label>
                        <span>{selectedAppointment.duration || 30} minutes</span>
                      </div>
                      <div className="detail-item">
                        <label>Status</label>
                        <span className={`status-badge ${selectedAppointment.status || 'confirmed'}`}>
                          {selectedAppointment.status || 'confirmed'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <label>Lead ID</label>
                        <span>{selectedAppointment.leadId}</span>
                      </div>
                    </div>
                  </div>

                  {/* Lead Details Section */}
                  {leadDetails && (
                    <div className="detail-section">
                      <h4>Lead Information</h4>
                      <div className="lead-info-grid">
                        <div className="client-questions">
                          <h5>Client Information</h5>
                          <div className="detail-grid">
                            {leadDetails.clientQuestions?.fullName && (
                              <div className="detail-item">
                                <label>Full Name</label>
                                <span>{leadDetails.clientQuestions.fullName}</span>
                              </div>
                            )}
                            {leadDetails.clientQuestions?.email && (
                              <div className="detail-item">
                                <label>Email</label>
                                <span>{leadDetails.clientQuestions.email}</span>
                              </div>
                            )}
                            {leadDetails.clientQuestions?.whatsappNumber && (
                              <div className="detail-item">
                                <label>WhatsApp</label>
                                <span>{leadDetails.clientQuestions.whatsappNumber}</span>
                              </div>
                            )}
                            {leadDetails.clientQuestions?.profession && (
                              <div className="detail-item">
                                <label>Profession</label>
                                <span>{leadDetails.clientQuestions.profession}</span>
                              </div>
                            )}
                            {leadDetails.clientQuestions?.cityCountry && (
                              <div className="detail-item">
                                <label>Location</label>
                                <span>{leadDetails.clientQuestions.cityCountry}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedAppointment.notes && (
                    <div className="detail-section">
                      <h4>Notes</h4>
                      <div className="notes-content">
                        {selectedAppointment.notes}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAppointmentDetails(false)}>
                Close
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => handleEditAppointment(selectedAppointment)}
              >
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
                </svg>
                Edit Appointment
              </button>
              <button 
                className="btn btn-danger"
                onClick={() => deleteAppointment(selectedAppointment.id || selectedAppointment._id)}
              >
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComprehensiveCoachCalendar;
