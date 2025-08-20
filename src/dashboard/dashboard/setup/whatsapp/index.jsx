// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useSelector } from 'react-redux';
// import './style.css';

// // Create axios instance with base URL
// const api = axios.create({
//   baseURL: 'https://api.funnelseye.com/api', // Changed to HTTPS
// });

// const App = () => {
//     const [deviceName, setDeviceName] = useState('');
//     const [showPopup, setShowPopup] = useState(false);
//     const [showQRCode, setShowQRCode] = useState(false);
//     const [devices, setDevices] = useState([]);
//     const [stats, setStats] = useState({
//         total: 0,
//         active: 0,
//         inactive: 0
//     });
//     const [currentDeviceId, setCurrentDeviceId] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [qrCodeData, setQrCodeData] = useState('');
//     const [connectionStatus, setConnectionStatus] = useState(null);
    
//     // Get user data from Redux store
//     const { auth } = useSelector(state => state);
//     const userToken = auth?.token;
//     const userId = auth?.user?.id;
    
//     // Get API config with current auth headers
//     const getApiConfig = () => {
//         return {
//             headers: {
//                 'Authorization': `Bearer ${userToken}`,
//                 'userid': userId,
//                 'Content-Type': 'application/json',
//                 // Add CORS headers - these are typically handled by the server
//                 // 'Access-Control-Allow-Origin': '*', // This header is for the server response
//             },
//             // Important for CORS
//             withCredentials: true
//         };
//     };

//     // Fetch WhatsApp connection status
//     const fetchWhatsAppStatus = async () => {
//         try {
//             const response = await api.get('/coach-whatsapp/status', getApiConfig());
//             setConnectionStatus(response.data.status);
//             return response.data.status;
//         } catch (error) {
//             console.error('Error fetching WhatsApp status:', error);
//             setConnectionStatus('disconnected');
//             return 'disconnected';
//         }
//     };

//     // Fetch devices data
//     const fetchDevices = async () => {
//         try {
//             setIsLoading(true);
//             const status = await fetchWhatsAppStatus();
            
//             try {
//                 const response = await api.get('/coach-whatsapp/devices', getApiConfig());
//                 const apiDevices = response.data.map(device => ({
//                     ...device,
//                     status: device.status || (status === 'connected' ? 'Active' : 'Inactive')
//                 }));
//                 setDevices(apiDevices);
//             } catch (apiError) {
//                 console.error('Error fetching devices from API:', apiError);
//                 // Fallback to sample data if API call fails
//                 setDevices(getSampleDevices(status));
//                 // Providing more specific error message to user
//                 alert('Failed to fetch devices from API. Please check your network connection and ensure the API server is running and accessible.');
//             }
            
//             // Calculate stats based on the *fetched* devices
//             // Make sure to use the updated 'devices' state or the 'apiDevices' directly for accurate stats
//             const currentDevices = devices.length > 0 ? devices : getSampleDevices(status); 
//             const total = currentDevices.length;
//             const active = currentDevices.filter(d => d.status === 'Active').length;
//             setStats({
//                 total,
//                 active,
//                 inactive: total - active
//             });
//         } catch (error) {
//             console.error('Error in fetchDevices:', error);
//             setDevices(getSampleDevices('disconnected'));
//             alert('An unexpected error occurred while fetching devices. Please try again.');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     useEffect(() => {
//         if (userToken && userId) {
//             fetchDevices();
//         }
//     }, [userToken, userId]);

//     const handleConnectDevice = () => {
//         setShowPopup(true);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (deviceName.trim()) {
//             try {
//                 // Initiate device linking
//                 const response = await api.post(
//                     '/coach-whatsapp/initiate-device',
//                     { name: deviceName },
//                     getApiConfig()
//                 );
                
//                 setCurrentDeviceId(response.data.deviceId || Date.now().toString());
//                 setDeviceName('');
//                 setShowPopup(false);
//                 setShowQRCode(true);
//                 await fetchQRCode(response.data.deviceId || currentDeviceId);
//             } catch (error) {
//                 console.error('Error creating device:', error);
//                 // More specific error message
//                 alert(`Failed to create device. Please check your network connection and ensure the API server is running at ${api.defaults.baseURL}. This might be a CORS issue if you are developing locally.`);
//             }
//         }
//     };

//     const fetchQRCode = async (deviceId = currentDeviceId) => {
//         try {
//             const response = await api.get(
//                 `/coach-whatsapp/get-qr?deviceId=${deviceId}`,
//                 getApiConfig()
//             );
//             setQrCodeData(response.data.qrCode || generateSampleQRCode());
//         } catch (error) {
//             console.error('Error fetching QR code:', error);
//             setQrCodeData(generateSampleQRCode());
//             alert('Failed to fetch QR code. Please ensure the device is ready to generate QR codes and check API status.');
//         }
//     };

//     const handleDeviceAction = async (deviceId, action) => {
//         try {
//             switch(action) {
//                 case 'scan':
//                     setCurrentDeviceId(deviceId);
//                     setShowQRCode(true);
//                     await fetchQRCode(deviceId);
//                     break;
                    
//                 case 'edit':
//                     const deviceToEdit = devices.find(d => d.id === deviceId);
//                     const newName = prompt('Enter new device name:', deviceToEdit.name);
//                     if (newName && newName.trim()) {
//                         await api.put(
//                             `/coach-whatsapp/devices/${deviceId}`,
//                             { name: newName },
//                             getApiConfig()
//                         );
//                         fetchDevices();
//                     }
//                     break;
                    
//                 case 'viewLog':
//                     alert(`Viewing logs for device ${deviceId}`);
//                     break;
                    
//                 case 'remove':
//                     if (window.confirm('Are you sure you want to remove this device?')) {
//                         await api.delete(
//                             `/coach-whatsapp/devices/${deviceId}`,
//                             getApiConfig()
//                         );
//                         fetchDevices();
//                     }
//                     break;
                    
//                 case 'sendTest':
//                     try {
//                         const phone = prompt('Enter phone number to send test message:');
//                         if (phone) {
//                             await api.post(
//                                 '/coach-whatsapp/send-message',
//                                 {
//                                     deviceId,
//                                     phone,
//                                     message: 'This is a test message from WhatsApp Manager'
//                                 },
//                                 getApiConfig()
//                             );
//                             alert('Test message sent successfully!');
//                         }
//                     } catch (error) {
//                         console.error('Error sending test message:', error);
//                         alert('Failed to send test message. Check phone number and device status.');
//                     }
//                     break;
                    
//                 default:
//                     break;
//             }
//         } catch (error) {
//             console.error(`Error performing ${action} on device:`, error);
//             alert(`Failed to ${action} device. Please try again or check API logs.`);
//         }
//     };

//     // Sample data fallback
//     const getSampleDevices = (status) => {
//         return [
//             {
//                 id: 1,
//                 name: 'JASPREET',
//                 phone: '',
//                 status: status === 'connected' ? 'Active' : 'Inactive',
//                 totalMessages: 0,
//                 lastActivity: null
//             },
//             {
//                 id: 2,
//                 name: 'VARUN KUMAR',
//                 phone: '',
//                 status: 'Inactive',
//                 totalMessages: 0,
//                 lastActivity: null
//             },
//             {
//                 id: 4,
//                 name: 'HLF SUPPORT',
//                 phone: '9736499735',
//                 status: 'Active',
//                 totalMessages: 92,
//                 lastActivity: 'Just now'
//             },
//             {
//                 id: 5,
//                 name: 'COHITRIX',
//                 phone: '9962503878',
//                 status: 'Inactive',
//                 totalMessages: 28,
//                 lastActivity: '2 hours ago'
//             }
//         ];
//     };

//     const generateSampleQRCode = () => {
//         return "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzAwMCIvPgogIDxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIxODAiIGZpbGw9IiNmZmYiLz4KICA8dGV4dCB4PSIxMDAiIHk9IjEwNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0Ij5RUi1Db2RlPC90ZXh0Pgo8L3N2Zz4=";
//     };

//     const refreshQRCode = async () => {
//         try {
//             await fetchQRCode();
//             alert('QR code refreshed successfully!');
//         } catch (error) {
//             console.error('Error refreshing QR code:', error);
//             alert('Failed to refresh QR code. Please try again.');
//         }
//     };

