// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { setNewFunnelDetails } from '../../../redux/uiSlice';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import "./funnel.css";

// // Icon components
// const SearchIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M11.7422 10.3438H11.0234L10.7656 10.0938C11.6641 9.03125 12.1875 7.66406 12.1875 6.125C12.1875 2.75 9.4375 0 6.09375 0C2.75 0 0 2.75 0 6.125C0 9.5 2.75 12.25 6.09375 12.25C7.63281 12.25 9.00781 11.7188 10.0703 10.7891L10.3203 11.0469V11.7656L14.8438 16L16 14.8438L11.7422 10.3438ZM6.09375 10.3438C3.78906 10.3438 1.90625 8.46094 1.90625 6.125C1.90625 3.78906 3.78906 1.90625 6.09375 1.90625C8.40625 1.90625 10.2812 3.78906 10.2812 6.125C10.2812 8.46094 8.40625 10.3438 6.09375 10.3438Z" fill="#888888"/>
//   </svg>
// );

// const VisitIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const EditIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 3C17.2626 2.73735 17.5744 2.52901 17.9176 2.38687C18.2608 2.24473 18.628 2.17157 19 2.17157C19.372 2.17157 19.7392 2.24473 20.0824 2.38687C20.4256 2.52901 20.7374 2.73735 21 3C21.2626 3.26265 21.471 3.57444 21.6131 3.9176C21.7553 4.26076 21.8284 4.62796 21.8284 5C21.8284 5.37204 21.7553 5.73924 21.6131 6.0824C21.471 6.42556 21.2626 6.73735 21 7L7.5 20.5L2 22L3.5 16.5L17 3Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DeleteIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.071 5 20.5304 5 20V6H19Z" stroke="#E53E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const CloseIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M18 6L6 18M6 6L18 18" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PlusIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M12 4V20M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const VisitorsIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PublishToggle = ({ isPublished, onToggle }) => {
//   return (
//     <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
//       <input type="checkbox" checked={isPublished} onChange={onToggle} />
//       <span className="toggle-slider"></span>
//     </label>
//   );
// };

// function FunnelManagementComponent() {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [confirmationOpen, setConfirmationOpen] = useState(false);
//   const [visitorsModalOpen, setVisitorsModalOpen] = useState(false);
//   const [selectedFunnel, setSelectedFunnel] = useState(null);
//   const [newFunnelName, setNewFunnelName] = useState('');
//   const [newFunnelDescription, setNewFunnelDescription] = useState('');
//   const [newTargetAudience, setNewTargetAudience] = useState('');
//   const [funnels, setFunnels] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [localMessage, setLocalMessage] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
// const [visitorData, setVisitorData] = useState({
//   overall: {
//     totalViews: 0,
//     uniqueVisitors: 0
//   },
//   loggedInOverall: {
//     totalViews: 0,
//     uniqueVisitors: 0
//   },
//   leadsCaptured: 0,
//   loggedInLeadsCaptured: 0,
//   funnelCompletionCount: 0,
//   loggedInFunnelCompletionCount: 0,
//   productsPurchased: 0,
//   loggedInProductsPurchased: 0,
//   appointmentsBooked: 0,
//   loggedInAppointmentsBooked: 0,
//   conversionRates: {
//     overallConversionToLead: 0,
//     loggedInConversionToLead: 0,
//     funnelCompletionRate: 0,
//     loggedInFunnelCompletionRate: 0
//   },
//   stageAnalytics: []
// });
//   const [analyticsLoading, setAnalyticsLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const coachID = useSelector(state => state.auth?.user?.id);
//   const token = useSelector(state => state.auth?.token);

//   useEffect(() => {
//     const fetchFunnels = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         if (!coachID || !token) {
//           throw new Error('Authentication data not found');
//         }

//         const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           }
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           console.error("Error response from backend:", errorData);
//           throw new Error(`Failed to fetch funnels: ${response.status}`);
//         }

//         const responseData = await response.json();
//         console.log("Backend se mila complete data:", responseData);

//         const { data, success } = responseData;

//         if (!success || !Array.isArray(data)) {
//           throw new Error('Invalid data format from API');
//         }

//         const transformedData = data.map(funnel => ({
//           id: funnel._id,
//           name: funnel.name,
//           description: funnel.description,
//           createdAt: funnel.createdAt,
//           isActive: funnel.isActive,
//           funnelUrl: funnel.funnelUrl,
//           stages: funnel.stages,
//           stageCount: funnel.stages?.length || 0,
//           coachId: funnel.coachId,
//           funnelType: determineFunnelType(funnel.stages),
//           isPublished: funnel.isActive
//         }));

//         setFunnels(transformedData);
//       } catch (err) {
//         console.error('Error fetching funnels:', err);
//         setError(err.message);
//         setFunnels([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFunnels();
//   }, [coachID, token]);

// const fetchVisitorData = async (funnelId) => {
//   try {
//     setAnalyticsLoading(true);
//     const response = await fetch(`https://api.funnelseye.com/api/funnels/${funnelId}/analytics`, {
//       method: 'GET',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`
//       }
//     });

//     if (!response.ok) {
//       throw new Error('Failed to fetch analytics data');
//     }

//     const responseData = await response.json();
//     console.log("📊 Analytics Data:", responseData);

//     if (responseData.success && responseData.data) {
//       setVisitorData({
//         overall: responseData.data.overall || { totalViews: 0, uniqueVisitors: 0 },
//         loggedInOverall: responseData.data.loggedInOverall || { totalViews: 0, uniqueVisitors: 0 },
//         leadsCaptured: responseData.data.leadsCaptured || 0,
//         loggedInLeadsCaptured: responseData.data.loggedInLeadsCaptured || 0,
//         funnelCompletionCount: responseData.data.funnelCompletionCount || 0,
//         loggedInFunnelCompletionCount: responseData.data.loggedInFunnelCompletionCount || 0,
//         productsPurchased: responseData.data.productsPurchased || 0,
//         loggedInProductsPurchased: responseData.data.loggedInProductsPurchased || 0,
//         appointmentsBooked: responseData.data.appointmentsBooked || 0,
//         loggedInAppointmentsBooked: responseData.data.loggedInAppointmentsBooked || 0,
//         conversionRates: {
//           overallConversionToLead: responseData.data.overallConversionToLead || 0,
//           loggedInConversionToLead: responseData.data.loggedInConversionToLead || 0,
//           funnelCompletionRate: responseData.data.funnelCompletionRate || 0,
//           loggedInFunnelCompletionRate: responseData.data.loggedInFunnelCompletionRate || 0
//         },
//         stageAnalytics: responseData.data.stageAnalytics || []
//       });
//     } else {
//       throw new Error('Invalid data format from analytics API');
//     }
//   } catch (err) {
//     console.error('Error fetching visitor data:', err);
//     setError('Failed to load visitor data');
//   } finally {
//     setAnalyticsLoading(false);
//   }
// };

//   const formatTime = (seconds) => {
//     if (!seconds) return '0:00';
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };

//   const determineFunnelType = (stages) => {
//     if (!stages || !stages.length) return 'vsl';

//     const types = {
//       webinar: stages.some(s => s.type.includes('webinar')),
//       vsl: stages.some(s => s.type.includes('vsl')),
//       quiz: stages.some(s => s.type.includes('quiz')),
//       survey: stages.some(s => s.type.includes('survey'))
//     };

//     return Object.keys(types).find(key => types[key]) || 'custom';
//   };

//   const getFunnelDisplayName = (funnelType) => {
//     const typeNames = {
//       webinar: 'Webinar Funnel',
//       vsl: 'VSL (Video Sales Letter)',
//       quiz: 'Quiz Funnel',
//       survey: 'Survey Funnel',
//       custom: 'Custom Funnel'
//     };
//     return typeNames[funnelType] || funnelType;
//   };

//   const handleOpenModal = () => {
//     setModalOpen(true);
//     setLocalMessage('');
//   };

//   const handleCloseModal = () => {
//     setModalOpen(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('');
//     setLocalMessage('');
//   };

//   const handleOpenConfirmation = (funnel) => {
//     setSelectedFunnel(funnel);
//     setConfirmationOpen(true);
//   };

//   const handleCloseConfirmation = () => {
//     setConfirmationOpen(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenVisitorsModal = async (funnel) => {
//     setSelectedFunnel(funnel);
//     await fetchVisitorData(funnel.id);
//     setVisitorsModalOpen(true);
//   };

//   const handleCloseVisitorsModal = () => {
//     setVisitorsModalOpen(false);
//     setSelectedFunnel(null);
//     setVisitorData({
//       dailyData: [],
//       summary: {
//         totalVisitors: 0,
//         conversionRate: 0,
//         averageTime: '0:00',
//         comparison: {
//           visitorsChange: 0,
//           conversionChange: 0,
//           timeChange: 0
//         }
//       }
//     });
//   };

//   const handleRowClick = (funnel) => {
//     navigate(`/dashboard/funnel_settings/${funnel.id}`, { state: { funnelUrl: funnel.funnelUrl } });
//   };

//   const handlePublishToggle = async (funnelId, currentStatus) => {
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = { ...fullFunnel, isActive: !currentStatus };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel status');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === funnelId ? { ...funnel, isPublished: !currentStatus, isActive: !currentStatus } : funnel
//       ));
//     } catch (err) {
//       console.error('Error updating funnel status:', err);
//       setError('Failed to update funnel status');
//     } finally {
//       handleCloseConfirmation();
//     }
//   };

//   const handleCreateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const uniqueSlug = `funnel-${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience,
//         isActive: true,
//         funnelUrl: uniqueSlug,
//         stages: [
//           {
//             pageId: `welcome-page-${Date.now()}`,
//             name: "Welcome Page",
//             type: "welcome-page",
//             selectedTemplateKey: "modern_lead_capture",
//             html: "<body><div class=\"container\"><h1>Welcome to " + newFunnelName + "</h1><p>This is your new funnel page.</p></div></body>",
//             css: ".container { padding: 20px; text-align: center; }",
//             js: "console.log('Welcome page loaded!');",
//             assets: [],
//             basicInfo: {
//               title: newFunnelName + " - Get Started",
//               description: newFunnelDescription || "Start your journey with us today",
//               favicon: null,
//               keywords: "coaching, funnel, lead generation",
//               socialTitle: "Join " + newFunnelName,
//               socialImage: null,
//               socialDescription: newFunnelDescription || "Discover what we have to offer"
//             },
//             order: 0,
//             isEnabled: true
//           }
//         ]
//       };

//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Failed to create funnel. Possible duplicate data.');
//       }

//       const { data: newFunnel } = await response.json();
//       console.log('New funnel created:', newFunnel);

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 1,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//       handleCloseModal();
//     } catch (err) {
//       console.error('Error creating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteFunnel = async (funnelId) => {
//     if (!window.confirm('Are you sure you want to delete this funnel? This action cannot be undone.')) {
//       return;
//     }

//     try {
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to delete funnel');
//       }

//       setFunnels(funnels.filter(f => f.id !== funnelId));
//     } catch (err) {
//       console.error('Error deleting funnel:', err);
//       setError('Failed to delete funnel. Please try again.');
//     }
//   };

//   const handleActionClick = (e, callback) => {
//     e.stopPropagation();
//     callback();
//   };

//   const filteredFunnels = funnels.filter(funnel =>
//     funnel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (funnel.description && funnel.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     funnel.funnelType.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <div className="page-background">
//         <div className="funnel-management-container">
//           <div className="loading-message">Loading funnels...</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-background">
//       <div className="funnel-management-container">
//         <div className="controls-header">
//           <div className="header-title-section">
//             <h1 className="main-title">Funnel Management</h1>
//             <p className="subtitle">Create, manage, and optimize your sales funnels</p>
//           </div>
//           {error && (
//             <div className="error-message">
//               {error}
//             </div>
//           )}
//           <div className="header-actions">
//             <div className="search-bar">
//               <input
//                 type="text"
//                 placeholder="Search Funnels..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <button className="search-button" aria-label="Search">
//                 <SearchIcon />
//               </button>
//             </div>
//             <button className="add-funnel-button" onClick={handleOpenModal}>
//               <PlusIcon /> Create Funnel
//             </button>
//           </div>
//         </div>

