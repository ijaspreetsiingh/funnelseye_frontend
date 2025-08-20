// // import React from 'react';
// // import { Doughnut } from 'react-chartjs-2';
// // import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
// // import { useSelector } from 'react-redux';
// // import { 
// //   FaRupeeSign, FaPaperPlane, FaStar, FaClock, FaRegBuilding, FaRegMoneyBillAlt, 
// //   FaChartLine, FaPercentage, FaMedal, FaTrophy, FaUserFriends, FaBullseye, 
// //   FaFunnelDollar, FaCheckCircle, FaTimesCircle, FaEnvelopeOpenText, FaBan
// // } from 'react-icons/fa';
// // import { 
// //   IoStatsChart, IoReceiptOutline, IoWalletOutline, IoRocketSharp, IoBarChart, 
// //   IoDocumentTextOutline, IoPeopleOutline, IoMailOutline, IoMailUnreadOutline, 
// //   IoTimeOutline, IoInfiniteOutline 
// // } from 'react-icons/io5';
// // import './dashboard.css';

// // // Chart.js के आवश्यक एलिमेंट्स को रजिस्टर करें
// // ChartJS.register(ArcElement, Tooltip, Legend);

// // // डोनट चार्ट के केंद्र में टेक्स्ट दिखाने के लिए कस्टम प्लगइन
// // const centerTextPlugin = {
// //   id: 'centerText',
// //   afterDraw: (chart) => {
// //     if (chart.config.options.plugins.centerText.text) {
// //       const ctx = chart.ctx;
// //       const { top, left, width, height } = chart.chartArea;
// //       const text = chart.config.options.plugins.centerText.text;
      
// //       ctx.save();
// //       ctx.font = 'bold 24px Arial';
// //       ctx.textAlign = 'center';
// //       ctx.textBaseline = 'middle';
// //       const textX = left + width / 2;
// //       const textY = top + height / 2;
// //       ctx.fillText(text, textX, textY);
// //       ctx.restore();
// //     }
// //   },
// // };

// // // डैशबोर्ड कंपोनेंट
// // const Dashboard = () => {
// //     const user = useSelector(state => state.auth?.user) || { 
// //     name: 'Testing', 
// //     email: 'test@example.com', 
// //     initials: 'TU', 
// //     avatarUrl: null 
// //   };
// //   // प्रत्येक कार्ड के लिए डेटा
// //   const opportunitiesData = {
// //     datasets: [{ data: [136, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }],
// //   };
// //   const salesData = {
// //     datasets: [{ data: [137, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }],
// //   };
// //   const followUpsData = {
// //     datasets: [{ data: [0, 1, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }],
// //   };
// //   const activeDevicesData = {
// //     datasets: [{ data: [290, 0, 0], backgroundColor: ['#667eea', '#36A2EB', '#4BC0C0'], borderWidth: 0 }],
// //   };
// //   const whatsappOfficialData = {
// //     datasets: [{ data: [0, 250], backgroundColor: ['#36A2EB', '#E9ECEF'], borderWidth: 0 }],
// //   };

// //   // सभी चार्ट के लिए सामान्य विकल्प
// //   const commonChartOptions = (centerText) => ({
// //     cutout: '80%',
// //     plugins: { legend: { display: false }, tooltip: { enabled: true }, centerText: { text: centerText } },
// //     maintainAspectRatio: false,
// //   });

// //   return (
// //     <div className="dashboard-body">
// //       {/* ----------- TOP SECTION (IMAGE 1) ----------- */}
// //       <div className="dashboard-header">
// //         <h1>Welcome {user.name} </h1>
// //         <div className="header-actions">
// //           <div className="date-range">📅 July 1, 2025 - August 7, 2025</div>
// //           <button className="edit-dashboard-btn">Edit Dashboard</button>
// //         </div>
// //       </div>

// //       <div className="dashboard-grid">
// //         <div className="card">
// //           <div className="card-header"><h3>Total Opportunities</h3><span className="card-total">136</span></div>
// //           <div className="card-content chart-and-legend">
// //             <div className="chart-container"><Doughnut data={opportunitiesData} options={commonChartOptions('136')} plugins={[centerTextPlugin]} /></div>
// //             <div className="legend">
// //               <div className="legend-item"><span className="dot blue"></span>Cold Leads <span className="legend-value">136</span></div>
// //               <div className="legend-item"><span className="dot red"></span>Warm Leads <span className="legend-value">0</span></div>
// //               <div className="legend-item"><span className="dot green"></span>Hot Leads <span className="legend-value">0</span></div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="card">
// //           <div className="card-header"><h3>Total Sales</h3><span className="card-total">0</span></div>
// //           <div className="card-content chart-and-legend">
// //             <div className="chart-container"><Doughnut data={salesData} options={commonChartOptions('137')} plugins={[centerTextPlugin]} /></div>
// //             <div className="legend">
// //               <div className="legend-item"><span className="dot blue"></span>Total Leads <span className="legend-value">137</span></div>
// //               <div className="legend-item"><span className="dot red"></span>Customer <span className="legend-value">0</span></div>
// //               <div className="legend-item"><span className="dot green"></span>Conversion % <span className="legend-value">0.00</span></div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="card">
// //           <div className="card-header"><h3>Total Follow Ups</h3><span className="card-total">1</span></div>
// //           <div className="card-content chart-and-legend">
// //             <div className="chart-container"><Doughnut data={followUpsData} options={commonChartOptions('1')} plugins={[centerTextPlugin]} /></div>
// //             <div className="legend">
// //               <div className="legend-item"><span className="dot blue"></span>Upcoming <span className="legend-value">0</span></div>
// //               <div className="legend-item"><span className="dot red-followup"></span>Overdue <span className="legend-value">1</span></div>
// //               <div className="legend-item"><span className="dot green"></span>Completed <span className="legend-value">0</span></div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="card">
// //           <div className="card-header"><h3>Total Active Whatsapp Devices</h3><span className="card-total">4</span></div>
// //           <div className="card-content chart-and-legend">
// //             <div className="chart-container"><Doughnut data={activeDevicesData} options={commonChartOptions('290')} plugins={[centerTextPlugin]} /></div>
// //             <div className="legend">
// //               <div className="legend-item"><span className="dot dark-blue"></span>Automation <span className="legend-value">290</span></div>
// //               <div className="legend-item"><span className="dot blue"></span>Single <span className="legend-value">0</span></div>
// //               <div className="legend-item"><span className="dot green"></span>Bulk/Scheduled <span className="legend-value">0</span></div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="card large-card">
// //           <div className="card-header"><h3>WhatsApp Official</h3><button className="today-stats-btn">Today's Stats</button></div>
// //           <div className="card-content whatsapp-official-content">
// //             <div className="chart-container"><Doughnut data={whatsappOfficialData} options={commonChartOptions('250')} plugins={[centerTextPlugin]} /></div>
// //             <div className="info-grid four-cols">
// //               <div className="info-box"><FaStar className="info-icon" /><p>Quality Rating</p><span className="info-value flagged">Flagged</span></div>
// //               <div className="info-box"><FaClock className="info-icon" /><p>Remaining Quota</p><span className="info-value">250</span></div>
// //               <div className="info-box"><FaPaperPlane className="info-icon" /><p>Sent</p><span className="info-value">0</span></div>
// //               <div className="info-box"><FaRupeeSign className="info-icon" /><p>Pricing</p><span className="info-value">₹0.00</span></div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="card">
// //           <div className="card-header"><h3>Marketing</h3></div>
// //           <div className="card-content marketing-content">
// //             <div className="marketing-item main-spent"><FaRegBuilding className="marketing-icon blue-icon"/><p>Ad Spent</p><span>₹0.00</span></div>
// //             <div className="marketing-item"><IoStatsChart className="marketing-icon green-icon"/><p>CPL (cost per lead)</p><span>₹0.00</span></div>
// //             <div className="marketing-item"><FaChartLine className="marketing-icon orange-icon"/><p>ROAS (return on Ad Spent)</p><span>0.00</span></div>
// //           </div>
// //         </div>
// //         <div className="card large-card">
// //            <div className="card-header"><h3>Total Revenue (Earned)</h3><span className="card-total revenue-total">₹0.00</span></div>
// //           <div className="card-content revenue-content">
// //               <div className="info-box"><IoWalletOutline className="info-icon" /><p>Income</p><span className="info-value">₹0.00</span></div>
// //               <div className="info-box"><IoReceiptOutline className="info-icon" /><p>Expense</p><span className="info-value">₹0.00</span></div>
// //               <div className="info-box"><FaRegMoneyBillAlt className="info-icon" /><p>Net Profit</p><span className="info-value">₹0.00</span></div>
// //               <div className="info-box"><FaPercentage className="info-icon" /><p>Profitability</p><span className="info-value">0.00%</span></div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* ----------- BOTTOM SECTION (IMAGE 2) ----------- */}
// //       <div className="bottom-section">
        