//     return (
//         <div className="app-container">
//             {/* Sidebar */}
//             <div className="sidebar">
//                 <div className="sidebar-header">
//                     <div className="logo">
//                         <span className="logo-icon">
//                             <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2.02L7.4 21.6A2 2 0 0 1 5.4 19.6L3.39 17.6A2 2 0 0 1 2 15.11V4a2 2 0 0 1 2-2h12.17a2 2 0 0 1 1.93.59l3.41 3.42A2 2 0 0 1 22 7.72z"/></svg>
//                         </span>
//                         <span className="logo-text">WhatsApp Manager</span>
//                     </div>
//                 </div>
//                 <nav className="sidebar-nav">
//                     <a href="#" className="nav-item">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8.3L12 15l-3.3-3.3L3 18"/></svg>
//                         Dashboard
//                     </a>
//                     <a href="#" className="nav-item active">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2Z"/><path d="M11 18a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2Z"/><path d="M17 14V4a2 2 0 0 0-2-2H4V14a2 2 0 0 0 2 2h11Z"/></svg>
//                         Device Manager
//                     </a>
//                     <a href="#" className="nav-item">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
//                         Message Templates
//                     </a>
//                     <a href="#" className="nav-item">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.2 14.8A5 5 0 1 1 15 21a5 5 0 0 1 6.2-6.2Z"/><path d="M11.6 12A5.2 5.2 0 1 0 12 18"/><path d="M2 22s1-1 2-2c0 0 2 2 4 2s6-6 4-8c-2-2-6-6-8-4c-2 2-2 4-2 4s-1 1-2 2Z"/></svg>
//                         Analytics
//                     </a>
//                     <a href="#" className="nav-item">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 5.09 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 5.6 5.09a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a2 2 0 0 1 2-2v.09A1.65 1.65 0 0 0 13 2.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a2 2 0 0 1 2 2h.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0-.33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33Z"/></svg>
//                         Settings
//                     </a>
//                 </nav>
//                 <div className="sidebar-footer">
//                     <div className="user-profile">
//                         <div className="avatar">{auth?.user?.name?.charAt(0) || 'U'}</div>
//                         <div className="user-info">
//                             <div className="user-name">{auth?.user?.name || 'User'}</div>
//                             <div className="user-email">{auth?.user?.email || 'user@example.com'}</div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <div className="main-content">
//                 <div className="main-header">
//                     <div className="breadcrumb">
//                         <span>Device Manager</span>
//                         <span className="breadcrumb-separator">/</span>
//                         <span className="active">WhatsApp Devices</span>
//                     </div>
//                     <div className="header-actions">
//                         <div className="notifications">
//                             <span className="notification-badge">3</span>
//                             <span className="notification-icon">
//                                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
//                             </span>
//                         </div>
//                         <div className="user-menu">
//                             <span className="user-greeting">Hi, {auth?.user?.name?.split(' ')[0] || 'User'}</span>
//                             <div className="user-avatar">{auth?.user?.name?.charAt(0) || 'U'}</div>
//                         </div>
//                     </div>
//                 </div>

//                 {!showQRCode ? (
//                     <div className="dashboard-content">
//                         {/* Stats Cards */}
//                         <div className="stats-grid">
//                             <div className="stat-card total">
//                                 <div className="stat-icon">
//                                     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2Z"/><path d="M11 18a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2Z"/><path d="M17 14V4a2 2 0 0 0-2-2H4V14a2 2 0 0 0 2 2h11Z"/></svg>
//                                 </div>
//                                 <div className="stat-content">
//                                     <div className="stat-number">{stats.total}</div>
//                                     <div className="stat-label">Total Devices</div>
//                                 </div>
//                             </div>
//                             <div className="stat-card active">
//                                 <div className="stat-icon">
//                                     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
//                                 </div>
//                                 <div className="stat-content">
//                                     <div className="stat-number">{stats.active}</div>
//                                     <div className="stat-label">Active Devices</div>
//                                 </div>
//                             </div>
//                             <div className="stat-card inactive">
//                                 <div className="stat-icon">
//                                     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16" rx="2" ry="2"/><rect x="14" y="4" width="4" height="16" rx="2" ry="2"/></svg>
//                                 </div>
//                                 <div className="stat-content">
//                                     <div className="stat-number">{stats.inactive}</div>
//                                     <div className="stat-label">Inactive Devices</div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Connect Device Button */}
//                         <div className="connect-section">
//                             <button className="connect-device-btn" onClick={handleConnectDevice}>
//                                 <span className="btn-icon">
//                                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
//                                 </span>
//                                 CONNECT NEW DEVICE
//                             </button>
//                             <p className="connect-hint">Connect a new WhatsApp device to start messaging</p>
//                         </div>

//                         {/* Devices List */}
//                         <div className="devices-container">
//                             {isLoading ? (
//                                 <div className="loading-state">
//                                     <div className="spinner"></div>
//                                     <p>Loading devices...</p>
//                                 </div>
//                             ) : devices.length > 0 ? (
//                                 devices.map(device => (
//                                     <div key={device.id} className={`device-card ${device.status.toLowerCase()}`}>
//                                         <div className="device-info">
//                                             <div className="device-header">
//                                                 <div className="device-name-wrapper">
//                                                     <h3 className="device-name">{device.name}</h3>
//                                                     {device.phone && (
//                                                         <span className="device-phone">{device.phone}</span>
//                                                     )}
//                                                 </div>
//                                                 <div className="device-actions">
//                                                     <button 
//                                                         className="action-btn scan"
//                                                         onClick={() => handleDeviceAction(device.id, 'scan')}
//                                                         title="Scan QR Code"
//                                                     >
//                                                         <span className="action-icon">
//                                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07L9.5 9.5"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07L14.5 14.5"/></svg>
//                                                         </span>
//                                                         <span className="action-text">Connect</span>
//                                                     </button>
//                                                     <button 
//                                                         className="action-btn edit"
//                                                         onClick={() => handleDeviceAction(device.id, 'edit')}
//                                                         title="Edit Device Name"
//                                                     >
//                                                         <span className="action-icon">
//                                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
//                                                         </span>
//                                                     </button>
//                                                     <div className="action-dropdown">
//                                                         <button className="action-btn options">
//                                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
//                                                         </button>
//                                                         <div className="dropdown-menu">
//                                                             <button 
//                                                                 className="dropdown-item"
//                                                                 onClick={() => handleDeviceAction(device.id, 'viewLog')}
//                                                             >
//                                                                 View Log
//                                                             </button>
//                                                             <button 
//                                                                 className="dropdown-item"
//                                                                 onClick={() => handleDeviceAction(device.id, 'sendTest')}
//                                                             >
//                                                                 Send Test Message
//                                                             </button>
//                                                             <button 
//                                                                 className="dropdown-item remove"
//                                                                 onClick={() => handleDeviceAction(device.id, 'remove')}
//                                                             >
//                                                                 Remove Device
//                                                             </button>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </div>
                                            