//         <div className="funnel-table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Description</th>
//                 <th>Created At</th>
//                 <th>Type</th>
//                 <th>Pages</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredFunnels.length > 0 ? (
//                 filteredFunnels.map((funnel) => (
//                   <tr key={funnel.id} onClick={() => handleRowClick(funnel)} className="table-row-clickable">
//                     <td>
//                       <div className="funnel-name-cell">
//                         <span className="funnel-name">{funnel.name}</span>
//                         {funnel.isPublished && <span className="active-badge">Active</span>}
//                       </div>
//                     </td>
//                     <td>{funnel.description || '-'}</td>
//                     <td>{new Date(funnel.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <span className={`funnel-tag ${funnel.funnelType}`}>
//                         {getFunnelDisplayName(funnel.funnelType)}
//                       </span>
//                     </td>
//                     <td>{funnel.stageCount}</td>
//                     <td>
//                       <PublishToggle
//                         isPublished={funnel.isPublished}
//                         onToggle={(e) => {
//                           e.stopPropagation();
//                           handleOpenConfirmation(funnel);
//                         }}
//                       />
//                     </td>
//                     <td className="actions-cell">
//                       <button
//                         className="icon-button"
//                         aria-label="View Visitors"
//                         onClick={(e) => handleActionClick(e, () => handleOpenVisitorsModal(funnel))}
//                       >
//                         <VisitorsIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleRowClick(funnel))}
//                       >
//                         <VisitIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Edit Funnel"
//                         onClick={(e) => handleActionClick(e, () =>
//                           navigate(`/dashboard/funnel_settings/${funnel.id}`, {
//                             state: { funnelUrl: funnel.funnelUrl }
//                           })
//                         )}
//                       >
//                         <EditIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Delete Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDeleteFunnel(funnel.id))}
//                       >
//                         <DeleteIcon />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="no-results">
//                     {searchTerm ? 'No matching funnels found' : 'No funnels available. Create your first funnel!'}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Create Funnel Modal */}
//       {modalOpen && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>Create New Funnel</h2>
//               <button className="close-modal-button" onClick={handleCloseModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {localMessage && <div className="local-message error-message">{localMessage}</div>}
//               <div className="form-group">
//                 <label htmlFor="funnelName">Funnel Name</label>
//                 <input
//                   id="funnelName"
//                   type="text"
//                   placeholder="Name Your Funnel"
//                   value={newFunnelName}
//                   onChange={(e) => setNewFunnelName(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && handleCreateFunnel()}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="funnelDescription">Description</label>
//                 <textarea
//                   id="funnelDescription"
//                   placeholder="Describe your funnel"
//                   value={newFunnelDescription}
//                   onChange={(e) => setNewFunnelDescription(e.target.value)}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="targetAudience">Target Audience</label>
//                 <select
//                   id="targetAudience"
//                   value={newTargetAudience}
//                   onChange={(e) => setNewTargetAudience(e.target.value)}
//                 >
//                   <option value="">Select audience</option>
//                   <option value="Entrepreneurs">Entrepreneurs</option>
//                   <option value="Students">Students</option>
//                   <option value="Coaches">Coaches</option>
//                   <option value="General">General</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseModal}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={handleCreateFunnel}
//                 disabled={loading}
//               >
//                 {loading ? 'Creating...' : 'Proceed'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Modal for Publish/Unpublish */}
//       {confirmationOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{selectedFunnel.isPublished ? 'Unpublish Funnel' : 'Publish Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseConfirmation} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               <p>
//                 {selectedFunnel.isPublished 
//                   ? 'Are you sure you want to unpublish this funnel? It will no longer be accessible to visitors.'
//                   : 'Publishing this funnel will make it live and accessible to visitors. Are you sure?'}
//               </p>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseConfirmation}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={() => handlePublishToggle(selectedFunnel.id, selectedFunnel.isPublished)}
//               >
//                 {selectedFunnel.isPublished ? 'Unpublish' : 'Publish'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

    
// {visitorsModalOpen && selectedFunnel && (
//   <div className="modal-overlay">
//     <div className="modal-content analytics-modal" style={{maxWidth:"78%",marginRight:"-12%"}}>
//       <div className="modal-header">
//         <div className="analytics-header">
//           <h2>{selectedFunnel.name} Analytics</h2>
//           <div className="time-period-selector">
//             <select>
//               <option>Last 7 days</option>
//               <option>Last 30 days</option>
//               <option>Last 90 days</option>
//               <option>This year</option>
//               <option>All time</option>
//             </select>
//           </div>
//         </div>
//         <button className="close-modal-button" onClick={handleCloseVisitorsModal} aria-label="Close modal">
//           <CloseIcon />
//         </button>
//       </div>
//       <div className="modal-body">
//         {analyticsLoading ? (
//           <div className="loading-analytics">
//             <div className="spinner"></div>
//             <p>Loading analytics data...</p>
//           </div>
//         ) : (
//           <>
//             <div className="analytics-kpi-cards">
//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Total Visitors</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.overall.uniqueVisitors.toLocaleString()}</p>
//                 <div className="kpi-comparison">
//                   <span>Total views: {visitorData.overall.totalViews.toLocaleString()}</span>
//                 </div>
//               </div>

//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Logged-in Visitors</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.loggedInOverall.uniqueVisitors.toLocaleString()}</p>
//                 <div className="kpi-comparison">
//                   <span>Total views: {visitorData.loggedInOverall.totalViews.toLocaleString()}</span>
//                 </div>
//               </div>

//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Leads Captured</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.leadsCaptured.toLocaleString()}</p>
//                 <div className="kpi-comparison">
//                   <span>Conversion: {visitorData.conversionRates.overallConversionToLead}%</span>
//                 </div>
//               </div>

//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Logged-in Leads</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.loggedInLeadsCaptured.toLocaleString()}</p>
//                 <div className="kpi-comparison">
//                   <span>Conversion: {visitorData.conversionRates.loggedInConversionToLead}%</span>
//                 </div>
//               </div>
//             </div>

//             <div className="analytics-kpi-cards">
//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Funnel Completions</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.funnelCompletionCount.toLocaleString()}</p>
//                 <div className="kpi-comparison">
//                   <span>Completion rate: {visitorData.conversionRates.funnelCompletionRate}%</span>
//                 </div>
//               </div>

//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Logged-in Completions</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.loggedInFunnelCompletionCount.toLocaleString()}</p>
//                 <div className="kpi-comparison">
//                   <span>Completion rate: {visitorData.conversionRates.loggedInFunnelCompletionRate}%</span>
//                 </div>
//               </div>

//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Products Purchased</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.productsPurchased.toLocaleString()}</p>
//               </div>

//               <div className="kpi-card">
//                 <div className="kpi-header">
//                   <h3>Logged-in Purchases</h3>
//                 </div>
//                 <p className="kpi-value">{visitorData.loggedInProductsPurchased.toLocaleString()}</p>
//               </div>
//             </div>

//             <div className="analytics-details">
//               <div className="details-header">
//                 <h3>Stage-wise Analytics</h3>
//               </div>
//               <div className="details-table-container">
//                 <table className="details-table">
//                   <thead>
//                     <tr>
//                       <th>Stage</th>
//                       <th>Views</th>
//                       <th>Unique Visitors</th>
//                       <th>Drop-off Rate</th>
//                       <th>Avg. Time</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {visitorData.stageAnalytics.length > 0 ? (
//                       visitorData.stageAnalytics.map((stage, index) => (
//                         <tr key={index}>
//                           <td>{stage.stageName || `Stage ${index + 1}`}</td>
//                           <td>{stage.views.toLocaleString()}</td>
//                           <td>{stage.uniqueVisitors.toLocaleString()}</td>
//                           <td>{stage.dropOffRate ? `${stage.dropOffRate}%` : 'N/A'}</td>
//                           <td>{stage.averageTime ? formatTime(stage.averageTime) : 'N/A'}</td>
//                         </tr>
//                       ))
//                     ) : (
//                       <tr>
//                         <td colSpan="5" style={{textAlign: 'center'}}>No stage analytics data available</td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   </div>
// )}
//     </div>
//   );
// }

// export default FunnelManagementComponent;
// new one
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { setNewFunnelDetails } from '../../../redux/uiSlice';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import "./funnel.css";

// // Icon components
// const SearchIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M11.7422 10.3438H11.0234L10.7656 10.0938C11.6641 9.03125 12.1875 7.66406 12.1875 6.125C12.1875 2.75 9.4375 0 6.09375 0C2.75 0 0 2.75 0 6.125C0 9.5 2.75 12.25 6.09375 12.25C7.63281 12.25 9.00781 11.7188 10.0703 10.7891L10.3203 11.0469V11.7656L14.8438 16L16 14.8438L11.7422 10.3438ZM6.09375 10.3438C3.78906 10.3438 1.90625 8.46094 1.90625 6.125C1.90625 3.78906 3.78906 1.90625 6.09375 1.90625C8.40625 1.90625 10.2812 3.78906 10.2812 6.125C10.2812 8.46094 8.40625 10.3438 6.09375 10.3438Z" fill="#888888"/>
//   </svg>
// );

// const VisitIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const EditIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 3C17.2626 2.73735 17.5744 2.52901 17.9176 2.38687C18.2608 2.24473 18.628 2.17157 19 2.17157C19.372 2.17157 19.7392 2.24473 20.0824 2.38687C20.4256 2.52901 20.7374 2.73735 21 3C21.2626 3.26265 21.471 3.57444 21.6131 3.9176C21.7553 4.26076 21.8284 4.62796 21.8284 5C21.8284 5.37204 21.7553 5.73924 21.6131 6.0824C21.471 6.42556 21.2626 6.73735 21 7L7.5 20.5L2 22L3.5 16.5L17 3Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DeleteIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.071 5 20.5304 5 20V6H19Z" stroke="#E53E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const CloseIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M18 6L6 18M6 6L18 18" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PlusIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M12 4V20M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const VisitorsIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DuplicateIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M8 16H6C4.89543 16 4 15.1046 4 14V6C4 4.89543 4.89543 4 6 4H14C15.1046 4 16 4.89543 16 6V8M10 20H18C19.1046 20 20 19.1046 20 18V10C20 8.89543 19.1046 8 18 8H10C8.89543 8 8 8.89543 8 10V18C8 19.1046 8.89543 20 10 20Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PublishToggle = ({ isPublished, onToggle }) => {
//   return (
//     <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
//       <input type="checkbox" checked={isPublished} onChange={onToggle} />
//       <span className="toggle-slider"></span>
//     </label>
//   );
// };

// function FunnelManagementComponent() {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [confirmationOpen, setConfirmationOpen] = useState(false);
//   const [visitorsModalOpen, setVisitorsModalOpen] = useState(false);
//   const [selectedFunnel, setSelectedFunnel] = useState(null);
//   const [newFunnelName, setNewFunnelName] = useState('');
//   const [newFunnelDescription, setNewFunnelDescription] = useState('');
//   const [newTargetAudience, setNewTargetAudience] = useState('');
//   const [funnels, setFunnels] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [localMessage, setLocalMessage] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [visitorData, setVisitorData] = useState({
//     overall: {
//       totalViews: 0,
//       uniqueVisitors: 0
//     },
//     loggedInOverall: {
//       totalViews: 0,
//       uniqueVisitors: 0
//     },
//     leadsCaptured: 0,
//     loggedInLeadsCaptured: 0,
//     funnelCompletionCount: 0,
//     loggedInFunnelCompletionCount: 0,
//     productsPurchased: 0,
//     loggedInProductsPurchased: 0,
//     appointmentsBooked: 0,
//     loggedInAppointmentsBooked: 0,
//     conversionRates: {
//       overallConversionToLead: 0,
//       loggedInConversionToLead: 0,
//       funnelCompletionRate: 0,
//       loggedInFunnelCompletionRate: 0
//     },
//     stageAnalytics: []
//   });
//   const [analyticsLoading, setAnalyticsLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const coachID = useSelector(state => state.auth?.user?.id);
//   const token = useSelector(state => state.auth?.token);

//   useEffect(() => {
//     const fetchFunnels = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         if (!coachID || !token) {
//           throw new Error('Authentication data not found');
//         }

//         const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           }
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           console.error("Error response from backend:", errorData);
//           throw new Error(`Failed to fetch funnels: ${response.status}`);
//         }

//         const responseData = await response.json();
//         console.log("Backend se mila complete data:", responseData);

//         const { data, success } = responseData;

//         if (!success || !Array.isArray(data)) {
//           throw new Error('Invalid data format from API');
//         }

//         const transformedData = data.map(funnel => ({
//           id: funnel._id,
//           name: funnel.name,
//           description: funnel.description,
//           targetAudience: funnel.targetAudience || '',
//           createdAt: funnel.createdAt,
//           isActive: funnel.isActive,
//           funnelUrl: funnel.funnelUrl,
//           stages: funnel.stages,
//           stageCount: funnel.stages?.length || 0,
//           coachId: funnel.coachId,
//           funnelType: determineFunnelType(funnel.stages),
//           isPublished: funnel.isActive
//         }));

//         setFunnels(transformedData);
//       } catch (err) {
//         console.error('Error fetching funnels:', err);
//         setError(err.message);
//         setFunnels([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFunnels();
//   }, [coachID, token]);