// //         {/* Leaderboard Card */}
// //         <div className="card leaderboard-card">
// //           <div className="card-header no-border"><FaTrophy /><h3>Leaderboard</h3></div>
// //           <div className="leaderboard-grid">
// //             <div className="leaderboard-header-row">
// //               <div><IoRocketSharp /> Ranking</div>
// //               <div><FaUserFriends /> Name</div>
// //               <div><FaBullseye /> Conversion</div>
// //               <div><FaFunnelDollar /> Revenue</div>
// //             </div>
// //             <div className="leaderboard-row">
// //               <div><FaMedal className="rank-gold" /></div>
// //               <div>Meenu</div>
// //               <div>0</div>
// //               <div>0</div>
// //             </div>
// //             <div className="leaderboard-row">
// //               <div><FaMedal className="rank-silver" /></div>
// //               <div>Jaspreet</div>
// //               <div>0</div>
// //               <div>0</div>
// //             </div>
// //             <div className="leaderboard-row">
// //               <div><FaMedal className="rank-bronze" /></div>
// //               <div>Shivam</div>
// //               <div>0</div>
// //               <div>0</div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Webinar Stats Card */}
// //         <div className="card">
// //           <div className="card-header no-border"><h3>Webinar Stats 0% <span className="coming-soon">(Coming Soon)</span></h3></div>
// //           <div className="webinar-content">
// //             <div className="stat-box-grid">
// //               <div className="stat-box"><IoPeopleOutline className="stat-icon red" /><p>Registrations</p><span>0</span></div>
// //               <div className="stat-box"><IoDocumentTextOutline className="stat-icon orange" /><p>Show-up</p><span>0</span></div>
// //               <div className="stat-box"><IoBarChart className="stat-icon blue" /><p>During pitch</p><span>0</span></div>
// //               <div className="stat-box"><IoStatsChart className="stat-icon green" /><p>Sales</p><span>0</span></div>
// //             </div>
// //             <div className="funnel-container">
// //               <div className="funnel-stage red-funnel"><p>0 (0%)</p></div>
// //               <div className="funnel-stage orange-funnel"><p>0 (0%)</p></div>
// //               <div className="funnel-stage green-funnel"><p>0 (0%)</p></div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Email Stats Card */}
// //         <div className="card">
// //           <div className="card-header no-border"><h3>Email Stats <span className="coming-soon">(Coming Soon)</span></h3></div>
// //           <div className="stat-box-grid seven-cols">
// //             <div className="stat-box"><IoPeopleOutline className="stat-icon" /><p>Subscribers</p></div>
// //             <div className="stat-box"><IoMailOutline className="stat-icon" /><p>Sent</p></div>
// //             <div className="stat-box"><FaCheckCircle className="stat-icon" /><p>Delivered</p></div>
// //             <div className="stat-box"><FaTimesCircle className="stat-icon" /><p>Failed</p></div>
// //             <div className="stat-box"><FaEnvelopeOpenText className="stat-icon" /><p>Avg Open Rate</p></div>
// //             <div className="stat-box"><FaBan className="stat-icon" /><p>Unsubscribes</p></div>
// //             <div className="stat-box"><FaCheckCircle className="stat-icon" /><p>Active</p></div>
// //           </div>
// //         </div>

// //         {/* Automation Stats Card */}
// //         <div className="card">
// //           <div className="card-header no-border"><h3>Automation Stats <span className="coming-soon">(Coming Soon)</span></h3></div>
// //           <div className="stat-box-grid four-cols">
// //             <div className="stat-box"><FaCheckCircle className="stat-icon" /><p>Active</p></div>
// //             <div className="stat-box"><FaTimesCircle className="stat-icon red-text" /><p>Disabled</p></div>
// //             <div className="stat-box"><IoInfiniteOutline className="stat-icon" /><p>Tasks Executed</p></div>
// //             <div className="stat-box"><IoTimeOutline className="stat-icon" /><p>Time Saved</p></div>
// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default Dashboard;

// import React, { useState, useEffect } from 'react';
// import { Doughnut, Line, Bar } from 'react-chartjs-2';
// import { 
//   Chart as ChartJS, 
//   ArcElement, 
//   Tooltip, 
//   Legend, 
//   CategoryScale, 
//   LinearScale, 
//   PointElement, 
//   LineElement, 
//   BarElement,
//   Title 
// } from 'chart.js';
// import { useSelector } from 'react-redux';
// import { 
//   FaRupeeSign, 
//   FaPaperPlane, 
//   FaStar, 
//   FaClock, 
//   FaRegBuilding, 
//   FaRegMoneyBillAlt, 
//   FaChartLine, 
//   FaPercentage, 
//   FaMedal, 
//   FaTrophy, 
//   FaUserFriends, 
//   FaBullseye, 
//   FaFunnelDollar, 
//   FaCheckCircle, 
//   FaTimesCircle, 
//   FaEnvelopeOpenText, 
//   FaBan,
//   FaSpinner, 
//   FaExclamationTriangle, 
//   FaDownload, 
//   FaSyncAlt,
//   FaBell,
//   FaEye,
//   FaEdit
// } from 'react-icons/fa';
// import { 
//   IoStatsChart, 
//   IoReceiptOutline, 
//   IoWalletOutline, 
//   IoRocketSharp, 
//   IoBarChart, 
//   IoDocumentTextOutline, 
//   IoPeopleOutline, 
//   IoMailOutline, 
//   IoMailUnreadOutline, 
//   IoTimeOutline, 
//   IoInfiniteOutline, 
//   IoTrendingUp, 
//   IoTrendingDown,
//   IoRefresh
// } from 'react-icons/io5';
// import './dashboard.css';

// // Chart.js को रजिस्टर करें
// ChartJS.register(
//   ArcElement, 
//   Tooltip, 
//   Legend, 
//   CategoryScale, 
//   LinearScale, 
//   PointElement, 
//   LineElement, 
//   BarElement,
//   Title
// );

// // API Base URL
// const API_BASE_URL = 'https://api.funnelseye.com';

// // Center text plugin for donut charts
// const centerTextPlugin = {
//   id: 'centerText',
//   afterDraw: (chart) => {
//     if (chart.config.options.plugins.centerText?.text) {
//       const ctx = chart.ctx;
//       const { top, left, width, height } = chart.chartArea;
//       const text = chart.config.options.plugins.centerText.text;
      
//       ctx.save();
//       ctx.font = 'bold 24px Arial';
//       ctx.textAlign = 'center';
//       ctx.textBaseline = 'middle';
//       const textX = left + width / 2;
//       const textY = top + height / 2;
//       ctx.fillText(text, textX, textY);
//       ctx.restore();
//     }
//   },
// };

// const Dashboard = () => {
//   const { user, token } = useSelector(state => state.auth) || { 
//     user: { name: 'Testing', email: 'test@example.com' }, 
//     token: null 
//   };

//   // State management
//   const [dashboardData, setDashboardData] = useState({
//     overview: null,
//     leads: null,
//     tasks: null,
//     marketing: null,
//     financial: null,
//     team: null,
//     performance: null,
//     trends: null,
//     alerts: null,
//     aiInsights: null,
//     kpis: null,
//     realTime: null,
//     widgets: null,
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [lastUpdated, setLastUpdated] = useState(new Date());
//   const [refreshing, setRefreshing] = useState(false);

//   // API Service Functions - सभी एक ही file में
//   const makeApiCall = async (endpoint) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//         method: 'GET',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });
      
//       if (!response.ok) {
//         throw new Error(`API Error: ${response.status} - ${response.statusText}`);
//       }
      
//       const data = await response.json();
//       return data;
//     } catch (error) {
//       console.error(`Error fetching ${endpoint}:`, error);
//       // Return mock data in case of error for demo purposes
//       return getMockData(endpoint);
//     }
//   };

//   // Mock data function for fallback
//   const getMockData = (endpoint) => {
//     const mockResponses = {
//       '/api/coach-dashboard/overview': {
//         whatsappDevices: {
//           active: 4,
//           total: 290,
//           automation: 290,
//           single: 0,
//           bulk: 0
//         },
//         whatsappOfficial: {
//           sent: 0,
//           remaining: 250,
//           qualityRating: 'Good',
//           pricing: '0.00'
//         }
//       },
//       '/api/coach-dashboard/leads': {
//         totalOpportunities: 136,
//         coldLeads: 136,
//         warmLeads: 0,
//         hotLeads: 0
//       },
//       '/api/coach-dashboard/tasks': {
//         totalFollowUps: 1,
//         upcoming: 0,
//         overdue: 1,
//         completed: 0
//       },
//       '/api/coach-dashboard/marketing': {
//         adSpent: '0.00',
//         costPerLead: '0.00',
//         roas: '0.00'
//       },
//       '/api/coach-dashboard/financial': {
//         totalRevenue: '0.00',
//         income: '0.00',
//         expense: '0.00',
//         netProfit: '0.00',
//         profitability: '0.00',
//         totalSales: 0
//       },
//       '/api/coach-dashboard/team': {
//         leaderboard: [
//           { id: 1, name: 'Meenu', conversion: 0, revenue: 0 },
//           { id: 2, name: 'Jaspreet', conversion: 0, revenue: 0 },
//           { id: 3, name: 'Shivam', conversion: 0, revenue: 0 }
//         ]
//       },
//       '/api/coach-dashboard/performance': {
//         totalLeads: 137,
//         customers: 0,
//         conversionRate: 0.00
//       },
//       '/api/coach-dashboard/trends': {
//         labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
//         revenue: [1000, 1200, 800, 1500, 2000, 1800],
//         leads: [50, 60, 40, 75, 100, 90]
//       },
//       '/api/coach-dashboard/alerts': [
//         { type: 'warning', message: 'WhatsApp Official API quota is running low' },
//         { type: 'info', message: 'You have 1 overdue follow-up task' }
//       ],
//       '/api/coach-dashboard/ai-insights': {
//         insights: [
//           {
//             title: 'Lead Conversion Opportunity',
//             description: 'Your cold leads conversion rate can be improved by 25% with targeted follow-ups.',
//             recommendation: 'Focus on warm lead nurturing campaigns'
//           },
//           {
//             title: 'Marketing ROI',
//             description: 'Current marketing spend efficiency is below average.',
//             recommendation: 'Review and optimize ad targeting parameters'
//           }
//         ]
//       },
//       '/api/coach-dashboard/kpis': {
//         leadQuality: 7.5,
//         responseTime: 2.3,
//         customerSatisfaction: 8.9,
//         teamEfficiency: 6.7
//       },
//       '/api/coach-dashboard/real-time': {
//         activeUsers: 12,
//         ongoingCalls: 3,
//         pendingTasks: 8
//       }
//     };

//     return mockResponses[endpoint] || {};
//   };

//   // Fetch all dashboard data
//   const fetchDashboardData = async (isRefresh = false) => {
//     if (!token) {
//       setError('Authentication token not found');
//       setLoading(false);
//       return;
//     }