//                                             <div className="device-details">
//                                                 <div className="detail-row">
//                                                     <div className="detail-item">
//                                                         <span className="detail-label">Status:</span>
//                                                         <span className={`status-badge ${device.status.toLowerCase()}`}>
//                                                             {device.status}
//                                                             {device.status === 'Active' && (
//                                                                 <span className="status-pulse"></span>
//                                                             )}
//                                                         </span>
//                                                     </div>
//                                                     <div className="detail-item">
//                                                         <span className="detail-label">Messages:</span>
//                                                         <span className="detail-value">{device.totalMessages}</span>
//                                                     </div>
//                                                 </div>
//                                                 <div className="detail-item last-activity">
//                                                     <span className="detail-label">Last Activity:</span>
//                                                     <span className="detail-value">
//                                                         {device.lastActivity || 'No activity yet'}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ))
//                             ) : (
//                                 <div className="empty-state">
//                                     <div className="empty-icon">
//                                         <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2Z"/><path d="M11 18a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2Z"/><path d="M17 14V4a2 2 0 0 0-2-2H4V14a2 2 0 0 0 2 2h11Z"/></svg>
//                                     </div>
//                                     <h3>No Devices Connected</h3>
//                                     <p>Connect your first WhatsApp device to get started</p>
//                                     <button 
//                                         className="connect-device-btn empty-btn"
//                                         onClick={handleConnectDevice}
//                                     >
//                                         <span className="btn-icon">
//                                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
//                                         </span>
//                                         CONNECT DEVICE
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 ) : (
//                     <div className="qr-section">
//                         <div className="qr-container">
//                             <div className="qr-content">
//                                 <button 
//                                     className="back-btn"
//                                     onClick={() => setShowQRCode(false)}
//                                 >
//                                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
//                                      Back to Devices
//                                 </button>
                                
//                                 <h2 className="qr-title">Scan QR Code to Connect WhatsApp</h2>
//                                 <p className="qr-subtitle">Scan this QR code with your phone to link your WhatsApp account</p>
                                
//                                 <div className="qr-code-wrapper">
//                                     <div className="qr-code-container">
//                                         <img 
//                                             src={qrCodeData || generateSampleQRCode()} 
//                                             alt="WhatsApp QR Code" 
//                                             className="qr-code-image"
//                                         />
//                                     </div>
//                                     {/* Moved "Waiting for scan..." to a separate paragraph */}
//                                     <p className="qr-scan-instruction-text">Waiting for scan...</p>
//                                 </div>
                                
//                                 <div className="qr-timer">
//                                     <span className="timer-icon">
//                                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
//                                     </span>
//                                     <span className="timer-text">QR code expires in: <strong>04:59</strong></span>
//                                 </div>
                                
//                                 <div className="qr-actions">
//                                     <button 
//                                         className="qr-action-btn refresh"
//                                         onClick={refreshQRCode}
//                                     >
//                                         <span className="action-icon">
//                                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2v6h-6"/><path d="M2.5 22v-6h6"/><path d="M2.71 13.29A10 10 0 1 0 21.29 10.71"/></svg>
//                                         </span>
//                                         Refresh QR Code
//                                     </button>
//                                     <button 
//                                         className="qr-action-btn send-message"
//                                         onClick={() => handleDeviceAction(currentDeviceId, 'sendTest')}
//                                     >
//                                         <span className="action-icon">
//                                             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
//                                         </span>
//                                         Send Test Message
//                                     </button>
//                                 </div>
//                             </div>
                            
//                             <div className="qr-instructions">
//                                 <h3>How to Connect Your Device</h3>
//                                 {/* GIF/Video placed here */}
//                                 <div className="scan-animation-wrapper">
//                                     <img src="/scan-demo.gif" alt="Scanning animation" className="scan-animation-gif" />
//                                 </div>

//                                 <div className="instruction-steps">
//                                     <div className="step">
//                                         <div className="step-number">1</div>
//                                         <div className="step-content">
//                                             <h4>Open WhatsApp on your phone</h4>
//                                             <p>Make sure you have WhatsApp installed on your smartphone</p>
//                                         </div>
//                                     </div>
//                                     <div className="step">
//                                         <div className="step-number">2</div>
//                                         <div className="step-content">
//                                             <h4>Go to Linked Devices</h4>
//                                             <p>Tap Menu → Linked Devices (Android) or Settings → Linked Devices (iPhone)</p>
//                                         </div>
//                                     </div>
//                                     <div className="step">
//                                         <div className="step-number">3</div>
//                                         <div className="step-content">
//                                             <h4>Tap on Link a Device</h4>
//                                             <p>Select "Link a Device" and point your phone at this screen</p>
//                                         </div>
//                                     </div>
//                                     <div className="step">
//                                         <div className="step-number">4</div>
//                                         <div className="step-content">
//                                             <h4>Complete the pairing</h4>
//                                             <p>Wait for the confirmation that your device is linked</p>
//                                         </div>
//                                     </div>
//                                 </div>
                                
//                                 <div className="troubleshooting">
//                                     <h4>Having trouble?</h4>
//                                     <ul>
//                                         <li>Make sure your phone has an active internet connection</li>
//                                         <li>Ensure your WhatsApp app is up to date</li>
//                                         <li>Try refreshing the QR code if it's not scanning</li>
//                                         <li>Restart the WhatsApp app on your phone</li>
//                                     </ul>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>

//             {/* Create Device Popup */}
//             {showPopup && (
//                 <div className="popup-overlay">
//                     <div className="popup-content">
//                         <button 
//                             className="popup-close"
//                             onClick={() => setShowPopup(false)}
//                         >
//                             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
//                         </button>
//                         <h2>Connect New Device</h2>
//                         <p className="popup-subtitle">Give your device a name to identify it in the dashboard</p>
//                         <form onSubmit={handleSubmit}>
//                             <div className="form-group">
//                                 <label htmlFor="device-name">Device Name</label>
//                                 <input
//                                     type="text"
//                                     id="device-name"
//                                     value={deviceName}
//                                     onChange={(e) => setDeviceName(e.target.value)}
//                                     placeholder="e.g. My iPhone 13 Pro"
//                                     required
//                                     autoFocus
//                                 />
//                                 <p className="input-hint">This name will help you identify the device in your dashboard</p>
//                             </div>
//                             <div className="popup-actions">
//                                 <button 
//                                     type="button" 
//                                     className="cancel-btn"
//                                     onClick={() => setShowPopup(false)}
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button type="submit" className="create-btn">
//                                     Generate QR Code
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default App;
// import { useState } from 'react';
// import { useSelector } from 'react-redux';

// const TestCalendarAPI = () => {
//   // Get auth data from Redux
//   const auth = useSelector(state => state.auth);
//   const coachId = auth.user?.id;
//   const token = auth.token;

//   // State for API response and loading status
//   const [calendarData, setCalendarData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [dateRange, setDateRange] = useState({
//     startDate: new Date().toISOString().split('T')[0],
//     endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
//   });

//   const BASE_URL = 'https://api.funnelseye.com';

//   const testCalendarAPI = async () => {
//     if (!coachId || !token) {
//       setError('Coach ID or token not available in Redux auth');
//       return;
//     }

//     setLoading(true);
//     setError(null);
    
//     try {
//       const headers = {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json'
//       };

//       // Using GET method with query parameters
//       const url = new URL(`${BASE_URL}/api/coach/${coachId}/calendar`);
//       url.searchParams.append('startDate', dateRange.startDate);
//       url.searchParams.append('endDate', dateRange.endDate);

//       const response = await fetch(url, {
//         method: 'GET',
//         headers
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setCalendarData(data);
//       console.log('Calendar API Response:', data);
//     } catch (err) {
//       setError(err.message);
//       console.error('Error testing Calendar API:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDateChange = (e) => {
//     const { name, value } = e.target;
//     setDateRange(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   return (
//     <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
//       <h2>Test Calendar API</h2>
//       <p>Endpoint: <code>{BASE_URL}/api/coach/{coachId}/calendar</code></p>
      
//       <div style={{ margin: '15px 0' }}>
//         <label style={{ display: 'block', marginBottom: '5px' }}>
//           Start Date:
//           <input
//             type="date"
//             name="startDate"
//             value={dateRange.startDate}
//             onChange={handleDateChange}
//             style={{ marginLeft: '10px', padding: '5px' }}
//           />
//         </label>
        
//         <label style={{ display: 'block', marginBottom: '15px' }}>
//           End Date:
//           <input
//             type="date"
//             name="endDate"
//             value={dateRange.endDate}
//             onChange={handleDateChange}
//             style={{ marginLeft: '10px', padding: '5px' }}
//           />
//         </label>
//       </div>

//       <button 
//         onClick={testCalendarAPI} 
//         disabled={loading}
//         style={{
//           padding: '10px 15px',
//           background: loading ? '#ccc' : '#007bff',
//           color: 'white',
//           border: 'none',
//           borderRadius: '4px',
//           cursor: 'pointer'
//         }}
//       >
//         {loading ? 'Testing...' : 'Test Calendar API'}
//       </button>

//       {error && (
//         <div style={{ color: 'red', marginTop: '10px' }}>
//           Error: {error}
//         </div>
//       )}

//       {calendarData && (
//         <div style={{ marginTop: '20px' }}>
//           <h3>Response Data:</h3>
//           <pre style={{
//             background: '#f5f5f5',
//             padding: '15px',
//             borderRadius: '4px',
//             overflowX: 'auto'
//           }}>
//             {JSON.stringify(calendarData, null, 2)}
//           </pre>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TestCalendarAPI;


// import React, { useState, useEffect, useCallback } from 'react';
// import { useSelector } from 'react-redux';
// import DatePicker from 'react-datepicker';
// import { FiCalendar, FiClock, FiUser, FiFileText, FiCheckCircle, FiAlertCircle, FiChevronLeft, FiChevronRight, FiLoader } from 'react-icons/fi';
// import { motion, AnimatePresence } from 'framer-motion';
// import 'react-datepicker/dist/react-datepicker.css';

// // FIXED Timezone utilities - Ab sahi time show hoga
// const formatTimeInTimezone = (utcTimeString, targetTimezone) => {
//   if (!utcTimeString || !targetTimezone) return '';
//   try {
//     // Create proper UTC date object
//     const utcDate = new Date(utcTimeString);
    
//     if (isNaN(utcDate.getTime())) {
//       console.error('Invalid UTC date:', utcTimeString);
//       return '';
//     }
    
//     // Convert UTC to target timezone properly
//     const formatter = new Intl.DateTimeFormat('en-US', {
//       timeZone: targetTimezone,
//       hour: '2-digit',
//       minute: '2-digit',
//       hour12: true
//     });
    
//     const formattedTime = formatter.format(utcDate);
    
//     // Clean up AM/PM formatting
//     const cleanTime = formattedTime
//       .replace(/\s+/g, ' ')
//       .replace(/am/gi, ' AM')
//       .replace(/pm/gi, ' PM')
//       .trim();
    
//     console.log(`✅ Time Convert: ${utcTimeString} → ${cleanTime} (${targetTimezone})`);
//     return cleanTime;
    
//   } catch (error) {
//     console.error('❌ Time formatting error:', error);
//     return utcTimeString;
//   }
// };

// const formatDateInTimezone = (utcTimeString, targetTimezone) => {
//   if (!utcTimeString || !targetTimezone) return '';
//   try {
//     const utcDate = new Date(utcTimeString);
    
//     if (isNaN(utcDate.getTime())) {
//       return '';
//     }
    
//     return new Intl.DateTimeFormat('en-US', {
//       timeZone: targetTimezone,
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     }).format(utcDate);
    
//   } catch (error) {
//     console.error('Date formatting error:', error);
//     return '';
//   }
// };

// const AppointmentBookingSystem = ({ coachId: propCoachId }) => {
//   const user = useSelector(state => state.auth?.user);
//   const token = "1";
//   const coachId = propCoachId || user?.id || '68862a5cb68c7496ffbf7d7c';

//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [bookingData, setBookingData] = useState({
//     leadId: '',
//     notes: '',
//     timeZone: "Asia/Kolkata",
//   });
  
//   const [coachAvailability, setCoachAvailability] = useState(null);
//   const [availableSlots, setAvailableSlots] = useState([]);
//   const [apiStatus, setApiStatus] = useState({ state: 'idle', message: '' });
//   const [bookingSuccess, setBookingSuccess] = useState(null);

//   const BASE_URL = 'https://api.funnelseye.com';