//   const fetchVisitorData = async (funnelId) => {
//     try {
//       setAnalyticsLoading(true);
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/${funnelId}/analytics`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch analytics data');
//       }

//       const responseData = await response.json();
//       console.log("📊 Analytics Data:", responseData);

//       if (responseData.success && responseData.data) {
//         setVisitorData({
//           overall: responseData.data.overall || { totalViews: 0, uniqueVisitors: 0 },
//           loggedInOverall: responseData.data.loggedInOverall || { totalViews: 0, uniqueVisitors: 0 },
//           leadsCaptured: responseData.data.leadsCaptured || 0,
//           loggedInLeadsCaptured: responseData.data.loggedInLeadsCaptured || 0,
//           funnelCompletionCount: responseData.data.funnelCompletionCount || 0,
//           loggedInFunnelCompletionCount: responseData.data.loggedInFunnelCompletionCount || 0,
//           productsPurchased: responseData.data.productsPurchased || 0,
//           loggedInProductsPurchased: responseData.data.loggedInProductsPurchased || 0,
//           appointmentsBooked: responseData.data.appointmentsBooked || 0,
//           loggedInAppointmentsBooked: responseData.data.loggedInAppointmentsBooked || 0,
//           conversionRates: {
//             overallConversionToLead: responseData.data.overallConversionToLead || 0,
//             loggedInConversionToLead: responseData.data.loggedInConversionToLead || 0,
//             funnelCompletionRate: responseData.data.funnelCompletionRate || 0,
//             loggedInFunnelCompletionRate: responseData.data.loggedInFunnelCompletionRate || 0
//           },
//           stageAnalytics: responseData.data.stageAnalytics || []
//         });
//       } else {
//         throw new Error('Invalid data format from analytics API');
//       }
//     } catch (err) {
//       console.error('Error fetching visitor data:', err);
//       setError('Failed to load visitor data');
//     } finally {
//       setAnalyticsLoading(false);
//     }
//   };

//   const formatTime = (seconds) => {
//     if (!seconds) return '0:00';
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };

//   const determineFunnelType = (stages) => {
//     if (!stages || !stages.length) return 'vsl';

//     const types = {
//       webinar: stages.some(s => s.type.includes('webinar')),
//       vsl: stages.some(s => s.type.includes('vsl')),
//       quiz: stages.some(s => s.type.includes('quiz')),
//       survey: stages.some(s => s.type.includes('survey'))
//     };

//     return Object.keys(types).find(key => types[key]) || 'custom';
//   };

//   const getFunnelDisplayName = (funnelType) => {
//     const typeNames = {
//       webinar: 'Webinar Funnel',
//       vsl: 'VSL (Video Sales Letter)',
//       quiz: 'Quiz Funnel',
//       survey: 'Survey Funnel',
//       custom: 'Custom Funnel'
//     };
//     return typeNames[funnelType] || funnelType;
//   };

//   const handleOpenModal = () => {
//     setModalOpen(true);
//     setIsEditMode(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('');
//     setLocalMessage('');
//   };

//   const handleOpenEditModal = (funnel) => {
//     setSelectedFunnel(funnel);
//     setNewFunnelName(funnel.name);
//     setNewFunnelDescription(funnel.description);
//     setNewTargetAudience(funnel.targetAudience || '');
//     setIsEditMode(true);
//     setModalOpen(true);
//     setLocalMessage('');
//   };

//   const handleCloseModal = () => {
//     setModalOpen(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('');
//     setLocalMessage('');
//     setIsEditMode(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenConfirmation = (funnel) => {
//     setSelectedFunnel(funnel);
//     setConfirmationOpen(true);
//   };

//   const handleCloseConfirmation = () => {
//     setConfirmationOpen(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenVisitorsModal = async (funnel) => {
//     setSelectedFunnel(funnel);
//     await fetchVisitorData(funnel.id);
//     setVisitorsModalOpen(true);
//   };

//   const handleCloseVisitorsModal = () => {
//     setVisitorsModalOpen(false);
//     setSelectedFunnel(null);
//     setVisitorData({
//       dailyData: [],
//       summary: {
//         totalVisitors: 0,
//         conversionRate: 0,
//         averageTime: '0:00',
//         comparison: {
//           visitorsChange: 0,
//           conversionChange: 0,
//           timeChange: 0
//         }
//       }
//     });
//   };

//   const handleRowClick = (funnel) => {
//     navigate(`/dashboard/funnel_settings/${funnel.id}`, { state: { funnelUrl: funnel.funnelUrl } });
//   };

//   const handlePublishToggle = async (funnelId, currentStatus) => {
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = { ...fullFunnel, isActive: !currentStatus };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel status');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === funnelId ? { ...funnel, isPublished: !currentStatus, isActive: !currentStatus } : funnel
//       ));
//     } catch (err) {
//       console.error('Error updating funnel status:', err);
//       setError('Failed to update funnel status');
//     } finally {
//       handleCloseConfirmation();
//     }
//   };

//   const handleCreateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const uniqueSlug = `funnel-${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience,
//         isActive: true,
//         funnelUrl: uniqueSlug,
//         stages: [
//           {
//             pageId: `welcome-page-${Date.now()}`,
//             name: "Welcome Page",
//             type: "welcome-page",
//             selectedTemplateKey: "modern_lead_capture",
//             html: "<body><div class=\"container\"><h1>Welcome to " + newFunnelName + "</h1><p>This is your new funnel page.</p></div></body>",
//             css: ".container { padding: 20px; text-align: center; }",
//             js: "console.log('Welcome page loaded!');",
//             assets: [],
//             basicInfo: {
//               title: newFunnelName + " - Get Started",
//               description: newFunnelDescription || "Start your journey with us today",
//               favicon: null,
//               keywords: "coaching, funnel, lead generation",
//               socialTitle: "Join " + newFunnelName,
//               socialImage: null,
//               socialDescription: newFunnelDescription || "Discover what we have to offer"
//             },
//             order: 0,
//             isEnabled: true
//           }
//         ]
//       };

//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Failed to create funnel. Possible duplicate data.');
//       }

//       const { data: newFunnel } = await response.json();
//       console.log('New funnel created:', newFunnel);

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         targetAudience: newFunnel.targetAudience,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 1,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//       handleCloseModal();
//     } catch (err) {
//       console.error('Error creating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     if (!selectedFunnel) {
//       setLocalMessage('No funnel selected for update.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details for update');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = {
//         ...fullFunnel,
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience
//       };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === selectedFunnel.id ? {
//           ...funnel,
//           name: newFunnelName,
//           description: newFunnelDescription,
//           targetAudience: newTargetAudience
//         } : funnel
//       ));

//       handleCloseModal();
//     } catch (err) {
//       console.error('Error updating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDuplicateFunnel = async (funnelId) => {
//     try {
//       setLoading(true);
      
//       // First fetch the funnel to duplicate
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch funnel to duplicate');
//       }

//       const { data: originalFunnel } = await response.json();

//       // Create a copy with a new name and URL
//       const newFunnelName = `Copy of ${originalFunnel.name}`;
//       const uniqueSlug = `funnel-${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         ...originalFunnel,
//         name: newFunnelName,
//         funnelUrl: uniqueSlug,
//         isActive: false,
//         _id: undefined // Let the server generate a new ID
//       };

//       // Create the new funnel
//       const createResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!createResponse.ok) {
//         throw new Error('Failed to create duplicate funnel');
//       }

//       const { data: newFunnel } = await createResponse.json();

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         targetAudience: newFunnel.targetAudience,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 0,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       // Navigate to the new funnel
//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//     } catch (err) {
//       console.error('Error duplicating funnel:', err);
//       setError('Failed to duplicate funnel. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteFunnel = async (funnelId) => {
//     if (!window.confirm('Are you sure you want to delete this funnel? This action cannot be undone.')) {
//       return;
//     }

//     try {
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to delete funnel');
//       }

//       setFunnels(funnels.filter(f => f.id !== funnelId));
//     } catch (err) {
//       console.error('Error deleting funnel:', err);
//       setError('Failed to delete funnel. Please try again.');
//     }
//   };

//   const handleActionClick = (e, callback) => {
//     e.stopPropagation();
//     callback();
//   };

//   const filteredFunnels = funnels.filter(funnel =>
//     funnel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (funnel.description && funnel.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     funnel.funnelType.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <div className="page-background">
//         <div className="funnel-management-container">
//           <div className="loading-message">Loading funnels...</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-background">
//       <div className="funnel-management-container">
//         <div className="controls-header">
//           <div className="header-title-section">
//             <h1 className="main-title">Funnel Management</h1>
//             <p className="subtitle">Create, manage, and optimize your sales funnels</p>
//           </div>
//           {error && (
//             <div className="error-message">
//               {error}
//             </div>
//           )}
//           <div className="header-actions">
//             <div className="search-bar">
//               <input
//                 type="text"
//                 placeholder="Search Funnels..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <button className="search-button" aria-label="Search">
//                 <SearchIcon />
//               </button>
//             </div>
//             <button className="add-funnel-button" onClick={handleOpenModal}>
//               <PlusIcon /> Create Funnel
//             </button>
//           </div>
//         </div>

//         <div className="funnel-table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Description</th>
//                 <th>Created At</th>
//                 <th>Type</th>
//                 <th>Pages</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredFunnels.length > 0 ? (
//                 filteredFunnels.map((funnel) => (
//                   <tr key={funnel.id} onClick={() => handleRowClick(funnel)} className="table-row-clickable">
//                     <td>
//                       <div className="funnel-name-cell">
//                         <span className="funnel-name">{funnel.name}</span>
//                         {funnel.isPublished && <span className="active-badge">Active</span>}
//                       </div>
//                     </td>
//                     <td>{funnel.description || '-'}</td>
//                     <td>{new Date(funnel.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <span className={`funnel-tag ${funnel.funnelType}`}>
//                         {getFunnelDisplayName(funnel.funnelType)}
//                       </span>
//                     </td>
//                     <td>{funnel.stageCount}</td>
//                     <td>
//                       <PublishToggle
//                         isPublished={funnel.isPublished}
//                         onToggle={(e) => {
//                           e.stopPropagation();
//                           handleOpenConfirmation(funnel);
//                         }}
//                       />
//                     </td>
//                     <td className="actions-cell">
//                       <button
//                         className="icon-button"
//                         aria-label="Duplicate Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDuplicateFunnel(funnel.id))}
//                       >
//                         <DuplicateIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Visitors"
//                         onClick={(e) => handleActionClick(e, () => handleOpenVisitorsModal(funnel))}
//                       >
//                         <VisitorsIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleRowClick(funnel))}
//                       >
//                         <VisitIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Edit Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleOpenEditModal(funnel))}
//                       >
//                         <EditIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Delete Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDeleteFunnel(funnel.id))}
//                       >
//                         <DeleteIcon />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="no-results">
//                     {searchTerm ? 'No matching funnels found' : 'No funnels available. Create your first funnel!'}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Create/Edit Funnel Modal */}
//       {modalOpen && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{isEditMode ? 'Edit Funnel' : 'Create New Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {localMessage && <div className="local-message error-message">{localMessage}</div>}
//               <div className="form-group">
//                 <label htmlFor="funnelName">Funnel Name</label>
//                 <input
//                   id="funnelName"
//                   type="text"
//                   placeholder="Name Your Funnel"
//                   value={newFunnelName}
//                   onChange={(e) => setNewFunnelName(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (isEditMode ? handleUpdateFunnel() : handleCreateFunnel())}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="funnelDescription">Description</label>
//                 <textarea
//                   id="funnelDescription"
//                   placeholder="Describe your funnel"
//                   value={newFunnelDescription}
//                   onChange={(e) => setNewFunnelDescription(e.target.value)}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="targetAudience">Target Audience</label>
//                 <select
//                   id="targetAudience"
//                   value={newTargetAudience}
//                   onChange={(e) => setNewTargetAudience(e.target.value)}
//                 >
//                   <option value="">Select audience</option>
//                   <option value="customer">customer</option>
//                   <option value="couch">couch</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseModal}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={isEditMode ? handleUpdateFunnel : handleCreateFunnel}
//                 disabled={loading}
//               >
//                 {loading ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update' : 'Proceed')}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Modal for Publish/Unpublish */}
//       {confirmationOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{selectedFunnel.isPublished ? 'Unpublish Funnel' : 'Publish Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseConfirmation} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               <p>
//                 {selectedFunnel.isPublished 
//                   ? 'Are you sure you want to unpublish this funnel? It will no longer be accessible to visitors.'
//                   : 'Publishing this funnel will make it live and accessible to visitors. Are you sure?'}
//               </p>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseConfirmation}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={() => handlePublishToggle(selectedFunnel.id, selectedFunnel.isPublished)}
//               >
//                 {selectedFunnel.isPublished ? 'Unpublish' : 'Publish'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Visitors Analytics Modal */}
//       {visitorsModalOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content analytics-modal" style={{maxWidth:"78%",marginRight:"-12%"}}>
//             <div className="modal-header">
//               <div className="analytics-header">
//                 <h2>{selectedFunnel.name} Analytics</h2>
//                 <div className="time-period-selector">
//                   <select>
//                     <option>Last 7 days</option>
//                     <option>Last 30 days</option>
//                     <option>Last 90 days</option>
//                     <option>This year</option>
//                     <option>All time</option>
//                   </select>
//                 </div>
//               </div>
//               <button className="close-modal-button" onClick={handleCloseVisitorsModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {analyticsLoading ? (
//                 <div className="loading-analytics">
//                   <div className="spinner"></div>
//                   <p>Loading analytics data...</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="analytics-kpi-cards">
//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Total Visitors</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.overall.uniqueVisitors.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Total views: {visitorData.overall.totalViews.toLocaleString()}</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Visitors</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInOverall.uniqueVisitors.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Total views: {visitorData.loggedInOverall.totalViews.toLocaleString()}</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Leads Captured</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.leadsCaptured.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Conversion: {visitorData.conversionRates.overallConversionToLead}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Leads</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInLeadsCaptured.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Conversion: {visitorData.conversionRates.loggedInConversionToLead}%</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="analytics-kpi-cards">
//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Funnel Completions</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.funnelCompletionCount.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Completion rate: {visitorData.conversionRates.funnelCompletionRate}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Completions</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInFunnelCompletionCount.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Completion rate: {visitorData.conversionRates.loggedInFunnelCompletionRate}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Products Purchased</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.productsPurchased.toLocaleString()}</p>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Purchases</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInProductsPurchased.toLocaleString()}</p>
//                     </div>
//                   </div>

//                   <div className="analytics-details">
//                     <div className="details-header">
//                       <h3>Stage-wise Analytics</h3>
//                     </div>
//                     <div className="details-table-container">
//                       <table className="details-table">
//                         <thead>
//                           <tr>
//                             <th>Stage</th>
//                             <th>Views</th>
//                             <th>Unique Visitors</th>
//                             <th>Drop-off Rate</th>
//                             <th>Avg. Time</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {visitorData.stageAnalytics.length > 0 ? (
//                             visitorData.stageAnalytics.map((stage, index) => (
//                               <tr key={index}>
//                                 <td>{stage.stageName || `Stage ${index + 1}`}</td>
//                                 <td>{stage.views.toLocaleString()}</td>
//                                 <td>{stage.uniqueVisitors.toLocaleString()}</td>
//                                 <td>{stage.dropOffRate ? `${stage.dropOffRate}%` : 'N/A'}</td>
//                                 <td>{stage.averageTime ? formatTime(stage.averageTime) : 'N/A'}</td>
//                               </tr>
//                             ))
//                           ) : (
//                             <tr>
//                               <td colSpan="5" style={{textAlign: 'center'}}>No stage analytics data available</td>
//                             </tr>
//                           )}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default FunnelManagementComponent;

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { setNewFunnelDetails } from '../../../redux/uiSlice';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import "./funnel.css";

// // Icon components
// const SearchIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M11.7422 10.3438H11.0234L10.7656 10.0938C11.6641 9.03125 12.1875 7.66406 12.1875 6.125C12.1875 2.75 9.4375 0 6.09375 0C2.75 0 0 2.75 0 6.125C0 9.5 2.75 12.25 6.09375 12.25C7.63281 12.25 9.00781 11.7188 10.0703 10.7891L10.3203 11.0469V11.7656L14.8438 16L16 14.8438L11.7422 10.3438ZM6.09375 10.3438C3.78906 10.3438 1.90625 8.46094 1.90625 6.125C1.90625 3.78906 3.78906 1.90625 6.09375 1.90625C8.40625 1.90625 10.2812 3.78906 10.2812 6.125C10.2812 8.46094 8.40625 10.3438 6.09375 10.3438Z" fill="#888888"/>
//   </svg>
// );

// const VisitIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const EditIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 3C17.2626 2.73735 17.5744 2.52901 17.9176 2.38687C18.2608 2.24473 18.628 2.17157 19 2.17157C19.372 2.17157 19.7392 2.24473 20.0824 2.38687C20.4256 2.52901 20.7374 2.73735 21 3C21.2626 3.26265 21.471 3.57444 21.6131 3.9176C21.7553 4.26076 21.8284 4.62796 21.8284 5C21.8284 5.37204 21.7553 5.73924 21.6131 6.0824C21.471 6.42556 21.2626 6.73735 21 7L7.5 20.5L2 22L3.5 16.5L17 3Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DeleteIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.071 5 20.5304 5 20V6H19Z" stroke="#E53E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const CloseIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M18 6L6 18M6 6L18 18" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PlusIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M12 4V20M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const VisitorsIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DuplicateIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M8 16H6C4.89543 16 4 15.1046 4 14V6C4 4.89543 4.89543 4 6 4H14C15.1046 4 16 4.89543 16 6V8M10 20H18C19.1046 20 20 19.1046 20 18V10C20 8.89543 19.1046 8 18 8H10C8.89543 8 8 8.89543 8 10V18C8 19.1046 8.89543 20 10 20Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PublishToggle = ({ isPublished, onToggle }) => {
//   return (
//     <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
//       <input type="checkbox" checked={isPublished} onChange={onToggle} />
//       <span className="toggle-slider"></span>
//     </label>
//   );
// };

// function FunnelManagementComponent() {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [confirmationOpen, setConfirmationOpen] = useState(false);
//   const [visitorsModalOpen, setVisitorsModalOpen] = useState(false);
//   const [selectedFunnel, setSelectedFunnel] = useState(null);
//   const [newFunnelName, setNewFunnelName] = useState('');
//   const [newFunnelDescription, setNewFunnelDescription] = useState('');
//   const [newTargetAudience, setNewTargetAudience] = useState('customer'); // Default to 'customer'
//   const [funnels, setFunnels] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [localMessage, setLocalMessage] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [visitorData, setVisitorData] = useState({
//     overall: {
//       totalViews: 0,
//       uniqueVisitors: 0
//     },
//     loggedInOverall: {
//       totalViews: 0,
//       uniqueVisitors: 0
//     },
//     leadsCaptured: 0,
//     loggedInLeadsCaptured: 0,
//     funnelCompletionCount: 0,
//     loggedInFunnelCompletionCount: 0,
//     productsPurchased: 0,
//     loggedInProductsPurchased: 0,
//     appointmentsBooked: 0,
//     loggedInAppointmentsBooked: 0,
//     conversionRates: {
//       overallConversionToLead: 0,
//       loggedInConversionToLead: 0,
//       funnelCompletionRate: 0,
//       loggedInFunnelCompletionRate: 0
//     },
//     stageAnalytics: []
//   });
//   const [analyticsLoading, setAnalyticsLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const coachID = useSelector(state => state.auth?.user?.id);
//   const token = useSelector(state => state.auth?.token);

//   useEffect(() => {
//     const fetchFunnels = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         if (!coachID || !token) {
//           throw new Error('Authentication data not found');
//         }

//         const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           }
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           console.error("Error response from backend:", errorData);
//           throw new Error(`Failed to fetch funnels: ${response.status}`);
//         }

//         const responseData = await response.json();
//         console.log("Backend se mila complete data:", responseData);

//         const { data, success } = responseData;

//         if (!success || !Array.isArray(data)) {
//           throw new Error('Invalid data format from API');
//         }

//         const transformedData = data.map(funnel => ({
//           id: funnel._id,
//           name: funnel.name,
//           description: funnel.description,
//           targetAudience: funnel.targetAudience || 'customer', // Default to 'customer' if not set
//           createdAt: funnel.createdAt,
//           isActive: funnel.isActive,
//           funnelUrl: funnel.funnelUrl,
//           stages: funnel.stages,
//           stageCount: funnel.stages?.length || 0,
//           coachId: funnel.coachId,
//           funnelType: determineFunnelType(funnel.stages),
//           isPublished: funnel.isActive
//         }));

//         setFunnels(transformedData);
//       } catch (err) {
//         console.error('Error fetching funnels:', err);
//         setError(err.message);
//         setFunnels([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFunnels();
//   }, [coachID, token]);

//   const fetchVisitorData = async (funnelId) => {
//     try {
//       setAnalyticsLoading(true);
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/${funnelId}/analytics`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch analytics data');
//       }

//       const responseData = await response.json();
//       console.log("📊 Analytics Data:", responseData);

//       if (responseData.success && responseData.data) {
//         setVisitorData({
//           overall: responseData.data.overall || { totalViews: 0, uniqueVisitors: 0 },
//           loggedInOverall: responseData.data.loggedInOverall || { totalViews: 0, uniqueVisitors: 0 },
//           leadsCaptured: responseData.data.leadsCaptured || 0,
//           loggedInLeadsCaptured: responseData.data.loggedInLeadsCaptured || 0,
//           funnelCompletionCount: responseData.data.funnelCompletionCount || 0,
//           loggedInFunnelCompletionCount: responseData.data.loggedInFunnelCompletionCount || 0,
//           productsPurchased: responseData.data.productsPurchased || 0,
//           loggedInProductsPurchased: responseData.data.loggedInProductsPurchased || 0,
//           appointmentsBooked: responseData.data.appointmentsBooked || 0,
//           loggedInAppointmentsBooked: responseData.data.loggedInAppointmentsBooked || 0,
//           conversionRates: {
//             overallConversionToLead: responseData.data.overallConversionToLead || 0,
//             loggedInConversionToLead: responseData.data.loggedInConversionToLead || 0,
//             funnelCompletionRate: responseData.data.funnelCompletionRate || 0,
//             loggedInFunnelCompletionRate: responseData.data.loggedInFunnelCompletionRate || 0
//           },
//           stageAnalytics: responseData.data.stageAnalytics || []
//         });
//       } else {
//         throw new Error('Invalid data format from analytics API');
//       }
//     } catch (err) {
//       console.error('Error fetching visitor data:', err);
//       setError('Failed to load visitor data');
//     } finally {
//       setAnalyticsLoading(false);
//     }
//   };

//   const formatTime = (seconds) => {
//     if (!seconds) return '0:00';
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };

//   const determineFunnelType = (stages) => {
//     if (!stages || !stages.length) return 'vsl';

//     const types = {
//       webinar: stages.some(s => s.type.includes('webinar')),
//       vsl: stages.some(s => s.type.includes('vsl')),
//       quiz: stages.some(s => s.type.includes('quiz')),
//       survey: stages.some(s => s.type.includes('survey'))
//     };

//     return Object.keys(types).find(key => types[key]) || 'custom';
//   };

//   const getFunnelDisplayName = (funnelType) => {
//     const typeNames = {
//       webinar: 'Webinar Funnel',
//       vsl: 'VSL (Video Sales Letter)',
//       quiz: 'Quiz Funnel',
//       survey: 'Survey Funnel',
//       custom: 'Custom Funnel'
//     };
//     return typeNames[funnelType] || funnelType;
//   };

//   const handleOpenModal = () => {
//     setModalOpen(true);
//     setIsEditMode(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('customer'); // Reset to default
//     setLocalMessage('');
//   };

//   const handleOpenEditModal = (funnel) => {
//     setSelectedFunnel(funnel);
//     setNewFunnelName(funnel.name);
//     setNewFunnelDescription(funnel.description);
//     setNewTargetAudience(funnel.targetAudience || 'customer'); // Default to 'customer' if not set
//     setIsEditMode(true);
//     setModalOpen(true);
//     setLocalMessage('');
//   };

//   const handleCloseModal = () => {
//     setModalOpen(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('customer'); // Reset to default
//     setLocalMessage('');
//     setIsEditMode(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenConfirmation = (funnel) => {
//     setSelectedFunnel(funnel);
//     setConfirmationOpen(true);
//   };

//   const handleCloseConfirmation = () => {
//     setConfirmationOpen(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenVisitorsModal = async (funnel) => {
//     setSelectedFunnel(funnel);
//     await fetchVisitorData(funnel.id);
//     setVisitorsModalOpen(true);
//   };

//   const handleCloseVisitorsModal = () => {
//     setVisitorsModalOpen(false);
//     setSelectedFunnel(null);
//     setVisitorData({
//       dailyData: [],
//       summary: {
//         totalVisitors: 0,
//         conversionRate: 0,
//         averageTime: '0:00',
//         comparison: {
//           visitorsChange: 0,
//           conversionChange: 0,
//           timeChange: 0
//         }
//       }
//     });
//   };

//   const handleRowClick = (funnel) => {
//     navigate(`/dashboard/funnel_settings/${funnel.id}`, { state: { funnelUrl: funnel.funnelUrl } });
//   };

//   const handlePublishToggle = async (funnelId, currentStatus) => {
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = { ...fullFunnel, isActive: !currentStatus };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel status');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === funnelId ? { ...funnel, isPublished: !currentStatus, isActive: !currentStatus } : funnel
//       ));
//     } catch (err) {
//       console.error('Error updating funnel status:', err);
//       setError('Failed to update funnel status');
//     } finally {
//       handleCloseConfirmation();
//     }
//   };

//   const handleCreateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     if (!newTargetAudience) {
//       setLocalMessage('Please select a target audience.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const uniqueSlug = `${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience, // Now properly set
//         isActive: true,
//         funnelUrl: coachID+uniqueSlug,
//         stages: [
//           {
//             pageId: `welcome-page-${Date.now()}`,
//             name: "Welcome Page",
//             type: "welcome-page",
//             selectedTemplateKey: "modern_lead_capture",
//             html: "<body><div class=\"container\"><h1>Welcome to " + newFunnelName + "</h1><p>This is your new funnel page.</p></div></body>",
//             css: ".container { padding: 20px; text-align: center; }",
//             js: "console.log('Welcome page loaded!');",
//             assets: [],
//             basicInfo: {
//               title: newFunnelName + " - Get Started",
//               description: newFunnelDescription || "Start your journey with us today",
//               favicon: null,
//               keywords: "coaching, funnel, lead generation",
//               socialTitle: "Join " + newFunnelName,
//               socialImage: null,
//               socialDescription: newFunnelDescription || "Discover what we have to offer"
//             },
//             order: 0,
//             isEnabled: true
//           }
//         ]
//       };

//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Failed to create funnel. Possible duplicate data.');
//       }

//       const { data: newFunnel } = await response.json();
//       console.log('New funnel created:',response, newFunnel);

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         targetAudience: newFunnel.targetAudience,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 1,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//       handleCloseModal();
//     } catch (err) {
//       console.error('Error creating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     if (!newTargetAudience) {
//       setLocalMessage('Please select a target audience.');
//       return;
//     }

//     if (!selectedFunnel) {
//       setLocalMessage('No funnel selected for update.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details for update');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = {
//         ...fullFunnel,
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience // Fixed typo in property name
//       };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === selectedFunnel.id ? {
//           ...funnel,
//           name: newFunnelName,
//           description: newFunnelDescription,
//           targetAudience: newTargetAudience
//         } : funnel
//       ));

//       handleCloseModal();
//     } catch (err) {
//       console.error('Error updating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDuplicateFunnel = async (funnelId) => {
//     try {
//       setLoading(true);
      
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch funnel to duplicate');
//       }

//       const { data: originalFunnel } = await response.json();

//       const newFunnelName = `${coachID}-cp-${originalFunnel.name}`;
//       const uniqueSlug = `${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         ...originalFunnel,
//         name: newFunnelName,
//         funnelUrl: uniqueSlug,
//         isActive: false,
//         _id: undefined
//       };

//       const createResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!createResponse.ok) {
//         throw new Error('Failed to create duplicate funnel');
//       }

//       const { data: newFunnel } = await createResponse.json();

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         targetAudience: newFunnel.targetAudience,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 0,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//     } catch (err) {
//       console.error('Error duplicating funnel:', err);
//       setError('Failed to duplicate funnel. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteFunnel = async (funnelId) => {
//     if (!window.confirm('Are you sure you want to delete this funnel? This action cannot be undone.')) {
//       return;
//     }

//     try {
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to delete funnel');
//       }

//       setFunnels(funnels.filter(f => f.id !== funnelId));
//     } catch (err) {
//       console.error('Error deleting funnel:', err);
//       setError('Failed to delete funnel. Please try again.');
//     }
//   };

//   const handleActionClick = (e, callback) => {
//     e.stopPropagation();
//     callback();
//   };

//   const filteredFunnels = funnels.filter(funnel =>
//     funnel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (funnel.description && funnel.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     funnel.funnelType.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <div className="page-background">
//         <div className="funnel-management-container">
//           <div className="loading-message">Loading funnels...</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-background">
//       <div className="funnel-management-container">
//         <div className="controls-header">
//           <div className="header-title-section">
//             <h1 className="main-title">Funnel Management</h1>
//             <p className="subtitle">Create, manage, and optimize your sales funnels</p>
//           </div>
//           {error && (
//             <div className="error-message">
//               {error}
//             </div>
//           )}
//           <div className="header-actions">
//             <div className="search-bar">
//               <input
//                 type="text"
//                 placeholder="Search Funnels..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <button className="search-button" aria-label="Search">
//                 <SearchIcon />
//               </button>
//             </div>
//             <button className="add-funnel-button" onClick={handleOpenModal}>
//               <PlusIcon /> Create Funnel
//             </button>
//           </div>
//         </div>

//         <div className="funnel-table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Description</th>
//                 <th>Created At</th>
//                 <th>Type</th>
//                 <th>Pages</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredFunnels.length > 0 ? (
//                 filteredFunnels.map((funnel) => (
//                   <tr key={funnel.id} onClick={() => handleRowClick(funnel)} className="table-row-clickable">
//                     <td>
//                       <div className="funnel-name-cell">
//                         <span className="funnel-name">{funnel.name}</span>
//                         {funnel.isPublished && <span className="active-badge">Active</span>}
//                       </div>
//                     </td>
//                     <td>{funnel.description || '-'}</td>
//                     <td>{new Date(funnel.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <span className={`funnel-tag ${funnel.funnelType}`}>
//                         {getFunnelDisplayName(funnel.funnelType)}
//                       </span>
//                     </td>
//                     <td>{funnel.stageCount}</td>
//                     <td>
//                       <PublishToggle
//                         isPublished={funnel.isPublished}
//                         onToggle={(e) => {
//                           e.stopPropagation();
//                           handleOpenConfirmation(funnel);
//                         }}
//                       />
//                     </td>
//                     <td className="actions-cell">
//                       <button
//                         className="icon-button"
//                         aria-label="Duplicate Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDuplicateFunnel(funnel.id))}
//                       >
//                         <DuplicateIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Visitors"
//                         onClick={(e) => handleActionClick(e, () => handleOpenVisitorsModal(funnel))}
//                       >
//                         <VisitorsIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleRowClick(funnel))}
//                       >
//                         <VisitIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Edit Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleOpenEditModal(funnel))}
//                       >
//                         <EditIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Delete Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDeleteFunnel(funnel.id))}
//                       >
//                         <DeleteIcon />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="no-results">
//                     {searchTerm ? 'No matching funnels found' : 'No funnels available. Create your first funnel!'}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Create/Edit Funnel Modal */}
//       {modalOpen && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{isEditMode ? 'Edit Funnel' : 'Create New Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {localMessage && <div className="local-message error-message">{localMessage}</div>}
//               <div className="form-group">
//                 <label htmlFor="funnelName">Funnel Name</label>
//                 <input
//                   id="funnelName"
//                   type="text"
//                   placeholder="Name Your Funnel"
//                   value={newFunnelName}
//                   onChange={(e) => setNewFunnelName(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (isEditMode ? handleUpdateFunnel() : handleCreateFunnel())}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="funnelDescription">Description</label>
//                 <textarea
//                   id="funnelDescription"
//                   placeholder="Describe your funnel"
//                   value={newFunnelDescription}
//                   onChange={(e) => setNewFunnelDescription(e.target.value)}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="targetAudience">Target Audience</label>
//                 <select
//                   id="targetAudience"
//                   value={newTargetAudience}
//                   onChange={(e) => setNewTargetAudience(e.target.value)}
//                 >
//                   <option value="customer">Customer</option>
//                   <option value="coach">Coach</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseModal}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={isEditMode ? handleUpdateFunnel : handleCreateFunnel}
//                 disabled={loading}
//               >
//                 {loading ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update' : 'Proceed')}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Modal for Publish/Unpublish */}
//       {confirmationOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{selectedFunnel.isPublished ? 'Unpublish Funnel' : 'Publish Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseConfirmation} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               <p>
//                 {selectedFunnel.isPublished 
//                   ? 'Are you sure you want to unpublish this funnel? It will no longer be accessible to visitors.'
//                   : 'Publishing this funnel will make it live and accessible to visitors. Are you sure?'}
//               </p>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseConfirmation}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={() => handlePublishToggle(selectedFunnel.id, selectedFunnel.isPublished)}
//               >
//                 {selectedFunnel.isPublished ? 'Unpublish' : 'Publish'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Visitors Analytics Modal */}
//       {visitorsModalOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content analytics-modal" style={{maxWidth:"78%",marginRight:"-12%"}}>
//             <div className="modal-header">
//               <div className="analytics-header">
//                 <h2>{selectedFunnel.name} Analytics</h2>
//                 <div className="time-period-selector">
//                   <select>
//                     <option>Last 7 days</option>
//                     <option>Last 30 days</option>
//                     <option>Last 90 days</option>
//                     <option>This year</option>
//                     <option>All time</option>
//                   </select>
//                 </div>
//               </div>
//               <button className="close-modal-button" onClick={handleCloseVisitorsModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {analyticsLoading ? (
//                 <div className="loading-analytics">
//                   <div className="spinner"></div>
//                   <p>Loading analytics data...</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="analytics-kpi-cards">
//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Total Visitors</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.overall.uniqueVisitors.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Total views: {visitorData.overall.totalViews.toLocaleString()}</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Visitors</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInOverall.uniqueVisitors.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Total views: {visitorData.loggedInOverall.totalViews.toLocaleString()}</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Leads Captured</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.leadsCaptured.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Conversion: {visitorData.conversionRates.overallConversionToLead}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Leads</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInLeadsCaptured.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Conversion: {visitorData.conversionRates.loggedInConversionToLead}%</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="analytics-kpi-cards">
//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Funnel Completions</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.funnelCompletionCount.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Completion rate: {visitorData.conversionRates.funnelCompletionRate}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Completions</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInFunnelCompletionCount.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Completion rate: {visitorData.conversionRates.loggedInFunnelCompletionRate}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Products Purchased</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.productsPurchased.toLocaleString()}</p>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Purchases</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInProductsPurchased.toLocaleString()}</p>
//                     </div>
//                   </div>

//                   <div className="analytics-details">
//                     <div className="details-header">
//                       <h3>Stage-wise Analytics</h3>
//                     </div>
//                     <div className="details-table-container">
//                       <table className="details-table">
//                         <thead>
//                           <tr>
//                             <th>Stage</th>
//                             <th>Views</th>
//                             <th>Unique Visitors</th>
//                             <th>Drop-off Rate</th>
//                             <th>Avg. Time</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {visitorData.stageAnalytics.length > 0 ? (
//                             visitorData.stageAnalytics.map((stage, index) => (
//                               <tr key={index}>
//                                 <td>{stage.stageName || `Stage ${index + 1}`}</td>
//                                 <td>{stage.views.toLocaleString()}</td>
//                                 <td>{stage.uniqueVisitors.toLocaleString()}</td>
//                                 <td>{stage.dropOffRate ? `${stage.dropOffRate}%` : 'N/A'}</td>
//                                 <td>{stage.averageTime ? formatTime(stage.averageTime) : 'N/A'}</td>
//                               </tr>
//                             ))
//                           ) : (
//                             <tr>
//                               <td colSpan="5" style={{textAlign: 'center'}}>No stage analytics data available</td>
//                             </tr>
//                           )}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default FunnelManagementComponent;

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { setNewFunnelDetails } from '../../../redux/uiSlice';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import "./funnel.css";

// // Icon components (remain the same as before)
// const SearchIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M11.7422 10.3438H11.0234L10.7656 10.0938C11.6641 9.03125 12.1875 7.66406 12.1875 6.125C12.1875 2.75 9.4375 0 6.09375 0C2.75 0 0 2.75 0 6.125C0 9.5 2.75 12.25 6.09375 12.25C7.63281 12.25 9.00781 11.7188 10.0703 10.7891L10.3203 11.0469V11.7656L14.8438 16L16 14.8438L11.7422 10.3438ZM6.09375 10.3438C3.78906 10.3438 1.90625 8.46094 1.90625 6.125C1.90625 3.78906 3.78906 1.90625 6.09375 1.90625C8.40625 1.90625 10.2812 3.78906 10.2812 6.125C10.2812 8.46094 8.40625 10.3438 6.09375 10.3438Z" fill="#888888"/>
//   </svg>
// );

// const VisitIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const EditIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 3C17.2626 2.73735 17.5744 2.52901 17.9176 2.38687C18.2608 2.24473 18.628 2.17157 19 2.17157C19.372 2.17157 19.7392 2.24473 20.0824 2.38687C20.4256 2.52901 20.7374 2.73735 21 3C21.2626 3.26265 21.471 3.57444 21.6131 3.9176C21.7553 4.26076 21.8284 4.62796 21.8284 5C21.8284 5.37204 21.7553 5.73924 21.6131 6.0824C21.471 6.42556 21.2626 6.73735 21 7L7.5 20.5L2 22L3.5 16.5L17 3Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DeleteIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.071 5 20.5304 5 20V6H19Z" stroke="#E53E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const CloseIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M18 6L6 18M6 6L18 18" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PlusIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M12 4V20M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const VisitorsIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const DuplicateIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M8 16H6C4.89543 16 4 15.1046 4 14V6C4 4.89543 4.89543 4 6 4H14C15.1046 4 16 4.89543 16 6V8M10 20H18C19.1046 20 20 19.1046 20 18V10C20 8.89543 19.1046 8 18 8H10C8.89543 8 8 8.89543 8 10V18C8 19.1046 8.89543 20 10 20Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const PublishToggle = ({ isPublished, onToggle }) => {
//   return (
//     <label className="toggle-switch" onClick={(e) => e.stopPropagation()}>
//       <input type="checkbox" checked={isPublished} onChange={onToggle} />
//       <span className="toggle-slider"></span>
//     </label>
//   );
// };

// function FunnelManagementComponent() {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [confirmationOpen, setConfirmationOpen] = useState(false);
//   const [visitorsModalOpen, setVisitorsModalOpen] = useState(false);
//   const [selectedFunnel, setSelectedFunnel] = useState(null);
//   const [newFunnelName, setNewFunnelName] = useState('');
//   const [newFunnelDescription, setNewFunnelDescription] = useState('');
//   const [newTargetAudience, setNewTargetAudience] = useState('customer');
//   const [funnels, setFunnels] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [localMessage, setLocalMessage] = useState('');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [visitorData, setVisitorData] = useState({
//     overall: {
//       totalViews: 0,
//       uniqueVisitors: 0
//     },
//     loggedInOverall: {
//       totalViews: 0,
//       uniqueVisitors: 0
//     },
//     leadsCaptured: 0,
//     loggedInLeadsCaptured: 0,
//     funnelCompletionCount: 0,
//     loggedInFunnelCompletionCount: 0,
//     productsPurchased: 0,
//     loggedInProductsPurchased: 0,
//     appointmentsBooked: 0,
//     loggedInAppointmentsBooked: 0,
//     conversionRates: {
//       overallConversionToLead: 0,
//       loggedInConversionToLead: 0,
//       funnelCompletionRate: 0,
//       loggedInFunnelCompletionRate: 0
//     },
//     stageAnalytics: []
//   });
//   const [analyticsLoading, setAnalyticsLoading] = useState(false);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const coachID = useSelector(state => state.auth?.user?.id);
//   const token = useSelector(state => state.auth?.token);

//   // Helper function to generate funnel stage URL
//   const getFunnelStageUrl = (funnel) => {
//     if (!funnel.funnelUrl || !funnel.stages || funnel.stages.length === 0) {
//       return null;
//     }
//     return `https://api.funnelseye.com/funnels/${funnel.funnelUrl}/${funnel.stages[0].pageId}`;
//   };

//   useEffect(() => {
//     const fetchFunnels = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         if (!coachID || !token) {
//           throw new Error('Authentication data not found');
//         }

//         const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${token}`
//           }
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           console.error("Error response from backend:", errorData);
//           throw new Error(`Failed to fetch funnels: ${response.status}`);
//         }

//         const responseData = await response.json();
//         console.log("Backend se mila complete data:", responseData);

//         const { data, success } = responseData;

//         if (!success || !Array.isArray(data)) {
//           throw new Error('Invalid data format from API');
//         }

//         const transformedData = data.map(funnel => ({
//           id: funnel._id,
//           name: funnel.name,
//           description: funnel.description,
//           targetAudience: funnel.targetAudience || 'customer',
//           createdAt: funnel.createdAt,
//           isActive: funnel.isActive,
//           funnelUrl: funnel.funnelUrl,
//           stages: funnel.stages,
//           stageCount: funnel.stages?.length || 0,
//           coachId: funnel.coachId,
//           funnelType: determineFunnelType(funnel.stages),
//           isPublished: funnel.isActive
//         }));

//         setFunnels(transformedData);
//       } catch (err) {
//         console.error('Error fetching funnels:', err);
//         setError(err.message);
//         setFunnels([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFunnels();
//   }, [coachID, token]);

//   const fetchVisitorData = async (funnelId) => {
//     try {
//       setAnalyticsLoading(true);
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/${funnelId}/analytics`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch analytics data');
//       }

//       const responseData = await response.json();
//       console.log("📊 Analytics Data:", responseData);

//       if (responseData.success && responseData.data) {
//         setVisitorData({
//           overall: responseData.data.overall || { totalViews: 0, uniqueVisitors: 0 },
//           loggedInOverall: responseData.data.loggedInOverall || { totalViews: 0, uniqueVisitors: 0 },
//           leadsCaptured: responseData.data.leadsCaptured || 0,
//           loggedInLeadsCaptured: responseData.data.loggedInLeadsCaptured || 0,
//           funnelCompletionCount: responseData.data.funnelCompletionCount || 0,
//           loggedInFunnelCompletionCount: responseData.data.loggedInFunnelCompletionCount || 0,
//           productsPurchased: responseData.data.productsPurchased || 0,
//           loggedInProductsPurchased: responseData.data.loggedInProductsPurchased || 0,
//           appointmentsBooked: responseData.data.appointmentsBooked || 0,
//           loggedInAppointmentsBooked: responseData.data.loggedInAppointmentsBooked || 0,
//           conversionRates: {
//             overallConversionToLead: responseData.data.overallConversionToLead || 0,
//             loggedInConversionToLead: responseData.data.loggedInConversionToLead || 0,
//             funnelCompletionRate: responseData.data.funnelCompletionRate || 0,
//             loggedInFunnelCompletionRate: responseData.data.loggedInFunnelCompletionRate || 0
//           },
//           stageAnalytics: responseData.data.stageAnalytics || []
//         });
//       } else {
//         throw new Error('Invalid data format from analytics API');
//       }
//     } catch (err) {
//       console.error('Error fetching visitor data:', err);
//       setError('Failed to load visitor data');
//     } finally {
//       setAnalyticsLoading(false);
//     }
//   };

//   const formatTime = (seconds) => {
//     if (!seconds) return '0:00';
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };

//   const determineFunnelType = (stages) => {
//     if (!stages || !stages.length) return 'vsl';

//     const types = {
//       webinar: stages.some(s => s.type.includes('webinar')),
//       vsl: stages.some(s => s.type.includes('vsl')),
//       quiz: stages.some(s => s.type.includes('quiz')),
//       survey: stages.some(s => s.type.includes('survey'))
//     };

//     return Object.keys(types).find(key => types[key]) || 'custom';
//   };

//   const getFunnelDisplayName = (funnelType) => {
//     const typeNames = {
//       webinar: 'Webinar Funnel',
//       vsl: 'VSL (Video Sales Letter)',
//       quiz: 'Quiz Funnel',
//       survey: 'Survey Funnel',
//       custom: 'Custom Funnel'
//     };
//     return typeNames[funnelType] || funnelType;
//   };

//   const handleOpenModal = () => {
//     setModalOpen(true);
//     setIsEditMode(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('customer');
//     setLocalMessage('');
//   };

//   const handleOpenEditModal = (funnel) => {
//     setSelectedFunnel(funnel);
//     setNewFunnelName(funnel.name);
//     setNewFunnelDescription(funnel.description);
//     setNewTargetAudience(funnel.targetAudience || 'customer');
//     setIsEditMode(true);
//     setModalOpen(true);
//     setLocalMessage('');
//   };

//   const handleCloseModal = () => {
//     setModalOpen(false);
//     setNewFunnelName('');
//     setNewFunnelDescription('');
//     setNewTargetAudience('customer');
//     setLocalMessage('');
//     setIsEditMode(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenConfirmation = (funnel) => {
//     setSelectedFunnel(funnel);
//     setConfirmationOpen(true);
//   };

//   const handleCloseConfirmation = () => {
//     setConfirmationOpen(false);
//     setSelectedFunnel(null);
//   };

//   const handleOpenVisitorsModal = async (funnel) => {
//     setSelectedFunnel(funnel);
//     await fetchVisitorData(funnel.id);
//     setVisitorsModalOpen(true);
//   };

//   const handleCloseVisitorsModal = () => {
//     setVisitorsModalOpen(false);
//     setSelectedFunnel(null);
//     setVisitorData({
//       dailyData: [],
//       summary: {
//         totalVisitors: 0,
//         conversionRate: 0,
//         averageTime: '0:00',
//         comparison: {
//           visitorsChange: 0,
//           conversionChange: 0,
//           timeChange: 0
//         }
//       }
//     });
//   };

//   const handleRowClick = (funnel) => {
//     const funnelUrl = getFunnelStageUrl(funnel);
//     navigate(`/dashboard/funnel_settings/${funnel.id}`, { 
//       state: { 
//         funnelUrl: funnelUrl || funnel.funnelUrl 
//       } 
//     });
//   };

//   const handlePublishToggle = async (funnelId, currentStatus) => {
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = { ...fullFunnel, isActive: !currentStatus };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel status');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === funnelId ? { ...funnel, isPublished: !currentStatus, isActive: !currentStatus } : funnel
//       ));
//     } catch (err) {
//       console.error('Error updating funnel status:', err);
//       setError('Failed to update funnel status');
//     } finally {
//       handleCloseConfirmation();
//     }
//   };

//   const handleCreateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     if (!newTargetAudience) {
//       setLocalMessage('Please select a target audience.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const uniqueSlug = `${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience,
//         isActive: true,
//         funnelUrl: `${coachID}-${uniqueSlug}`,
//         stages: [
//           {
//             pageId: `welcome-page-${Date.now()}`,
//             name: "Welcome Page",
//             type: "welcome-page",
//             selectedTemplateKey: "modern_lead_capture",
//             html: "<body><div class=\"container\"><h1>Welcome to " + newFunnelName + "</h1><p>This is your new funnel page.</p></div></body>",
//             css: ".container { padding: 20px; text-align: center; }",
//             js: "console.log('Welcome page loaded!');",
//             assets: [],
//             basicInfo: {
//               title: newFunnelName + " - Get Started",
//               description: newFunnelDescription || "Start your journey with us today",
//               favicon: null,
//               keywords: "coaching, funnel, lead generation",
//               socialTitle: "Join " + newFunnelName,
//               socialImage: null,
//               socialDescription: newFunnelDescription || "Discover what we have to offer"
//             },
//             order: 0,
//             isEnabled: true
//           }
//         ]
//       };

//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Failed to create funnel. Possible duplicate data.');
//       }

//       const { data: newFunnel } = await response.json();
//       console.log('New funnel created:',response, newFunnel);

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         targetAudience: newFunnel.targetAudience,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 1,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//       handleCloseModal();
//     } catch (err) {
//       console.error('Error creating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdateFunnel = async () => {
//     if (!newFunnelName.trim()) {
//       setLocalMessage('Please enter a funnel name.');
//       return;
//     }

//     if (!newTargetAudience) {
//       setLocalMessage('Please select a target audience.');
//       return;
//     }

//     if (!selectedFunnel) {
//       setLocalMessage('No funnel selected for update.');
//       return;
//     }

//     setLoading(true);
//     setLocalMessage('');
//     try {
//       const fetchResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!fetchResponse.ok) {
//         throw new Error('Failed to fetch funnel details for update');
//       }

//       const { data: fullFunnel } = await fetchResponse.json();

//       const updatedFunnel = {
//         ...fullFunnel,
//         name: newFunnelName,
//         description: newFunnelDescription,
//         targetAudience: newTargetAudience
//       };

//       const updateResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(updatedFunnel)
//       });

//       if (!updateResponse.ok) {
//         throw new Error('Failed to update funnel');
//       }

//       setFunnels(funnels.map(funnel =>
//         funnel.id === selectedFunnel.id ? {
//           ...funnel,
//           name: newFunnelName,
//           description: newFunnelDescription,
//           targetAudience: newTargetAudience
//         } : funnel
//       ));

//       handleCloseModal();
//     } catch (err) {
//       console.error('Error updating funnel:', err);
//       setLocalMessage(`Error: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDuplicateFunnel = async (funnelId) => {
//     try {
//       setLoading(true);
      
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch funnel to duplicate');
//       }

//       const { data: originalFunnel } = await response.json();

//       const newFunnelName = `${originalFunnel.name} (Copy)`;
//       const uniqueSlug = `${newFunnelName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

//       const payload = {
//         ...originalFunnel,
//         name: newFunnelName,
//         funnelUrl: `${coachID}-${uniqueSlug}`,
//         isActive: false,
//         _id: undefined
//       };

//       const createResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(payload)
//       });

//       if (!createResponse.ok) {
//         throw new Error('Failed to create duplicate funnel');
//       }

//       const { data: newFunnel } = await createResponse.json();

//       setFunnels([...funnels, {
//         id: newFunnel._id,
//         name: newFunnel.name,
//         description: newFunnel.description,
//         targetAudience: newFunnel.targetAudience,
//         createdAt: newFunnel.createdAt,
//         isActive: newFunnel.isActive,
//         funnelUrl: newFunnel.funnelUrl,
//         stages: newFunnel.stages,
//         stageCount: newFunnel.stages?.length || 0,
//         coachId: newFunnel.coachId,
//         funnelType: determineFunnelType(newFunnel.stages),
//         isPublished: newFunnel.isActive
//       }]);

//       navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
//     } catch (err) {
//       console.error('Error duplicating funnel:', err);
//       setError('Failed to duplicate funnel. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteFunnel = async (funnelId) => {
//     if (!window.confirm('Are you sure you want to delete this funnel? This action cannot be undone.')) {
//       return;
//     }

//     try {
//       const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to delete funnel');
//       }

//       setFunnels(funnels.filter(f => f.id !== funnelId));
//     } catch (err) {
//       console.error('Error deleting funnel:', err);
//       setError('Failed to delete funnel. Please try again.');
//     }
//   };

//   const handleActionClick = (e, callback) => {
//     e.stopPropagation();
//     callback();
//   };

//   const filteredFunnels = funnels.filter(funnel =>
//     funnel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (funnel.description && funnel.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
//     funnel.funnelType.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <div className="page-background">
//         <div className="funnel-management-container">
//           <div className="loading-message">Loading funnels...</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-background">
//       <div className="funnel-management-container">
//         <div className="controls-header">
//           <div className="header-title-section">
//             <h1 className="main-title">Funnel Management</h1>
//             <p className="subtitle">Create, manage, and optimize your sales funnels</p>
//           </div>
//           {error && (
//             <div className="error-message">
//               {error}
//             </div>
//           )}
//           <div className="header-actions">
//             <div className="search-bar">
//               <input
//                 type="text"
//                 placeholder="Search Funnels..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <button className="search-button" aria-label="Search">
//                 <SearchIcon />
//               </button>
//             </div>
//             <button className="add-funnel-button" onClick={handleOpenModal}>
//               <PlusIcon /> Create Funnel
//             </button>
//           </div>
//         </div>

//         <div className="funnel-table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Description</th>
//                 <th>Created At</th>
//                 <th>Type</th>
//                 <th>Pages</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredFunnels.length > 0 ? (
//                 filteredFunnels.map((funnel) => (
//                   <tr key={funnel.id} onClick={() => handleRowClick(funnel)} className="table-row-clickable">
//                     <td>
//                       <div className="funnel-name-cell">
//                         <span className="funnel-name">{funnel.name}</span>
//                         {funnel.isPublished && <span className="active-badge">Active</span>}
//                       </div>
//                     </td>
//                     <td>{funnel.description || '-'}</td>
//                     <td>{new Date(funnel.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <span className={`funnel-tag ${funnel.funnelType}`}>
//                         {getFunnelDisplayName(funnel.funnelType)}
//                       </span>
//                     </td>
//                     <td>{funnel.stageCount}</td>
//                     <td>
//                       <PublishToggle
//                         isPublished={funnel.isPublished}
//                         onToggle={(e) => {
//                           e.stopPropagation();
//                           handleOpenConfirmation(funnel);
//                         }}
//                       />
//                     </td>
//                     <td className="actions-cell">
//                       <button
//                         className="icon-button"
//                         aria-label="Duplicate Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDuplicateFunnel(funnel.id))}
//                       >
//                         <DuplicateIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Visitors"
//                         onClick={(e) => handleActionClick(e, () => handleOpenVisitorsModal(funnel))}
//                       >
//                         <VisitorsIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="View Funnel"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           const url = getFunnelStageUrl(funnel);
//                           if (url) window.open(url, '_blank');
//                         }}
//                       >
//                         <VisitIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Edit Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleOpenEditModal(funnel))}
//                       >
//                         <EditIcon />
//                       </button>
//                       <button
//                         className="icon-button"
//                         aria-label="Delete Funnel"
//                         onClick={(e) => handleActionClick(e, () => handleDeleteFunnel(funnel.id))}
//                       >
//                         <DeleteIcon />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="7" className="no-results">
//                     {searchTerm ? 'No matching funnels found' : 'No funnels available. Create your first funnel!'}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Create/Edit Funnel Modal */}
//       {modalOpen && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{isEditMode ? 'Edit Funnel' : 'Create New Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {localMessage && <div className="local-message error-message">{localMessage}</div>}
//               <div className="form-group">
//                 <label htmlFor="funnelName">Funnel Name</label>
//                 <input
//                   id="funnelName"
//                   type="text"
//                   placeholder="Name Your Funnel"
//                   value={newFunnelName}
//                   onChange={(e) => setNewFunnelName(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && (isEditMode ? handleUpdateFunnel() : handleCreateFunnel())}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="funnelDescription">Description</label>
//                 <textarea
//                   id="funnelDescription"
//                   placeholder="Describe your funnel"
//                   value={newFunnelDescription}
//                   onChange={(e) => setNewFunnelDescription(e.target.value)}
//                 />
//               </div>
//               <div className="form-group">
//                 <label htmlFor="targetAudience">Target Audience</label>
//                 <select
//                   id="targetAudience"
//                   value={newTargetAudience}
//                   onChange={(e) => setNewTargetAudience(e.target.value)}
//                 >
//                   <option value="customer">Customer</option>
//                   <option value="coach">Coach</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseModal}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={isEditMode ? handleUpdateFunnel : handleCreateFunnel}
//                 disabled={loading}
//               >
//                 {loading ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update' : 'Proceed')}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Modal for Publish/Unpublish */}
//       {confirmationOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h2>{selectedFunnel.isPublished ? 'Unpublish Funnel' : 'Publish Funnel'}</h2>
//               <button className="close-modal-button" onClick={handleCloseConfirmation} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               <p>
//                 {selectedFunnel.isPublished 
//                   ? 'Are you sure you want to unpublish this funnel? It will no longer be accessible to visitors.'
//                   : 'Publishing this funnel will make it live and accessible to visitors. Are you sure?'}
//               </p>
//             </div>
//             <div className="modal-footer">
//               <button className="cancel-button" onClick={handleCloseConfirmation}>
//                 Cancel
//               </button>
//               <button 
//                 className="proceed-button" 
//                 onClick={() => handlePublishToggle(selectedFunnel.id, selectedFunnel.isPublished)}
//               >
//                 {selectedFunnel.isPublished ? 'Unpublish' : 'Publish'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Visitors Analytics Modal */}
//       {visitorsModalOpen && selectedFunnel && (
//         <div className="modal-overlay">
//           <div className="modal-content analytics-modal" style={{maxWidth:"78%",marginRight:"-12%"}}>
//             <div className="modal-header">
//               <div className="analytics-header">
//                 <h2>{selectedFunnel.name} Analytics</h2>
//                 <div className="time-period-selector">
//                   <select>
//                     <option>Last 7 days</option>
//                     <option>Last 30 days</option>
//                     <option>Last 90 days</option>
//                     <option>This year</option>
//                     <option>All time</option>
//                   </select>
//                 </div>
//               </div>
//               <button className="close-modal-button" onClick={handleCloseVisitorsModal} aria-label="Close modal">
//                 <CloseIcon />
//               </button>
//             </div>
//             <div className="modal-body">
//               {analyticsLoading ? (
//                 <div className="loading-analytics">
//                   <div className="spinner"></div>
//                   <p>Loading analytics data...</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="analytics-kpi-cards">
//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Total Visitors</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.overall.uniqueVisitors.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Total views: {visitorData.overall.totalViews.toLocaleString()}</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Visitors</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInOverall.uniqueVisitors.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Total views: {visitorData.loggedInOverall.totalViews.toLocaleString()}</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Leads Captured</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.leadsCaptured.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Conversion: {visitorData.conversionRates.overallConversionToLead}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Leads</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInLeadsCaptured.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Conversion: {visitorData.conversionRates.loggedInConversionToLead}%</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="analytics-kpi-cards">
//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Funnel Completions</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.funnelCompletionCount.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Completion rate: {visitorData.conversionRates.funnelCompletionRate}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Completions</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInFunnelCompletionCount.toLocaleString()}</p>
//                       <div className="kpi-comparison">
//                         <span>Completion rate: {visitorData.conversionRates.loggedInFunnelCompletionRate}%</span>
//                       </div>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Products Purchased</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.productsPurchased.toLocaleString()}</p>
//                     </div>

//                     <div className="kpi-card">
//                       <div className="kpi-header">
//                         <h3>Logged-in Purchases</h3>
//                       </div>
//                       <p className="kpi-value">{visitorData.loggedInProductsPurchased.toLocaleString()}</p>
//                     </div>
//                   </div>

//                   <div className="analytics-details">
//                     <div className="details-header">
//                       <h3>Stage-wise Analytics</h3>
//                     </div>
//                     <div className="details-table-container">
//                       <table className="details-table">
//                         <thead>
//                           <tr>
//                             <th>Stage</th>
//                             <th>Views</th>
//                             <th>Unique Visitors</th>
//                             <th>Drop-off Rate</th>
//                             <th>Avg. Time</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {visitorData.stageAnalytics.length > 0 ? (
//                             visitorData.stageAnalytics.map((stage, index) => (
//                               <tr key={index}>
//                                 <td>{stage.stageName || `Stage ${index + 1}`}</td>
//                                 <td>{stage.views.toLocaleString()}</td>
//                                 <td>{stage.uniqueVisitors.toLocaleString()}</td>
//                                 <td>{stage.dropOffRate ? `${stage.dropOffRate}%` : 'N/A'}</td>
//                                 <td>{stage.averageTime ? formatTime(stage.averageTime) : 'N/A'}</td>
//                               </tr>
//                             ))
//                           ) : (
//                             <tr>
//                               <td colSpan="5" style={{textAlign: 'center'}}>No stage analytics data available</td>
//                             </tr>
//                           )}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default FunnelManagementComponent;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setNewFunnelDetails } from '../../../redux/uiSlice'; // Aapka original import
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import "./funnel.css";

// --- Icon Components (Koi badlav nahi) ---
const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.7422 10.3438H11.0234L10.7656 10.0938C11.6641 9.03125 12.1875 7.66406 12.1875 6.125C12.1875 2.75 9.4375 0 6.09375 0C2.75 0 0 2.75 0 6.125C0 9.5 2.75 12.25 6.09375 12.25C7.63281 12.25 9.00781 11.7188 10.0703 10.7891L10.3203 11.0469V11.7656L14.8438 16L16 14.8438L11.7422 10.3438ZM6.09375 10.3438C3.78906 10.3438 1.90625 8.46094 1.90625 6.125C1.90625 3.78906 3.78906 1.90625 6.09375 1.90625C8.40625 1.90625 10.2812 3.78906 10.2812 6.125C10.2812 8.46094 8.40625 10.3438 6.09375 10.3438Z" fill="#888888"/></svg>
);
const VisitIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 3C17.2626 2.73735 17.5744 2.52901 17.9176 2.38687C18.2608 2.24473 18.628 2.17157 19 2.17157C19.372 2.17157 19.7392 2.24473 20.0824 2.38687C20.4256 2.52901 20.7374 2.73735 21 3C21.2626 3.26265 21.471 3.57444 21.6131 3.9176C21.7553 4.26076 21.8284 4.62796 21.8284 5C21.8284 5.37204 21.7553 5.73924 21.6131 6.0824C21.471 6.42556 21.2626 6.73735 21 7L7.5 20.5L2 22L3.5 16.5L17 3Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const DeleteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.071 5 20.5304 5 20V6H19Z" stroke="#E53E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V20M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const VisitorsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 3.13C16.8604 3.3503 17.623 3.8507 18.1676 4.55231C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const DuplicateIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 16H6C4.89543 16 4 15.1046 4 14V6C4 4.89543 4.89543 4 6 4H14C15.1046 4 16 4.89543 16 6V8M10 20H18C19.1046 20 20 19.1046 20 18V10C20 8.89543 19.1046 8 18 8H10C8.89543 8 8 8.89543 8 10V18C8 19.1046 8.89543 20 10 20Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

// --- Naye aur Behtar Components ---

const SuccessAlert = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="success-alert">
      <span>{message}</span>
      <button onClick={onClose} className="close-alert"><CloseIcon /></button>
    </div>
  );
};