//     try {
//       if (isRefresh) {
//         setRefreshing(true);
//       } else {
//         setLoading(true);
//       }
//       setError(null);

//       // Fetch all dashboard data in parallel
//       const [
//         overview,
//         leads,
//         tasks,
//         marketing,
//         financial,
//         team,
//         performance,
//         trends,
//         alerts,
//         aiInsights,
//         kpis,
//         realTime,
//         widgets
//       ] = await Promise.allSettled([
//         makeApiCall('/api/coach-dashboard/overview'),
//         makeApiCall('/api/coach-dashboard/leads'),
//         makeApiCall('/api/coach-dashboard/tasks'),
//         makeApiCall('/api/coach-dashboard/marketing'),
//         makeApiCall('/api/coach-dashboard/financial'),
//         makeApiCall('/api/coach-dashboard/team'),
//         makeApiCall('/api/coach-dashboard/performance'),
//         makeApiCall('/api/coach-dashboard/trends'),
//         makeApiCall('/api/coach-dashboard/alerts'),
//         makeApiCall('/api/coach-dashboard/ai-insights'),
//         makeApiCall('/api/coach-dashboard/kpis'),
//         makeApiCall('/api/coach-dashboard/real-time'),
//         makeApiCall('/api/coach-dashboard/widgets')
//       ]);

//       // Process results and handle errors gracefully
//       setDashboardData({
//         overview: overview.status === 'fulfilled' ? overview.value : getMockData('/api/coach-dashboard/overview'),
//         leads: leads.status === 'fulfilled' ? leads.value : getMockData('/api/coach-dashboard/leads'),
//         tasks: tasks.status === 'fulfilled' ? tasks.value : getMockData('/api/coach-dashboard/tasks'),
//         marketing: marketing.status === 'fulfilled' ? marketing.value : getMockData('/api/coach-dashboard/marketing'),
//         financial: financial.status === 'fulfilled' ? financial.value : getMockData('/api/coach-dashboard/financial'),
//         team: team.status === 'fulfilled' ? team.value : getMockData('/api/coach-dashboard/team'),
//         performance: performance.status === 'fulfilled' ? performance.value : getMockData('/api/coach-dashboard/performance'),
//         trends: trends.status === 'fulfilled' ? trends.value : getMockData('/api/coach-dashboard/trends'),
//         alerts: alerts.status === 'fulfilled' ? alerts.value : getMockData('/api/coach-dashboard/alerts'),
//         aiInsights: aiInsights.status === 'fulfilled' ? aiInsights.value : getMockData('/api/coach-dashboard/ai-insights'),
//         kpis: kpis.status === 'fulfilled' ? kpis.value : getMockData('/api/coach-dashboard/kpis'),
//         realTime: realTime.status === 'fulfilled' ? realTime.value : getMockData('/api/coach-dashboard/real-time'),
//         widgets: widgets.status === 'fulfilled' ? widgets.value : null,
//       });

//       setLastUpdated(new Date());
//     } catch (err) {
//       setError('Failed to fetch dashboard data');
//       console.error('Dashboard fetch error:', err);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   // Export data function
//   const exportData = async (format = 'csv', timeRange = 30) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/coach-dashboard/export`, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ format, timeRange })
//       });

//       if (response.ok) {
//         const blob = await response.blob();
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = `dashboard-data-${new Date().toISOString().split('T')[0]}.${format}`;
//         document.body.appendChild(a);
//         a.click();
//         window.URL.revokeObjectURL(url);
//         document.body.removeChild(a);
//       }
//     } catch (error) {
//       console.error('Export error:', error);
//       alert('Export failed. Please try again.');
//     }
//   };

//   // Auto-refresh for real-time data
//   useEffect(() => {
//     fetchDashboardData();

//     // Set up auto-refresh every 5 minutes
//     const interval = setInterval(() => {
//       fetchDashboardData(true);
//     }, 5 * 60 * 1000);

//     return () => clearInterval(interval);
//   }, [token]);

//   // Chart data generators with API data
//   const generateOpportunitiesData = () => {
//     const leads = dashboardData.leads;
//     if (!leads) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }] };
    
//     return {
//       datasets: [{
//         data: [
//           leads.coldLeads || 0,
//           leads.warmLeads || 0,
//           leads.hotLeads || 0
//         ],
//         backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'],
//         borderWidth: 0
//       }]
//     };
//   };

//   const generateSalesData = () => {
//     const performance = dashboardData.performance;
//     if (!performance) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }] };
    
//     return {
//       datasets: [{
//         data: [
//           performance.totalLeads || 0,
//           performance.customers || 0,
//           Math.round(performance.conversionRate || 0)
//         ],
//         backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'],
//         borderWidth: 0
//       }]
//     };
//   };

//   const generateFollowUpsData = () => {
//     const tasks = dashboardData.tasks;
//     if (!tasks) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }] };
    
//     return {
//       datasets: [{
//         data: [
//           tasks.upcoming || 0,
//           tasks.overdue || 0,
//           tasks.completed || 0
//         ],
//         backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'],
//         borderWidth: 0
//       }]
//     };
//   };

//   const generateWhatsAppDevicesData = () => {
//     const devices = dashboardData.overview?.whatsappDevices;
//     if (!devices) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#667eea', '#36A2EB', '#4BC0C0'], borderWidth: 0 }] };
    
//     return {
//       datasets: [{
//         data: [
//           devices.automation || 0,
//           devices.single || 0,
//           devices.bulk || 0
//         ],
//         backgroundColor: ['#667eea', '#36A2EB', '#4BC0C0'],
//         borderWidth: 0
//       }]
//     };
//   };

//   const generateWhatsAppOfficialData = () => {
//     const official = dashboardData.overview?.whatsappOfficial;
//     if (!official) return { datasets: [{ data: [0, 250], backgroundColor: ['#36A2EB', '#E9ECEF'], borderWidth: 0 }] };
    
//     return {
//       datasets: [{
//         data: [
//           official.sent || 0,
//           official.remaining || 250
//         ],
//         backgroundColor: ['#36A2EB', '#E9ECEF'],
//         borderWidth: 0
//       }]
//     };
//   };

//   // Common chart options
//   const commonChartOptions = (centerText) => ({
//     cutout: '80%',
//     plugins: { 
//       legend: { display: false }, 
//       tooltip: { enabled: true }, 
//       centerText: { text: centerText } 
//     },
//     maintainAspectRatio: false,
//   });

//   // Loading component
//   if (loading) {
//     return (
//       <div className="dashboard-body">
//         <div className="loading-container" style={{ 
//           display: 'flex', 
//           justifyContent: 'center', 
//           alignItems: 'center', 
//           height: '50vh',
//           flexDirection: 'column',
//           gap: '1rem'
//         }}>
//           <FaSpinner className="fa-spin" style={{ fontSize: '3rem', color: 'var(--primary)' }} />
//           <p>Loading dashboard data...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error component
//   if (error && !dashboardData.overview) {
//     return (
//       <div className="dashboard-body">
//         <div className="error-container" style={{ 
//           display: 'flex', 
//           justifyContent: 'center', 
//           alignItems: 'center', 
//           height: '50vh',
//           flexDirection: 'column',
//           gap: '1rem'
//         }}>
//           <FaExclamationTriangle style={{ fontSize: '3rem', color: 'var(--danger)' }} />
//           <p>{error}</p>
//           <button onClick={() => fetchDashboardData()} className="edit-dashboard-btn">
//             <FaSyncAlt /> Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const { overview, leads, tasks, marketing, financial, team, performance, trends, alerts, kpis } = dashboardData;

//   return (
//     <div className="dashboard-body">
//       {/* Header Section */}
//       <div className="dashboard-header">
//         <h1>Welcome {user?.name || 'User'} 👋</h1>
//         <div className="header-actions">
//           <div className="date-range">
//             📅 {new Date(Date.now() - 30*24*60*60*1000).toLocaleDateString()} - {new Date().toLocaleDateString()}
//           </div>
//           <button 
//             className="edit-dashboard-btn" 
//             onClick={() => exportData('csv', 30)}
//             title="Export Dashboard Data"
//           >
//             <FaDownload /> Export Data
//           </button>
//           <button 
//             className="edit-dashboard-btn" 
//             onClick={() => fetchDashboardData(true)}
//             disabled={refreshing}
//             title="Refresh Dashboard"
//           >
//             {refreshing ? <FaSpinner className="fa-spin" /> : <FaSyncAlt />} 
//             {refreshing ? 'Refreshing...' : 'Refresh'}
//           </button>
//         </div>
//       </div>