//   const checkAuthAndShowError = () => {
//     if (!token) {
//       setApiStatus({ 
//         state: 'error', 
//         message: 'Authentication token missing. Please log in again.' 
//       });
//       return false;
//     }
//     if (!coachId) {
//       setApiStatus({ 
//         state: 'error', 
//         message: 'Coach ID not found. Please refresh the page.' 
//       });
//       return false;
//     }
//     return true;
//   };

//   const fetchCoachAvailability = useCallback(async () => {
//     if (!checkAuthAndShowError()) return;
    
//     setApiStatus({ state: 'loading', message: 'Fetching coach availability...' });
//     console.log('🔍 Fetching coach availability for:', coachId);
    
//     try {
//       const response = await fetch(`${BASE_URL}/api/coach/${coachId}/availability`, {
//         headers: { 
        
//           'Accept': 'application/json',
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`Failed to fetch availability: ${response.status}`);
//       }
      
//       const result = await response.json();
//       console.log('📋 COACH AVAILABILITY API RESPONSE:');
//       console.log(JSON.stringify(result, null, 2));
      
//       if (result.success && result.data) {
//         const availability = result.data;
        
//         // Process working hours - ye already local time mein hain
//         const processedAvailability = {
//           ...availability,
//           workingHours: availability.workingHours?.map(wh => ({
//             ...wh,
//             displayText: `${wh.startTime} - ${wh.endTime} (${availability.timeZone})`
//           })) || []
//         };
        
//         console.log('✅ Processed Availability:', processedAvailability);
//         setCoachAvailability(processedAvailability);
//         setApiStatus({ state: 'idle', message: '' });
//       } else {
//         throw new Error('Invalid availability data received');
//       }
//     } catch (error) {
//       console.error('❌ Error fetching availability:', error);
//       setApiStatus({ state: 'error', message: error.message });
//     }
//   }, [coachId, token]);

//   const fetchAvailableSlots = useCallback(async (date) => {
//     if (!checkAuthAndShowError() || !date || !coachAvailability) return;
    
//     setApiStatus({ state: 'loading', message: 'Fetching available slots...' });
    
//     try {
//       const coachTimeZone = coachAvailability.timeZone || "Asia/Kolkata";
      
//       // Format date correctly for API - exact format as per your API docs
//       const year = date.getFullYear();
//       const month = String(date.getMonth() + 1).padStart(2, '0');
//       const day = String(date.getDate()).padStart(2, '0');
//       const dateISO = `${year}-${month}-${day}T00:00:00.000Z`;
      
//       console.log('🔍 FETCHING SLOTS FOR:');
//       console.log('Selected Date (Local):', date.toDateString());
//       console.log('Date for API (UTC):', dateISO);
//       console.log('Coach Timezone:', coachTimeZone);
//       console.log('Working Hours:', coachAvailability.workingHours);
      
//       const apiUrl = `${BASE_URL}/api/coach/${coachId}/available-slots?date=${dateISO}&timeZone=${encodeURIComponent(coachTimeZone)}`;
//       console.log('📡 API URL:', apiUrl);
      
//       const response = await fetch(apiUrl, { 
//         headers: { 
          
//           'Accept': 'application/json',
//           'Content-Type': 'application/json'
//         } 
//       });

//       console.log('📡 Slots API Status:', response.status);

//       if (!response.ok) {
//         if (response.status === 404) {
//           console.log('ℹ️ No slots available for this date');
//           setAvailableSlots([]);
//           setApiStatus({ state: 'idle', message: '' });
//           return;
//         }
//         const errorText = await response.text();
//         console.error('❌ Slots API Error:', errorText);
//         throw new Error(`API Error ${response.status}: ${errorText}`);
//       }

//       const result = await response.json();
//       console.log('📋 SLOTS API RESPONSE:');
//       console.log(JSON.stringify(result, null, 2));
      
//       if (result.success && Array.isArray(result.slots)) {
//         console.log(`📊 Processing ${result.slots.length} slots...`);
        
//         const processedSlots = result.slots.map((slot, index) => {
//           const utcStartTime = slot.startTime; // This comes in UTC from API
          
//           // Convert UTC time to coach's timezone for display
//           const displayTime = formatTimeInTimezone(utcStartTime, coachTimeZone);
          
//           console.log(`🕐 Slot ${index + 1}:`);
//           console.log(`   UTC Time: ${utcStartTime}`);
//           console.log(`   Display Time: ${displayTime} (${coachTimeZone})`);
//           console.log(`   Duration: ${slot.duration}min`);
          
//           return {
//             id: `slot-${Date.now()}-${index}`,
//             startTime: utcStartTime, // Keep UTC for backend
//             displayTime: displayTime, // Converted time for user
//             duration: slot.duration || coachAvailability.defaultAppointmentDuration || 30,
//             timeZone: coachTimeZone,
//             slotData: slot
//           };
//         });
        
//         // Sort slots by UTC time
//         processedSlots.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
        
//         console.log('✅ FINAL PROCESSED SLOTS:');
//         processedSlots.forEach((slot, idx) => {
//           console.log(`${idx + 1}. ${slot.displayTime} (UTC: ${slot.startTime})`);
//         });
        
//         setAvailableSlots(processedSlots);
//       } else {
//         console.log('ℹ️ No slots found in response');
//         setAvailableSlots([]);
//       }
      
//       setApiStatus({ state: 'idle', message: '' });
      
//     } catch (error) {
//       console.error('❌ Error fetching slots:', error);
//       setApiStatus({ state: 'error', message: error.message });
//       setAvailableSlots([]);
//     }
//   }, [coachId, token, coachAvailability]);

//   useEffect(() => {
//     fetchCoachAvailability();
//   }, [fetchCoachAvailability]);

//   useEffect(() => {
//     if (selectedDate && coachAvailability) {
//       console.log('📅 Date/Availability changed, fetching slots...');
//       fetchAvailableSlots(selectedDate);
//     }
//   }, [selectedDate, coachAvailability, fetchAvailableSlots]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBookingData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleDateChange = (date) => {
//     console.log('📅 Date changed to:', date.toDateString());
//     setSelectedDate(date);
//     setSelectedSlot(null);
//     setApiStatus({ state: 'idle', message: '' });
//   };

//   const handleSlotSelection = (slot) => {
//     console.log('🎯 Slot selected:', {
//       displayTime: slot.displayTime,
//       utcTime: slot.startTime,
//       duration: slot.duration
//     });
//     setSelectedSlot(slot);
//   };

//   const handleBookAppointment = async () => {
//     if (!checkAuthAndShowError()) return;
    
//     if (!selectedSlot) {
//       setApiStatus({ state: 'error', message: 'Please select a time slot.' });
//       return;
//     }
    
//     if (!bookingData.leadId.trim()) {
//       setApiStatus({ state: 'error', message: 'Please enter your Lead ID.' });
//       return;
//     }

//     setApiStatus({ state: 'loading', message: 'Booking your appointment...' });

//     const coachTimeZone = coachAvailability?.timeZone || "Asia/Kolkata";
    
//     // Booking payload - exactly as per your API docs
//     const payload = {
//       leadId: bookingData.leadId.trim(),
//       startTime: selectedSlot.startTime, // UTC time for backend
//       duration: selectedSlot.duration,
//       notes: bookingData.notes.trim() || "Initial consultation to discuss fitness goals and create a custom workout plan.",
//       timeZone: coachTimeZone
//     };

//     console.log('📝 BOOKING REQUEST:');
//     console.log('Selected Slot Display:', selectedSlot.displayTime);
//     console.log('Payload:', JSON.stringify(payload, null, 2));
    
//     try {
//       const response = await fetch(`${BASE_URL}/api/coach/${coachId}/book`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
         
//           'Accept': 'application/json'
//         },
//         body: JSON.stringify(payload)
//       });

//       console.log('📡 Booking Response Status:', response.status);
      
//       const result = await response.json();
//       console.log('📋 Booking Response:', JSON.stringify(result, null, 2));
      
//       if (response.ok && result.success) {
//         const appointmentDetails = result.appointmentDetails || result.data || result;
        
//         // Format success data with proper timezone conversion
//         const successData = {
//           ...appointmentDetails,
//           displayStartTime: formatTimeInTimezone(appointmentDetails.startTime, coachTimeZone),
//           displayDate: formatDateInTimezone(appointmentDetails.startTime, coachTimeZone)
//         };
        
//         console.log('✅ Booking Successful:', successData);
        
//         setBookingSuccess(successData);
//         setApiStatus({ state: 'idle', message: '' });
        
//         // Reset form
//         setBookingData({ 
//           leadId: '', 
//           notes: '', 
//           timeZone: coachTimeZone 
//         });
//         setSelectedSlot(null);
        
//         // Refresh slots
//         setTimeout(() => {
//           fetchAvailableSlots(selectedDate);
//         }, 1000);
        
//       } else {
//         throw new Error(result.message || result.error || `Booking failed with status ${response.status}`);
//       }
//     } catch (error) {
//       console.error('❌ Booking error:', error);
//       setApiStatus({ 
//         state: 'error', 
//         message: error.message.includes('fetch') 
//           ? 'Network error. Please check your connection and try again.' 
//           : error.message 
//       });
//     }
//   };
  