const SkeletonLoader = () => (
  <div className="skeleton-loader">
    <div className="skeleton-header">
      <div className="skeleton-title"></div>
      <div className="skeleton-subtitle"></div>
      <div className="skeleton-actions">
        <div className="skeleton-search"></div>
        <div className="skeleton-button"></div>
      </div>
    </div>
    <div className="skeleton-table">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="skeleton-row">
          <div className="skeleton-cell large"></div>
          <div className="skeleton-cell medium"></div>
          <div className="skeleton-cell small"></div>
          <div className="skeleton-cell medium"></div>
          <div className="skeleton-cell small"></div>
          <div className="skeleton-cell small"></div>
          <div className="skeleton-cell actions"></div>
        </div>
      ))}
    </div>
  </div>
);

const PublishToggle = ({ isPublished, onToggle, isLoading, funnelId, loadingId }) => {
  const isCurrentlyLoading = isLoading && loadingId === funnelId;
  
  return (
    <label className={`toggle-switch ${isCurrentlyLoading ? 'loading' : ''}`} onClick={(e) => e.stopPropagation()}>
      <input type="checkbox" checked={isPublished} onChange={onToggle} disabled={isCurrentlyLoading}/>
      <span className="toggle-slider">
        {isCurrentlyLoading && <span className="toggle-spinner"></span>}
      </span>
    </label>
  );
};