//       {/* Alerts Section */}
//       {alerts && alerts.length > 0 && (
//         <div className="alerts-container" style={{ marginBottom: '2rem' }}>
//           {alerts.map((alert, index) => (
//             <div key={index} className={`alert alert-${alert.type}`} style={{
//               padding: '1rem',
//               borderRadius: '8px',
//               marginBottom: '0.5rem',
//               backgroundColor: alert.type === 'warning' ? '#fff3cd' : 
//                              alert.type === 'error' ? '#f8d7da' : '#d1ecf1',
//               border: `1px solid ${alert.type === 'warning' ? '#ffeaa7' : 
//                                   alert.type === 'error' ? '#f5c6cb' : '#bee5eb'}`,
//               color: alert.type === 'warning' ? '#856404' : 
//                      alert.type === 'error' ? '#721c24' : '#0c5460'
//             }}>
//               <FaBell style={{ marginRight: '0.5rem' }} />
//               {alert.message}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Main Dashboard Grid */}
//       <div className="dashboard-grid">
//         {/* Total Opportunities Card */}
//         <div className="card">
//           <div className="card-header">
//             <h3>Total Opportunities</h3>
//             <span className="card-total">{leads?.totalOpportunities || 0}</span>
//           </div>
//           <div className="card-content chart-and-legend">
//             <div className="chart-container">
//               <Doughnut 
//                 data={generateOpportunitiesData()} 
//                 options={commonChartOptions((leads?.totalOpportunities || 0).toString())} 
//                 plugins={[centerTextPlugin]} 
//               />
//             </div>
//             <div className="legend">
//               <div className="legend-item">
//                 <span className="dot blue"></span>Cold Leads 
//                 <span className="legend-value">{leads?.coldLeads || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot red"></span>Warm Leads 
//                 <span className="legend-value">{leads?.warmLeads || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot green"></span>Hot Leads 
//                 <span className="legend-value">{leads?.hotLeads || 0}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Total Sales Card */}
//         <div className="card">
//           <div className="card-header">
//             <h3>Total Sales</h3>
//             <span className="card-total">{financial?.totalSales || 0}</span>
//           </div>
//           <div className="card-content chart-and-legend">
//             <div className="chart-container">
//               <Doughnut 
//                 data={generateSalesData()} 
//                 options={commonChartOptions((performance?.totalLeads || 0).toString())} 
//                 plugins={[centerTextPlugin]} 
//               />
//             </div>
//             <div className="legend">
//               <div className="legend-item">
//                 <span className="dot blue"></span>Total Leads 
//                 <span className="legend-value">{performance?.totalLeads || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot red"></span>Customers 
//                 <span className="legend-value">{performance?.customers || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot green"></span>Conversion % 
//                 <span className="legend-value">{performance?.conversionRate || 0}%</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Total Follow Ups Card */}
//         <div className="card">
//           <div className="card-header">
//             <h3>Total Follow Ups</h3>
//             <span className="card-total">{tasks?.totalFollowUps || 0}</span>
//           </div>
//           <div className="card-content chart-and-legend">
//             <div className="chart-container">
//               <Doughnut 
//                 data={generateFollowUpsData()} 
//                 options={commonChartOptions((tasks?.totalFollowUps || 0).toString())} 
//                 plugins={[centerTextPlugin]} 
//               />
//             </div>
//             <div className="legend">
//               <div className="legend-item">
//                 <span className="dot blue"></span>Upcoming 
//                 <span className="legend-value">{tasks?.upcoming || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot red-followup"></span>Overdue 
//                 <span className="legend-value">{tasks?.overdue || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot green"></span>Completed 
//                 <span className="legend-value">{tasks?.completed || 0}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* WhatsApp Devices Card */}
//         <div className="card">
//           <div className="card-header">
//             <h3>Total Active WhatsApp Devices</h3>
//             <span className="card-total">{overview?.whatsappDevices?.active || 0}</span>
//           </div>
//           <div className="card-content chart-and-legend">
//             <div className="chart-container">
//               <Doughnut 
//                 data={generateWhatsAppDevicesData()} 
//                 options={commonChartOptions((overview?.whatsappDevices?.total || 0).toString())} 
//                 plugins={[centerTextPlugin]} 
//               />
//             </div>
//             <div className="legend">
//               <div className="legend-item">
//                 <span className="dot dark-blue"></span>Automation 
//                 <span className="legend-value">{overview?.whatsappDevices?.automation || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot blue"></span>Single 
//                 <span className="legend-value">{overview?.whatsappDevices?.single || 0}</span>
//               </div>
//               <div className="legend-item">
//                 <span className="dot green"></span>Bulk/Scheduled 
//                 <span className="legend-value">{overview?.whatsappDevices?.bulk || 0}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* WhatsApp Official Card */}
//         <div className="card large-card">
//           <div className="card-header">
//             <h3>WhatsApp Official</h3>
//             <button className="today-stats-btn">
//               Last Updated: {lastUpdated.toLocaleTimeString()}
//             </button>
//           </div>
//           <div className="card-content whatsapp-official-content">
//             <div className="chart-container">
//               <Doughnut 
//                 data={generateWhatsAppOfficialData()} 
//                 options={commonChartOptions((overview?.whatsappOfficial?.remaining || 250).toString())} 
//                 plugins={[centerTextPlugin]} 
//               />
//             </div>
//             <div className="info-grid four-cols">
//               <div className="info-box">
//                 <FaStar className="info-icon" />
//                 <p>Quality Rating</p>
//                 <span className={`info-value ${overview?.whatsappOfficial?.qualityRating === 'Flagged' ? 'flagged' : ''}`}>
//                   {overview?.whatsappOfficial?.qualityRating || 'Good'}
//                 </span>
//               </div>
//               <div className="info-box">
//                 <FaClock className="info-icon" />
//                 <p>Remaining Quota</p>
//                 <span className="info-value">{overview?.whatsappOfficial?.remaining || 250}</span>
//               </div>
//               <div className="info-box">
//                 <FaPaperPlane className="info-icon" />
//                 <p>Sent</p>
//                 <span className="info-value">{overview?.whatsappOfficial?.sent || 0}</span>
//               </div>
//               <div className="info-box">
//                 <FaRupeeSign className="info-icon" />
//                 <p>Pricing</p>
//                 <span className="info-value">₹{overview?.whatsappOfficial?.pricing || '0.00'}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Marketing Card */}
//         <div className="card">
//           <div className="card-header">
//             <h3>Marketing</h3>
//           </div>
//           <div className="card-content marketing-content">
//             <div className="marketing-item main-spent">
//               <FaRegBuilding className="marketing-icon blue-icon"/>
//               <p>Ad Spent</p>
//               <span>₹{marketing?.adSpent || '0.00'}</span>
//             </div>
//             <div className="marketing-item">
//               <IoStatsChart className="marketing-icon green-icon"/>
//               <p>CPL (cost per lead)</p>
//               <span>₹{marketing?.costPerLead || '0.00'}</span>
//             </div>
//             <div className="marketing-item">
//               <FaChartLine className="marketing-icon orange-icon"/>
//               <p>ROAS (return on Ad Spent)</p>
//               <span>{marketing?.roas || '0.00'}</span>
//             </div>
//           </div>
//         </div>

//         {/* Revenue Card */}
//         <div className="card large-card">
//           <div className="card-header">
//             <h3>Total Revenue (Earned)</h3>
//             <span className="card-total revenue-total">₹{financial?.totalRevenue || '0.00'}</span>
//           </div>
//           <div className="card-content revenue-content">
//             <div className="info-box">
//               <IoWalletOutline className="info-icon" />
//               <p>Income</p>
//               <span className="info-value">₹{financial?.income || '0.00'}</span>
//             </div>
//             <div className="info-box">
//               <IoReceiptOutline className="info-icon" />
//               <p>Expense</p>
//               <span className="info-value">₹{financial?.expense || '0.00'}</span>
//             </div>
//             <div className="info-box">
//               <FaRegMoneyBillAlt className="info-icon" />
//               <p>Net Profit</p>
//               <span className="info-value">₹{financial?.netProfit || '0.00'}</span>
//             </div>
//             <div className="info-box">
//               <FaPercentage className="info-icon" />
//               <p>Profitability</p>
//               <span className="info-value">{financial?.profitability || '0.00'}%</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="bottom-section">
//         {/* Leaderboard Card */}
//         <div className="card leaderboard-card">
//           <div className="card-header no-border">
//             <FaTrophy />
//             <h3>Leaderboard</h3>
//           </div>
//           <div className="leaderboard-grid">
//             <div className="leaderboard-header-row">
//               <div><IoRocketSharp /> Ranking</div>
//               <div><FaUserFriends /> Name</div>
//               <div><FaBullseye /> Conversion</div>
//               <div><FaFunnelDollar /> Revenue</div>
//             </div>
//             {team?.leaderboard?.slice(0, 3).map((member, index) => (
//               <div key={member.id} className="leaderboard-row">
//                 <div>
//                   <FaMedal className={
//                     index === 0 ? 'rank-gold' :
//                     index === 1 ? 'rank-silver' : 'rank-bronze'
//                   } />
//                 </div>
//                 <div>{member.name}</div>
//                 <div>{member.conversion || 0}</div>
//                 <div>₹{member.revenue || 0}</div>
//               </div>
//             )) || (
//               ['Meenu', 'Jaspreet', 'Shivam'].map((name, index) => (
//                 <div key={index} className="leaderboard-row">
//                   <div>
//                     <FaMedal className={
//                       index === 0 ? 'rank-gold' :
//                       index === 1 ? 'rank-silver' : 'rank-bronze'
//                     } />
//                   </div>
//                   <div>{name}</div>
//                   <div>0</div>
//                   <div>₹0</div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Webinar Stats Card */}
//         <div className="card">
//           <div className="card-header no-border">
//             <h3>Webinar Stats 0% <span className="coming-soon">(Coming Soon)</span></h3>
//           </div>
//           <div className="webinar-content">
//             <div className="stat-box-grid">
//               <div className="stat-box">
//                 <IoPeopleOutline className="stat-icon red" />
//                 <p>Registrations</p>
//                 <span>0</span>
//               </div>
//               <div className="stat-box">
//                 <IoDocumentTextOutline className="stat-icon orange" />
//                 <p>Show-up</p>
//                 <span>0</span>
//               </div>
//               <div className="stat-box">
//                 <IoBarChart className="stat-icon blue" />
//                 <p>During pitch</p>
//                 <span>0</span>
//               </div>
//               <div className="stat-box">
//                 <IoStatsChart className="stat-icon green" />
//                 <p>Sales</p>
//                 <span>0</span>
//               </div>
//             </div>
//             <div className="funnel-container">
//               <div className="funnel-stage red-funnel"><p>0 (0%)</p></div>
//               <div className="funnel-stage orange-funnel"><p>0 (0%)</p></div>
//               <div className="funnel-stage green-funnel"><p>0 (0%)</p></div>
//             </div>
//           </div>
//         </div>