//   const resetForm = () => {
//     setBookingSuccess(null);
//     setBookingData({ 
//       leadId: '', 
//       notes: '', 
//       timeZone: coachAvailability?.timeZone || "Asia/Kolkata"
//     });
//     setSelectedSlot(null);
//     setApiStatus({ state: 'idle', message: '' });
//     if (selectedDate && coachAvailability) {
//       fetchAvailableSlots(selectedDate);
//     }
//   };

//   // Success screen
//   if (bookingSuccess) {
//     const coachTimeZone = coachAvailability?.timeZone || "Asia/Kolkata";
//     return (
//       <div className="booking-container">
//         <motion.div 
//           className="success-card" 
//           initial={{ opacity: 0, scale: 0.9 }} 
//           animate={{ opacity: 1, scale: 1 }}
//         >
//           <div className="success-icon"><FiCheckCircle /></div>
//           <h2 className="success-title">🎉 Appointment Booked Successfully!</h2>
//           <div className="success-details">
//             <p><strong>Appointment ID:</strong> {bookingSuccess._id || bookingSuccess.id || 'Generated'}</p>
//             <p><strong>Coach ID:</strong> {bookingSuccess.coachId || coachId}</p>
//             <p><strong>Lead ID:</strong> {bookingSuccess.leadId}</p>
//             <p><strong>Date:</strong> {bookingSuccess.displayDate || formatDateInTimezone(bookingSuccess.startTime, coachTimeZone)}</p>
//             <p><strong>Time:</strong> {bookingSuccess.displayStartTime || formatTimeInTimezone(bookingSuccess.startTime, coachTimeZone)} ({coachTimeZone})</p>
//             <p><strong>Duration:</strong> {bookingSuccess.duration} minutes</p>
//             <p><strong>Status:</strong> ✅ Confirmed</p>
//             <p><strong>UTC Time:</strong> {bookingSuccess.startTime}</p>
//             {bookingSuccess.notes && <p><strong>Notes:</strong> {bookingSuccess.notes}</p>}
//           </div>
//           <button className="book-another-btn" onClick={resetForm}>
//             📅 Book Another Appointment
//           </button>
//         </motion.div>
//       </div>
//     );
//   }
  
//   // Check if selected day is available
//   const isDayAvailable = () => {
//     if (!coachAvailability?.workingHours) return false;
//     const selectedDayOfWeek = selectedDate.getDay();
//     return coachAvailability.workingHours.some(wh => wh.dayOfWeek === selectedDayOfWeek);
//   };

//   const getWorkingHoursForSelectedDay = () => {
//     if (!coachAvailability?.workingHours) return null;
//     const selectedDayOfWeek = selectedDate.getDay();
//     return coachAvailability.workingHours.find(wh => wh.dayOfWeek === selectedDayOfWeek);
//   };

//   const workingHoursToday = getWorkingHoursForSelectedDay();

//   return (
//     <div className="booking-container">
//       <div className="booking-card">
//         <div className="calendar-panel">
//           <h3 className="panel-title">
//             <FiCalendar /> Select Date & Time
//           </h3>
          
//           {coachAvailability && (
//             <div className="coach-info">
//               <h4>🏃‍♂️ Coach Information</h4>
//               <p><strong>Coach ID:</strong> {coachId}</p>
//               <p><strong>Timezone:</strong> {coachAvailability.timeZone}</p>
//               <p><strong>Session Duration:</strong> {coachAvailability.defaultAppointmentDuration || coachAvailability.slotDuration || 30} minutes</p>
//               <p><strong>Buffer Time:</strong> {coachAvailability.bufferTime || 0} minutes</p>
              
//               {coachAvailability.workingHours?.length > 0 && (
//                 <div className="working-hours">
//                   <p><strong>📅 Working Schedule:</strong></p>
//                   <ul>
//                     {coachAvailability.workingHours.map((wh, index) => (
//                       <li key={index} className={wh.dayOfWeek === selectedDate.getDay() ? 'today-schedule' : ''}>
//                         <strong>{['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][wh.dayOfWeek]}:</strong> {wh.displayText}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>
//           )}
          
//           <DatePicker
//             selected={selectedDate}
//             onChange={handleDateChange}
//             minDate={new Date()}
//             inline
//             renderCustomHeader={({
//               date,
//               decreaseMonth,
//               increaseMonth,
//               prevMonthButtonDisabled,
//               nextMonthButtonDisabled,
//             }) => (
//               <div className="custom-header">
//                 <button 
//                   onClick={decreaseMonth} 
//                   disabled={prevMonthButtonDisabled}
//                   type="button"
//                 >
//                   <FiChevronLeft />
//                 </button>
//                 <span>
//                   {date.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
//                 </span>
//                 <button 
//                   onClick={increaseMonth} 
//                   disabled={nextMonthButtonDisabled}
//                   type="button"
//                 >
//                   <FiChevronRight />
//                 </button>
//               </div>
//             )}
//             dayClassName={(date) => {
//               const dayOfWeek = date.getDay();
//               const isWorkingDay = coachAvailability?.workingHours?.some(wh => wh.dayOfWeek === dayOfWeek);
              
//               const isUnavailable = coachAvailability?.unavailableSlots?.some(slot => {
//                 const slotStart = new Date(slot.start);
//                 const slotEnd = new Date(slot.end);
//                 const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
//                 return checkDate >= slotStart && checkDate <= slotEnd;
//               });
              
//               if (isUnavailable) return 'unavailable-day blocked-day';
//               return isWorkingDay ? 'available-day' : 'unavailable-day';
//             }}
//           />
//         </div>
        
//         <div className="details-panel">
//           <AnimatePresence>
//             {apiStatus.state !== 'idle' && (
//               <motion.div 
//                 className={`api-status-banner ${apiStatus.state}`}
//                 initial={{ opacity: 0, y: -20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//               >
//                 {apiStatus.state === 'loading' && <FiLoader className="spinner-icon" />}
//                 {apiStatus.state === 'error' && <FiAlertCircle />}
//                 <span>{apiStatus.message}</span>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           <div className="time-slots-section">
//             <h4 className="section-heading">
//               <FiClock /> Available Slots - {selectedDate.toLocaleDateString('en-US', { 
//                 weekday: 'long', 
//                 month: 'long', 
//                 day: 'numeric',
//                 year: 'numeric'
//               })}
//             </h4>

//             {workingHoursToday && (
//               <div className="day-info">
//                 <p>🕒 <strong>Today's Schedule:</strong> {workingHoursToday.startTime} - {workingHoursToday.endTime} ({coachAvailability.timeZone})</p>
//               </div>
//             )}
            
//             <div className="slots-container">
//               {!coachAvailability ? (
//                 <p className="no-slots-msg">⏳ Loading coach availability...</p>
//               ) : !coachAvailability.workingHours?.length ? (
//                 <p className="no-slots-msg">❌ No working hours configured for this coach.</p>
//               ) : !isDayAvailable() ? (
//                 <p className="no-slots-msg">😴 The coach is not available on this day.</p>
//               ) : apiStatus.state === 'loading' ? (
//                 <p className="no-slots-msg">
//                   <FiLoader className="spinner-icon" /> ⏳ Loading available slots...
//                 </p>
//               ) : availableSlots.length > 0 ? (
//                 availableSlots.map((slot) => (
//                   <motion.button
//                     key={slot.id}
//                     type="button"
//                     className={`slot-btn ${selectedSlot?.id === slot.id ? 'selected' : ''}`}
//                     onClick={() => handleSlotSelection(slot)}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     title={`Local Time: ${slot.displayTime}\nUTC Time: ${slot.startTime}\nDuration: ${slot.duration} minutes`}
//                   >
//                     🕐 {slot.displayTime}
//                   </motion.button>
//                 ))
//               ) : (
//                 <p className="no-slots-msg">😔 No available slots for this day. Please select another date.</p>
//               )}
//             </div>
//           </div>

//           <AnimatePresence>
//             {selectedSlot && (
//               <motion.div 
//                 className="booking-form-section"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1 }}
//               >
//                 <h4 className="section-heading">
//                   <FiUser /> Booking Details
//                 </h4>
                
//                 <div className="selected-slot-info">
//                   <h5>📋 Selected Appointment</h5>
//                   <p><strong>Coach ID:</strong> {coachId}</p>
//                   <p><strong>📅 Date:</strong> {formatDateInTimezone(selectedSlot.startTime, coachAvailability?.timeZone || 'Asia/Kolkata')}</p>
//                   <p><strong>🕐 Local Time:</strong> {selectedSlot.displayTime} ({coachAvailability?.timeZone || 'Asia/Kolkata'})</p>
//                   <p><strong>⏱️ Duration:</strong> {selectedSlot.duration} minutes</p>
//                   <p><strong>🌍 UTC Time:</strong> {selectedSlot.startTime}</p>
//                 </div>
                
//                 <div className="form-group">
//                   <label htmlFor="leadId">👤 Lead ID *</label>
//                   <input 
//                     type="text" 
//                     id="leadId" 
//                     name="leadId" 
//                     value={bookingData.leadId} 
//                     onChange={handleInputChange} 
//                     placeholder="Enter your Lead ID"
//                     required 
//                   />
//                 </div>
                