function FunnelManagementComponent() {
  // --- State Management ---
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [visitorsModalOpen, setVisitorsModalOpen] = useState(false);
  const [selectedFunnel, setSelectedFunnel] = useState(null);
  const [newFunnelName, setNewFunnelName] = useState('');
  const [newFunnelDescription, setNewFunnelDescription] = useState('');
  const [newTargetAudience, setNewTargetAudience] = useState('customer');
  const [funnels, setFunnels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [localMessage, setLocalMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [duplicateLoading, setDuplicateLoading] = useState(false);
  const [duplicateId, setDuplicateId] = useState(null);
  const [publishLoading, setPublishLoading] = useState(false);
  const [publishingId, setPublishingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [visitorData, setVisitorData] = useState({
    overall: { totalViews: 0, uniqueVisitors: 0 },
    loggedInOverall: { totalViews: 0, uniqueVisitors: 0 },
    leadsCaptured: 0, loggedInLeadsCaptured: 0,
    funnelCompletionCount: 0, loggedInFunnelCompletionCount: 0,
    productsPurchased: 0, loggedInProductsPurchased: 0,
    appointmentsBooked: 0, loggedInAppointmentsBooked: 0,
    conversionRates: { overallConversionToLead: 0, loggedInConversionToLead: 0, funnelCompletionRate: 0, loggedInFunnelCompletionRate: 0 },
    stageAnalytics: []
  });
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const coachID = useSelector(state => state.auth?.user?.id);
  const token = useSelector(state => state.auth?.token);
  const getFunnelUrl = (funnel) => {
  if (!funnel.funnelUrl || !funnel.stages || funnel.stages.length === 0) {
    return null;
  }
  return `https://api.funnelseye.com/funnels/${funnel.funnelUrl}/${funnel.stages[0].pageId}`;
};  

  // --- Helper Functions ---
  const determineFunnelType = (stages) => {
    if (!stages || !stages.length) return 'vsl';
    const types = {
      webinar: stages.some(s => s.type?.includes('webinar')),
      vsl: stages.some(s => s.type?.includes('vsl')),
      quiz: stages.some(s => s.type?.includes('quiz')),
      survey: stages.some(s => s.type?.includes('survey'))
    };
    return Object.keys(types).find(key => types[key]) || 'custom';
  };

  const getFunnelDisplayName = (type) => ({
    webinar: 'Webinar Funnel', vsl: 'VSL', quiz: 'Quiz Funnel', survey: 'Survey Funnel', custom: 'Custom Funnel'
  }[type] || type);

  const formatTime = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // --- Data Fetching ---
  useEffect(() => {
    const fetchFunnels = async () => {
      if (!coachID || !token) {
        setError('Authentication data not available. Please log in again.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error(`Server error: ${response.status}`);
        const { data, success } = await response.json();
        if (!success || !Array.isArray(data)) throw new Error('Invalid data format from API');

        const transformedData = data.map(f => ({
          id: f._id, name: f.name, description: f.description, targetAudience: f.targetAudience || 'customer',
          createdAt: f.createdAt, isActive: f.isActive, funnelUrl: f.funnelUrl, stages: f.stages,
          stageCount: f.stages?.length || 0, coachId: f.coachId, funnelType: determineFunnelType(f.stages),
          isPublished: f.isActive
        }));
         console.log('Transformed funnels data:', transformedData); // Add this line
        setFunnels(transformedData);
      } catch (err) {
        console.error('Error fetching funnels:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFunnels();
  }, [coachID, token]);

  // --- Event Handlers ---
  const handleOpenModal = (editMode = false, funnel = null) => {
    setIsEditMode(editMode);
    setSelectedFunnel(funnel);
    setNewFunnelName(editMode ? funnel.name : '');
    setNewFunnelDescription(editMode ? funnel.description : '');
    setNewTargetAudience(editMode ? funnel.targetAudience || 'customer' : 'customer');
    setLocalMessage('');
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedFunnel(null);
  };
  
  const handleOpenConfirmation = (funnel) => {
    setSelectedFunnel(funnel);
    setConfirmationOpen(true);
  };

  const handleCloseConfirmation = () => {
    setConfirmationOpen(false);
    setSelectedFunnel(null);
  };

  const handleOpenVisitorsModal = async (funnel) => {
    setSelectedFunnel(funnel);
    setVisitorsModalOpen(true);
    setAnalyticsLoading(true);
    try {
      const response = await fetch(`https://api.funnelseye.com/api/funnels/${funnel.id}/analytics`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to fetch analytics data');
      const { data } = await response.json();
      setVisitorData(prev => ({...prev, ...data}));
    } catch (err) {
      console.error('Error fetching visitor data:', err);
      setError('Failed to load visitor data');
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const handleCloseVisitorsModal = () => setVisitorsModalOpen(false);

  const handleRowClick = (funnel) => navigate(`/dashboard/funnel_settings/${funnel.id}`);

  const handleActionClick = (e, callback) => {
    e.stopPropagation();
    callback();
  };

  // --- API Call Functions (CRUD) ---

  const handlePublishToggle = async (funnelId, currentStatus) => {
    setPublishLoading(true);
    setPublishingId(funnelId);
    try {
      const fetchRes = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!fetchRes.ok) throw new Error('Failed to fetch funnel details');
      const { data: fullFunnel } = await fetchRes.json();
      const payload = { ...fullFunnel, isActive: !currentStatus };

      const updateRes = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      if (!updateRes.ok) throw new Error('Failed to update funnel status');

      setFunnels(funnels.map(f => f.id === funnelId ? { ...f, isPublished: !currentStatus, isActive: !currentStatus } : f));
      setSuccessMessage(`Funnel successfully ${!currentStatus ? 'published' : 'unpublished'}.`);
    } catch (err) {
      console.error('Error updating funnel status:', err);
      setError(`Failed to update status: ${err.message}`);
    } finally {
      setPublishLoading(false);
      setPublishingId(null);
      handleCloseConfirmation();
    }
  };

  const handleCreateOrUpdateFunnel = async () => {
    if (!newFunnelName.trim()) {
      setLocalMessage('Please enter a funnel name.');
      return;
    }
    setActionLoading(true);
    setLocalMessage('');
    try {
      const sanitizedName = newFunnelName.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
      const uniqueSlug = `${sanitizedName}-${Date.now().toString(36)}`;
      
      let payload;
      let url;
      let method;

      if (isEditMode) {
        method = 'PUT';
        url = `https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${selectedFunnel.id}`;
        const fetchRes = await fetch(url, { headers: { 'Authorization': `Bearer ${token}` }});
        if (!fetchRes.ok) throw new Error('Failed to fetch funnel for update.');
        const { data: fullFunnel } = await fetchRes.json();
        payload = { ...fullFunnel, name: newFunnelName, description: newFunnelDescription, targetAudience: newTargetAudience };
      } else {
        method = 'POST';
        url = `https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`;
        payload = {
          name: newFunnelName, description: newFunnelDescription, targetAudience: newTargetAudience,
          isActive: false, funnelUrl: uniqueSlug,
          stages: [{
            pageId: `welcome-${Date.now()}`, name: "Welcome Page", type: "welcome-page",
            html: `<body><h1>Welcome to ${newFunnelName}</h1></body>`, css: "", js: "", order: 0, isEnabled: true,
            basicInfo: { title: `${newFunnelName} - Welcome`, description: "" }
          }]
        };
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Failed to ${isEditMode ? 'update' : 'create'} funnel.`);
      }

      const { data: resultFunnel } = await response.json();
      const transformedFunnel = {
        id: resultFunnel._id, name: resultFunnel.name, description: resultFunnel.description, targetAudience: resultFunnel.targetAudience,
        createdAt: resultFunnel.createdAt, isActive: resultFunnel.isActive, funnelUrl: resultFunnel.funnelUrl, stages: resultFunnel.stages,
        stageCount: resultFunnel.stages?.length || 0, coachId: resultFunnel.coachId, funnelType: determineFunnelType(resultFunnel.stages),
        isPublished: resultFunnel.isActive
      };

      if (isEditMode) {
        setFunnels(funnels.map(f => f.id === resultFunnel._id ? transformedFunnel : f));
        setSuccessMessage('Funnel updated successfully!');
      } else {
        setFunnels([...funnels, transformedFunnel]);
        setSuccessMessage('Funnel created successfully!');
        navigate(`/dashboard/funnel_settings/${resultFunnel._id}`);
      }
      handleCloseModal();
    } catch (err) {
      console.error(`Error ${isEditMode ? 'updating' : 'creating'} funnel:`, err);
      setLocalMessage(`Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDuplicateFunnel = async (funnelId) => {
    setDuplicateLoading(true);
    setDuplicateId(funnelId);
    try {
      const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error(`Failed to fetch original funnel: ${response.status}`);
      const { data: originalFunnel } = await response.json();
      if (!originalFunnel) throw new Error('Original funnel data not found.');

      const newFunnelName = `${originalFunnel.name} (Copy)`;
      const sanitizedSlug = newFunnelName.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') + `-${Date.now().toString(36)}`;

      const payload = {
        name: newFunnelName,
        description: originalFunnel.description || '',
        targetAudience: originalFunnel.targetAudience || 'customer',
        isActive: false,
        funnelUrl: sanitizedSlug,
        stages: (originalFunnel.stages || []).map(stage => {
          const { _id, ...stageWithoutId } = stage;
          return {
            ...stageWithoutId,
            pageId: `${stage.type || 'page'}-copy-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
          };
        })
      };
      
      const createResponse = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      if (!createResponse.ok) {
        const errorText = await createResponse.text();
        console.error("Duplicate Funnel - Server Error:", errorText);
        throw new Error(`Server error on duplication: ${createResponse.status}`);
      }
      const { data: newFunnel } = await createResponse.json();
      
      const transformedFunnel = {
        id: newFunnel._id, name: newFunnel.name, description: newFunnel.description, targetAudience: newFunnel.targetAudience,
        createdAt: newFunnel.createdAt, isActive: newFunnel.isActive, funnelUrl: newFunnel.funnelUrl, stages: newFunnel.stages,
        stageCount: newFunnel.stages?.length || 0, coachId: newFunnel.coachId, funnelType: determineFunnelType(newFunnel.stages),
        isPublished: newFunnel.isActive
      };
      setFunnels(prev => [...prev, transformedFunnel]);
      setSuccessMessage('Funnel duplicated successfully!');
      navigate(`/dashboard/funnel_settings/${newFunnel._id}`);
    } catch (err) {
      console.error('Error duplicating funnel:', err);
      setError(`Failed to duplicate funnel: ${err.message}`);
    } finally {
      setDuplicateLoading(false);
      setDuplicateId(null);
    }
  };

  const handleDeleteFunnel = async (funnelId) => {
    if (!window.confirm('Are you sure you want to delete this funnel? This action cannot be undone.')) return;
    try {
      const response = await fetch(`https://api.funnelseye.com/api/funnels/coach/${coachID}/funnels/${funnelId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to delete funnel');
      setFunnels(funnels.filter(f => f.id !== funnelId));
      setSuccessMessage('Funnel deleted successfully.');
    } catch (err) {
      console.error('Error deleting funnel:', err);
      setError('Failed to delete funnel. Please try again.');
    }
  };

  // --- Render Logic ---
  const filteredFunnels = funnels.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (f.description && f.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading && !funnels.length) {
    return (
      <div className="page-background"><div className="funnel-management-container"><SkeletonLoader /></div></div>
    );
  }

  return (
    <div className="page-background">
      <div className="funnel-management-container">
        <div className="controls-header">
          <div className="header-title-section">
            <h1 className="main-title">Funnel Management</h1>
            <p className="subtitle">Create, manage, and optimize your sales funnels</p>
          </div>
          
          {error && <div className="error-message">{error}<button onClick={() => setError(null)}><CloseIcon /></button></div>}
          {successMessage && <SuccessAlert message={successMessage} onClose={() => setSuccessMessage('')} />}
          
          <div className="header-actions">
            <div className="search-bar">
              <input type="text" placeholder="Search Funnels..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <button className="search-button" aria-label="Search"><SearchIcon /></button>
            </div>
            <button className="add-funnel-button" onClick={() => handleOpenModal(false, null)}>
              <PlusIcon /> Create Funnel
            </button>
          </div>
        </div>

        <div className="funnel-table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Description</th><th>Created At</th><th>Type</th><th>Pages</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && funnels.length > 0 ? (
                [...Array(3)].map((_, index) => (
                  <tr key={index} className="table-row-skeleton">
                    <td><div className="skeleton-cell"></div></td>
                    <td><div className="skeleton-cell"></div></td>
                    <td><div className="skeleton-cell"></div></td>
                    <td><div className="skeleton-cell"></div></td>
                    <td><div className="skeleton-cell"></div></td>
                    <td><div className="skeleton-cell"></div></td>
                    <td><div className="skeleton-cell"></div></td>
                  </tr>
                ))
              ) : filteredFunnels.length > 0 ? (
                filteredFunnels.map((funnel) => (
                  <tr key={funnel.id} onClick={() => handleRowClick(funnel)} className="table-row-clickable">
                    <td>
                      <div className="funnel-name-cell">
                        <span className="funnel-name">{funnel.name}</span>
                        {funnel.isPublished && <span className="active-badge">Active</span>}
                      </div>
                    </td>
                    <td>{funnel.description || '-'}</td>
                    <td>{new Date(funnel.createdAt).toLocaleDateString()}</td>
                    <td><span className={`funnel-tag ${funnel.funnelType}`}>{getFunnelDisplayName(funnel.funnelType)}</span></td>
                    <td>{funnel.stageCount}</td>
                    <td>
                      <PublishToggle
                        isPublished={funnel.isPublished}
                        onToggle={(e) => { e.stopPropagation(); handleOpenConfirmation(funnel); }}
                        isLoading={publishLoading} funnelId={funnel.id} loadingId={publishingId}
                      />
                    </td>
<td className="actions-cell">
  <button className={`icon-button ${duplicateLoading && duplicateId === funnel.id ? 'loading' : ''}`}
    aria-label="Duplicate Funnel" disabled={duplicateLoading && duplicateId === funnel.id}
    onClick={(e) => handleActionClick(e, () => handleDuplicateFunnel(funnel.id))}>
    {duplicateLoading && duplicateId === funnel.id ? <span className="button-spinner"></span> : <DuplicateIcon />}
  </button>
  <button className="icon-button" aria-label="View Visitors" 
    onClick={(e) => handleActionClick(e, () => handleOpenVisitorsModal(funnel))}>
    <VisitorsIcon />
  </button>
  <button className="icon-button" aria-label="View Funnel" 
    onClick={(e) => {
      e.stopPropagation();
      const url = getFunnelUrl(funnel);
      if (url) window.open(url, '_blank');
    }}>
    <EyeIcon />
  </button>
  <button className="icon-button" aria-label="Edit Funnel" 
    onClick={(e) => handleActionClick(e, () => handleOpenModal(true, funnel))}>
    <EditIcon />
  </button>
  <button className="icon-button" aria-label="Delete Funnel" 
    onClick={(e) => handleActionClick(e, () => handleDeleteFunnel(funnel.id))}>
    <DeleteIcon />
  </button>
</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="no-results">No funnels found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Modals --- */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditMode ? 'Edit Funnel' : 'Create New Funnel'}</h2>
              <button className="close-modal-button" onClick={handleCloseModal}><CloseIcon /></button>
            </div>
            <div className="modal-body">
              {localMessage && <div className="local-message error-message">{localMessage}</div>}
              <div className="form-group"><label htmlFor="funnelName">Funnel Name</label><input id="funnelName" type="text" value={newFunnelName} onChange={(e) => setNewFunnelName(e.target.value)} /></div>
              <div className="form-group"><label htmlFor="funnelDescription">Description</label><textarea id="funnelDescription" value={newFunnelDescription} onChange={(e) => setNewFunnelDescription(e.target.value)} /></div>
              <div className="form-group"><label htmlFor="targetAudience">Target Audience</label><select id="targetAudience" value={newTargetAudience} onChange={(e) => setNewTargetAudience(e.target.value)}><option value="customer">Customer</option><option value="coach">Coach</option></select></div>
            </div>
            <div className="modal-footer">
              <button className="cancel-button" onClick={handleCloseModal}>Cancel</button>
              <button className="proceed-button" onClick={handleCreateOrUpdateFunnel} disabled={actionLoading}>
                {actionLoading ? <><span className="button-spinner"></span>{isEditMode ? 'Updating...' : 'Creating...'}</> : (isEditMode ? 'Update Funnel' : 'Create Funnel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmationOpen && selectedFunnel && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{selectedFunnel.isPublished ? 'Unpublish Funnel' : 'Publish Funnel'}</h2>
              <button className="close-modal-button" onClick={handleCloseConfirmation}><CloseIcon /></button>
            </div>
            <div className="modal-body"><p>{selectedFunnel.isPublished ? 'Unpublishing will make this funnel inaccessible.' : 'Publishing will make this funnel live.'} Are you sure?</p></div>
            <div className="modal-footer">
              <button className="cancel-button" onClick={handleCloseConfirmation}>Cancel</button>
              <button className="proceed-button" onClick={() => handlePublishToggle(selectedFunnel.id, selectedFunnel.isPublished)} disabled={publishLoading}>
                {publishLoading ? <><span className="button-spinner"></span>Confirming...</> : `Confirm ${selectedFunnel.isPublished ? 'Unpublish' : 'Publish'}`}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {visitorsModalOpen && selectedFunnel && (
        <div className="modal-overlay">
          <div className="modal-content analytics-modal" style={{maxWidth:"78%",marginRight:"-12%"}}>
            <div className="modal-header">
              <h2>{selectedFunnel.name} Analytics</h2>
              <button className="close-modal-button" onClick={handleCloseVisitorsModal}><CloseIcon /></button>
            </div>
            <div className="modal-body">
              {analyticsLoading ? (
                <div className="loading-analytics"><div className="spinner"></div><p>Loading analytics...</p></div>
              ) : (
                <>
                  <div className="analytics-kpi-cards">
                    <div className="kpi-card"><h3>Total Visitors</h3><p className="kpi-value">{visitorData.overall.uniqueVisitors.toLocaleString()}</p></div>
                    <div className="kpi-card"><h3>Leads Captured</h3><p className="kpi-value">{visitorData.leadsCaptured.toLocaleString()}</p></div>
                    <div className="kpi-card"><h3>Funnel Completions</h3><p className="kpi-value">{visitorData.funnelCompletionCount.toLocaleString()}</p></div>
                    <div className="kpi-card"><h3>Conversion Rate</h3><p className="kpi-value">{visitorData.conversionRates.overallConversionToLead?.toFixed(2) || 0}%</p></div>
                  </div>
                  <div className="analytics-details">
                    <h3>Stage-wise Analytics</h3>
                    <div className="details-table-container">
                      <table className="details-table">
                        <thead><tr><th>Stage</th><th>Views</th><th>Unique Visitors</th><th>Drop-off Rate</th><th>Avg. Time</th></tr></thead>
                        <tbody>
                          {visitorData.stageAnalytics?.length > 0 ? (
                            visitorData.stageAnalytics.map((stage, index) => (
                              <tr key={index}>
                                <td>{stage.stageName || `Stage ${index + 1}`}</td>
                                <td>{stage.views.toLocaleString()}</td>
                                <td>{stage.uniqueVisitors.toLocaleString()}</td>
                                <td>{stage.dropOffRate?.toFixed(2) || 'N/A'}%</td>
                                <td>{formatTime(stage.averageTime)}</td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan="5" style={{textAlign: 'center'}}>No stage analytics data available</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FunnelManagementComponent;