//         {/* Email Stats Card */}
//         <div className="card">
//           <div className="card-header no-border">
//             <h3>Email Stats <span className="coming-soon">(Coming Soon)</span></h3>
//           </div>
//           <div className="stat-box-grid seven-cols">
//             <div className="stat-box">
//               <IoPeopleOutline className="stat-icon" />
//               <p>Subscribers</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <IoMailOutline className="stat-icon" />
//               <p>Sent</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <FaCheckCircle className="stat-icon" />
//               <p>Delivered</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <FaTimesCircle className="stat-icon" />
//               <p>Failed</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <FaEnvelopeOpenText className="stat-icon" />
//               <p>Avg Open Rate</p>
//               <span>0%</span>
//             </div>
//             <div className="stat-box">
//               <FaBan className="stat-icon" />
//               <p>Unsubscribes</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <FaCheckCircle className="stat-icon" />
//               <p>Active</p>
//               <span>0</span>
//             </div>
//           </div>
//         </div>

//         {/* Automation Stats Card */}
//         <div className="card">
//           <div className="card-header no-border">
//             <h3>Automation Stats <span className="coming-soon">(Coming Soon)</span></h3>
//           </div>
//           <div className="stat-box-grid four-cols">
//             <div className="stat-box">
//               <FaCheckCircle className="stat-icon" />
//               <p>Active</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <FaTimesCircle className="stat-icon red-text" />
//               <p>Disabled</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <IoInfiniteOutline className="stat-icon" />
//               <p>Tasks Executed</p>
//               <span>0</span>
//             </div>
//             <div className="stat-box">
//               <IoTimeOutline className="stat-icon" />
//               <p>Time Saved</p>
//               <span>0h</span>
//             </div>
//           </div>
//         </div>

//         {/* KPIs Card */}
//         {kpis && (
//           <div className="card">
//             <div className="card-header no-border">
//               <h3>Key Performance Indicators</h3>
//             </div>
//             <div className="stat-box-grid four-cols">
//               {Object.entries(kpis).map(([key, value]) => (
//                 <div key={key} className="stat-box">
//                   <IoStatsChart className="stat-icon" />
//                   <p>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</p>
//                   <span>{typeof value === 'number' ? value.toFixed(1) : value}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* AI Insights Card */}
//         {dashboardData.aiInsights?.insights && (
//           <div className="card large-card">
//             <div className="card-header no-border">
//               <h3>🤖 AI Insights & Recommendations</h3>
//             </div>
//             <div className="ai-insights-content">
//               {dashboardData.aiInsights.insights.map((insight, index) => (
//                 <div key={index} className="insight-item" style={{
//                   padding: '1rem',
//                   borderRadius: '8px',
//                   backgroundColor: '#f8f9fa',
//                   marginBottom: '0.5rem',
//                   borderLeft: '4px solid var(--primary)'
//                 }}>
//                   <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>
//                     {insight.title}
//                   </h4>
//                   <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
//                     {insight.description}
//                   </p>
//                   {insight.recommendation && (
//                     <small style={{ 
//                       color: 'var(--success)', 
//                       fontWeight: 'bold',
//                       display: 'block',
//                       marginTop: '0.5rem'
//                     }}>
//                       💡 Recommendation: {insight.recommendation}
//                     </small>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Trends Chart */}
//         {trends && trends.labels && (
//           <div className="card large-card">
//             <div className="card-header no-border">
//               <h3>📈 Performance Trends</h3>
//             </div>
//             <div className="chart-container" style={{ height: '300px' }}>
//               <Line 
//                 data={{
//                   labels: trends.labels,
//                   datasets: [
//                     {
//                       label: 'Revenue (₹)',
//                       data: trends.revenue,
//                       borderColor: 'var(--primary)',
//                       backgroundColor: 'rgba(67, 97, 238, 0.1)',
//                       tension: 0.4,
//                       fill: true
//                     },
//                     {
//                       label: 'Leads',
//                       data: trends.leads,
//                       borderColor: 'var(--secondary)',
//                       backgroundColor: 'rgba(247, 37, 133, 0.1)',
//                       tension: 0.4,
//                       yAxisID: 'y1'
//                     }
//                   ]
//                 }}
//                 options={{
//                   responsive: true,
//                   maintainAspectRatio: false,
//                   interaction: {
//                     mode: 'index',
//                     intersect: false,
//                   },
//                   plugins: {
//                     legend: {
//                       position: 'top',
//                     },
//                     title: {
//                       display: true,
//                       text: 'Monthly Performance Trends'
//                     }
//                   },
//                   scales: {
//                     x: {
//                       display: true,
//                       title: {
//                         display: true,
//                         text: 'Month'
//                       }
//                     },
//                     y: {
//                       type: 'linear',
//                       display: true,
//                       position: 'left',
//                       title: {
//                         display: true,
//                         text: 'Revenue (₹)'
//                       }
//                     },
//                     y1: {
//                       type: 'linear',
//                       display: true,
//                       position: 'right',
//                       title: {
//                         display: true,
//                         text: 'Leads Count'
//                       },
//                       grid: {
//                         drawOnChartArea: false,
//                       },
//                     }
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         )}

//         {/* Real-time Stats */}
//         {dashboardData.realTime && (
//           <div className="card">
//             <div className="card-header no-border">
//               <h3>🔴 Real-time Stats</h3>
//             </div>
//             <div className="stat-box-grid three-cols">
//               <div className="stat-box">
//                 <FaEye className="stat-icon green" />
//                 <p>Active Users</p>
//                 <span>{dashboardData.realTime.activeUsers || 0}</span>
//               </div>
//               <div className="stat-box">
//                 <IoStatsChart className="stat-icon blue" />
//                 <p>Ongoing Calls</p>
//                 <span>{dashboardData.realTime.ongoingCalls || 0}</span>
//               </div>
//               <div className="stat-box">
//                 <FaClock className="stat-icon orange" />
//                 <p>Pending Tasks</p>
//                 <span>{dashboardData.realTime.pendingTasks || 0}</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useState, useEffect } from 'react';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title 
} from 'chart.js';
import { useSelector } from 'react-redux';
import { 
  FaRupeeSign, 
  FaPaperPlane, 
  FaStar, 
  FaClock, 
  FaRegBuilding, 
  FaRegMoneyBillAlt, 
  FaChartLine, 
  FaPercentage, 
  FaMedal, 
  FaTrophy, 
  FaUserFriends, 
  FaBullseye, 
  FaFunnelDollar, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaEnvelopeOpenText, 
  FaBan,
  FaSpinner, 
  FaExclamationTriangle, 
  FaDownload, 
  FaSyncAlt,
  FaBell,
  FaEye,
  FaEdit
} from 'react-icons/fa';
import { 
  IoStatsChart, 
  IoReceiptOutline, 
  IoWalletOutline, 
  IoRocketSharp, 
  IoBarChart, 
  IoDocumentTextOutline, 
  IoPeopleOutline, 
  IoMailOutline, 
  IoMailUnreadOutline, 
  IoTimeOutline, 
  IoInfiniteOutline, 
  IoTrendingUp, 
  IoTrendingDown
} from 'react-icons/io5';
import './dashboard.css';

// Chart.js को रजिस्टर करें
ChartJS.register(
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title
);

// API Base URL
const API_BASE_URL = 'https://api.funnelseye.com';

// Center text plugin for donut charts
const centerTextPlugin = {
  id: 'centerText',
  afterDraw: (chart) => {
    if (chart.config.options.plugins.centerText?.text) {
      const ctx = chart.ctx;
      const { top, left, width, height } = chart.chartArea;
      const text = chart.config.options.plugins.centerText.text;
      
      ctx.save();
      ctx.font = 'bold 24px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const textX = left + width / 2;
      const textY = top + height / 2;
      ctx.fillText(text, textX, textY);
      ctx.restore();
    }
  },
};