//                 <div className="form-group">
//                   <label htmlFor="notes">📝 Session Notes</label>
//                   <textarea 
//                     id="notes" 
//                     name="notes" 
//                     value={bookingData.notes} 
//                     onChange={handleInputChange} 
//                     placeholder="Initial consultation to discuss fitness goals and create a custom workout plan."
//                     rows="3"
//                   />
//                 </div>
                
//                 <button 
//                   className="book-now-btn" 
//                   onClick={handleBookAppointment} 
//                   disabled={apiStatus.state === 'loading' || !bookingData.leadId.trim()}
//                   type="button"
//                 >
//                   {apiStatus.state === 'loading' ? (
//                     <>
//                       <FiLoader className="spinner-icon"/> 
//                       ⏳ Booking Appointment...
//                     </>
//                   ) : (
//                     <>
//                       <FiCheckCircle /> 
//                       ✅ Confirm Booking
//                     </>
//                   )}
//                 </button>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
      
//       <style jsx>{`
//         .booking-container { 
//           display: flex; 
//           align-items: center; 
//           justify-content: center; 
//           min-height: 100vh; 
//           padding: 1rem; 
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//         }
        
//         .booking-card { 
//           display: flex; 
//           width: 100%; 
//           max-width: 1200px; 
//           background: #fff; 
//           border-radius: 20px; 
//           box-shadow: 0 25px 50px rgba(0,0,0,0.25); 
//           overflow: hidden; 
//         }
    
//         .calendar-panel { 
//           width: 40%; 
//           padding: 2rem; 
//           border-right: 1px solid #e2e8f0; 
//           background: #f8fafc;
//         }
        
//         .details-panel { 
//           width: 60%; 
//           padding: 2rem; 
//           display: flex; 
//           flex-direction: column; 
//           background: white;
//         }
        
//         .panel-title { 
//           font-size: 1.5rem; 
//           font-weight: 600; 
//           color: #1a202c; 
//           margin-bottom: 1.5rem; 
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//         }

//         .coach-info {
//           background: linear-gradient(135deg, #e6fffa 0%, #f0fff4 100%);
//           border: 2px solid #81e6d9;
//           border-radius: 12px;
//           padding: 1.5rem;
//           margin-bottom: 1.5rem;
//           font-size: 0.875rem;
//         }

//         .coach-info h4 {
//           margin: 0 0 1rem 0;
//           color: #234e52;
//           font-size: 1rem;
//           font-weight: 600;
//         }

//         .coach-info p {
//           margin: 0.5rem 0;
//           color: #234e52;
//           font-weight: 500;
//         }

//         .working-hours {
//           margin-top: 1rem;
//         }

//         .working-hours ul {
//           margin: 0.5rem 0 0 1rem;
//           color: #234e52;
//         }

//         .working-hours li {
//           margin: 0.25rem 0;
//           font-size: 0.8rem;
//           padding: 0.25rem;
//           border-radius: 4px;
//         }

//         .working-hours li.today-schedule {
//           background: #c6f6d5;
//           font-weight: 600;
//         }

//         .day-info {
//           background: #ebf8ff;
//           border: 1px solid #bee3f8;
//           border-radius: 8px;
//           padding: 0.75rem;
//           margin-bottom: 1rem;
//         }

//         .day-info p {
//           margin: 0;
//           color: #2b6cb0;
//           font-weight: 500;
//           font-size: 0.875rem;
//         }
        
//         /* React Datepicker Customization */
//         .react-datepicker { 
//           border: none; 
//           font-family: inherit; 
//           width: 100%;
//         }
        
//         .react-datepicker__month-container { 
//           width: 100%; 
//         }
        
//         .custom-header { 
//           display: flex; 
//           justify-content: space-between; 
//           align-items: center; 
//           padding: 0.75rem 0; 
//           font-weight: 600; 
//           font-size: 1rem; 
//           margin-bottom: 0.5rem;
//         }
        
//         .custom-header button { 
//           background: #f7fafc; 
//           border: 1px solid #e2e8f0; 
//           cursor: pointer; 
//           padding: 0.5rem; 
//           border-radius: 6px; 
//           display: flex; 
//           align-items: center; 
//           justify-content: center; 
//           transition: all 0.2s ease;
//         }
        
//         .custom-header button:hover:not(:disabled) { 
//           background: #edf2f7; 
//           border-color: #cbd5e0;
//         }

//         .custom-header button:disabled {
//           opacity: 0.5;
//           cursor: not-allowed;
//         }
        
//         .react-datepicker__day-name, .react-datepicker__day { 
//           width: 2.5rem; 
//           height: 2.5rem; 
//           line-height: 2.5rem; 
//           margin: 0.1rem;
//         }
        
//         .react-datepicker__day { 
//           border-radius: 8px; 
//           transition: all 0.2s ease; 
//           font-weight: 500;
//         }
        
//         .react-datepicker__day--keyboard-selected, 
//         .react-datepicker__day--selected { 
//           background-color: #667eea; 
//           color: white; 
//           font-weight: 600;
//         }
        
//         .react-datepicker__day:hover { 
//           background-color: #e2e8f0; 
//         }
        
//         .available-day { 
//           font-weight: 600; 
//           color: #22543d;
//           background-color: #f0fff4;
//         }
        
//         .unavailable-day { 
//           color: #a0aec0; 
//           text-decoration: line-through; 
//         }

//         .blocked-day {
//           background-color: #fed7d7 !important;
//           color: #e53e3e !important;
//           cursor: not-allowed !important;
//         }
        
//         .react-datepicker__day--outside-month { 
//           color: #cbd5e0; 
//         }

//         /* API Status Banner */
//         .api-status-banner { 
//           padding: 0.75rem 1rem; 
//           border-radius: 8px; 
//           margin-bottom: 1.5rem; 
//           display: flex; 
//           align-items: center; 
//           gap: 0.5rem; 
//           font-weight: 500; 
//           font-size: 0.875rem;
//         }
        
//         .api-status-banner.loading { 
//           background-color: #ebf8ff; 
//           color: #3182ce; 
//           border: 1px solid #bee3f8;
//         }
        
//         .api-status-banner.error { 
//           background-color: #fff5f5; 
//           color: #e53e3e; 
//           border: 1px solid #feb2b2;
//         }
        
//         .spinner-icon { 
//           animation: spin 1s linear infinite; 
//         }
        
//         @keyframes spin { 
//           100% { transform: rotate(360deg); } 
//         }

//         /* Time Slots Section */
//         .time-slots-section { 
//           flex-grow: 1; 
//           margin-bottom: 1.5rem;
//         }
        
//         .section-heading { 
//           font-size: 1.1rem; 
//           font-weight: 600; 
//           color: #2d3748; 
//           margin-bottom: 1rem; 
//           display: flex; 
//           align-items: center; 
//           gap: 0.5rem; 
//         }
        
//         .slots-container { 
//           display: grid; 
//           grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); 
//           gap: 0.75rem; 
//           max-height: 320px; 
//           overflow-y: auto; 
//           padding: 0.5rem 0;
//         }
        
//         .slot-btn { 
//           background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%); 
//           border: 2px solid #e2e8f0; 
//           padding: 0.875rem 0.5rem; 
//           border-radius: 12px; 
//           cursor: pointer; 
//           font-weight: 600; 
//           transition: all 0.3s ease; 
//           font-size: 0.875rem;
//           color: #4a5568;
//         }
        
//         .slot-btn:hover { 
//           background: linear-gradient(135deg, #edf2f7 0%, #e2e8f0 100%); 
//           border-color: #cbd5e0;
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(0,0,0,0.15);
//         }
        
//         .slot-btn.selected { 
//           background: linear-gradient(135deg, #48bb78 0%, #38a169 100%); 
//           color: white; 
//           border-color: #48bb78; 
//           font-weight: 700;
//           transform: translateY(-3px);
//           box-shadow: 0 8px 25px rgba(72, 187, 120, 0.4);
//         }
        
//         .no-slots-msg { 
//           color: #718096; 
//           padding: 2rem 1rem; 
//           text-align: center; 
//           font-style: italic;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 0.5rem;
//           background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
//           border-radius: 12px;
//           border: 2px solid #e2e8f0;
//         }

//         /* Selected Slot Info */
//         .selected-slot-info {
//           background: linear-gradient(135deg, #e6fffa 0%, #f0fff4 100%);
//           border: 2px solid #48bb78;
//           border-radius: 15px;
//           padding: 1.5rem;
//           margin-bottom: 1.5rem;
//         }

//         .selected-slot-info h5 {
//           margin: 0 0 1rem 0;
//           color: #234e52;
//           font-size: 1.1rem;
//           font-weight: 600;
//         }

//         .selected-slot-info p {
//           margin: 0.5rem 0;
//           color: #234e52;
//           font-weight: 500;
//           font-size: 0.875rem;
//         }

//         /* Booking Form */
//         .booking-form-section { 
//           border-top: 2px solid #e2e8f0; 
//           padding-top: 1.5rem; 
//           margin-top: 1.5rem; 
//         }
        
//         .form-group { 
//           display: flex; 
//           flex-direction: column; 
//           margin-bottom: 1.25rem;
//         }
        
//         .form-group label { 
//           font-size: 0.875rem; 
//           font-weight: 600; 
//           color: #4a5568; 
//           margin-bottom: 0.5rem; 
//         }
        
//         .form-group input, 
//         .form-group textarea { 
//           width: 100%; 
//           padding: 0.875rem; 
//           border: 2px solid #e2e8f0; 
//           border-radius: 10px; 
//           font-size: 1rem; 
//           transition: all 0.2s ease;
//           font-family: inherit;
//         }
        
//         .form-group input:focus, 
//         .form-group textarea:focus { 
//           outline: none; 
//           border-color: #667eea; 
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); 
//         }
        
//         .form-group textarea { 
//           resize: vertical; 
//           min-height: 90px; 
//         }
        
//         .book-now-btn { 
//           width: 100%; 
//           background: linear-gradient(135deg, #48bb78 0%, #38a169 100%); 
//           color: white; 
//           border: none; 
//           padding: 1.125rem; 
//           border-radius: 12px; 
//           font-size: 1.1rem; 
//           font-weight: 600; 
//           cursor: pointer; 
//           transition: all 0.3s ease; 
//           display: flex; 
//           align-items: center; 
//           justify-content: center; 
//           gap: 0.5rem; 
//           margin-top: 1.25rem;
//         }
        
//         .book-now-btn:hover:not(:disabled) { 
//           transform: translateY(-2px);
//           box-shadow: 0 8px 25px rgba(72, 187, 120, 0.4);
//         }
        
//         .book-now-btn:disabled { 
//           background: #a0aec0; 
//           cursor: not-allowed; 
//           transform: none;
//           box-shadow: none;
//         }

//         /* Success Screen */
//         .success-card { 
//           text-align: center; 
//           padding: 3rem; 
//           background: #fff; 
//           border-radius: 20px; 
//           box-shadow: 0 25px 50px rgba(0,0,0,0.25); 
//           max-width: 600px; 
//         }
        
//         .success-icon { 
//           font-size: 4rem; 
//           color: #38a169; 
//           margin-bottom: 1.5rem; 
//         }
        
//         .success-title { 
//           font-size: 2rem; 
//           font-weight: 600; 
//           color: #1a202c; 
//           margin-bottom: 2rem; 
//         }
        
//         .success-details { 
//           background: linear-gradient(135deg, #f0fff4 0%, #e6fffa 100%); 
//           border: 2px solid #c6f6d5; 
//           border-radius: 15px; 
//           padding: 2rem; 
//           text-align: left; 
//           margin-bottom: 2rem; 
//         }
        
//         .success-details p { 
//           margin: 0.75rem 0; 
//           color: #2f855a; 
//           line-height: 1.6;
//           font-size: 0.95rem;
//         }
        
//         .success-details p strong { 
//           color: #276749; 
//           font-weight: 600;
//         }
        
//         .book-another-btn { 
//           width: 100%; 
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
//           color: white; 
//           border: none; 
//           padding: 1.125rem; 
//           border-radius: 12px; 
//           font-size: 1.1rem; 
//           font-weight: 600; 
//           cursor: pointer; 
//           transition: all 0.3s ease; 
//         }
        
//         .book-another-btn:hover { 
//           transform: translateY(-2px);
//           box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
//         }

//         /* Responsive Design */
//         @media (max-width: 900px) {
//           .booking-container {
//             padding: 0.5rem;
//           }
          
//           .booking-card { 
//             flex-direction: column; 
//             max-width: 600px;
//           }
          
//           .calendar-panel, .details-panel { 
//             width: 100%; 
//           }
          
//           .calendar-panel { 
//             border-right: none; 
//             border-bottom: 1px solid #e2e8f0; 
//           }

//           .slots-container {
//             grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
//           }
//         }

//         @media (max-width: 480px) {
//           .booking-container {
//             padding: 0.25rem;
//           }

//           .calendar-panel, .details-panel {
//             padding: 1.25rem;
//           }

//           .panel-title {
//             font-size: 1.25rem;
//           }

//           .slots-container {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .success-card {
//             padding: 2rem;
//           }

//           .success-title {
//             font-size: 1.5rem;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AppointmentBookingSystem;

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import './style1.css';