const Dashboard = () => {
  const { user, token } = useSelector(state => state.auth) || { 
    user: { id: null, name: 'Testing', email: 'test@example.com' }, 
    token: null 
  };

  // Coach ID extract करें - user.id या user.coachId से
  const coachId = user?.id || user?.coachId || user?.userId || null;

  // State management
  const [dashboardData, setDashboardData] = useState({
    overview: null,
    leads: null,
    tasks: null,
    marketing: null,
    financial: null,
    team: null,
    performance: null,
    trends: null,
    alerts: null,
    aiInsights: null,
    kpis: null,
    realTime: null,
    widgets: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  // Console log function for debugging
  const logData = (endpoint, data, status = 'success') => {
    const timestamp = new Date().toISOString();
    console.group(`🚀 API Call: ${endpoint}`);
    console.log(`⏰ Timestamp: ${timestamp}`);
    console.log(`📊 Status: ${status}`);
    console.log(`👤 Coach ID: ${coachId}`);
    console.log(`🔑 Token: ${token ? 'Present' : 'Missing'}`);
    console.log(`📈 Data:`, data);
    console.groupEnd();
  };

  // API Service Functions - सभी एक ही file में
  const makeApiCall = async (endpoint) => {
    try {
      console.log(`🔄 Making API call to: ${API_BASE_URL}${endpoint}`);
      console.log(`👤 Coach ID: ${coachId}`);
      console.log(`🔑 Token: ${token ? 'Present' : 'Missing'}`);

      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      // Coach ID को header में add करें
      if (coachId) {
        headers['X-Coach-ID'] = coachId;
        headers['Coach-ID'] = coachId; // Backup header
      }

      console.log('📤 Request Headers:', headers);

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: headers,
      });
      
      console.log(`📥 Response Status: ${response.status} ${response.statusText}`);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
      }
      
      const data = await response.json();
      logData(endpoint, data, 'success');
      return data;
    } catch (error) {
      console.error(`❌ Error fetching ${endpoint}:`, error);
      logData(endpoint, error.message, 'error');
      // Return mock data in case of error for demo purposes
      const mockData = getMockData(endpoint);
      logData(endpoint, mockData, 'fallback-mock');
      return mockData;
    }
  };

  // Mock data function for fallback
  const getMockData = (endpoint) => {
    const mockResponses = {
      '/api/coach-dashboard/overview': {
        coachId: coachId,
        whatsappDevices: {
          active: 4,
          total: 290,
          automation: 290,
          single: 0,
          bulk: 0
        },
        whatsappOfficial: {
          sent: 0,
          remaining: 250,
          qualityRating: 'Good',
          pricing: '0.00'
        },
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/leads': {
        coachId: coachId,
        totalOpportunities: 136,
        coldLeads: 136,
        warmLeads: 0,
        hotLeads: 0,
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/tasks': {
        coachId: coachId,
        totalFollowUps: 1,
        upcoming: 0,
        overdue: 1,
        completed: 0,
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/marketing': {
        coachId: coachId,
        adSpent: '0.00',
        costPerLead: '0.00',
        roas: '0.00',
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/financial': {
        coachId: coachId,
        totalRevenue: '0.00',
        income: '0.00',
        expense: '0.00',
        netProfit: '0.00',
        profitability: '0.00',
        totalSales: 0,
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/team': {
        coachId: coachId,
        leaderboard: [
          { id: 1, name: 'Meenu', conversion: 0, revenue: 0 },
          { id: 2, name: 'Jaspreet', conversion: 0, revenue: 0 },
          { id: 3, name: 'Shivam', conversion: 0, revenue: 0 }
        ],
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/performance': {
        coachId: coachId,
        totalLeads: 137,
        customers: 0,
        conversionRate: 0.00,
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/trends': {
        coachId: coachId,
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        revenue: [1000, 1200, 800, 1500, 2000, 1800],
        leads: [50, 60, 40, 75, 100, 90],
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/alerts': [
        { 
          type: 'warning', 
          message: 'WhatsApp Official API quota is running low',
          coachId: coachId,
          timestamp: new Date().toISOString()
        },
        { 
          type: 'info', 
          message: 'You have 1 overdue follow-up task',
          coachId: coachId,
          timestamp: new Date().toISOString()
        }
      ],
      '/api/coach-dashboard/ai-insights': {
        coachId: coachId,
        insights: [
          {
            title: 'Lead Conversion Opportunity',
            description: 'Your cold leads conversion rate can be improved by 25% with targeted follow-ups.',
            recommendation: 'Focus on warm lead nurturing campaigns'
          },
          {
            title: 'Marketing ROI',
            description: 'Current marketing spend efficiency is below average.',
            recommendation: 'Review and optimize ad targeting parameters'
          }
        ],
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/kpis': {
        coachId: coachId,
        leadConversionRate: 7.5,
        taskCompletionRate: 85.2,
        revenuePerLead: 1250,
        avgTaskDuration: 2.3,
        customerSatisfaction: 8.9,
        timestamp: new Date().toISOString()
      },
      '/api/coach-dashboard/real-time': {
        coachId: coachId,
        activeUsers: Math.floor(Math.random() * 20) + 5, // Random for real-time effect
        ongoingCalls: Math.floor(Math.random() * 10),
        pendingTasks: Math.floor(Math.random() * 15) + 3,
        timestamp: new Date().toISOString()
      }
    };

    return mockResponses[endpoint] || { coachId, timestamp: new Date().toISOString() };
  };

  // Fetch all dashboard data
  const fetchDashboardData = async (isRefresh = false) => {
    if (!token) {
      setError('Authentication token not found');
      setLoading(false);
      console.error('❌ No authentication token found');
      return;
    }

    if (!coachId) {
      console.warn('⚠️ Coach ID not found in user data');
    }

    try {
      if (isRefresh) {
        setRefreshing(true);
        console.log('🔄 Refreshing dashboard data...');
      } else {
        setLoading(true);
        console.log('🚀 Initial dashboard data fetch...');
      }
      setError(null);

      console.group('📊 Dashboard Data Fetch Started');
      console.log(`👤 Coach ID: ${coachId}`);
      console.log(`🔑 Token: ${token ? 'Present' : 'Missing'}`);
      console.log(`⏰ Timestamp: ${new Date().toISOString()}`);

      // Fetch all dashboard data in parallel
      const endpoints = [
        '/api/coach-dashboard/overview',
        '/api/coach-dashboard/leads',
        '/api/coach-dashboard/tasks',
        '/api/coach-dashboard/marketing',
        '/api/coach-dashboard/financial',
        '/api/coach-dashboard/team',
        '/api/coach-dashboard/performance',
        '/api/coach-dashboard/trends',
        '/api/coach-dashboard/alerts',
        '/api/coach-dashboard/ai-insights',
        '/api/coach-dashboard/kpis',
        '/api/coach-dashboard/real-time',
        '/api/coach-dashboard/widgets'
      ];

      console.log('📡 Fetching from endpoints:', endpoints);

      const [
        overview,
        leads,
        tasks,
        marketing,
        financial,
        team,
        performance,
        trends,
        alerts,
        aiInsights,
        kpis,
        realTime,
        widgets
      ] = await Promise.allSettled(endpoints.map(endpoint => makeApiCall(endpoint)));

      // Process results and handle errors gracefully
      const processedData = {
        overview: overview.status === 'fulfilled' ? overview.value : getMockData('/api/coach-dashboard/overview'),
        leads: leads.status === 'fulfilled' ? leads.value : getMockData('/api/coach-dashboard/leads'),
        tasks: tasks.status === 'fulfilled' ? tasks.value : getMockData('/api/coach-dashboard/tasks'),
        marketing: marketing.status === 'fulfilled' ? marketing.value : getMockData('/api/coach-dashboard/marketing'),
        financial: financial.status === 'fulfilled' ? financial.value : getMockData('/api/coach-dashboard/financial'),
        team: team.status === 'fulfilled' ? team.value : getMockData('/api/coach-dashboard/team'),
        performance: performance.status === 'fulfilled' ? performance.value : getMockData('/api/coach-dashboard/performance'),
        trends: trends.status === 'fulfilled' ? trends.value : getMockData('/api/coach-dashboard/trends'),
        alerts: alerts.status === 'fulfilled' ? alerts.value : getMockData('/api/coach-dashboard/alerts'),
        aiInsights: aiInsights.status === 'fulfilled' ? aiInsights.value : getMockData('/api/coach-dashboard/ai-insights'),
        kpis: kpis.status === 'fulfilled' ? kpis.value : getMockData('/api/coach-dashboard/kpis'),
        realTime: realTime.status === 'fulfilled' ? realTime.value : getMockData('/api/coach-dashboard/real-time'),
        widgets: widgets.status === 'fulfilled' ? widgets.value : null,
      };

      console.log('✅ All API calls completed');
      console.log('📈 Final processed data:', processedData);
      console.groupEnd();

      setDashboardData(processedData);
      setLastUpdated(new Date());

      // Real-time data console logging
      console.group('🔴 Real-time Dashboard State');
      console.log('📊 Current Dashboard Data:', processedData);
      console.log('⏰ Last Updated:', new Date().toISOString());
      console.log('👤 Coach ID:', coachId);
      console.groupEnd();

    } catch (err) {
      setError('Failed to fetch dashboard data');
      console.error('❌ Dashboard fetch error:', err);
      logData('fetchDashboardData', err.message, 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Export data function
  const exportData = async (format = 'csv', timeRange = 30) => {
    try {
      console.log(`📥 Exporting data in ${format} format for ${timeRange} days`);
      
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      if (coachId) {
        headers['X-Coach-ID'] = coachId;
        headers['Coach-ID'] = coachId;
      }

      const response = await fetch(`${API_BASE_URL}/api/coach-dashboard/export`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ format, timeRange, coachId })
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard-data-coach-${coachId}-${new Date().toISOString().split('T')[0]}.${format}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        console.log('✅ Data exported successfully');
      }
    } catch (error) {
      console.error('❌ Export error:', error);
      alert('Export failed. Please try again.');
    }
  };

  // Real-time data fetching with shorter intervals
  useEffect(() => {
    console.log('🚀 Dashboard component mounted');
    console.log('👤 User data:', user);
    console.log('🆔 Coach ID:', coachId);
    
    fetchDashboardData();

    // Set up auto-refresh every 30 seconds for real-time updates
    const interval = setInterval(() => {
      console.log('🔄 Auto-refresh triggered');
      fetchDashboardData(true);
    }, 30 * 1000); // 30 seconds for real-time updates

    return () => {
      clearInterval(interval);
      console.log('🛑 Dashboard component unmounted');
    };
  }, [token, coachId]);

  // Log state changes
  useEffect(() => {
    console.group('📊 Dashboard State Changed');
    console.log('📈 Dashboard Data:', dashboardData);
    console.log('⏰ Last Updated:', lastUpdated);
    console.log('🔄 Loading:', loading);
    console.log('🚨 Error:', error);
    console.groupEnd();
  }, [dashboardData, lastUpdated, loading, error]);

  // Chart data generators with API data
  const generateOpportunitiesData = () => {
    const leads = dashboardData.leads;
    if (!leads) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }] };
    
    const chartData = {
      datasets: [{
        data: [
          leads.coldLeads || 0,
          leads.warmLeads || 0,
          leads.hotLeads || 0
        ],
        backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'],
        borderWidth: 0
      }]
    };

    console.log('📊 Opportunities Chart Data:', chartData);
    return chartData;
  };

  const generateSalesData = () => {
    const performance = dashboardData.performance;
    if (!performance) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }] };
    
    const chartData = {
      datasets: [{
        data: [
          performance.totalLeads || 0,
          performance.customers || 0,
          Math.round(performance.conversionRate || 0)
        ],
        backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'],
        borderWidth: 0
      }]
    };

    console.log('📊 Sales Chart Data:', chartData);
    return chartData;
  };

  const generateFollowUpsData = () => {
    const tasks = dashboardData.tasks;
    if (!tasks) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'], borderWidth: 0 }] };
    
    const chartData = {
      datasets: [{
        data: [
          tasks.upcoming || 0,
          tasks.overdue || 0,
          tasks.completed || 0
        ],
        backgroundColor: ['#36A2EB', '#FF6384', '#4BC0C0'],
        borderWidth: 0
      }]
    };

    console.log('📊 Follow-ups Chart Data:', chartData);
    return chartData;
  };

  const generateWhatsAppDevicesData = () => {
    const devices = dashboardData.overview?.whatsappDevices;
    if (!devices) return { datasets: [{ data: [0, 0, 0], backgroundColor: ['#667eea', '#36A2EB', '#4BC0C0'], borderWidth: 0 }] };
    
    const chartData = {
      datasets: [{
        data: [
          devices.automation || 0,
          devices.single || 0,
          devices.bulk || 0
        ],
        backgroundColor: ['#667eea', '#36A2EB', '#4BC0C0'],
        borderWidth: 0
      }]
    };

    console.log('📊 WhatsApp Devices Chart Data:', chartData);
    return chartData;
  };

  const generateWhatsAppOfficialData = () => {
    const official = dashboardData.overview?.whatsappOfficial;
    if (!official) return { datasets: [{ data: [0, 250], backgroundColor: ['#36A2EB', '#E9ECEF'], borderWidth: 0 }] };
    
    const chartData = {
      datasets: [{
        data: [
          official.sent || 0,
          official.remaining || 250
        ],
        backgroundColor: ['#36A2EB', '#E9ECEF'],
        borderWidth: 0
      }]
    };

    console.log('📊 WhatsApp Official Chart Data:', chartData);
    return chartData;
  };

  // Common chart options
  const commonChartOptions = (centerText) => ({
    cutout: '80%',
    plugins: { 
      legend: { display: false }, 
      tooltip: { enabled: true }, 
      centerText: { text: centerText } 
    },
    maintainAspectRatio: false,
  });

  // Format KPI name function
  const formatKpiName = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  // Format KPI value function
  const formatKpiValue = (value) => {
    if (typeof value === 'number') {
      return value.toFixed(1);
    }
    return String(value);
  };

  // Loading component
  if (loading) {
    return (
      <div className="dashboard-body">
        <div className="loading-container" style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <FaSpinner className="fa-spin" style={{ fontSize: '3rem', color: 'var(--primary)' }} />
          <p>Loading dashboard data...</p>
          <small>Coach ID: {coachId || 'Not found'}</small>
        </div>
      </div>
    );
  }

  // Error component
  if (error && !dashboardData.overview) {
    return (
      <div className="dashboard-body">
        <div className="error-container" style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <FaExclamationTriangle style={{ fontSize: '3rem', color: 'var(--danger)' }} />
          <p>{error}</p>
          <small>Coach ID: {coachId || 'Not found'}</small>
          <button onClick={() => fetchDashboardData()} className="edit-dashboard-btn">
            <FaSyncAlt /> Retry
          </button>
        </div>
      </div>
    );
  }

  const { overview, leads, tasks, marketing, financial, team, performance, trends, alerts, kpis } = dashboardData;

  return (
    <div className="dashboard-body">
      {/* Header Section */}
      <div className="dashboard-header">
        <h1>Welcome {user?.name || 'User'} 👋</h1>
        <div className="header-actions">
          <div className="date-range">
            📅 {new Date(Date.now() - 30*24*60*60*1000).toLocaleDateString()} - {new Date().toLocaleDateString()}
            {coachId && <small style={{ display: 'block', fontSize: '0.7rem', opacity: 0.7 }}>Coach ID: {coachId}</small>}
          </div>
          <button 
            className="edit-dashboard-btn" 
            onClick={() => exportData('csv', 30)}
            title="Export Dashboard Data"
          >
            <FaDownload /> Export Data
          </button>
          <button 
            className="edit-dashboard-btn" 
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            title="Refresh Dashboard"
          >
            {refreshing ? <FaSpinner className="fa-spin" /> : <FaSyncAlt />} 
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Real-time Status */}
      <div style={{ 
        background: 'linear-gradient(90deg, #4CAF50, #45a049)', 
        color: 'white', 
        padding: '0.5rem 1rem', 
        borderRadius: '8px', 
        marginBottom: '1rem',
        fontSize: '0.9rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span>🔴 Real-time Dashboard - Auto-refresh every 30s</span>
        <span>Last Updated: {lastUpdated.toLocaleTimeString()}</span>
      </div>

      {/* Alerts Section */}
      {alerts && Array.isArray(alerts) && alerts.length > 0 && (
        <div className="alerts-container" style={{ marginBottom: '2rem' }}>
          {alerts.map((alert, index) => (
            <div key={index} className={`alert alert-${alert.type}`} style={{
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '0.5rem',
              backgroundColor: alert.type === 'warning' ? '#fff3cd' : 
                             alert.type === 'error' ? '#f8d7da' : '#d1ecf1',
              border: `1px solid ${alert.type === 'warning' ? '#ffeaa7' : 
                                  alert.type === 'error' ? '#f5c6cb' : '#bee5eb'}`,
              color: alert.type === 'warning' ? '#856404' : 
                     alert.type === 'error' ? '#721c24' : '#0c5460'
            }}>
              <FaBell style={{ marginRight: '0.5rem' }} />
              {alert.message}
              {alert.timestamp && <small style={{ display: 'block', opacity: 0.7 }}>
                {new Date(alert.timestamp).toLocaleString()}
              </small>}
            </div>
          ))}
        </div>
      )}

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Total Opportunities Card */}
        <div className="card">
          <div className="card-header">
            <h3>Total Opportunities</h3>
            <span className="card-total">{leads?.totalOpportunities || 0}</span>
          </div>
          <div className="card-content chart-and-legend">
            <div className="chart-container">
              <Doughnut 
                data={generateOpportunitiesData()} 
                options={commonChartOptions((leads?.totalOpportunities || 0).toString())} 
                plugins={[centerTextPlugin]} 
              />
            </div>
            <div className="legend">
              <div className="legend-item">
                <span className="dot blue"></span>Cold Leads 
                <span className="legend-value">{leads?.coldLeads || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot red"></span>Warm Leads 
                <span className="legend-value">{leads?.warmLeads || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot green"></span>Hot Leads 
                <span className="legend-value">{leads?.hotLeads || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Total Sales Card */}
        <div className="card">
          <div className="card-header">
            <h3>Total Sales</h3>
            <span className="card-total">{financial?.totalSales || 0}</span>
          </div>
          <div className="card-content chart-and-legend">
            <div className="chart-container">
              <Doughnut 
                data={generateSalesData()} 
                options={commonChartOptions((performance?.totalLeads || 0).toString())} 
                plugins={[centerTextPlugin]} 
              />
            </div>
            <div className="legend">
              <div className="legend-item">
                <span className="dot blue"></span>Total Leads 
                <span className="legend-value">{performance?.totalLeads || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot red"></span>Customers 
                <span className="legend-value">{performance?.customers || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot green"></span>Conversion % 
                <span className="legend-value">{performance?.conversionRate || 0}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Total Follow Ups Card */}
        <div className="card">
          <div className="card-header">
            <h3>Total Follow Ups</h3>
            <span className="card-total">{tasks?.totalFollowUps || 0}</span>
          </div>
          <div className="card-content chart-and-legend">
            <div className="chart-container">
              <Doughnut 
                data={generateFollowUpsData()} 
                options={commonChartOptions((tasks?.totalFollowUps || 0).toString())} 
                plugins={[centerTextPlugin]} 
              />
            </div>
            <div className="legend">
              <div className="legend-item">
                <span className="dot blue"></span>Upcoming 
                <span className="legend-value">{tasks?.upcoming || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot red-followup"></span>Overdue 
                <span className="legend-value">{tasks?.overdue || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot green"></span>Completed 
                <span className="legend-value">{tasks?.completed || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Devices Card */}
        <div className="card">
          <div className="card-header">
            <h3>Total Active WhatsApp Devices</h3>
            <span className="card-total">{overview?.whatsappDevices?.active || 0}</span>
          </div>
          <div className="card-content chart-and-legend">
            <div className="chart-container">
              <Doughnut 
                data={generateWhatsAppDevicesData()} 
                options={commonChartOptions((overview?.whatsappDevices?.total || 0).toString())} 
                plugins={[centerTextPlugin]} 
              />
            </div>
            <div className="legend">
              <div className="legend-item">
                <span className="dot dark-blue"></span>Automation 
                <span className="legend-value">{overview?.whatsappDevices?.automation || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot blue"></span>Single 
                <span className="legend-value">{overview?.whatsappDevices?.single || 0}</span>
              </div>
              <div className="legend-item">
                <span className="dot green"></span>Bulk/Scheduled 
                <span className="legend-value">{overview?.whatsappDevices?.bulk || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Official Card */}
        <div className="card large-card">
          <div className="card-header">
            <h3>WhatsApp Official</h3>
            <button className="today-stats-btn">
              🔴 Real-time: {lastUpdated.toLocaleTimeString()}
            </button>
          </div>
          <div className="card-content whatsapp-official-content">
            <div className="chart-container">
              <Doughnut 
                data={generateWhatsAppOfficialData()} 
                options={commonChartOptions((overview?.whatsappOfficial?.remaining || 250).toString())} 
                plugins={[centerTextPlugin]} 
              />
            </div>
            <div className="info-grid four-cols">
              <div className="info-box">
                <FaStar className="info-icon" />
                <p>Quality Rating</p>
                <span className={`info-value ${overview?.whatsappOfficial?.qualityRating === 'Flagged' ? 'flagged' : ''}`}>
                  {overview?.whatsappOfficial?.qualityRating || 'Good'}
                </span>
              </div>
              <div className="info-box">
                <FaClock className="info-icon" />
                <p>Remaining Quota</p>
                <span className="info-value">{overview?.whatsappOfficial?.remaining || 250}</span>
              </div>
              <div className="info-box">
                <FaPaperPlane className="info-icon" />
                <p>Sent</p>
                <span className="info-value">{overview?.whatsappOfficial?.sent || 0}</span>
              </div>
              <div className="info-box">
                <FaRupeeSign className="info-icon" />
                <p>Pricing</p>
                <span className="info-value">₹{overview?.whatsappOfficial?.pricing || '0.00'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Card */}
        <div className="card">
          <div className="card-header">
            <h3>Marketing</h3>
          </div>
          <div className="card-content marketing-content">
            <div className="marketing-item main-spent">
              <FaRegBuilding className="marketing-icon blue-icon"/>
              <p>Ad Spent</p>
              <span>₹{marketing?.adSpent || '0.00'}</span>
            </div>
            <div className="marketing-item">
              <IoStatsChart className="marketing-icon green-icon"/>
              <p>CPL (cost per lead)</p>
              <span>₹{marketing?.costPerLead || '0.00'}</span>
            </div>
            <div className="marketing-item">
              <FaChartLine className="marketing-icon orange-icon"/>
              <p>ROAS (return on Ad Spent)</p>
              <span>{marketing?.roas || '0.00'}</span>
            </div>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="card large-card">
          <div className="card-header">
            <h3>Total Revenue (Earned)</h3>
            <span className="card-total revenue-total">₹{financial?.totalRevenue || '0.00'}</span>
          </div>
          <div className="card-content revenue-content">
            <div className="info-box">
              <IoWalletOutline className="info-icon" />
              <p>Income</p>
              <span className="info-value">₹{financial?.income || '0.00'}</span>
            </div>
            <div className="info-box">
              <IoReceiptOutline className="info-icon" />
              <p>Expense</p>
              <span className="info-value">₹{financial?.expense || '0.00'}</span>
            </div>
            <div className="info-box">
              <FaRegMoneyBillAlt className="info-icon" />
              <p>Net Profit</p>
              <span className="info-value">₹{financial?.netProfit || '0.00'}</span>
            </div>
            <div className="info-box">
              <FaPercentage className="info-icon" />
              <p>Profitability</p>
              <span className="info-value">{financial?.profitability || '0.00'}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        {/* Leaderboard Card */}
        <div className="card leaderboard-card">
          <div className="card-header no-border">
            <FaTrophy />
            <h3>Leaderboard</h3>
          </div>
          <div className="leaderboard-grid">
            <div className="leaderboard-header-row">
              <div><IoRocketSharp /> Ranking</div>
              <div><FaUserFriends /> Name</div>
              <div><FaBullseye /> Conversion</div>
              <div><FaFunnelDollar /> Revenue</div>
            </div>
            {team?.leaderboard?.slice(0, 3).map((member, index) => (
              <div key={member.id} className="leaderboard-row">
                <div>
                  <FaMedal className={
                    index === 0 ? 'rank-gold' :
                    index === 1 ? 'rank-silver' : 'rank-bronze'
                  } />
                </div>
                <div>{member.name}</div>
                <div>{member.conversion || 0}</div>
                <div>₹{member.revenue || 0}</div>
              </div>
            )) || (
              ['Meenu', 'Jaspreet', 'Shivam'].map((name, index) => (
                <div key={index} className="leaderboard-row">
                  <div>
                    <FaMedal className={
                      index === 0 ? 'rank-gold' :
                      index === 1 ? 'rank-silver' : 'rank-bronze'
                    } />
                  </div>
                  <div>{name}</div>
                  <div>0</div>
                  <div>₹0</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Real-time Stats */}
        {dashboardData.realTime && (
          <div className="card">
            <div className="card-header no-border">
              <h3>🔴 Real-time Stats</h3>
            </div>
            <div className="stat-box-grid three-cols">
              <div className="stat-box">
                <FaEye className="stat-icon green" />
                <p>Active Users</p>
                <span>{dashboardData.realTime.activeUsers || 0}</span>
              </div>
              <div className="stat-box">
                <IoStatsChart className="stat-icon blue" />
                <p>Ongoing Calls</p>
                <span>{dashboardData.realTime.ongoingCalls || 0}</span>
              </div>
              <div className="stat-box">
                <FaClock className="stat-icon orange" />
                <p>Pending Tasks</p>
                <span>{dashboardData.realTime.pendingTasks || 0}</span>
              </div>
            </div>
          </div>
        )}

        {/* KPIs Card - FIX FOR OBJECT RENDERING ERROR */}
        {kpis && typeof kpis === 'object' && (
          <div className="card">
            <div className="card-header no-border">
              <h3>Key Performance Indicators</h3>
            </div>
            <div className="stat-box-grid four-cols">
              {Object.entries(kpis).filter(([key]) => key !== 'coachId' && key !== 'timestamp').map(([key, value]) => (
                <div key={key} className="stat-box">
                  <IoStatsChart className="stat-icon" />
                  <p>{formatKpiName(key)}</p>
                  <span>{formatKpiValue(value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Webinar Stats Card */}
        <div className="card">
          <div className="card-header no-border">
            <h3>Webinar Stats 0% <span className="coming-soon">(Coming Soon)</span></h3>
          </div>
          <div className="webinar-content">
            <div className="stat-box-grid">
              <div className="stat-box">
                <IoPeopleOutline className="stat-icon red" />
                <p>Registrations</p>
                <span>0</span>
              </div>
              <div className="stat-box">
                <IoDocumentTextOutline className="stat-icon orange" />
                <p>Show-up</p>
                <span>0</span>
              </div>
              <div className="stat-box">
                <IoBarChart className="stat-icon blue" />
                <p>During pitch</p>
                <span>0</span>
              </div>
              <div className="stat-box">
                <IoStatsChart className="stat-icon green" />
                <p>Sales</p>
                <span>0</span>
              </div>
            </div>
            <div className="funnel-container">
              <div className="funnel-stage red-funnel"><p>0 (0%)</p></div>
              <div className="funnel-stage orange-funnel"><p>0 (0%)</p></div>
              <div className="funnel-stage green-funnel"><p>0 (0%)</p></div>
            </div>
          </div>
        </div>

        {/* Email Stats Card */}
        <div className="card">
          <div className="card-header no-border">
            <h3>Email Stats <span className="coming-soon">(Coming Soon)</span></h3>
          </div>
          <div className="stat-box-grid seven-cols">
            <div className="stat-box">
              <IoPeopleOutline className="stat-icon" />
              <p>Subscribers</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <IoMailOutline className="stat-icon" />
              <p>Sent</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <FaCheckCircle className="stat-icon" />
              <p>Delivered</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <FaTimesCircle className="stat-icon" />
              <p>Failed</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <FaEnvelopeOpenText className="stat-icon" />
              <p>Avg Open Rate</p>
              <span>0%</span>
            </div>
            <div className="stat-box">
              <FaBan className="stat-icon" />
              <p>Unsubscribes</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <FaCheckCircle className="stat-icon" />
              <p>Active</p>
              <span>0</span>
            </div>
          </div>
        </div>

        {/* Automation Stats Card */}
        <div className="card">
          <div className="card-header no-border">
            <h3>Automation Stats <span className="coming-soon">(Coming Soon)</span></h3>
          </div>
          <div className="stat-box-grid four-cols">
            <div className="stat-box">
              <FaCheckCircle className="stat-icon" />
              <p>Active</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <FaTimesCircle className="stat-icon red-text" />
              <p>Disabled</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <IoInfiniteOutline className="stat-icon" />
              <p>Tasks Executed</p>
              <span>0</span>
            </div>
            <div className="stat-box">
              <IoTimeOutline className="stat-icon" />
              <p>Time Saved</p>
              <span>0h</span>
            </div>
          </div>
        </div>

        {/* AI Insights Card */}
        {dashboardData.aiInsights?.insights && Array.isArray(dashboardData.aiInsights.insights) && (
          <div className="card large-card">
            <div className="card-header no-border">
              <h3>🤖 AI Insights & Recommendations</h3>
            </div>
            <div className="ai-insights-content">
              {dashboardData.aiInsights.insights.map((insight, index) => (
                <div key={index} className="insight-item" style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  backgroundColor: '#f8f9fa',
                  marginBottom: '0.5rem',
                  borderLeft: '4px solid var(--primary)'
                }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>
                    {insight.title}
                  </h4>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
                    {insight.description}
                  </p>
                  {insight.recommendation && (
                    <small style={{ 
                      color: 'var(--success)', 
                      fontWeight: 'bold',
                      display: 'block',
                      marginTop: '0.5rem'
                    }}>
                      💡 Recommendation: {insight.recommendation}
                    </small>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trends Chart */}
        {trends && trends.labels && Array.isArray(trends.labels) && (
          <div className="card large-card">
            <div className="card-header no-border">
              <h3>📈 Performance Trends</h3>
            </div>
            <div className="chart-container" style={{ height: '300px' }}>
              <Line 
                data={{
                  labels: trends.labels,
                  datasets: [
                    {
                      label: 'Revenue (₹)',
                      data: trends.revenue || [],
                      borderColor: 'var(--primary)',
                      backgroundColor: 'rgba(67, 97, 238, 0.1)',
                      tension: 0.4,
                      fill: true
                    },
                    {
                      label: 'Leads',
                      data: trends.leads || [],
                      borderColor: 'var(--secondary)',
                      backgroundColor: 'rgba(247, 37, 133, 0.1)',
                      tension: 0.4,
                      yAxisID: 'y1'
                    }
                  ]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  interaction: {
                    mode: 'index',
                    intersect: false,
                  },
                  plugins: {
                    legend: {
                      position: 'top',
                    },
                    title: {
                      display: true,
                      text: 'Monthly Performance Trends'
                    }
                  },
                  scales: {
                    x: {
                      display: true,
                      title: {
                        display: true,
                        text: 'Month'
                      }
                    },
                    y: {
                      type: 'linear',
                      display: true,
                      position: 'left',
                      title: {
                        display: true,
                        text: 'Revenue (₹)'
                      }
                    },
                    y1: {
                      type: 'linear',
                      display: true,
                      position: 'right',
                      title: {
                        display: true,
                        text: 'Leads Count'
                      },
                      grid: {
                        drawOnChartArea: false,
                      },
                    }
                  }
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;