const StaffManagement = () => {
  const { token, user } = useSelector(state => state.auth);
  const [staffData, setStaffData] = useState({ count: 0, data: [], success: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [coachFilter, setCoachFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    bio: '',
    company: '',
    city: '',
    country: '',
    permissions: [],
    isActive: true
  });

  // Available permissions
  const availablePermissions = [
    'leads:read',
    'leads:update', 
    'leads:create',
    'leads:delete',
    'calendar:read',
    'calendar:update',
    'calendar:create',
    'calendar:delete',
    'clients:read',
    'clients:update',
    'clients:create',
    'clients:delete',
  ];

  const BASE_URL = 'https://api.funnelseye.com';

  // Fetch staff members
  const fetchStaff = async () => {
    setLoading(true);
    try {
      let url = `${BASE_URL}/api/staff`;
      if (coachFilter) {
        url += `?coachId=${coachFilter}`;
      }
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server returned ${response.status}`);
      }
      
      const data = await response.json();
      setStaffData(data);
      setError('');
    } catch (err) {
      setError(`Failed to fetch staff: ${err.message}`);
      showNotification('error', err.message);
      console.error('Fetch staff error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, [coachFilter]);

  // Show notification
  const showNotification = (type, message) => {
    if (type === 'success') {
      setSuccess(message);
      setTimeout(() => setSuccess(''), 5000);
    } else {
      setError(message);
      setTimeout(() => setError(''), 5000);
    }
  };

  // Handle form input change
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle permission toggle
  const togglePermission = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      bio: '',
      company: '',
      city: '',
      country: '',
      permissions: [],
      isActive: true
    });
    setEditingStaff(null);
    setShowModal(false);
    setError('');
  };

  // Open create modal
  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  // Open edit modal
  const openEditModal = (staff) => {
    setEditingStaff(staff);
    setFormData({
      name: staff.name || '',
      email: staff.email || '',
      password: '', // Keep empty for security
      bio: staff.bio || '',
      company: staff.company || '',
      city: staff.city || '',
      country: staff.country || '',
      permissions: staff.permissions || [],
      isActive: staff.isActive ?? true
    });
    setShowModal(true);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const url = editingStaff 
        ? `${BASE_URL}/api/staff/${editingStaff._id}`
        : `${BASE_URL}/api/staff`;
      
      const method = editingStaff ? 'PUT' : 'POST';
      
      // For editing, include all fields that user wants to update
      let body = {
        name: formData.name,
        bio: formData.bio,
        company: formData.company,
        city: formData.city,
        country: formData.country,
        permissions: formData.permissions,
        isActive: formData.isActive
      };

      // For creating new staff
      if (!editingStaff) {
        body = {
          ...body,
          email: formData.email,
          password: formData.password
        };
      } else {
        // For editing existing staff
        if (formData.email && formData.email !== editingStaff.email) {
          body.email = formData.email;
        }
        if (formData.password && formData.password.trim() !== '') {
          body.password = formData.password;
        }
      }
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server returned ${response.status}`);
      }
      
      const message = editingStaff 
        ? '✅ Staff member updated successfully!' 
        : '✅ Staff member created successfully!';
      
      showNotification('success', message);
      resetForm();
      fetchStaff();
    } catch (err) {
      showNotification('error', err.message);
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Toggle staff status
  const toggleStaffStatus = async (staff) => {
    const action = staff.isActive ? 'deactivate' : 'activate';
    const confirmMessage = `Are you sure you want to ${action} ${staff.name}?`;
    
    if (!window.confirm(confirmMessage)) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/staff/${staff._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          isActive: !staff.isActive
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server returned ${response.status}`);
      }
      
      showNotification('success', `✅ Staff member ${action}d successfully!`);
      fetchStaff();
    } catch (err) {
      showNotification('error', err.message);
      console.error('Toggle status error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Delete staff permanently
  const deleteStaff = async (staff) => {
    const confirmMessage = `⚠️ Are you sure you want to permanently delete ${staff.name}? This action cannot be undone.`;
    
    if (!window.confirm(confirmMessage)) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/staff/${staff._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server returned ${response.status}`);
      }
      
      showNotification('success', '✅ Staff member deleted successfully!');
      fetchStaff();
    } catch (err) {
      showNotification('error', err.message);
      console.error('Delete staff error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter staff based on search
  const filteredStaff = staffData.data.filter(staff =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (staff.company && staff.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="staff-management">
      {/* Enhanced Header Section */}
      <div className="header-section">
        <div className="header-content">
          <div className="title-section">
            <div className="title-wrapper">
              <h1 className="page-title">
                <span className="title-icon">👥</span>
                Staff Management
              </h1>
              <p className="page-subtitle">Manage your team members, permissions, and access controls</p>
            </div>
            <div className="header-actions">
              <button onClick={openCreateModal} className="btn btn-primary btn-lg">
                <span className="btn-icon">➕</span>
                Add New Staff
              </button>
              <button onClick={() => fetchStaff()} className="btn btn-secondary btn-refresh">
                <span className="btn-icon">🔄</span>
                Refresh
              </button>
            </div>
          </div>
          
          <div className="stats-grid">
            <div className="stat-card total">
              <div className="stat-icon">
                <span>👥</span>
              </div>
              <div className="stat-content">
                <span className="stat-number">{staffData.count}</span>
                <span className="stat-label">Total Staff</span>
              </div>
              <div className="stat-trend">
                <span className="trend-indicator positive">↗️</span>
              </div>
            </div>
            
            <div className="stat-card active">
              <div className="stat-icon">
                <span>✅</span>
              </div>
              <div className="stat-content">
                <span className="stat-number">
                  {staffData.data.filter(staff => staff.isActive).length}
                </span>
                <span className="stat-label">Active Members</span>
              </div>
              <div className="stat-trend">
                <span className="trend-indicator positive">↗️</span>
              </div>
            </div>
            
            <div className="stat-card inactive">
              <div className="stat-icon">
                <span>⏸️</span>
              </div>
              <div className="stat-content">
                <span className="stat-number">
                  {staffData.data.filter(staff => !staff.isActive).length}
                </span>
                <span className="stat-label">Inactive Members</span>
              </div>
              <div className="stat-trend">
                <span className="trend-indicator neutral">—</span>
              </div>
            </div>
            
            <div className="stat-card verified">
              <div className="stat-icon">
                <span>🔐</span>
              </div>
              <div className="stat-content">
                <span className="stat-number">
                  {staffData.data.filter(staff => staff.isVerified).length}
                </span>
                <span className="stat-label">Verified</span>
              </div>
              <div className="stat-trend">
                <span className="trend-indicator positive">↗️</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Notifications */}
      {error && (
        <div className="notification notification-error">
          <div className="notification-content">
            <div className="notification-icon">⚠️</div>
            <div className="notification-text">
              <strong>Error!</strong>
              <span>{error}</span>
            </div>
          </div>
          <button onClick={() => setError('')} className="notification-close">×</button>
        </div>
      )}
      
      {success && (
        <div className="notification notification-success">
          <div className="notification-content">
            <div className="notification-icon">✅</div>
            <div className="notification-text">
              <strong>Success!</strong>
              <span>{success}</span>
            </div>
          </div>
          <button onClick={() => setSuccess('')} className="notification-close">×</button>
        </div>
      )}

      {/* Enhanced Controls */}
      <div className="controls-section">
        <div className="search-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by name, email, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-box">
            <input
              type="text"
              placeholder="🎯 Filter by Coach ID"
              value={coachFilter}
              onChange={(e) => setCoachFilter(e.target.value)}
              className="filter-input"
            />
          </div>
        </div>
        
        <div className="control-actions">
          <select className="status-filter">
            <option value="">All Status</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>
        </div>
      </div>

      {/* Enhanced Staff Grid */}
      <div className="staff-section">
        <div className="section-header">
          <h2>Team Members</h2>
          <div className="header-right">
            <span className="results-count">{filteredStaff.length} members found</span>
            <div className="view-options">
              <button className="view-btn active">📋</button>
              <button className="view-btn">📊</button>
            </div>
          </div>
        </div>
        
        {loading && (
          <div className="loading-container">
            <div className="loader-advanced">
              <div className="loader-circle"></div>
              <div className="loader-text">Loading team members...</div>
            </div>
          </div>
        )}
        
        {!loading && filteredStaff.length === 0 && (
          <div className="empty-state">
            <div className="empty-illustration">
              <span className="empty-icon">👥</span>
              <div className="empty-animation"></div>
            </div>
            <h3>No team members found</h3>
            <p>Start building your dream team by adding your first staff member</p>
            <button onClick={openCreateModal} className="btn btn-primary btn-lg">
              <span className="btn-icon">➕</span>
              Add First Team Member
            </button>
          </div>
        )}
        
        <div className="staff-grid">
          {filteredStaff.map(staff => (
            <div key={staff._id} className={`staff-card ${!staff.isActive ? 'inactive-card' : ''}`}>
              <div className="card-header">
                <div className="avatar-section">
                  <div className="avatar">
                    <span>{staff.name.charAt(0).toUpperCase()}</span>
                    <div className={`status-dot ${staff.isActive ? 'active' : 'inactive'}`}></div>
                  </div>
                  <div className="verification-badge">
                    {staff.isVerified ? '✅' : '⏳'}
                  </div>
                </div>
                
                <div className="staff-info">
                  <h3 className="staff-name">{staff.name}</h3>
                  <p className="staff-email">{staff.email}</p>
                  {staff.company && <p className="staff-company">🏢 {staff.company}</p>}
                  {(staff.city || staff.country) && (
                    <p className="staff-location">
                      📍 {staff.city}{staff.city && staff.country && ', '}{staff.country}
                    </p>
                  )}
                </div>
                
                <div className="card-badges">
                  <span className={`status-badge ${staff.isActive ? 'active' : 'inactive'}`}>
                    {staff.isActive ? '✅ Active' : '⏸️ Inactive'}
                  </span>
                  <span className="role-badge">👤 {staff.role || 'Staff'}</span>
                </div>
              </div>
              
              <div className="card-body">
                {staff.bio && (
                  <div className="bio-section">
                    <label>💭 Bio:</label>
                    <p className="bio-text">{staff.bio}</p>
                  </div>
                )}
                
                <div className="permissions-section">
                  <label>🔐 Permissions ({staff.permissions?.length || 0}):</label>
                  {staff.permissions && staff.permissions.length > 0 ? (
                    <div className="permissions-list">
                      {staff.permissions.map(permission => (
                        <span key={permission} className="permission-badge">
                          {permission}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="no-permissions">No permissions assigned</span>
                  )}
                </div>
                
                <div className="meta-info">
                  <div className="meta-grid">
                    <div className="meta-item">
                      <span className="meta-icon">📅</span>
                      <div>
                        <span className="meta-label">Joined:</span>
                        <span className="meta-value">{new Date(staff.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {staff.lastActiveAt && (
                      <div className="meta-item">
                        <span className="meta-icon">🕒</span>
                        <div>
                          <span className="meta-label">Last Active:</span>
                          <span className="meta-value">{new Date(staff.lastActiveAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="card-actions">
                <button 
                  onClick={() => openEditModal(staff)}
                  className="btn btn-secondary btn-sm"
                >
                  ✏️ Edit
                </button>
                <button 
                  onClick={() => toggleStaffStatus(staff)}
                  className={`btn btn-sm ${staff.isActive ? 'btn-warning' : 'btn-success'}`}
                >
                  {staff.isActive ? '⏸️ Deactivate' : '▶️ Activate'}
                </button>
                <button 
                  onClick={() => deleteStaff(staff)}
                  className="btn btn-danger btn-sm"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-section">
                <h2>
                  <span className="modal-icon">
                    {editingStaff ? '✏️' : '➕'}
                  </span>
                  {editingStaff ? 'Edit Staff Member' : 'Add New Staff Member'}
                </h2>
                <p className="modal-subtitle">
                  {editingStaff 
                    ? 'Update staff information and permissions' 
                    : 'Create a new team member account'
                  }
                </p>
              </div>
              <button onClick={resetForm} className="modal-close">×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-sections">
                {/* Personal Information */}
                <div className="form-section">
                  <h3 className="section-title">
                    <span className="section-icon">👤</span>
                    Personal Information
                  </h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        className="form-input"
                        placeholder="Enter full name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>
                        Email Address * 
                        {editingStaff && <span className="edit-note">(Can be changed)</span>}
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        className="form-input"
                        placeholder="Enter email address"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>
                        Password {editingStaff ? '(Leave blank to keep current)' : '*'}
                      </label>
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        required={!editingStaff}
                        minLength={8}
                        className="form-input"
                        placeholder={editingStaff ? "Enter new password (optional)" : "Enter password"}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Company</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        className="form-input"
                        placeholder="Company name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="form-input"
                        placeholder="City"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Country</label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        className="form-input"
                        placeholder="Country"
                      />
                    </div>
                  </div>
                  
                  <div className="form-group full-width">
                    <label>Bio / Description</label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={3}
                      className="form-textarea"
                      placeholder="Brief description about the staff member..."
                    />
                  </div>
                </div>

                {/* Permissions Section */}
                <div className="form-section">
                  <h3 className="section-title">
                    <span className="section-icon">🔐</span>
                    Permissions & Access
                  </h3>
                  <div className="permissions-grid">
                    {availablePermissions.map(permission => (
                      <label key={permission} className="permission-checkbox">
                        <input
                          type="checkbox"
                          checked={formData.permissions.includes(permission)}
                          onChange={() => togglePermission(permission)}
                        />
                        <span className="checkmark"></span>
                        <span className="permission-text">{permission}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Status Section */}
                {editingStaff && (
                  <div className="form-section">
                    <h3 className="section-title">
                      <span className="section-icon">⚙️</span>
                      Account Status
                    </h3>
                    <label className="status-checkbox">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) => handleInputChange('isActive', e.target.checked)}
                      />
                      <span className="checkmark"></span>
                      <span>Account Active Status</span>
                      <small>Unchecking this will deactivate the account</small>
                    </label>
                  </div>
                )}
              </div>
              
              <div className="modal-actions">
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  ❌ Cancel
                </button>
                <button type="submit" disabled={loading} className="btn btn-primary">
                  {loading ? (
                    <span className="loading-spinner"></span>
                  ) : (
                    <>
                      {editingStaff ? '💾 Update Staff' : '➕ Create Staff'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;
