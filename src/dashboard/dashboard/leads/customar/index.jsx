// import React, { useState, useEffect, useMemo, useCallback } from 'react';
// import { DndProvider, useDrag, useDrop } from 'react-dnd';
// import { HTML5Backend } from 'react-dnd-html5-backend';
// import axios from 'axios';
// import { useSelector } from 'react-redux';

// // --- ICONS (Same as before) ---
// const IconTableView = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm15 2h-4v3h4V4zm0 4h-4v3h4V8zm0 4h-4v3h3a1 1 0 0 0 1-1v-2zm-5 3v-3H6v3h4zm-5 0v-3H1v2a1 1 0 0 0 1 1h3zm-4-4h4V8H1v3zm0-4h4V4H1v3zm5-3v3h4V4H6zm5 0v3h4V4h-4z"/></svg>;
// const IconPipelineView = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M12 1.5a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5zm-3 0a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5zm-3 0a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5zm-3 0a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5z"/></svg>;
// const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V12h2.293l6.5-6.5z"/></svg>;
// const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/><path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/></svg>;
// const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.51z"/></svg>;
// const EmailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V6.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 6.383v4.722Z"/></svg>;
// const LocationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>;
// const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/></svg>;
// const FunnelIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5v-2zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2h-11z"/></svg>;
// const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/></svg>;
// const ExportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/><path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L6.354 8.146a.5.5 0 1 0-.708.708l2 2z"/></svg>;
// const ImportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8.5 6.5a.5.5 0 0 0-1 0v3.793L6.354 9.146a.5.5 0 1 0-.708.708l2 2a.5.5 0 0 0 .708 0l2-2a.5.5 0 0 0-.708-.708L8.5 10.293V6.5z"/><path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z"/></svg>;
// const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/></svg>;
// const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/><path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/></svg>;
// const AlertCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/><path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/></svg>;
// const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6-.097 1.016-.417 2.13-.771 2.966-.079.186.074.394.273.362 2.256-.37 3.597-.938 4.18-1.234A9.06 9.06 0 0 0 8 15z"/></svg>;
// const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15.854.146a.5.5 0 0 1 .11.54L13.026 15.242a.5.5 0 0 1-.756.242L8 13 1.5 15.5A.5.5 0 0 1 1 15V1a.5.5 0 0 1 .854-.354L15.854.146zM2 2v11.5l5.5-2.05L2 2z"/></svg>;

// // --- API CONFIGURATION ---
// const API_BASE_URL = 'https://api.funnelseye.com/api';
// const ALL_LEADS_FUNNEL = { id: 'all', name: 'All Customer Leads', stages: [] };

// // --- UTILITY FUNCTIONS ---
// const getFunnelId = (lead) => {
//     if (!lead || !lead.funnelId) return null;
//     if (typeof lead.funnelId === 'string') return lead.funnelId;
//     if (typeof lead.funnelId === 'object' && lead.funnelId !== null) {
//         return lead.funnelId._id || lead.funnelId.id || lead.funnelId;
//     }
//     return lead.funnelId;
// };

// // --- ENHANCED SKELETON LOADER COMPONENTS ---
// const SkeletonHeader = () => (
//     <div className="skeleton-loader">
//         <div className="skeleton-header"   style={{ background: 'white' }}>
//             <div className="skeleton-title"></div>
//             <div className="skeleton-subtitle"></div>
//             <div className="skeleton-actions">
//                 <div className="skeleton-search"></div>
//                 <div style={{ display: 'flex', gap: '10px' }}>
//                     <div className="skeleton-button"></div>
//                     <div className="skeleton-button"></div>
//                 </div>
//             </div>
//         </div>
//     </div>
// );

// const SkeletonTable = () => (
//     <div className="skeleton-loader">
//         <div className="skeleton-table" style={{ background: 'white' }}>
//             <div className="skeleton-row header"></div>
//             {Array(8).fill(0).map((_, index) => (
//                 <div key={index} className="skeleton-row">
//                     <div className="skeleton-cell small"></div>
//                     <div className="skeleton-cell large"></div>
//                     <div className="skeleton-cell medium"></div>
//                     <div className="skeleton-cell medium"></div>
//                     <div className="skeleton-cell small"></div>
//                     <div className="skeleton-cell small"></div>
//                     <div className="skeleton-cell medium"></div>
//                     <div className="skeleton-cell small"></div>
//                     <div className="skeleton-cell small"></div>
//                     <div className="skeleton-cell medium"></div>
//                     <div className="skeleton-cell medium"></div>
//                     <div className="skeleton-cell actions">
//                         <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
//                         <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
//                     </div>
//                     <div className="skeleton-cell actions">
//                         <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
//                         <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
//                     </div>
//                 </div>
//             ))}
//         </div>
//     </div>
// );

// const SkeletonPipeline = () => (
//     <div className="skeleton-loader">
//         <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '20px' }}>
//             {Array(4).fill(0).map((_, columnIndex) => (
//                 <div key={columnIndex} style={{ flex: '0 0 300px', background: '#f9f9f9', borderRadius: '8px', padding: '15px' }}>
//                     <div className="skeleton-title" style={{ width: '150px', marginBottom: '15px' }}></div>
//                     {Array(3).fill(0).map((_, cardIndex) => (
//                         <div key={cardIndex} style={{ 
//                             background: 'white', 
//                             borderRadius: '8px', 
//                             padding: '15px', 
//                             marginBottom: '10px',
//                             border: '1px solid #eee'
//                         }}>
//                             <div className="skeleton-subtitle" style={{ width: '120px', marginBottom: '10px' }}></div>
//                             <div className="skeleton-cell medium" style={{ marginBottom: '8px' }}></div>
//                             <div className="skeleton-cell small" style={{ marginBottom: '8px' }}></div>
//                             <div className="skeleton-cell medium"></div>
//                         </div>
//                     ))}
//                 </div>
//             ))}
//         </div>
//     </div>
// );

// const SkeletonBulkActions = () => (
//     <div className="skeleton-loader">
//         <div style={{ 
//             display: 'flex', 
//             justifyContent: 'space-between', 
//             alignItems: 'center',
//            background: 'white',
//             padding: '10px 15px',
//             borderRadius: '4px',
//             margin: '10px 0'
//         }}>
//             <div className="skeleton-subtitle" style={{ width: '150px' }}></div>
//             <div style={{ display: 'flex', gap: '10px' }}>
//                 <div className="skeleton-button"></div>
//                 <div className="skeleton-button"></div>
//             </div>
//         </div>
//     </div>
// );

// // --- NOTIFICATION COMPONENT ---
// const Notification = ({ message, type, onClose }) => {
//     useEffect(() => {
//         const timer = setTimeout(onClose, 5000);
//         return () => clearTimeout(timer);
//     }, [onClose]);

//     const isSuccess = type === 'success';
//     const bgColor = isSuccess ? 'bg-green-100' : 'bg-red-100';
//     const textColor = isSuccess ? 'text-green-800' : 'text-red-800';
//     const Icon = isSuccess ? CheckCircleIcon : AlertCircleIcon;

//     return (
//         <div className={`notification ${bgColor} ${textColor}`}>
//             <Icon />
//             <span>{message}</span>
//             <button onClick={onClose}><CloseIcon /></button>
//         </div>
//     );
// };

// // --- CONFIRMATION MODAL COMPONENT ---
// const ConfirmationModal = ({ message, onConfirm, onCancel }) => {
//     return (
//         <div className="modal-overlay">
//             <div className="modal confirmation-modal">
//                 <div className="modal-header">
//                     <div className="confirmation-icon"><AlertCircleIcon /></div>
//                     <h3>Confirm Action</h3>
//                     <button onClick={onCancel} className="close-btn"><CloseIcon /></button>
//                 </div>
//                 <div className="modal-body">
//                     <p className="confirmation-text">{message}</p>
//                     <div className="confirmation-actions">
//                         <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
//                         <button type="button" className="btn-confirm" onClick={onConfirm}>Confirm</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- CUSTOM MESSAGE/EMAIL MODAL ---
// const MessageModal = ({ lead, onClose, onSend, type }) => {
//     const [subject, setSubject] = useState('');
//     const [message, setMessage] = useState('');
//     const [sending, setSending] = useState(false);

//     const handleSend = async () => {
//         if (!message.trim()) {
//             alert('Please enter a message');
//             return;
//         }
//         setSending(true);
//         try {
//             await onSend({
//                 leadId: lead._id,
//                 type,
//                 subject: type === 'email' ? subject : '',
//                 message: message.trim(),
//                 recipient: type === 'email' ? lead.email : lead.phone
//             });
//             onClose();
//         } catch (error) {
//             console.error('Error sending message:', error);
//         } finally {
//             setSending(false);
//         }
//     };

//     return (
//         <div className="modal-overlay">
//             <div className="modal message-modal">
//                 <div className="modal-header">
//                     <div className="message-header-info">
//                         <div className="message-icon">{type === 'email' ? <EmailIcon /> : <MessageIcon />}</div>
//                         <div>
//                             <h3>Send {type === 'email' ? 'Email' : 'SMS'}</h3>
//                             <p>To: {lead.name} ({type === 'email' ? lead.email : lead.phone})</p>
//                         </div>
//                     </div>
//                     <button onClick={onClose} className="close-btn"><CloseIcon /></button>
//                 </div>
//                 <div className="modal-body">
//                     {type === 'email' && (
//                         <div className="form-group">
//                             <label>Subject</label>
//                             <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Enter email subject..." />
//                         </div>
//                     )}
//                     <div className="form-group">
//                         <label>Message</label>
//                         <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={`Type your ${type === 'email' ? 'email' : 'SMS'} message here...`} rows={type === 'email' ? 8 : 4} />
//                         <div className="character-count">{message.length}/{type === 'email' ? 2000 : 160} characters</div>
//                     </div>
//                     <div className="message-actions">
//                         <button onClick={onClose} className="btn-cancel" disabled={sending}>Cancel</button>
//                         <button onClick={handleSend} className="btn-send" disabled={sending}>
//                             {sending ? (
//                                 <>
//                                     <div className="button-spinner"></div>
//                                     Sending...
//                                 </>
//                             ) : (
//                                 <>
//                                     <SendIcon />
//                                     Send {type === 'email' ? 'Email' : 'SMS'}
//                                 </>
//                             )}
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- FUNNEL SELECTION MODAL ---
// const FunnelSelectionModal = ({ funnels, onSelect, onClose, leads }) => {
//     const customerFunnels = funnels.filter(funnel => funnel.targetAudience === 'customer');
//     return (
//         <div className="modal-overlay">
//             <div className="modal funnel-selection-modal">
//                 <div className="modal-header">
//                     <h3>Select Customer Funnel</h3>
//                     <button onClick={onClose} className="close-btn"><CloseIcon /></button>
//                 </div>
//                 <div className="modal-body">
//                     <div className="funnel-grid">
//                         {[ALL_LEADS_FUNNEL, ...customerFunnels].map(funnel => {
//                             let leadCount = 0;
//                             if (funnel.id === 'all') {
//                                 leadCount = leads.filter(lead => lead.targetAudience === 'customer').length;
//                             } else {
//                                 leadCount = leads.filter(lead => getFunnelId(lead) === funnel.id && lead.targetAudience === 'customer').length;
//                             }
//                             return (
//                                 <div key={funnel.id} className="funnel-card" onClick={() => onSelect(funnel)}>
//                                     <div className="funnel-icon"><FunnelIcon /></div>
//                                     <div className="funnel-info">
//                                         <h4>{funnel.name}</h4>
//                                         <p>{funnel.id === 'all' ? `${leadCount} customer leads` : `${leadCount} leads, ${funnel.stages?.length || 0} stages`}</p>
//                                         <span className="customer-badge">Customer Funnel</span>
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- CREATE/EDIT LEAD MODAL ---
// const CreateLeadModal = ({ onClose, onSave, leadToEdit, funnels }) => {
//     const isEditMode = !!leadToEdit;
//     const customerFunnels = funnels.filter(funnel => funnel.targetAudience === 'customer');
//     const initialFormData = isEditMode ? { ...leadToEdit, funnelId: getFunnelId(leadToEdit) || '', nextFollowUpAt: leadToEdit.nextFollowUpAt ? new Date(leadToEdit.nextFollowUpAt).toISOString().slice(0, 16) : '' } : { name: '', email: '', phone: '', city: '', country: '', status: '', funnelId: '', notes: '', source: 'Web Form', leadTemperature: 'Warm', nextFollowUpAt: '', targetAudience: 'customer' };
//     const [formData, setFormData] = useState(initialFormData);
//     const [selectedFunnel, setSelectedFunnel] = useState(isEditMode ? customerFunnels.find(f => f.id === getFunnelId(leadToEdit)) : null);

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleFunnelChange = (e) => {
//         const funnelId = e.target.value;
//         const funnel = customerFunnels.find(f => f.id === funnelId);
//         setSelectedFunnel(funnel);
//         setFormData(prev => ({ ...prev, funnelId: funnelId, status: funnel && funnel.stages.length > 0 ? funnel.stages[0].name : '' }));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         const submitData = { ...formData, targetAudience: 'customer', nextFollowUpAt: formData.nextFollowUpAt ? new Date(formData.nextFollowUpAt).toISOString() : null };
//         onSave(submitData);
//         onClose();
//     };

//     return (
//         <div className="modal-overlay">
//             <div className="modal create-lead-modal">
//                 <div className="modal-header">
//                     <div className="create-lead-header">
//                         <h3>{isEditMode ? 'Edit Customer Lead' : 'Create New Customer Lead'}</h3>
//                         <span className="customer-badge">Customer</span>
//                     </div>
//                     <button onClick={onClose} className="close-btn"><CloseIcon /></button>
//                 </div>
//                 <div className="modal-body">
//                     <form onSubmit={handleSubmit} className="lead-form">
//                         <div className="form-section">
//                             <h4>Contact Information</h4>
//                             <div className="form-row"><div className="form-group"><label>Name*</label><input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Enter full name" /></div><div className="form-group"><label>Email*</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Enter email address" /></div></div>
//                             <div className="form-row"><div className="form-group"><label>Phone*</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="Enter phone number" /></div><div className="form-group"><label>Source</label><select name="source" value={formData.source} onChange={handleInputChange}><option value="Web Form">Web Form</option><option value="Referral">Referral</option><option value="Social Media">Social Media</option><option value="Event">Event</option><option value="Cold Call">Cold Call</option><option value="Email Campaign">Email Campaign</option><option value="Other">Other</option></select></div></div>
//                         </div>
//                         <div className="form-section">
//                             <h4>Location</h4>
//                             <div className="form-row"><div className="form-group"><label>City</label><input type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="Enter city" /></div><div className="form-group"><label>Country</label><input type="text" name="country" value={formData.country} onChange={handleInputChange} placeholder="Enter country" /></div></div>
//                         </div>
//                         <div className="form-section">
//                             <h4>Sales Information</h4>
//                             <div className="form-row"><div className="form-group"><label>Customer Funnel*</label><select name="funnelId" value={formData.funnelId} onChange={handleFunnelChange} required><option value="">Select Customer Funnel</option>{customerFunnels.map(funnel => <option key={funnel.id} value={funnel.id}>{funnel.name}</option>)}</select></div><div className="form-group"><label>Status*</label><select name="status" value={formData.status} onChange={handleInputChange} disabled={!formData.funnelId} required><option value="">Select Status</option>{selectedFunnel?.stages.map(stage => <option key={stage.name} value={stage.name}>{stage.name}</option>)}</select></div></div>
//                             <div className="form-row"><div className="form-group"><label>Lead Temperature</label><select name="leadTemperature" value={formData.leadTemperature} onChange={handleInputChange}><option value="Hot">🔥 Hot</option><option value="Warm">🌡️ Warm</option><option value="Cold">❄️ Cold</option></select></div><div className="form-group"><label>Next Follow-up</label><input type="datetime-local" name="nextFollowUpAt" value={formData.nextFollowUpAt} onChange={handleInputChange} /></div></div>
//                         </div>
//                         <div className="form-section">
//                             <h4>Additional Notes</h4>
//                             <div className="form-group"><textarea name="notes" value={formData.notes || ''} onChange={handleInputChange} rows="4" placeholder="Add any additional notes about this customer lead..." /></div>
//                         </div>
//                         <div className="form-actions"><button type="button" className="btn-cancel" onClick={onClose}>Cancel</button><button type="submit" className="btn-submit">{isEditMode ? 'Update Customer Lead' : 'Create Customer Lead'}</button></div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- LEAD DETAILS MODAL ---
// const LeadDetailsModal = ({ lead, onClose, onEditLead, onDelete, onAddFollowUp, onSendMessage, getStatusLabel, getFunnelName }) => {
//     const [activeTab, setActiveTab] = useState('details');
//     const [newFollowUpNote, setNewFollowUpNote] = useState('');
//     const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleString() : 'Not scheduled';
//     const handleAddFollowUpClick = () => { if (newFollowUpNote.trim()) { onAddFollowUp(lead._id, newFollowUpNote.trim()); setNewFollowUpNote(''); } };
//     if (!lead) return null;

//     return (
//         <div className="modal-overlay">
//             <div className="modal lead-details-modal">
//                 <div className="modal-header">
//                     <div className="lead-header-info"><div><h3>{lead.name}</h3><span className="customer-badge">Customer Lead</span></div><div className="lead-quick-info"><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span><span className="status-badge">{getStatusLabel(lead.status, getFunnelId(lead))}</span></div></div>
//                     <button onClick={onClose} className="close-btn"><CloseIcon /></button>
//                 </div>
//                 <div className="modal-body">
//                     <div className="lead-actions-bar"><div className="contact-actions"><button onClick={() => onSendMessage(lead, 'email')} className="btn-contact email-btn"><EmailIcon />Send Email</button><button onClick={() => onSendMessage(lead, 'sms')} className="btn-contact sms-btn"><MessageIcon />Send SMS</button></div><div className="lead-management-actions"><button onClick={() => onEditLead(lead)} className="btn-edit"><EditIcon /> Edit</button><button onClick={() => onDelete(lead._id)} className="btn-delete"><DeleteIcon /> Delete</button></div></div>
//                     <div className="tab-container"><div className="tabs"><button onClick={() => setActiveTab('details')} className={activeTab === 'details' ? 'active' : ''}>Customer Details</button><button onClick={() => setActiveTab('followups')} className={activeTab === 'followups' ? 'active' : ''}>Follow-ups & Communications</button></div></div>
//                     <div className="tab-content">
//                         {activeTab === 'details' && (<div className="lead-info-sections"><div className="info-section"><h4>Contact Information</h4><div className="info-grid"><div className="info-item"><label>Email</label><div className="info-value"><EmailIcon /><span>{lead.email}</span></div></div><div className="info-item"><label>Phone</label><div className="info-value"><PhoneIcon /><span>{lead.phone}</span></div></div><div className="info-item"><label>Location</label><div className="info-value"><LocationIcon /><span>{[lead.city, lead.country].filter(Boolean).join(', ') || 'Not specified'}</span></div></div><div className="info-item"><label>Source</label><div className="info-value"><span>{lead.source}</span></div></div></div></div><div className="info-section"><h4>Sales Information</h4><div className="info-grid"><div className="info-item"><label>Funnel</label><div className="info-value"><FunnelIcon /><span>{getFunnelName(lead.funnelId)}</span></div></div><div className="info-item"><label>Current Status</label><div className="info-value"><span className="status-badge">{getStatusLabel(lead.status, getFunnelId(lead))}</span></div></div><div className="info-item"><label>Lead Temperature</label><div className="info-value"><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span></div></div><div className="info-item"><label>Next Follow-up</label><div className="info-value"><span>{formatDate(lead.nextFollowUpAt)}</span></div></div></div></div><div className="info-section"><h4>Timeline</h4><div className="info-grid"><div className="info-item"><label>Created On</label><div className="info-value"><span>{formatDate(lead.createdAt)}</span></div></div><div className="info-item"><label>Last Follow-up</label><div className="info-value"><span>{formatDate(lead.lastFollowUpAt)}</span></div></div></div></div>{lead.notes && (<div className="info-section"><h4>Notes</h4><div className="notes-content"><p>{lead.notes}</p></div></div>)}</div>)}
//                         {activeTab === 'followups' && (<div className="followups-section"><div className="followup-form"><h4>Add New Follow-up</h4><textarea placeholder="Add new follow-up note or communication log..." value={newFollowUpNote} onChange={(e) => setNewFollowUpNote(e.target.value)} rows="3" /><button className="btn-add-followup" onClick={handleAddFollowUpClick}>Add Follow-up Note</button></div><div className="followup-history"><h4>Communication History</h4>{lead.followUpHistory && lead.followUpHistory.length > 0 ? (<div className="followup-timeline">{lead.followUpHistory.map((followUp, index) => (<div key={index} className="followup-item"><div className="followup-marker"></div><div className="followup-content"><div className="followup-date">{formatDate(followUp.followUpDate)}</div><div className="followup-note">{followUp.note}</div></div></div>))}</div>) : (<div className="empty-state"><p>No follow-up history available. Start by adding your first follow-up note above.</p></div>)}</div></div>)}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- DRAG & DROP COMPONENTS ---
// const DraggableLeadItem = ({ lead, onClick, onSendMessage }) => {
//     const [{ isDragging }, drag] = useDrag(() => ({ type: 'LEAD', item: { lead }, collect: (monitor) => ({ isDragging: !!monitor.isDragging() }) }));
//     return (
//         <div ref={drag} className={`pipeline-lead-item ${isDragging ? 'dragging' : ''}`} onClick={() => onClick(lead)}>
//             <div className="lead-item-header"><h4>{lead.name}</h4><span className="customer-badge-small">Customer</span></div>
//             <div className="lead-contact-info"><p><EmailIcon /> {lead.email}</p><p><PhoneIcon /> {lead.phone}</p>{(lead.city || lead.country) && (<p><LocationIcon /> {[lead.city, lead.country].filter(Boolean).join(', ')}</p>)}</div>
//             <div className="lead-meta"><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span>{lead.nextFollowUpAt && (<span className="followup-badge">Follow-up: {new Date(lead.nextFollowUpAt).toLocaleDateString()}</span>)}</div>
//             <div className="lead-quick-actions" onClick={(e) => e.stopPropagation()}><button onClick={(e) => { e.stopPropagation(); onSendMessage(lead, 'email'); }} className="quick-action-btn email-btn" title="Send Email"><EmailIcon /></button><button onClick={(e) => { e.stopPropagation(); onSendMessage(lead, 'sms'); }} className="quick-action-btn sms-btn" title="Send SMS"><MessageIcon /></button></div>
//         </div>
//     );
// };

// const DroppableStatusColumn = ({ statusInfo, leadsInColumn, onLeadClick, onStatusChange, onSendMessage }) => {
//     const [{ isOver }, drop] = useDrop(() => ({ accept: 'LEAD', drop: (item) => { onStatusChange(item.lead._id, statusInfo.name, getFunnelId(item.lead)); }, collect: (monitor) => ({ isOver: !!monitor.isOver() }) }));
//     return (
//         <div ref={drop} className={`pipeline-column ${isOver ? 'drop-target' : ''}`}>
//             <div className="column-header"><span className="color-dot" style={{ backgroundColor: '#6366f1' }}></span><h3>{statusInfo.name}</h3><span className="lead-count">{leadsInColumn.length}</span></div>
//             <div className="column-body">{leadsInColumn.map((lead) => (<DraggableLeadItem key={lead._id} lead={lead} onClick={onLeadClick} onSendMessage={onSendMessage} />))}</div>
//         </div>
//     );
// };

// // --- TABLE VIEW COMPONENT ---
// const LeadsTableView = ({ leads, onEditLead, onDeleteLead, onExport, onImport, onSendMessage, getStatusLabel, getFunnelName, selectedLeads, onSelectLead, onSelectAllLeads }) => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

//     const requestSort = (key) => {
//         let direction = 'ascending';
//         if (sortConfig.key === key && sortConfig.direction === 'ascending') { direction = 'descending'; }
//         setSortConfig({ key, direction });
//     };

//     const sortedLeads = useMemo(() => {
//         if (!leads) return [];
//         let sortableLeads = [...leads];
//         if (sortConfig.key) {
//             sortableLeads.sort((a, b) => {
//                 let valA, valB;
//                 switch (sortConfig.key) {
//                     case 'name': valA = a.name || ''; valB = b.name || ''; break;
//                     case 'email': valA = a.email || ''; valB = b.email || ''; break;
//                     case 'phone': valA = a.phone || ''; valB = b.phone || ''; break;
//                     case 'city': valA = a.city || ''; valB = b.city || ''; break;
//                     case 'country': valA = a.country || ''; valB = b.country || ''; break;
//                     case 'status': valA = getStatusLabel(a.status, getFunnelId(a)); valB = getStatusLabel(b.status, getFunnelId(b)); break;
//                     case 'funnel': valA = getFunnelName(a.funnelId); valB = getFunnelName(b.funnelId); break;
//                     case 'temperature': valA = a.leadTemperature || ''; valB = b.leadTemperature || ''; break;
//                     case 'next_follow-up': valA = a.nextFollowUpAt ? new Date(a.nextFollowUpAt).getTime() : 0; valB = b.nextFollowUpAt ? new Date(b.nextFollowUpAt).getTime() : 0; break;
//                     case 'created': valA = a.createdAt ? new Date(a.createdAt).getTime() : 0; valB = b.createdAt ? new Date(b.createdAt).getTime() : 0; break;
//                     default: valA = a[sortConfig.key] || ''; valB = b[sortConfig.key] || '';
//                 }
//                 if (typeof valA === 'string') valA = valA.toLowerCase();
//                 if (typeof valB === 'string') valB = valB.toLowerCase();
//                 if (valA < valB) return sortConfig.direction === 'ascending' ? -1 : 1;
//                 if (valA > valB) return sortConfig.direction === 'ascending' ? 1 : -1;
//                 return 0;
//             });
//         }
//         return sortableLeads;
//     }, [leads, sortConfig, getStatusLabel, getFunnelName]);

//     const filteredLeads = sortedLeads.filter(lead => {
//         if (!searchTerm) return true;
//         const searchLower = searchTerm.toLowerCase();
//         return (lead.name?.toLowerCase().includes(searchLower) || lead.email?.toLowerCase().includes(searchLower) || lead.phone?.toLowerCase().includes(searchLower) || lead.city?.toLowerCase().includes(searchLower) || lead.country?.toLowerCase().includes(searchLower) || getStatusLabel(lead.status, getFunnelId(lead)).toLowerCase().includes(searchLower) || getFunnelName(lead.funnelId).toLowerCase().includes(searchLower));
//     });

//     const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString() : '';

//     return (
//         <div className="table-view-container">
//             <div className="table-controls">
//                 <div className="search-bar"><SearchIcon /><input type="text" placeholder="Search customer leads..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
//                 <div className="table-actions"><button className="btn-export" onClick={onExport}><ExportIcon /> Export</button><label className="btn-import"><ImportIcon /> Import<input type="file" accept=".csv" onChange={onImport} style={{ display: 'none' }} /></label></div>
//             </div>
//             {filteredLeads.length === 0 ? (<div className="empty-state"><h3>No customer leads found</h3><p>No customer leads match your current filters.</p></div>) : (
//                 <div className="table-container">
//                     <table>
//                         <thead><tr><th><input type="checkbox" checked={selectedLeads.size === filteredLeads.length && filteredLeads.length > 0} onChange={(e) => onSelectAllLeads(e.target.checked, filteredLeads)} /></th>{['Name', 'Email', 'Phone', 'City', 'Country', 'Status', 'Funnel', 'Temperature', 'Next Follow-up', 'Created', 'Contact', 'Actions'].map(header => { const sortKey = header.toLowerCase().replace(/ /g, '_'); return (<th key={header} onClick={() => !['Contact', 'Actions'].includes(header) && requestSort(sortKey)}>{header} {sortConfig.key === sortKey && (sortConfig.direction === 'ascending' ? ' ↑' : ' ↓')}</th>) })}</tr></thead>
//                         <tbody>{filteredLeads.map(lead => (<tr key={lead._id} className={selectedLeads.has(lead._id) ? 'selected-row' : ''}><td><input type="checkbox" checked={selectedLeads.has(lead._id)} onChange={() => onSelectLead(lead._id)} /></td><td onClick={() => onEditLead(lead)} className="lead-name-cell"><div><span className="name">{lead.name || 'N/A'}</span><span className="customer-badge-small">Customer</span></div></td><td onClick={() => onEditLead(lead)}>{lead.email || 'N/A'}</td><td>{lead.phone || 'N/A'}</td><td>{lead.city || 'N/A'}</td><td>{lead.country || 'N/A'}</td><td><span className="status-badge">{getStatusLabel(lead.status, getFunnelId(lead))}</span></td><td><span className="funnel-tag">{getFunnelName(lead.funnelId)}</span></td><td><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span></td><td>{formatDate(lead.nextFollowUpAt)}</td><td>{formatDate(lead.createdAt)}</td><td><div className="contact-actions"><button title="Send Email" onClick={() => onSendMessage(lead, 'email')} className="btn-icon email-btn"><EmailIcon /></button><button title="Send SMS" onClick={() => onSendMessage(lead, 'sms')} className="btn-icon sms-btn"><MessageIcon /></button></div></td><td><div className="table-actions"><button title="Edit Lead" onClick={() => onEditLead(lead)} className="btn-icon edit-btn"><EditIcon /></button><button title="Delete Lead" onClick={() => onDeleteLead(lead._id)} className="btn-icon delete-btn"><DeleteIcon /></button></div></td></tr>))}</tbody>
//                     </table>
//                 </div>
//             )}
//         </div>
//     );
// };

// // --- MAIN LEADSVIEW COMPONENT ---
// const LeadsView = () => {
//     // State management
//     const [viewMode, setViewMode] = useState('table');
//     const [activeFunnel, setActiveFunnel] = useState(ALL_LEADS_FUNNEL);
//     const [leads, setLeads] = useState([]);
//     const [funnels, setFunnels] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [leadForModal, setLeadForModal] = useState(null);
//     const [modalMode, setModalMode] = useState('');
//     const [messageModal, setMessageModal] = useState({ show: false, lead: null, type: '' });
//     const [showFunnelModal, setShowFunnelModal] = useState(false);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [notification, setNotification] = useState({ show: false, message: '', type: '' });
//     const [selectedLeads, setSelectedLeads] = useState(new Set());
//     const [confirmAction, setConfirmAction] = useState(null);

//     // Redux se auth token aur coach ID lena
//     const token = useSelector((state) => state.auth?.token);
//     const coachId = useSelector((state) => state.auth?.user?.id);

//     // Helper functions
//     const getFunnelName = useCallback((funnelData) => {
//         if (typeof funnelData === 'object' && funnelData !== null && funnelData.name) return funnelData.name;
//         if (typeof funnelData === 'string') { const funnel = funnels.find(f => f.id === funnelData); return funnel ? funnel.name : 'Unknown Funnel'; }
//         const funnelId = getFunnelId({ funnelId: funnelData });
//         const funnel = funnels.find(f => f.id === funnelId);
//         return funnel ? funnel.name : 'Unknown Funnel';
//     }, [funnels]);

//     const getStatusLabel = useCallback((statusKey, funnelId) => {
//         const funnel = funnels.find(f => f.id === funnelId);
//         return funnel?.stages.find(s => s.name === statusKey)?.name || statusKey;
//     }, [funnels]);

//     // Data fetching
//     useEffect(() => {
//         const fetchData = async () => {
//             if (!token || !coachId) { setError("Authentication details are missing."); setLoading(false); return; }
//             setLoading(true); setError(null);
//             try {
//                 // Funnels fetch karna
//                 const funnelsResponse = await axios.get(`${API_BASE_URL}/funnels/coach/${coachId}/funnels`, { headers: { 'Authorization': `Bearer ${token}` } });
//                 const customerFunnels = funnelsResponse.data.data.filter(f => f.targetAudience === 'customer').map(f => ({ id: f.id || f._id, name: f.name, targetAudience: f.targetAudience, stages: f.stages.map(s => ({ name: s.name, order: s.order })) }));
//                 setFunnels(customerFunnels);
                
//                 // Leads fetch karna
//                 const leadsResponse = await axios.get(`${API_BASE_URL}/leads`, { headers: { 'Authorization': `Bearer ${token}` } });
//                 const customerLeads = leadsResponse.data.data.filter(lead => lead.targetAudience === 'customer');
//                 setLeads(customerLeads);
//             } catch (err) {
//                 console.error("Error fetching data:", err);
//                 const errorMsg = err.response?.data?.message || "Failed to fetch data. Please try again.";
//                 setError(errorMsg);
//                 showNotification(errorMsg, "error");
//             } finally {
//                 // Enhanced loading duration for better UX
//                 setTimeout(() => setLoading(false), 2500);
//             }
//         };
//         fetchData();
//     }, [token, coachId]);

//     // Action handlers
//     const showNotification = (message, type = 'success') => setNotification({ show: true, message, type });
//     const handleSendMessage = (lead, type) => setMessageModal({ show: true, lead, type });
//     const handleSendMessageSubmit = async (messageData) => {
//         try {
//             await axios.post(`${API_BASE_URL}/messages/send`, messageData, { headers: { 'Authorization': `Bearer ${token}` } });
//             showNotification(`${messageData.type === 'email' ? 'Email' : 'SMS'} sent successfully!`);
//             setMessageModal({ show: false, lead: null, type: '' });
//         } catch (err) {
//             console.error("Error sending message:", err);
//             showNotification(`Failed to send ${messageData.type === 'email' ? 'email' : 'SMS'}`, 'error');
//         }
//     };

//     const handleSaveLead = async (leadData) => {
//         const isEditMode = !!leadData._id;
//         try {
//             if (isEditMode) {
//                 const response = await axios.put(`${API_BASE_URL}/leads/${leadData._id}`, leadData, { headers: { 'Authorization': `Bearer ${token}` } });
//                 setLeads(prevLeads => prevLeads.map(lead => lead._id === leadData._id ? response.data.data : lead));
//                 showNotification("Customer lead updated successfully!");
//             } else {
//                 const response = await axios.post(`${API_BASE_URL}/leads`, leadData, { headers: { 'Authorization': `Bearer ${token}` } });
//                 setLeads(prevLeads => [response.data.data, ...prevLeads]);
//                 showNotification("New customer lead created successfully!");
//             }
//         } catch (err) {
//             console.error("Error saving lead:", err);
//             showNotification(`Error saving customer lead: ${err.response?.data?.message || err.message}`, 'error');
//         }
//     };

//     const handleDeleteLead = (leadId) => setConfirmAction({ type: 'single', id: leadId });
//     const confirmDeleteLead = async () => {
//         if (confirmAction?.type === 'single' && confirmAction.id) {
//             try {
//                 await axios.delete(`${API_BASE_URL}/leads/${confirmAction.id}`, { headers: { 'Authorization': `Bearer ${token}` } });
//                 setLeads(leads.filter(lead => lead._id !== confirmAction.id));
//                 showNotification("Customer lead deleted successfully", "success");
//                 closeModal();
//                 setLeadForModal(null);
//             } catch (err) {
//                 console.error("Error deleting lead:", err);
//                 showNotification(`Error deleting customer lead: ${err.response?.data?.message || err.message}`, 'error');
//             }
//         }
//         setConfirmAction(null);
//     };

//     const handleStatusChange = async (leadId, newStatus, funnelId) => {
//         const originalLeads = [...leads];
//         setLeads(prevLeads => prevLeads.map(lead => lead._id === leadId ? { ...lead, status: newStatus } : lead));
//         try {
//             await axios.put(`${API_BASE_URL}/leads/${leadId}`, { status: newStatus, funnelId: funnelId }, { headers: { 'Authorization': `Bearer ${token}` } });
//             showNotification("Customer lead status updated!");
//         } catch (err) {
//             console.error("Error updating lead status:", err);
//             showNotification("Failed to update customer lead status.", 'error');
//             setLeads(originalLeads);
//         }
//     };

//     const handleAddFollowUp = async (leadId, note) => {
//         const newFollowUp = { note: note, followUpDate: new Date().toISOString(), createdBy: coachId };
//         try {
//             await axios.post(`${API_BASE_URL}/leads/${leadId}/followup`, newFollowUp, { headers: { 'Authorization': `Bearer ${token}` } });
//             setLeads(prevLeads => prevLeads.map(lead => {
//                 if (lead._id === leadId) { return { ...lead, followUpHistory: [...(lead.followUpHistory || []), newFollowUp], lastFollowUpAt: new Date().toISOString() }; }
//                 return lead;
//             }));
//             showNotification("Follow-up added successfully!");
//         } catch (err) {
//             console.error("Error adding follow-up:", err);
//             showNotification(`Error adding follow-up: ${err.response?.data?.message || err.message}`, 'error');
//         }
//     };

//     const handleSelectLead = (leadId) => {
//         setSelectedLeads(prev => {
//             const newSelected = new Set(prev);
//             if (newSelected.has(leadId)) { newSelected.delete(leadId); } else { newSelected.add(leadId); }
//             return newSelected;
//         });
//     };

//     const handleSelectAllLeads = (isChecked, displayedLeads) => setSelectedLeads(isChecked ? new Set(displayedLeads.map(lead => lead._id)) : new Set());
//     const handleBulkDelete = () => {
//         if (selectedLeads.size > 0) { setConfirmAction({ type: 'bulk' }); } else { showNotification("No customer leads selected for bulk delete.", "error"); }
//     };

//     const confirmBulkDelete = async () => {
//         try {
//             await axios.delete(`${API_BASE_URL}/leads/bulk`, { data: { leadIds: Array.from(selectedLeads) }, headers: { 'Authorization': `Bearer ${token}` } });
//             setLeads(leads.filter(lead => !selectedLeads.has(lead._id)));
//             showNotification(`${selectedLeads.size} customer leads deleted`, 'success');
//             setSelectedLeads(new Set());
//             closeModal();
//         } catch (err) {
//             console.error("Error bulk deleting leads:", err);
//             showNotification(`Error deleting customer leads: ${err.response?.data?.message || err.message}`, 'error');
//         }
//         setConfirmAction(null);
//     };

//     const handleExport = () => {
//         const csvContent = "data:text/csv;charset=utf-8," + "Name,Email,Phone,City,Country,Status,Funnel,Temperature,Source,Created\n" + leads.map(lead => [lead.name || '', lead.email || '', lead.phone || '', lead.city || '', lead.country || '', lead.status || '', getFunnelName(lead.funnelId), lead.leadTemperature || '', lead.source || '', lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : ''].join(',')).join('\n');
//         const encodedUri = encodeURI(csvContent);
//         const link = document.createElement("a");
//         link.setAttribute("href", encodedUri);
//         link.setAttribute("download", `customer_leads_export_${new Date().toISOString().split('T')[0]}.csv`);
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//         showNotification("Customer leads exported successfully!");
//     };

//     const handleImport = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             const reader = new FileReader();
//             reader.onload = (event) => {
//                 try {
//                     const importedLeads = event.target.result.split('\n').slice(1).map(line => { const v = line.split(','); return { name: v[0] || '', email: v[1] || '', phone: v[2] || '', city: v[3] || '', country: v[4] || '', source: v[8] || 'Import', leadTemperature: v[7] || 'Warm', targetAudience: 'customer' }; }).filter(lead => lead.name && lead.email);
//                     console.log('Imported customer leads:', importedLeads);
//                     showNotification(`${importedLeads.length} customer leads imported successfully!`);
//                 } catch (error) {
//                     showNotification("Error importing customer leads. Please check file format.", 'error');
//                 }
//             };
//             reader.readAsText(file);
//         }
//     };

//     const handleSelectFunnel = (funnel) => { setActiveFunnel(funnel); setShowFunnelModal(false); setSelectedLeads(new Set()); };
//     const handleViewChange = (mode) => { if (mode === 'pipeline' && activeFunnel.id === 'all' && funnels.length > 0) { setActiveFunnel(funnels[0]); } setViewMode(mode); };
//     const openModal = (mode, lead = null) => { setModalMode(mode); setLeadForModal(lead); };
//     const closeModal = () => { setModalMode(''); setLeadForModal(null); setConfirmAction(null); };

//     // Memoized data for rendering
//     const displayedLeads = useMemo(() => {
//         let leadsToDisplay = [...leads];
//         if (activeFunnel && activeFunnel.id !== 'all') { leadsToDisplay = leadsToDisplay.filter(lead => getFunnelId(lead) === activeFunnel.id); }
//         if (searchTerm) { const searchLower = searchTerm.toLowerCase(); leadsToDisplay = leadsToDisplay.filter(lead => (lead.name?.toLowerCase().includes(searchLower) || lead.email?.toLowerCase().includes(searchLower) || lead.phone?.toLowerCase().includes(searchLower) || lead.city?.toLowerCase().includes(searchLower) || lead.country?.toLowerCase().includes(searchLower) || getStatusLabel(lead.status, getFunnelId(lead)).toLowerCase().includes(searchLower) || getFunnelName(lead.funnelId).toLowerCase().includes(searchLower))); }
//         return leadsToDisplay;
//     }, [leads, activeFunnel, searchTerm, getFunnelName, getStatusLabel]);

//     const leadsByStatus = useMemo(() => {
//         const statusMap = {};
//         if (activeFunnel && activeFunnel.id !== 'all' && activeFunnel.stages) { activeFunnel.stages.forEach(stage => { statusMap[stage.name] = displayedLeads.filter(lead => lead.status === stage.name); }); }
//         return statusMap;
//     }, [activeFunnel, displayedLeads]);

//     // Conditional rendering for loading and error states
//     if (loading) return (
//         <div className="leads-container">
//             <SkeletonHeader />
//             {selectedLeads.size > 0 && viewMode === 'table' && <SkeletonBulkActions />}
//             {viewMode === 'table' ? <SkeletonTable /> : <SkeletonPipeline />}
//         </div>
//     );
    
//     if (error) return (
//         <div className="leads-container">
//             <div className="error-state"><AlertCircleIcon /><h3>Error Loading Customer Leads</h3><p>{error}</p><button onClick={() => window.location.reload()} className="btn-retry">Try Again</button></div>
//         </div>
//     );

//     // Main component render
//     return (
//         <div className="leads-container">
//             {notification.show && (<Notification message={notification.message} type={notification.type} onClose={() => setNotification({ show: false, message: '', type: '' })} />)}
//             {confirmAction && (<ConfirmationModal message={confirmAction.type === 'single' ? "Are you sure you want to delete this customer lead?" : `Are you sure you want to delete ${selectedLeads.size} selected customer leads?`} onConfirm={confirmAction.type === 'single' ? confirmDeleteLead : confirmBulkDelete} onCancel={closeModal} />)}
//             {messageModal.show && (<MessageModal lead={messageModal.lead} type={messageModal.type} onClose={() => setMessageModal({ show: false, lead: null, type: '' })} onSend={handleSendMessageSubmit} />)}

//             <div className="leads-header">
//                 <div className="header-top">
//                     <div className="header-title"><h2>Customer Leads Management</h2><span className="customer-badge">Customer Focus</span></div>
//                     <div className="header-actions">
//                         <div className="search-bar"><SearchIcon /><input type="text" placeholder="Search customer leads..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
//                         <div className="view-toggle"><button onClick={() => handleViewChange('table')} className={viewMode === 'table' ? 'active' : ''}><IconTableView /> Table</button><button onClick={() => handleViewChange('pipeline')} className={viewMode === 'pipeline' ? 'active' : ''}><IconPipelineView /> Pipeline</button></div>
//                         <button onClick={() => openModal('create')} className="btn-create"><PlusIcon /> New Customer Lead</button>
//                     </div>
//                 </div>
//                 <div className="header-bottom">
//                     <div className="funnel-selector">
//                         <div className="funnel-info"><span><strong>{displayedLeads.length}</strong> Customer Leads{activeFunnel.id !== 'all' && <span> in {activeFunnel.name}</span>}</span></div>
//                         <button onClick={() => setShowFunnelModal(true)} className="funnel-dropdown"><FunnelIcon />{activeFunnel ? activeFunnel.name : 'Select Customer Funnel'}</button>
//                     </div>
//                 </div>
//             </div>

//             {selectedLeads.size > 0 && viewMode === 'table' && (
//                 <div className="bulk-actions-toolbar">
//                     <span>{selectedLeads.size} customer leads selected</span>
//                     <div><button className="btn-export" onClick={handleExport}><ExportIcon /> Export Selected</button><button className="btn-delete" onClick={handleBulkDelete}><DeleteIcon /> Delete Selected</button></div>
//                 </div>
//             )}

//             {viewMode === 'pipeline' && activeFunnel.id !== 'all' ? (
//                 <DndProvider backend={HTML5Backend}>
//                     <div className="pipeline-view">
//                         {activeFunnel.stages && activeFunnel.stages.length > 0 ? (activeFunnel.stages.sort((a, b) => a.order - b.order).map(stage => (<DroppableStatusColumn key={stage.name} statusInfo={stage} leadsInColumn={leadsByStatus[stage.name] || []} onLeadClick={(lead) => openModal('details', lead)} onStatusChange={handleStatusChange} onSendMessage={handleSendMessage} />))) : (<div className="empty-state"><h3>No stages configured</h3><p>No stages found for this customer funnel. Please configure your funnel stages.</p></div>)}
//                     </div>
//                 </DndProvider>
//             ) : viewMode === 'pipeline' && activeFunnel.id === 'all' ? (
//                 <div className="empty-state"><h3>Select a customer funnel</h3><p>Please select a specific customer funnel to view the pipeline.</p></div>
//             ) : (
//                 <LeadsTableView leads={displayedLeads} onEditLead={(lead) => openModal('details', lead)} onDeleteLead={handleDeleteLead} onExport={handleExport} onImport={handleImport} onSendMessage={handleSendMessage} getStatusLabel={getStatusLabel} getFunnelName={getFunnelName} selectedLeads={selectedLeads} onSelectLead={handleSelectLead} onSelectAllLeads={handleSelectAllLeads} />
//             )}

//             {showFunnelModal && (<FunnelSelectionModal funnels={funnels} onSelect={handleSelectFunnel} onClose={() => setShowFunnelModal(false)} leads={leads} />)}
//             {(modalMode === 'create' || modalMode === 'edit') && (<CreateLeadModal onClose={closeModal} onSave={handleSaveLead} leadToEdit={leadForModal} funnels={funnels} />)}
//             {modalMode === 'details' && (<LeadDetailsModal lead={leadForModal} onClose={closeModal} onEditLead={(lead) => openModal('edit', lead)} onDelete={handleDeleteLead} onAddFollowUp={handleAddFollowUp} onSendMessage={handleSendMessage} getStatusLabel={getStatusLabel} getFunnelName={getFunnelName} />)}

//             <style jsx>{`
//                 /* --- Base & Layout --- */
//                 .leads-container { 
//                     padding: 24px; 
//                     background: #f8fafc; 
//                     min-height: 100vh; 
//                 }
                
//                 /* --- PROFESSIONAL SKELETON LOADER STYLES --- */
//                 .skeleton-loader {
//      width: 100%;
//         padding: 20px;
//         background: white;  // Changed from #f8fafc to white
//         border-radius: 12px;
//         box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//         border: 1px solid #e2e8f0;
//         margin-bottom: 24px;
//                 }

//                 .skeleton-header {
//         background: white;
//         border-radius: 12px;
//         padding: 20px 24px;
//         box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//         border: 1px solid #e2e8f0;
//                 }

//                 .skeleton-title {
//                     height: 32px;
//                     width: 300px;
//                     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                     background-size: 200% 100%;
//                     animation: shimmer 1.5s infinite;
//                     border-radius: 4px;
//                     margin-bottom: 10px;
//                 }

//                 .skeleton-subtitle {
//                     height: 20px;
//                     width: 400px;
//                     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                     background-size: 200% 100%;
//                     animation: shimmer 1.5s infinite;
//                     border-radius: 4px;
//                 }

//                 .skeleton-actions {
//                     display: flex;
//                     justify-content: space-between;
//                     margin: 20px 0;
//                     align-items: center;
//                 }

//                 .skeleton-search {
//                     height: 40px;
//                     width: 250px;
//                     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                     background-size: 200% 100%;
//                     animation: shimmer 1.5s infinite;
//                     border-radius: 8px;
//                 }

//                 .skeleton-button {
//                     height: 40px;
//                     width: 150px;
//                     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                     background-size: 200% 100%;
//                     animation: shimmer 1.5s infinite;
//                     border-radius: 8px;
//                 }

//                 .skeleton-table {
//               width: 100%;
//         background: white;
//         border-radius: 12px;
//         padding: 24px;
//         box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//         border: 1px solid #e2e8f0;
//                 }

//                 .skeleton-row {
//                     display: flex;
//                     padding: 15px 0;
//                     border-bottom: 1px solid #eee;
//                     align-items: center;
//                 }

//                 .skeleton-row.header {
//                     border-bottom: 2px solid #eee;
//                     height: 40px;
//                     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                     background-size: 200% 100%;
//                     animation: shimmer 1.5s infinite;
//                     border-radius: 4px;
//                     margin-bottom: 15px;
//                 }

//                 .skeleton-cell {
//                     height: 24px;
//                     background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                     background-size: 200% 100%;
//                     animation: shimmer 1.5s infinite;
//                     border-radius: 4px;
//                     margin-right: 15px;
//                 }

//                 .skeleton-cell.large {
//                     flex: 2;
//                 }

//                 .skeleton-cell.medium {
//                     flex: 1.5;
//                 }

//                 .skeleton-cell.small {
//                     flex: 0.8;
//                 }

//                 .skeleton-cell.actions {
//                     flex: 1.2;
//                     display: flex;
//                     gap: 8px;
//                     align-items: center;
//                 }

//                 .skeleton-cell.actions .skeleton-button {
//                     height: 30px;
//                     width: 30px;
//                     border-radius: 6px;
//                 }

//     @keyframes shimmer {
//         0% {
//             background-position: -200% 0;
//             opacity: 0.7;
//         }
//         50% {
//             opacity: 1;
//         }
//         100% {
//             background-position: 200% 0;
//             opacity: 0.7;
//         }
//     }
//     /* More subtle gradient for skeleton items */
//     .skeleton-title, .skeleton-subtitle, 
//     .skeleton-search, .skeleton-button,
//     .skeleton-cell {
//         background: linear-gradient(90deg, #f5f5f5 25%, #e9e9e9 50%, #f5f5f5 75%);
//         background-size: 200% 100%;
//         animation: shimmer 1.8s infinite ease-in-out;
//     }
//                 /* --- Enhanced Header --- */
//                 .leads-header { 
//                     background: white; 
//                     border-radius: 12px; 
//                     padding: 20px 24px; 
//                     margin-bottom: 24px;
//                     box-shadow: 0 4px 12px rgba(0,0,0,0.05);
//                     border: 1px solid #e2e8f0;
//                 }
//                 .header-top, .header-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
//                 .header-bottom { margin-top: 20px; }
//                 .header-title { display: flex; align-items: center; gap: 12px; }
//                 .header-title h2 { font-size: 24px; font-weight: 700; color: #1f2937; margin: 0; }
//                 .customer-badge { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
//                 .customer-badge-small { background: #eef2ff; color: #4338ca; padding: 2px 8px; border-radius: 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
//                 .header-actions { display: flex; align-items: center; gap: 16px; }
//                 .search-bar { position: relative; }
//                 .search-bar svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #64748b; }
//                 .search-bar input { padding: 12px 16px 12px 44px; border: 1px solid #e2e8f0; background: white; border-radius: 10px; min-width: 280px; font-size: 14px; color: #334155; transition: all 0.2s ease; }
//                 .search-bar input:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1); }
//                 .view-toggle { display: flex; background: #f1f5f9; border-radius: 10px; padding: 4px; border: 1px solid #e2e8f0; }
//                 .view-toggle button { padding: 8px 16px; background: transparent; color: #64748b; border: none; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; transition: all 0.2s ease; }
//                 .view-toggle button.active { background: white; color: #6366f1; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
//                 .btn-create { padding: 12px 20px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 10px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; transition: all 0.2s ease; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2); }
//                 .btn-create:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(99, 102, 241, 0.3); }
//                 .funnel-selector { display: flex; align-items: center; gap: 20px; }
//                 .funnel-dropdown { padding: 10px 16px; border: 1px solid #e2e8f0; background: white; border-radius: 8px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; }
//                 .funnel-dropdown:hover { border-color: #6366f1; box-shadow: 0 2px 4px rgba(99, 102, 241, 0.1); }
//                 .funnel-info { font-size: 14px; color: #64748b; font-weight: 500; }

//                 /* --- Enhanced Modals --- */
//                 .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(17, 24, 39, 0.6); backdrop-filter: blur(4px); z-index: 1000; display: flex; justify-content: center; align-items: center; padding: 20px; animation: fadeIn 0.3s ease; }
//                 @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
//                 .modal { background: #f8fafc; border-radius: 16px; width: 100%; max-height: 90vh; display: flex; flex-direction: column; box-shadow: 0 20px 40px rgba(0,0,0,0.15); border: 1px solid #e2e8f0; overflow: hidden; animation: slideUp 0.4s ease-out; }
//                 @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
//                 .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid #e2e8f0; background: white; }
//                 .modal-header h3 { margin: 0; font-size: 20px; font-weight: 700; color: #1e293b; }
//                 .close-btn { background: #f1f5f9; border: none; cursor: pointer; color: #64748b; width: 32px; height: 32px; border-radius: 50%; transition: all 0.2s ease; display: flex; align-items: center; justify-content: center; }
//                 .close-btn:hover { background: #e2e8f0; color: #ef4444; }
//                 .modal-body { padding: 24px; overflow-y: auto; flex: 1; }

//                 /* --- Confirmation Modal --- */
//                 .confirmation-modal { max-width: 440px; background: white; }
//                 .confirmation-icon { width: 48px; height: 48px; background: #fef2f2; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #ef4444; margin-right: 16px; }
//                 .confirmation-text { font-size: 16px; color: #374151; text-align: center; margin: 20px 0 32px; line-height: 1.6; }
//                 .confirmation-actions { display: flex; gap: 12px; justify-content: center; }
//                 .btn-cancel, .btn-confirm { padding: 12px 24px; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; min-width: 100px; }
//                 .btn-cancel { background: #f1f5f9; color: #64748b; }
//                 .btn-cancel:hover { background: #e2e8f0; }
//                 .btn-confirm { background: #ef4444; color: white; }
//                 .btn-confirm:hover { background: #dc2626; transform: translateY(-1px); }

//                 /* --- Message Modal --- */
//                 .message-modal { max-width: 600px; background: white; }
//                 .message-header-info { display: flex; align-items: center; gap: 16px; }
//                 .message-icon { width: 48px; height: 48px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; }
//                 .message-header-info h3 { margin: 0 0 4px; font-size: 18px; font-weight: 600; }
//                 .message-header-info p { margin: 0; color: #64748b; font-size: 14px; }
//                 .character-count { text-align: right; font-size: 12px; color: #64748b; margin-top: 8px; }
//                 .message-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px; }
//                 .btn-send { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; padding: 12px 20px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 600; transition: all 0.2s ease; }
//                 .btn-send:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }
//                 .btn-send:disabled { opacity: 0.7; cursor: not-allowed; }

//                 /* --- Funnel Selection Modal --- */
//                 .funnel-selection-modal { max-width: 800px; }
//                 .funnel-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
//                 .funnel-card { padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; cursor: pointer; transition: all 0.3s ease; background: white; position: relative; overflow: hidden; }
//                 .funnel-card:hover { border-color: #6366f1; transform: translateY(-4px); box-shadow: 0 8px 24px rgba(99, 102, 241, 0.1); }
//                 .funnel-icon { width: 56px; height: 56px; background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: #6366f1; }
//                 .funnel-info h4 { margin: 0 0 8px; font-size: 16px; font-weight: 600; color: #1e293b; text-align: center; }
//                 .funnel-info p { margin: 0 0 12px; font-size: 14px; color: #64748b; text-align: center; }

//                 /* --- Create Lead Modal --- */
//                 .create-lead-modal { max-width: 800px; }
//                 .create-lead-header { display: flex; align-items: center; gap: 16px; }
//                 .lead-form { display: flex; flex-direction: column; gap: 24px; }
//                 .form-section { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
//                 .form-section h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; display: flex; align-items: center; gap: 8px; }
//                 .form-row { display: flex; gap: 16px; }
//                 .form-row > * { flex: 1; }
//                 .form-group { display: flex; flex-direction: column; gap: 8px; }
//                 .form-group label { font-size: 14px; font-weight: 600; color: #374151; }
//                 .form-group input, .form-group select, .form-group textarea { padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.2s ease; background: #f8fafc; }
//                 .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1); background: white; }
//                 .form-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 16px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
//                 .btn-submit { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.2s ease; }
//                 .btn-submit:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }

//                 /* --- Lead Details Modal --- */
//                 .lead-details-modal { max-width: 900px; }
//                 .lead-header-info { display: flex; justify-content: space-between; align-items: flex-start; width: 100%; }
//                 .lead-header-info > div:first-child h3 { margin: 0 0 8px; font-size: 24px; font-weight: 700; }
//                 .lead-quick-info { display: flex; gap: 12px; align-items: center; }
//                 .temp-badge { padding: 6px 12px; border-radius: 16px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 4px; border: 1px solid transparent; }
//                 .temp-badge.temp-hot { background: #fef2f2; color: #dc2626; border-color: #fecaca; }
//                 .temp-badge.temp-warm { background: #fffbeb; color: #d97706; border-color: #fed7aa; }
//                 .temp-badge.temp-cold { background: #f1f5f9; color: #475569; border-color: #cbd5e1; }
//                 .status-badge { padding: 6px 12px; background: #eef2ff; color: #4338ca; border-radius: 16px; font-size: 12px; font-weight: 600; }
//                 .lead-actions-bar { display: flex; justify-content: space-between; align-items: center; padding: 16px 0 24px; border-bottom: 1px solid #e2e8f0; margin-bottom: 24px; }
//                 .contact-actions { display: flex; gap: 12px; }
//                 .btn-contact { padding: 10px 16px; border: none; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; transition: all 0.2s ease; }
//                 .email-btn { background: #eff6ff; color: #2563eb; border: 1px solid #dbeafe; }
//                 .email-btn:hover { background: #dbeafe; transform: translateY(-1px); }
//                 .sms-btn { background: #f0fdf4; color: #16a34a; border: 1px solid #dcfce7; }
//                 .sms-btn:hover { background: #dcfce7; transform: translateY(-1px); }
//                 .lead-management-actions { display: flex; gap: 8px; }
//                 .btn-edit, .btn-delete { padding: 8px 12px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 14px; transition: all 0.2s ease; }
//                 .btn-edit { background: #f0f9ff; color: #0369a1; border: 1px solid #bae6fd; }
//                 .btn-edit:hover { background: #e0f2fe; }
//                 .btn-delete { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
//                 .btn-delete:hover { background: #fee2e2; }
//                 .tab-container { border-bottom: 1px solid #e2e8f0; margin-bottom: 24px; }
//                 .tabs { display: flex; gap: 32px; }
//                 .tabs button { padding: 12px 4px; border-bottom: 3px solid transparent; background: none; border: none; cursor: pointer; color: #64748b; font-weight: 500; font-size: 15px; transition: all 0.2s ease; }
//                 .tabs button.active { border-bottom-color: #6366f1; color: #6366f1; font-weight: 600; }
//                 .lead-info-sections { display: flex; flex-direction: column; gap: 24px; }
//                 .info-section { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
//                 .info-section h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; }
//                 .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; }
//                 .info-item { background: #f8fafc; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0; }
//                 .info-item label { display: block; margin: 0 0 8px; font-size: 12px; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
//                 .info-value { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #1e293b; font-weight: 500; }
//                 .notes-content { background: white; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.6; color: #374151; }

//                 /* --- Follow-ups Section --- */
//                 .followups-section { display: flex; flex-direction: column; gap: 24px; }
//                 .followup-form { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
//                 .followup-form h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; }
//                 .followup-form textarea { width: 100%; padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px; min-height: 80px; font-size: 14px; resize: vertical; margin-bottom: 12px; }
//                 .btn-add-followup { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 8px; padding: 10px 16px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.2s ease; align-self: flex-end; }
//                 .btn-add-followup:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }
//                 .followup-history h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; }
//                 .followup-timeline { position: relative; padding-left: 24px; border-left: 2px solid #e2e8f0; }
//                 .followup-item { position: relative; background: white; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.03); }
//                 .followup-item::before { content: ''; position: absolute; left: -34px; top: 20px; width: 12px; height: 12px; background: #6366f1; border-radius: 50%; border: 3px solid #f8fafc; }
//                 .followup-date { font-size: 12px; color: #64748b; margin-bottom: 8px; font-weight: 600; }
//                 .followup-note { font-size: 14px; color: #374151; line-height: 1.5; }

//                 /* --- Pipeline View --- */
//                 .pipeline-view { display: flex; overflow-x: auto; padding-bottom: 16px; gap: 20px; min-height: 600px; }
//                 .pipeline-column { flex: 0 0 340px; display: flex; flex-direction: column; }
//                 .pipeline-column.drop-target .column-body { background: #f0f9ff; border-color: #3b82f6; }
//                 .column-header { display: flex; align-items: center; padding: 16px; background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; margin-bottom: 16px; }
//                 .column-header .color-dot { width: 10px; height: 10px; border-radius: 50%; margin-right: 12px; }
//                 .column-header h3 { margin: 0; font-size: 16px; font-weight: 600; color: #1e293b; flex-grow: 1; }
//                 .column-header .lead-count { color: #64748b; background: #f1f5f9; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 600; }
//                 .column-body { flex-grow: 1; padding: 8px; border-radius: 12px; background: #f8fafc; overflow-y: auto; max-height: calc(100vh - 350px); min-height: 500px; border: 1px solid #e2e8f0; }
//                 .pipeline-lead-item { background: white; border-radius: 12px; padding: 16px; margin-bottom: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; cursor: grab; transition: all 0.3s ease; position: relative; }
//                 .pipeline-lead-item:hover { transform: translateY(-2px); box-shadow: 0 8px 16px rgba(0,0,0,0.08); border-color: #6366f1; }
//                 .pipeline-lead-item.dragging { opacity: 0.8; transform: rotate(3deg) scale(1.02); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
//                 .lead-item-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
//                 .lead-item-header h4 { margin: 0; font-size: 16px; font-weight: 600; color: #1e293b; flex: 1; }
//                 .lead-contact-info p { margin: 4px 0; font-size: 13px; color: #64748b; display: flex; align-items: center; gap: 8px; }
//                 .lead-meta { display: flex; gap: 8px; margin: 12px 0; font-size: 12px; flex-wrap: wrap; }
//                 .followup-badge { background: #f0f9ff; color: #0369a1; padding: 4px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
//                 .lead-quick-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; }
//                 .quick-action-btn { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; transition: all 0.2s ease; }
//                 .quick-action-btn:hover { transform: translateY(-1px); }

//                 /* --- Table View --- */
//                 .table-view-container { background: white; border-radius: 12px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
//                 .table-controls { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
//                 .table-actions { display: flex; gap: 12px; }
//                 .btn-export, .btn-import { padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; border: none; }
//                 .btn-export { background: #eff6ff; color: #2563eb; }
//                 .btn-export:hover { background: #dbeafe; }
//                 .btn-import { background: #f0fdf4; color: #16a34a; }
//                 .btn-import:hover { background: #dcfce7; }
//                 .table-container { overflow-x: auto; }
//                 table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 14px; }
//                 th { text-align: left; padding: 12px 16px; background: #f8fafc; color: #64748b; font-weight: 600; white-space: nowrap; border-bottom: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s ease; }
//                 th:first-child { border-top-left-radius: 8px; }
//                 th:last-child { border-top-right-radius: 8px; }
//                 th:hover { background: #f1f5f9; color: #334155; }
//                 td { padding: 14px 16px; border-bottom: 1px solid #e2e8f0; vertical-align: middle; white-space: nowrap; }
//                 tr:last-child td { border-bottom: none; }
//                 tr:hover td { background: #f8fafc; }
//                 .selected-row td { background: #f0f9ff !important; }
//                 .lead-name-cell { cursor: pointer; }
//                 .lead-name-cell .name { font-weight: 600; color: #1e293b; }
//                 .lead-name-cell .name:hover { color: #6366f1; }
//                 .funnel-tag { background: #f1f5f9; color: #475569; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
//                 .table-actions { display: flex; gap: 8px; }
//                 .btn-icon { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease; border: none; }
//                 .edit-btn { background: #f0f9ff; color: #0369a1; }
//                 .edit-btn:hover { background: #e0f2fe; }
//                 .delete-btn { background: #fef2f2; color: #dc2626; }
//                 .delete-btn:hover { background: #fee2e2; }

//                 /* --- Button Spinner --- */
//                 .button-spinner {
//                     display: block;
//                     width: 16px;
//                     height: 16px;
//                     border: 2px solid rgba(255, 255, 255, 0.3);
//                     border-top-color: #ffffff;
//                     border-radius: 50%;
//                     animation: spin 1s linear infinite;
//                 }
                
//                 @keyframes spin {
//                     0% { transform: rotate(0deg); }
//                     100% { transform: rotate(360deg); }
//                 }

//                 /* --- Bulk Actions --- */
//                 .bulk-actions-toolbar { background: #f8fafc; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; border: 1px solid #e2e8f0; animation: fadeIn 0.3s; }
//                 .bulk-actions-toolbar span { font-size: 14px; font-weight: 500; color: #475569; }
//                 .bulk-actions-toolbar div { display: flex; gap: 12px; }
//                 .bulk-actions-toolbar button { padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; border: none; }
//                 .bulk-actions-toolbar .btn-export { background: #eff6ff; color: #2563eb; }
//                 .bulk-actions-toolbar .btn-export:hover { background: #dbeafe; }
//                 .bulk-actions-toolbar .btn-delete { background: #fef2f2; color: #dc2626; }
//                 .bulk-actions-toolbar .btn-delete:hover { background: #fee2e2; }

//                 /* --- Empty & Error States --- */
//                 .empty-state, .error-state { background: white; border-radius: 12px; padding: 40px; text-align: center; border: 1px dashed #e2e8f0; }
//                 .empty-state h3, .error-state h3 { margin: 0 0 12px; font-size: 18px; font-weight: 600; color: #1e293b; }
//                 .empty-state p, .error-state p { margin: 0; color: #64748b; font-size: 14px; max-width: 400px; margin: 0 auto; }
//                 .error-state svg { color: #dc2626; width: 48px; height: 48px; margin-bottom: 16px; }
//                 .btn-retry { padding: 10px 24px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 8px; margin-top: 20px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; }
//                 .btn-retry:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }

//                 /* --- Notification --- */
//                 .notification { position: fixed; bottom: 24px; right: 24px; padding: 16px 24px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 500; box-shadow: 0 8px 24px rgba(0,0,0,0.12); z-index: 1100; animation: slideInUp 0.4s ease-out; }
//                 .notification.bg-green-100 { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
//                 .notification.bg-red-100 { background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; }
//                 .notification button { background: none; border: none; cursor: pointer; padding: 4px; margin-left: 12px; color: inherit; }
//                 @keyframes slideInUp { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

//                 /* --- Responsive Adjustments --- */
//                 @media (max-width: 1024px) {
//                     .form-row { flex-direction: column; }
//                     .pipeline-view { flex-direction: column; }
//                     .pipeline-column { flex: 1 1 auto; width: 100%; }
//                     .leads-header { padding: 16px; }
//                     .header-top, .header-bottom { flex-direction: column; align-items: stretch; }
//                     .header-actions { flex-direction: column; gap: 12px; }
//                     .search-bar input { min-width: 100%; }
//                 }
                
//                 @media (max-width: 768px) {
//                     .leads-container { padding: 16px; }
//                     .info-grid { grid-template-columns: 1fr; }
//                     .modal { width: 95%; max-height: 85vh; }
//                     .funnel-grid { grid-template-columns: 1fr; }
//                     table { font-size: 13px; }
//                     th, td { padding: 8px 12px; }
//                 }
//             `}</style>
//         </div>
//     );
// };

// export default LeadsView;

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import axios from 'axios';
import { useSelector } from 'react-redux';

// --- ICONS (Koi badlav nahi) ---
const IconTableView = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm15 2h-4v3h4V4zm0 4h-4v3h4V8zm0 4h-4v3h3a1 1 0 0 0 1-1v-2zm-5 3v-3H6v3h4zm-5 0v-3H1v2a1 1 0 0 0 1 1h3zm-4-4h4V8H1v3zm0-4h4V4H1v3zm5-3v3h4V4H6zm5 0v3h4V4h-4z"/></svg>;
const IconPipelineView = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M12 1.5a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5zm-3 0a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5zm-3 0a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5zm-3 0a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-1 0V2a.5.5 0 0 1 .5-.5z"/></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V12h2.293l6.5-6.5z"/></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/><path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.51z"/></svg>;
const EmailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V6.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 6.383v4.722Z"/></svg>;
const LocationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16"><path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/></svg>;
const FunnelIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5v-2zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2h-11z"/></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/></svg>;
const ExportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/><path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L6.354 8.146a.5.5 0 1 0-.708.708l2 2z"/></svg>;
const ImportIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8.5 6.5a.5.5 0 0 0-1 0v3.793L6.354 9.146a.5.5 0 1 0-.708.708l2 2a.5.5 0 0 0 .708 0l2-2a.5.5 0 0 0-.708-.708L8.5 10.293V6.5z"/><path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z"/></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/><path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/></svg>;
const AlertCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/><path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/></svg>;
const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6-.097 1.016-.417 2.13-.771 2.966-.079.186.074.394.273.362 2.256-.37 3.597-.938 4.18-1.234A9.06 9.06 0 0 0 8 15z"/></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15.854.146a.5.5 0 0 1 .11.54L13.026 15.242a.5.5 0 0 1-.756.242L8 13 1.5 15.5A.5.5 0 0 1 1 15V1a.5.5 0 0 1 .854-.354L15.854.146zM2 2v11.5l5.5-2.05L2 2z"/></svg>;

// --- API CONFIGURATION ---
const API_BASE_URL = 'https://api.funnelseye.com/api';
const ALL_LEADS_FUNNEL = { id: 'all', name: 'All Customer Leads', stages: [] };

// --- UTILITY FUNCTIONS ---
const getFunnelId = (lead) => {
    if (!lead || !lead.funnelId) return null;
    if (typeof lead.funnelId === 'string') return lead.funnelId;
    if (typeof lead.funnelId === 'object' && lead.funnelId !== null) {
        return lead.funnelId._id || lead.funnelId.id || lead.funnelId;
    }
    return lead.funnelId;
};

// --- SKELETON LOADER COMPONENTS ---
const SkeletonHeader = () => (
    <div className="skeleton-loader">
        <div className="skeleton-header" style={{ background: 'white' }}>
            <div className="skeleton-title"></div>
            <div className="skeleton-subtitle"></div>
            <div className="skeleton-actions">
                <div className="skeleton-search"></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <div className="skeleton-button"></div>
                    <div className="skeleton-button"></div>
                </div>
            </div>
        </div>
    </div>
);

const SkeletonTable = () => (
    <div className="skeleton-loader">
        <div className="skeleton-table" style={{ background: 'white' }}>
            <div className="skeleton-row header"></div>
            {Array(8).fill(0).map((_, index) => (
                <div key={index} className="skeleton-row">
                    <div className="skeleton-cell small"></div>
                    <div className="skeleton-cell large"></div>
                    <div className="skeleton-cell medium"></div>
                    <div className="skeleton-cell medium"></div>
                    <div className="skeleton-cell small"></div>
                    <div className="skeleton-cell small"></div>
                    <div className="skeleton-cell medium"></div>
                    <div className="skeleton-cell small"></div>
                    <div className="skeleton-cell small"></div>
                    <div className="skeleton-cell medium"></div>
                    <div className="skeleton-cell medium"></div>
                    <div className="skeleton-cell actions">
                        <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
                        <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
                    </div>
                    <div className="skeleton-cell actions">
                        <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
                        <div className="skeleton-button" style={{ width: '30px', height: '30px' }}></div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const SkeletonPipeline = () => (
    <div className="skeleton-loader">
        <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '20px' }}>
            {Array(4).fill(0).map((_, columnIndex) => (
                <div key={columnIndex} style={{ flex: '0 0 300px', background: '#f9f9f9', borderRadius: '8px', padding: '15px' }}>
                    <div className="skeleton-title" style={{ width: '150px', marginBottom: '15px' }}></div>
                    {Array(3).fill(0).map((_, cardIndex) => (
                        <div key={cardIndex} style={{ 
                            background: 'white', 
                            borderRadius: '8px', 
                            padding: '15px', 
                            marginBottom: '10px',
                            border: '1px solid #eee'
                        }}>
                            <div className="skeleton-subtitle" style={{ width: '120px', marginBottom: '10px' }}></div>
                            <div className="skeleton-cell medium" style={{ marginBottom: '8px' }}></div>
                            <div className="skeleton-cell small" style={{ marginBottom: '8px' }}></div>
                            <div className="skeleton-cell medium"></div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    </div>
);

const SkeletonBulkActions = () => (
    <div className="skeleton-loader">
        <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
           background: 'white',
            padding: '10px 15px',
            borderRadius: '4px',
            margin: '10px 0'
        }}>
            <div className="skeleton-subtitle" style={{ width: '150px' }}></div>
            <div style={{ display: 'flex', gap: '10px' }}>
                <div className="skeleton-button"></div>
                <div className="skeleton-button"></div>
            </div>
        </div>
    </div>
);

// --- NOTIFICATION COMPONENT ---
const Notification = ({ message, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const isSuccess = type === 'success';
    const bgColor = isSuccess ? 'bg-green-100' : 'bg-red-100';
    const textColor = isSuccess ? 'text-green-800' : 'text-red-800';
    const Icon = isSuccess ? CheckCircleIcon : AlertCircleIcon;

    return (
        <div className={`notification ${bgColor} ${textColor}`}>
            <Icon />
            <span>{message}</span>
            <button onClick={onClose}><CloseIcon /></button>
        </div>
    );
};

// --- CONFIRMATION MODAL COMPONENT ---
const ConfirmationModal = ({ message, onConfirm, onCancel }) => {
    return (
        <div className="modal-overlay">
            <div className="modal confirmation-modal">
                <div className="modal-header">
                    <div className="confirmation-icon"><AlertCircleIcon /></div>
                    <h3>Confirm Action</h3>
                    <button onClick={onCancel} className="close-btn"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <p className="confirmation-text">{message}</p>
                    <div className="confirmation-actions">
                        <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
                        <button type="button" className="btn-confirm" onClick={onConfirm}>Confirm</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- CUSTOM MESSAGE/EMAIL MODAL ---
const MessageModal = ({ lead, onClose, onSend, type }) => {
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);

    const handleSend = async () => {
        if (!message.trim()) {
            alert('Please enter a message');
            return;
        }
        setSending(true);
        try {
            await onSend({
                leadId: lead._id,
                type,
                subject: type === 'email' ? subject : '',
                message: message.trim(),
                recipient: type === 'email' ? lead.email : lead.phone
            });
            onClose();
        } catch (error) {
            console.error('Error sending message:', error);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal message-modal">
                <div className="modal-header">
                    <div className="message-header-info">
                        <div className="message-icon">{type === 'email' ? <EmailIcon /> : <MessageIcon />}</div>
                        <div>
                            <h3>Send {type === 'email' ? 'Email' : 'SMS'}</h3>
                            <p>To: {lead.name} ({type === 'email' ? lead.email : lead.phone})</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="close-btn"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    {type === 'email' && (
                        <div className="form-group">
                            <label>Subject</label>
                            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Enter email subject..." />
                        </div>
                    )}
                    <div className="form-group">
                        <label>Message</label>
                        <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={`Type your ${type === 'email' ? 'email' : 'SMS'} message here...`} rows={type === 'email' ? 8 : 4} />
                        <div className="character-count">{message.length}/{type === 'email' ? 2000 : 160} characters</div>
                    </div>
                    <div className="message-actions">
                        <button onClick={onClose} className="btn-cancel" disabled={sending}>Cancel</button>
                        <button onClick={handleSend} className="btn-send" disabled={sending}>
                            {sending ? (
                                <>
                                    <div className="button-spinner"></div>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <SendIcon />
                                    Send {type === 'email' ? 'Email' : 'SMS'}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- FUNNEL SELECTION MODAL ---
const FunnelSelectionModal = ({ funnels, onSelect, onClose, leads }) => {
    // 'funnels' prop ab pehle se hi filtered hai, isliye yahan dobara filter karne ki zaroorat nahi.
    const customerFunnels = funnels;
    return (
        <div className="modal-overlay">
            <div className="modal funnel-selection-modal">
                <div className="modal-header">
                    <h3>Select Customer Funnel</h3>
                    <button onClick={onClose} className="close-btn"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <div className="funnel-grid">
                        {[ALL_LEADS_FUNNEL, ...customerFunnels].map(funnel => {
                            let leadCount = 0;
                            // Ab 'leads' state mein sirf customer leads hi hain, isliye 'targetAudience' check ki zaroorat nahi.
                            if (funnel.id === 'all') {
                                leadCount = leads.length; // Bas total length le lo
                            } else {
                                leadCount = leads.filter(lead => getFunnelId(lead) === funnel.id).length;
                            }
                            return (
                                <div key={funnel.id} className="funnel-card" onClick={() => onSelect(funnel)}>
                                    <div className="funnel-icon"><FunnelIcon /></div>
                                    <div className="funnel-info">
                                        <h4>{funnel.name}</h4>
                                        <p>{funnel.id === 'all' ? `${leadCount} customer leads` : `${leadCount} leads, ${funnel.stages?.length || 0} stages`}</p>
                                        <span className="customer-badge">Customer Funnel</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- CREATE/EDIT LEAD MODAL ---
const CreateLeadModal = ({ onClose, onSave, leadToEdit, funnels }) => {
    const isEditMode = !!leadToEdit;
    // Yahan funnels ko filter karne ki zaroorat nahi, kyunki prop mein pehle se hi filtered customer funnels aa rahe hain.
    const customerFunnels = funnels;
    const initialFormData = isEditMode 
        ? { ...leadToEdit, funnelId: getFunnelId(leadToEdit) || '', nextFollowUpAt: leadToEdit.nextFollowUpAt ? new Date(leadToEdit.nextFollowUpAt).toISOString().slice(0, 16) : '' } 
        : { name: '', email: '', phone: '', city: '', country: '', status: '', funnelId: '', notes: '', source: 'Web Form', leadTemperature: 'Warm', nextFollowUpAt: '', targetAudience: 'customer' };
    
    const [formData, setFormData] = useState(initialFormData);
    const [selectedFunnel, setSelectedFunnel] = useState(isEditMode ? customerFunnels.find(f => f.id === getFunnelId(leadToEdit)) : null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFunnelChange = (e) => {
        const funnelId = e.target.value;
        const funnel = customerFunnels.find(f => f.id === funnelId);
        setSelectedFunnel(funnel);
        setFormData(prev => ({ ...prev, funnelId: funnelId, status: funnel && funnel.stages.length > 0 ? funnel.stages[0].name : '' }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validation: Funnel ID khali nahi hona chahiye
        if (!formData.funnelId) {
            alert("Please select a customer funnel.");
            return;
        }
        const submitData = { ...formData, targetAudience: 'customer', nextFollowUpAt: formData.nextFollowUpAt ? new Date(formData.nextFollowUpAt).toISOString() : null };
        onSave(submitData);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal create-lead-modal">
                <div className="modal-header">
                    <div className="create-lead-header">
                        <h3>{isEditMode ? 'Edit Customer Lead' : 'Create New Customer Lead'}</h3>
                        <span className="customer-badge">Customer</span>
                    </div>
                    <button onClick={onClose} className="close-btn"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <form onSubmit={handleSubmit} className="lead-form">
                        <div className="form-section">
                            <h4>Contact Information</h4>
                            <div className="form-row"><div className="form-group"><label>Name*</label><input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Enter full name" /></div><div className="form-group"><label>Email*</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Enter email address" /></div></div>
                            <div className="form-row"><div className="form-group"><label>Phone*</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="Enter phone number" /></div><div className="form-group"><label>Source</label><select name="source" value={formData.source} onChange={handleInputChange}><option value="Web Form">Web Form</option><option value="Referral">Referral</option><option value="Social Media">Social Media</option><option value="Event">Event</option><option value="Cold Call">Cold Call</option><option value="Email Campaign">Email Campaign</option><option value="Other">Other</option></select></div></div>
                        </div>
                        <div className="form-section">
                            <h4>Location</h4>
                            <div className="form-row"><div className="form-group"><label>City</label><input type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="Enter city" /></div><div className="form-group"><label>Country</label><input type="text" name="country" value={formData.country} onChange={handleInputChange} placeholder="Enter country" /></div></div>
                        </div>
                        <div className="form-section">
                            <h4>Sales Information</h4>
                            <div className="form-row"><div className="form-group"><label>Customer Funnel*</label><select name="funnelId" value={formData.funnelId} onChange={handleFunnelChange} required><option value="">Select Customer Funnel</option>{customerFunnels.map(funnel => <option key={funnel.id} value={funnel.id}>{funnel.name}</option>)}</select></div><div className="form-group"><label>Status*</label><select name="status" value={formData.status} onChange={handleInputChange} disabled={!formData.funnelId} required><option value="">Select Status</option>{selectedFunnel?.stages.map(stage => <option key={stage.name} value={stage.name}>{stage.name}</option>)}</select></div></div>
                            <div className="form-row"><div className="form-group"><label>Lead Temperature</label><select name="leadTemperature" value={formData.leadTemperature} onChange={handleInputChange}><option value="Hot">🔥 Hot</option><option value="Warm">🌡️ Warm</option><option value="Cold">❄️ Cold</option></select></div><div className="form-group"><label>Next Follow-up</label><input type="datetime-local" name="nextFollowUpAt" value={formData.nextFollowUpAt} onChange={handleInputChange} /></div></div>
                        </div>
                        <div className="form-section">
                            <h4>Additional Notes</h4>
                            <div className="form-group"><textarea name="notes" value={formData.notes || ''} onChange={handleInputChange} rows="4" placeholder="Add any additional notes about this customer lead..." /></div>
                        </div>
                        <div className="form-actions"><button type="button" className="btn-cancel" onClick={onClose}>Cancel</button><button type="submit" className="btn-submit">{isEditMode ? 'Update Customer Lead' : 'Create Customer Lead'}</button></div>
                    </form>
                </div>
            </div>
        </div>
    );
};

// --- LEAD DETAILS MODAL ---
const LeadDetailsModal = ({ lead, onClose, onEditLead, onDelete, onAddFollowUp, onSendMessage, getStatusLabel, getFunnelName }) => {
    const [activeTab, setActiveTab] = useState('details');
    const [newFollowUpNote, setNewFollowUpNote] = useState('');
    const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleString() : 'Not scheduled';
    const handleAddFollowUpClick = () => { if (newFollowUpNote.trim()) { onAddFollowUp(lead._id, newFollowUpNote.trim()); setNewFollowUpNote(''); } };
    if (!lead) return null;

    return (
        <div className="modal-overlay">
            <div className="modal lead-details-modal">
                <div className="modal-header">
                    <div className="lead-header-info"><div><h3>{lead.name}</h3><span className="customer-badge">Customer Lead</span></div><div className="lead-quick-info"><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span><span className="status-badge">{getStatusLabel(lead.status, getFunnelId(lead))}</span></div></div>
                    <button onClick={onClose} className="close-btn"><CloseIcon /></button>
                </div>
                <div className="modal-body">
                    <div className="lead-actions-bar"><div className="contact-actions"><button onClick={() => onSendMessage(lead, 'email')} className="btn-contact email-btn"><EmailIcon />Send Email</button><button onClick={() => onSendMessage(lead, 'sms')} className="btn-contact sms-btn"><MessageIcon />Send SMS</button></div><div className="lead-management-actions"><button onClick={() => onEditLead(lead)} className="btn-edit"><EditIcon /> Edit</button><button onClick={() => onDelete(lead._id)} className="btn-delete"><DeleteIcon /> Delete</button></div></div>
                    <div className="tab-container"><div className="tabs"><button onClick={() => setActiveTab('details')} className={activeTab === 'details' ? 'active' : ''}>Customer Details</button><button onClick={() => setActiveTab('followups')} className={activeTab === 'followups' ? 'active' : ''}>Follow-ups & Communications</button></div></div>
                    <div className="tab-content">
                        {activeTab === 'details' && (<div className="lead-info-sections"><div className="info-section"><h4>Contact Information</h4><div className="info-grid"><div className="info-item"><label>Email</label><div className="info-value"><EmailIcon /><span>{lead.email}</span></div></div><div className="info-item"><label>Phone</label><div className="info-value"><PhoneIcon /><span>{lead.phone}</span></div></div><div className="info-item"><label>Location</label><div className="info-value"><LocationIcon /><span>{[lead.city, lead.country].filter(Boolean).join(', ') || 'Not specified'}</span></div></div><div className="info-item"><label>Source</label><div className="info-value"><span>{lead.source}</span></div></div></div></div><div className="info-section"><h4>Sales Information</h4><div className="info-grid"><div className="info-item"><label>Funnel</label><div className="info-value"><FunnelIcon /><span>{getFunnelName(lead.funnelId)}</span></div></div><div className="info-item"><label>Current Status</label><div className="info-value"><span className="status-badge">{getStatusLabel(lead.status, getFunnelId(lead))}</span></div></div><div className="info-item"><label>Lead Temperature</label><div className="info-value"><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span></div></div><div className="info-item"><label>Next Follow-up</label><div className="info-value"><span>{formatDate(lead.nextFollowUpAt)}</span></div></div></div></div><div className="info-section"><h4>Timeline</h4><div className="info-grid"><div className="info-item"><label>Created On</label><div className="info-value"><span>{formatDate(lead.createdAt)}</span></div></div><div className="info-item"><label>Last Follow-up</label><div className="info-value"><span>{formatDate(lead.lastFollowUpAt)}</span></div></div></div></div>{lead.notes && (<div className="info-section"><h4>Notes</h4><div className="notes-content"><p>{lead.notes}</p></div></div>)}</div>)}
                        {activeTab === 'followups' && (<div className="followups-section"><div className="followup-form"><h4>Add New Follow-up</h4><textarea placeholder="Add new follow-up note or communication log..." value={newFollowUpNote} onChange={(e) => setNewFollowUpNote(e.target.value)} rows="3" /><button className="btn-add-followup" onClick={handleAddFollowUpClick}>Add Follow-up Note</button></div><div className="followup-history"><h4>Communication History</h4>{lead.followUpHistory && lead.followUpHistory.length > 0 ? (<div className="followup-timeline">{lead.followUpHistory.map((followUp, index) => (<div key={index} className="followup-item"><div className="followup-marker"></div><div className="followup-content"><div className="followup-date">{formatDate(followUp.followUpDate)}</div><div className="followup-note">{followUp.note}</div></div></div>))}</div>) : (<div className="empty-state"><p>No follow-up history available. Start by adding your first follow-up note above.</p></div>)}</div></div>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- DRAG & DROP COMPONENTS ---
const DraggableLeadItem = ({ lead, onClick, onSendMessage }) => {
    const [{ isDragging }, drag] = useDrag(() => ({ type: 'LEAD', item: { lead }, collect: (monitor) => ({ isDragging: !!monitor.isDragging() }) }));
    return (
        <div ref={drag} className={`pipeline-lead-item ${isDragging ? 'dragging' : ''}`} onClick={() => onClick(lead)}>
            <div className="lead-item-header"><h4>{lead.name}</h4><span className="customer-badge-small">Customer</span></div>
            <div className="lead-contact-info"><p><EmailIcon /> {lead.email}</p><p><PhoneIcon /> {lead.phone}</p>{(lead.city || lead.country) && (<p><LocationIcon /> {[lead.city, lead.country].filter(Boolean).join(', ')}</p>)}</div>
            <div className="lead-meta"><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span>{lead.nextFollowUpAt && (<span className="followup-badge">Follow-up: {new Date(lead.nextFollowUpAt).toLocaleDateString()}</span>)}</div>
            <div className="lead-quick-actions" onClick={(e) => e.stopPropagation()}><button onClick={(e) => { e.stopPropagation(); onSendMessage(lead, 'email'); }} className="quick-action-btn email-btn" title="Send Email"><EmailIcon /></button><button onClick={(e) => { e.stopPropagation(); onSendMessage(lead, 'sms'); }} className="quick-action-btn sms-btn" title="Send SMS"><MessageIcon /></button></div>
        </div>
    );
};

const DroppableStatusColumn = ({ statusInfo, leadsInColumn, onLeadClick, onStatusChange, onSendMessage }) => {
    const [{ isOver }, drop] = useDrop(() => ({ accept: 'LEAD', drop: (item) => { onStatusChange(item.lead._id, statusInfo.name, getFunnelId(item.lead)); }, collect: (monitor) => ({ isOver: !!monitor.isOver() }) }));
    return (
        <div ref={drop} className={`pipeline-column ${isOver ? 'drop-target' : ''}`}>
            <div className="column-header"><span className="color-dot" style={{ backgroundColor: '#6366f1' }}></span><h3>{statusInfo.name}</h3><span className="lead-count">{leadsInColumn.length}</span></div>
            <div className="column-body">{leadsInColumn.map((lead) => (<DraggableLeadItem key={lead._id} lead={lead} onClick={onLeadClick} onSendMessage={onSendMessage} />))}</div>
        </div>
    );
};

// --- TABLE VIEW COMPONENT ---
const LeadsTableView = ({ leads, onEditLead, onDeleteLead, onExport, onImport, onSendMessage, getStatusLabel, getFunnelName, selectedLeads, onSelectLead, onSelectAllLeads }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') { direction = 'descending'; }
        setSortConfig({ key, direction });
    };

    const sortedLeads = useMemo(() => {
        if (!leads) return [];
        let sortableLeads = [...leads];
        if (sortConfig.key) {
            sortableLeads.sort((a, b) => {
                let valA, valB;
                switch (sortConfig.key) {
                    case 'name': valA = a.name || ''; valB = b.name || ''; break;
                    case 'email': valA = a.email || ''; valB = b.email || ''; break;
                    case 'phone': valA = a.phone || ''; valB = b.phone || ''; break;
                    case 'city': valA = a.city || ''; valB = b.city || ''; break;
                    case 'country': valA = a.country || ''; valB = b.country || ''; break;
                    case 'status': valA = getStatusLabel(a.status, getFunnelId(a)); valB = getStatusLabel(b.status, getFunnelId(b)); break;
                    case 'funnel': valA = getFunnelName(a.funnelId); valB = getFunnelName(b.funnelId); break;
                    case 'temperature': valA = a.leadTemperature || ''; valB = b.leadTemperature || ''; break;
                    case 'next_follow-up': valA = a.nextFollowUpAt ? new Date(a.nextFollowUpAt).getTime() : 0; valB = b.nextFollowUpAt ? new Date(b.nextFollowUpAt).getTime() : 0; break;
                    case 'created': valA = a.createdAt ? new Date(a.createdAt).getTime() : 0; valB = b.createdAt ? new Date(b.createdAt).getTime() : 0; break;
                    default: valA = a[sortConfig.key] || ''; valB = b[sortConfig.key] || '';
                }
                if (typeof valA === 'string') valA = valA.toLowerCase();
                if (typeof valB === 'string') valB = valB.toLowerCase();
                if (valA < valB) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (valA > valB) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }
        return sortableLeads;
    }, [leads, sortConfig, getStatusLabel, getFunnelName]);

    const filteredLeads = sortedLeads.filter(lead => {
        if (!searchTerm) return true;
        const searchLower = searchTerm.toLowerCase();
        return (lead.name?.toLowerCase().includes(searchLower) || lead.email?.toLowerCase().includes(searchLower) || lead.phone?.toLowerCase().includes(searchLower) || lead.city?.toLowerCase().includes(searchLower) || lead.country?.toLowerCase().includes(searchLower) || getStatusLabel(lead.status, getFunnelId(lead)).toLowerCase().includes(searchLower) || getFunnelName(lead.funnelId).toLowerCase().includes(searchLower));
    });

    const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString() : '';

    return (
        <div className="table-view-container">
            <div className="table-controls">
                <div className="search-bar"><SearchIcon /><input type="text" placeholder="Search customer leads..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
                <div className="table-actions"><button className="btn-export" onClick={onExport}><ExportIcon /> Export</button><label className="btn-import"><ImportIcon /> Import<input type="file" accept=".csv" onChange={onImport} style={{ display: 'none' }} /></label></div>
            </div>
            {filteredLeads.length === 0 ? (<div className="empty-state"><h3>No customer leads found</h3><p>No customer leads match your current filters.</p></div>) : (
                <div className="table-container">
                    <table>
                        <thead><tr><th><input type="checkbox" checked={selectedLeads.size === filteredLeads.length && filteredLeads.length > 0} onChange={(e) => onSelectAllLeads(e.target.checked, filteredLeads)} /></th>{['Name', 'Email', 'Phone', 'City', 'Country', 'Status', 'Funnel', 'Temperature', 'Next Follow-up', 'Created', 'Contact', 'Actions'].map(header => { const sortKey = header.toLowerCase().replace(/ /g, '_'); return (<th key={header} onClick={() => !['Contact', 'Actions'].includes(header) && requestSort(sortKey)}>{header} {sortConfig.key === sortKey && (sortConfig.direction === 'ascending' ? ' ↑' : ' ↓')}</th>) })}</tr></thead>
                        <tbody>{filteredLeads.map(lead => (<tr key={lead._id} className={selectedLeads.has(lead._id) ? 'selected-row' : ''}><td><input type="checkbox" checked={selectedLeads.has(lead._id)} onChange={() => onSelectLead(lead._id)} /></td><td onClick={() => onEditLead(lead)} className="lead-name-cell"><div><span className="name">{lead.name || 'N/A'}</span><span className="customer-badge-small">Customer</span></div></td><td onClick={() => onEditLead(lead)}>{lead.email || 'N/A'}</td><td>{lead.phone || 'N/A'}</td><td>{lead.city || 'N/A'}</td><td>{lead.country || 'N/A'}</td><td><span className="status-badge">{getStatusLabel(lead.status, getFunnelId(lead))}</span></td><td><span className="funnel-tag">{getFunnelName(lead.funnelId)}</span></td><td><span className={`temp-badge temp-${lead.leadTemperature?.toLowerCase()}`}>{lead.leadTemperature === 'Hot' ? '🔥' : lead.leadTemperature === 'Warm' ? '🌡️' : '❄️'} {lead.leadTemperature}</span></td><td>{formatDate(lead.nextFollowUpAt)}</td><td>{formatDate(lead.createdAt)}</td><td><div className="contact-actions"><button title="Send Email" onClick={() => onSendMessage(lead, 'email')} className="btn-icon email-btn"><EmailIcon /></button><button title="Send SMS" onClick={() => onSendMessage(lead, 'sms')} className="btn-icon sms-btn"><MessageIcon /></button></div></td><td><div className="table-actions"><button title="Edit Lead" onClick={() => onEditLead(lead)} className="btn-icon edit-btn"><EditIcon /></button><button title="Delete Lead" onClick={() => onDeleteLead(lead._id)} className="btn-icon delete-btn"><DeleteIcon /></button></div></td></tr>))}</tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

// --- MAIN LEADSVIEW COMPONENT ---
const LeadsView = () => {
    // State management
    const [viewMode, setViewMode] = useState('table');
    const [activeFunnel, setActiveFunnel] = useState(ALL_LEADS_FUNNEL);
    const [leads, setLeads] = useState([]);
    const [funnels, setFunnels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [leadForModal, setLeadForModal] = useState(null);
    const [modalMode, setModalMode] = useState('');
    const [messageModal, setMessageModal] = useState({ show: false, lead: null, type: '' });
    const [showFunnelModal, setShowFunnelModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });
    const [selectedLeads, setSelectedLeads] = useState(new Set());
    const [confirmAction, setConfirmAction] = useState(null);

    // Redux se auth token aur coach ID lena
    const token = useSelector((state) => state.auth?.token);
    const coachId = useSelector((state) => state.auth?.user?.id);

    // Helper functions
    const getFunnelName = useCallback((funnelData) => {
        if (typeof funnelData === 'object' && funnelData !== null && funnelData.name) return funnelData.name;
        if (typeof funnelData === 'string') { const funnel = funnels.find(f => f.id === funnelData); return funnel ? funnel.name : 'Unknown Funnel'; }
        const funnelId = getFunnelId({ funnelId: funnelData });
        const funnel = funnels.find(f => f.id === funnelId);
        return funnel ? funnel.name : 'Unknown Funnel';
    }, [funnels]);

    const getStatusLabel = useCallback((statusKey, funnelId) => {
        const funnel = funnels.find(f => f.id === funnelId);
        return funnel?.stages.find(s => s.name === statusKey)?.name || statusKey;
    }, [funnels]);

    // Data fetching (UPDATED LOGIC)
    useEffect(() => {
        const fetchData = async () => {
            if (!token || !coachId) { 
                setError("Authentication details are missing."); 
                setLoading(false); 
                return; 
            }
            setLoading(true); 
            setError(null);
            try {
                // Step 1: Funnels fetch karna
                const funnelsResponse = await axios.get(`${API_BASE_URL}/funnels/coach/${coachId}/funnels`, { headers: { 'Authorization': `Bearer ${token}` } });
                const allFunnels = funnelsResponse.data.data;

                // Step 2: Sirf 'customer' audience waale funnels ko filter karna
                const customerFunnels = allFunnels
                    .filter(f => f.targetAudience === 'customer')
                    .map(f => ({ 
                        id: f.id || f._id, 
                        name: f.name, 
                        targetAudience: f.targetAudience, 
                        stages: f.stages.map(s => ({ name: s.name, order: s.order })) 
                    }));
                setFunnels(customerFunnels);

                // Customer funnels ke IDs ka ek Set banaana for quick lookup
                const customerFunnelIds = new Set(customerFunnels.map(f => f.id));

                // Step 3: Saare leads fetch karna
                const leadsResponse = await axios.get(`${API_BASE_URL}/leads`, { headers: { 'Authorization': `Bearer ${token}` } });
                
                // Step 4: Leads ko filter karna jo customer funnels se belong karte hain
                const customerLeads = leadsResponse.data.data.filter(lead => {
                    const funnelId = getFunnelId(lead);
                    return customerFunnelIds.has(funnelId);
                });
                console.log(customerLeads);
                setLeads(customerLeads);

            } catch (err) {
                console.error("Data fetch karte waqt error:", err);
                const errorMsg = err.response?.data?.message || "Data fetch nahi ho paaya. Kripya dobara try karein.";
                setError(errorMsg);
                showNotification(errorMsg, "error");
            } finally {
                // UX behtar karne ke liye loading duration
                setTimeout(() => setLoading(false), 1500);
            }
        };
        fetchData();
    }, [token, coachId]);

    // Action handlers
    const showNotification = (message, type = 'success') => setNotification({ show: true, message, type });
    const handleSendMessage = (lead, type) => setMessageModal({ show: true, lead, type });
    const handleSendMessageSubmit = async (messageData) => {
        try {
            await axios.post(`${API_BASE_URL}/messages/send`, messageData, { headers: { 'Authorization': `Bearer ${token}` } });
            showNotification(`${messageData.type === 'email' ? 'Email' : 'SMS'} sent successfully!`);
            setMessageModal({ show: false, lead: null, type: '' });
        } catch (err) {
            console.error("Error sending message:", err);
            showNotification(`Failed to send ${messageData.type === 'email' ? 'email' : 'SMS'}`, 'error');
        }
    };

    const handleSaveLead = async (leadData) => {
        const isEditMode = !!leadData._id;
        // Naye lead ke liye payload mein coachId daalna, jaisa ki error message mein tha.
        const payload = isEditMode ? leadData : { ...leadData, coachId };
        
        try {
            if (isEditMode) {
                const response = await axios.put(`${API_BASE_URL}/leads/${payload._id}`, payload, { headers: { 'Authorization': `Bearer ${token}` } });
                setLeads(prevLeads => prevLeads.map(lead => lead._id === payload._id ? response.data.data : lead));
                showNotification("Customer lead updated successfully!");
            } else {
                const response = await axios.post(`${API_BASE_URL}/leads`, payload, { headers: { 'Authorization': `Bearer ${token}` } });
                setLeads(prevLeads => [response.data.data, ...prevLeads]);
                showNotification("New customer lead created successfully!");
            }
            closeModal();
        } catch (err) {
            console.error("Error saving lead:", err);
            showNotification(`Error saving customer lead: ${err.response?.data?.message || err.message}`, 'error');
        }
    };

    const handleDeleteLead = (leadId) => setConfirmAction({ type: 'single', id: leadId });
    const confirmDeleteLead = async () => {
        if (confirmAction?.type === 'single' && confirmAction.id) {
            try {
                await axios.delete(`${API_BASE_URL}/leads/${confirmAction.id}`, { headers: { 'Authorization': `Bearer ${token}` } });
                setLeads(leads.filter(lead => lead._id !== confirmAction.id));
                showNotification("Customer lead deleted successfully", "success");
                closeModal();
                setLeadForModal(null);
            } catch (err) {
                console.error("Error deleting lead:", err);
                showNotification(`Error deleting customer lead: ${err.response?.data?.message || err.message}`, 'error');
            }
        }
        setConfirmAction(null);
    };

    const handleStatusChange = async (leadId, newStatus, funnelId) => {
        const originalLeads = [...leads];
        setLeads(prevLeads => prevLeads.map(lead => lead._id === leadId ? { ...lead, status: newStatus } : lead));
        try {
            await axios.put(`${API_BASE_URL}/leads/${leadId}`, { status: newStatus, funnelId: funnelId }, { headers: { 'Authorization': `Bearer ${token}` } });
            showNotification("Customer lead status updated!");
        } catch (err) {
            console.error("Error updating lead status:", err);
            showNotification("Failed to update customer lead status.", 'error');
            setLeads(originalLeads);
        }
    };

    const handleAddFollowUp = async (leadId, note) => {
        const newFollowUp = { note: note, followUpDate: new Date().toISOString(), createdBy: coachId };
        try {
            await axios.post(`${API_BASE_URL}/leads/${leadId}/followup`, newFollowUp, { headers: { 'Authorization': `Bearer ${token}` } });
            setLeads(prevLeads => prevLeads.map(lead => {
                if (lead._id === leadId) { return { ...lead, followUpHistory: [...(lead.followUpHistory || []), newFollowUp], lastFollowUpAt: new Date().toISOString() }; }
                return lead;
            }));
            showNotification("Follow-up added successfully!");
        } catch (err) {
            console.error("Error adding follow-up:", err);
            showNotification(`Error adding follow-up: ${err.response?.data?.message || err.message}`, 'error');
        }
    };

    const handleSelectLead = (leadId) => {
        setSelectedLeads(prev => {
            const newSelected = new Set(prev);
            if (newSelected.has(leadId)) { newSelected.delete(leadId); } else { newSelected.add(leadId); }
            return newSelected;
        });
    };

    const handleSelectAllLeads = (isChecked, displayedLeads) => setSelectedLeads(isChecked ? new Set(displayedLeads.map(lead => lead._id)) : new Set());
    const handleBulkDelete = () => {
        if (selectedLeads.size > 0) { setConfirmAction({ type: 'bulk' }); } else { showNotification("No customer leads selected for bulk delete.", "error"); }
    };

    const confirmBulkDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/leads/bulk`, { data: { leadIds: Array.from(selectedLeads) }, headers: { 'Authorization': `Bearer ${token}` } });
            setLeads(leads.filter(lead => !selectedLeads.has(lead._id)));
            showNotification(`${selectedLeads.size} customer leads deleted`, 'success');
            setSelectedLeads(new Set());
            closeModal();
        } catch (err) {
            console.error("Error bulk deleting leads:", err);
            showNotification(`Error deleting customer leads: ${err.response?.data?.message || err.message}`, 'error');
        }
        setConfirmAction(null);
    };

    const handleExport = () => {
        const csvContent = "data:text/csv;charset=utf-8," + "Name,Email,Phone,City,Country,Status,Funnel,Temperature,Source,Created\n" + leads.map(lead => [lead.name || '', lead.email || '', lead.phone || '', lead.city || '', lead.country || '', lead.status || '', getFunnelName(lead.funnelId), lead.leadTemperature || '', lead.source || '', lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : ''].join(',')).join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `customer_leads_export_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification("Customer leads exported successfully!");
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const importedLeads = event.target.result.split('\n').slice(1).map(line => { const v = line.split(','); return { name: v[0] || '', email: v[1] || '', phone: v[2] || '', city: v[3] || '', country: v[4] || '', source: v[8] || 'Import', leadTemperature: v[7] || 'Warm', targetAudience: 'customer' }; }).filter(lead => lead.name && lead.email);
                    console.log('Imported customer leads:', importedLeads);
                    showNotification(`${importedLeads.length} customer leads imported successfully!`);
                } catch (error) {
                    showNotification("Error importing customer leads. Please check file format.", 'error');
                }
            };
            reader.readAsText(file);
        }
    };

    const handleSelectFunnel = (funnel) => { setActiveFunnel(funnel); setShowFunnelModal(false); setSelectedLeads(new Set()); };
    const handleViewChange = (mode) => { if (mode === 'pipeline' && activeFunnel.id === 'all' && funnels.length > 0) { setActiveFunnel(funnels[0]); } setViewMode(mode); };
    const openModal = (mode, lead = null) => { setModalMode(mode); setLeadForModal(lead); };
    const closeModal = () => { setModalMode(''); setLeadForModal(null); setConfirmAction(null); };

    // Memoized data for rendering
    const displayedLeads = useMemo(() => {
        let leadsToDisplay = [...leads];
        if (activeFunnel && activeFunnel.id !== 'all') { leadsToDisplay = leadsToDisplay.filter(lead => getFunnelId(lead) === activeFunnel.id); }
        if (searchTerm) { const searchLower = searchTerm.toLowerCase(); leadsToDisplay = leadsToDisplay.filter(lead => (lead.name?.toLowerCase().includes(searchLower) || lead.email?.toLowerCase().includes(searchLower) || lead.phone?.toLowerCase().includes(searchLower) || lead.city?.toLowerCase().includes(searchLower) || lead.country?.toLowerCase().includes(searchLower) || getStatusLabel(lead.status, getFunnelId(lead)).toLowerCase().includes(searchLower) || getFunnelName(lead.funnelId).toLowerCase().includes(searchLower))); }
        return leadsToDisplay;
    }, [leads, activeFunnel, searchTerm, getFunnelName, getStatusLabel]);

    const leadsByStatus = useMemo(() => {
        const statusMap = {};
        if (activeFunnel && activeFunnel.id !== 'all' && activeFunnel.stages) { activeFunnel.stages.forEach(stage => { statusMap[stage.name] = displayedLeads.filter(lead => lead.status === stage.name); }); }
        return statusMap;
    }, [activeFunnel, displayedLeads]);

    // Conditional rendering for loading and error states
    if (loading) return (
        <div className="leads-container">
            <SkeletonHeader />
            {selectedLeads.size > 0 && viewMode === 'table' && <SkeletonBulkActions />}
            {viewMode === 'table' ? <SkeletonTable /> : <SkeletonPipeline />}
        </div>
    );
    
    if (error) return (
        <div className="leads-container">
            <div className="error-state"><AlertCircleIcon /><h3>Error Loading Customer Leads</h3><p>{error}</p><button onClick={() => window.location.reload()} className="btn-retry">Try Again</button></div>
        </div>
    );

    // Main component render
    return (
        <div className="leads-container">
            {notification.show && (<Notification message={notification.message} type={notification.type} onClose={() => setNotification({ show: false, message: '', type: '' })} />)}
            {confirmAction && (<ConfirmationModal message={confirmAction.type === 'single' ? "Are you sure you want to delete this customer lead?" : `Are you sure you want to delete ${selectedLeads.size} selected customer leads?`} onConfirm={confirmAction.type === 'single' ? confirmDeleteLead : confirmBulkDelete} onCancel={closeModal} />)}
            {messageModal.show && (<MessageModal lead={messageModal.lead} type={messageModal.type} onClose={() => setMessageModal({ show: false, lead: null, type: '' })} onSend={handleSendMessageSubmit} />)}

            <div className="leads-header">
                <div className="header-top">
                    <div className="header-title"><h2>Customer Leads Management</h2><span className="customer-badge">Customer Focus</span></div>
                    <div className="header-actions">
                        <div className="search-bar"><SearchIcon /><input type="text" placeholder="Search customer leads..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
                        <div className="view-toggle"><button onClick={() => handleViewChange('table')} className={viewMode === 'table' ? 'active' : ''}><IconTableView /> Table</button><button onClick={() => handleViewChange('pipeline')} className={viewMode === 'pipeline' ? 'active' : ''}><IconPipelineView /> Pipeline</button></div>
                        <button onClick={() => openModal('create')} className="btn-create"><PlusIcon /> New Customer Lead</button>
                    </div>
                </div>
                <div className="header-bottom">
                    <div className="funnel-selector">
                        <div className="funnel-info"><span><strong>{displayedLeads.length}</strong> Customer Leads{activeFunnel.id !== 'all' && <span> in {activeFunnel.name}</span>}</span></div>
                        <button onClick={() => setShowFunnelModal(true)} className="funnel-dropdown"><FunnelIcon />{activeFunnel ? activeFunnel.name : 'Select Customer Funnel'}</button>
                    </div>
                </div>
            </div>

            {selectedLeads.size > 0 && viewMode === 'table' && (
                <div className="bulk-actions-toolbar">
                    <span>{selectedLeads.size} customer leads selected</span>
                    <div><button className="btn-export" onClick={handleExport}><ExportIcon /> Export Selected</button><button className="btn-delete" onClick={handleBulkDelete}><DeleteIcon /> Delete Selected</button></div>
                </div>
            )}

            {viewMode === 'pipeline' && activeFunnel.id !== 'all' ? (
                <DndProvider backend={HTML5Backend}>
                    <div className="pipeline-view">
                        {activeFunnel.stages && activeFunnel.stages.length > 0 ? (activeFunnel.stages.sort((a, b) => a.order - b.order).map(stage => (<DroppableStatusColumn key={stage.name} statusInfo={stage} leadsInColumn={leadsByStatus[stage.name] || []} onLeadClick={(lead) => openModal('details', lead)} onStatusChange={handleStatusChange} onSendMessage={handleSendMessage} />))) : (<div className="empty-state"><h3>No stages configured</h3><p>No stages found for this customer funnel. Please configure your funnel stages.</p></div>)}
                    </div>
                </DndProvider>
            ) : viewMode === 'pipeline' && activeFunnel.id === 'all' ? (
                <div className="empty-state"><h3>Select a customer funnel</h3><p>Please select a specific customer funnel to view the pipeline.</p></div>
            ) : (
                <LeadsTableView leads={displayedLeads} onEditLead={(lead) => openModal('details', lead)} onDeleteLead={handleDeleteLead} onExport={handleExport} onImport={handleImport} onSendMessage={handleSendMessage} getStatusLabel={getStatusLabel} getFunnelName={getFunnelName} selectedLeads={selectedLeads} onSelectLead={handleSelectLead} onSelectAllLeads={handleSelectAllLeads} />
            )}

            {showFunnelModal && (<FunnelSelectionModal funnels={funnels} onSelect={handleSelectFunnel} onClose={() => setShowFunnelModal(false)} leads={leads} />)}
            {(modalMode === 'create' || modalMode === 'edit') && (<CreateLeadModal onClose={closeModal} onSave={handleSaveLead} leadToEdit={leadForModal} funnels={funnels} />)}
            {modalMode === 'details' && (<LeadDetailsModal lead={leadForModal} onClose={closeModal} onEditLead={(lead) => openModal('edit', lead)} onDelete={handleDeleteLead} onAddFollowUp={handleAddFollowUp} onSendMessage={handleSendMessage} getStatusLabel={getStatusLabel} getFunnelName={getFunnelName} />)}

            <style jsx>{`
                /* --- Base & Layout --- */
                .leads-container { 
                    padding: 24px; 
                    background: #f8fafc; 
                    min-height: 100vh; 
                    font-family: 'Inter', sans-serif;
                }
                
                /* --- SKELETON LOADER STYLES --- */
                .skeleton-loader {
                    width: 100%;
                    padding: 20px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                    border: 1px solid #e2e8f0;
                    margin-bottom: 24px;
                }
                .skeleton-header {
                    background: white;
                    border-radius: 12px;
                    padding: 20px 24px;
                }
                .skeleton-title, .skeleton-subtitle, 
                .skeleton-search, .skeleton-button,
                .skeleton-cell, .skeleton-row.header {
                    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                    background-size: 200% 100%;
                    animation: shimmer 1.8s infinite ease-in-out;
                    border-radius: 6px;
                }
                .skeleton-title { height: 32px; width: 300px; margin-bottom: 10px; }
                .skeleton-subtitle { height: 20px; width: 400px; }
                .skeleton-actions { display: flex; justify-content: space-between; margin-top: 20px; align-items: center; }
                .skeleton-search { height: 40px; width: 250px; }
                .skeleton-button { height: 40px; width: 150px; }
                .skeleton-table { width: 100%; background: white; border-radius: 12px; padding: 24px; }
                .skeleton-row { display: flex; padding: 15px 0; border-bottom: 1px solid #f1f5f9; align-items: center; gap: 15px; }
                .skeleton-row.header { height: 40px; margin-bottom: 15px; border-bottom: none; }
                .skeleton-cell { height: 24px; }
                .skeleton-cell.large { flex: 2; }
                .skeleton-cell.medium { flex: 1.5; }
                .skeleton-cell.small { flex: 0.8; }
                .skeleton-cell.actions { flex: 1.2; display: flex; gap: 8px; }
                .skeleton-cell.actions .skeleton-button { height: 30px; width: 30px; }

                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }

                /* --- Enhanced Header --- */
                .leads-header { 
                    background: white; 
                    border-radius: 12px; 
                    padding: 20px 24px; 
                    margin-bottom: 24px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                    border: 1px solid #e2e8f0;
                }
                .header-top, .header-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
                .header-bottom { margin-top: 20px; }
                .header-title { display: flex; align-items: center; gap: 12px; }
                .header-title h2 { font-size: 24px; font-weight: 700; color: #1f2937; margin: 0; }
                .customer-badge { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
                .customer-badge-small { background: #eef2ff; color: #4338ca; padding: 2px 8px; border-radius: 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
                .header-actions { display: flex; align-items: center; gap: 16px; }
                .search-bar { position: relative; }
                .search-bar svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #64748b; }
                .search-bar input { padding: 12px 16px 12px 44px; border: 1px solid #e2e8f0; background: white; border-radius: 10px; min-width: 280px; font-size: 14px; color: #334155; transition: all 0.2s ease; }
                .search-bar input:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1); }
                .view-toggle { display: flex; background: #f1f5f9; border-radius: 10px; padding: 4px; border: 1px solid #e2e8f0; }
                .view-toggle button { padding: 8px 16px; background: transparent; color: #64748b; border: none; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; transition: all 0.2s ease; }
                .view-toggle button.active { background: white; color: #6366f1; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
                .btn-create { padding: 12px 20px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 10px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; transition: all 0.2s ease; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2); }
                .btn-create:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(99, 102, 241, 0.3); }
                .funnel-selector { display: flex; align-items: center; gap: 20px; }
                .funnel-dropdown { padding: 10px 16px; border: 1px solid #e2e8f0; background: white; border-radius: 8px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; }
                .funnel-dropdown:hover { border-color: #6366f1; box-shadow: 0 2px 4px rgba(99, 102, 241, 0.1); }
                .funnel-info { font-size: 14px; color: #64748b; font-weight: 500; }

                /* --- Enhanced Modals --- */
                .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(17, 24, 39, 0.6); backdrop-filter: blur(4px); z-index: 1000; display: flex; justify-content: center; align-items: center; padding: 20px; animation: fadeIn 0.3s ease; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                .modal { background: #f8fafc; border-radius: 16px; width: 100%; max-height: 90vh; display: flex; flex-direction: column; box-shadow: 0 20px 40px rgba(0,0,0,0.15); border: 1px solid #e2e8f0; overflow: hidden; animation: slideUp 0.4s ease-out; }
                @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid #e2e8f0; background: white; }
                .modal-header h3 { margin: 0; font-size: 20px; font-weight: 700; color: #1e293b; }
                .close-btn { background: #f1f5f9; border: none; cursor: pointer; color: #64748b; width: 32px; height: 32px; border-radius: 50%; transition: all 0.2s ease; display: flex; align-items: center; justify-content: center; }
                .close-btn:hover { background: #e2e8f0; color: #ef4444; }
                .modal-body { padding: 24px; overflow-y: auto; flex: 1; }

                /* --- Confirmation Modal --- */
                .confirmation-modal { max-width: 440px; background: white; }
                .confirmation-icon { width: 48px; height: 48px; background: #fef2f2; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #ef4444; margin-right: 16px; }
                .confirmation-text { font-size: 16px; color: #374151; text-align: center; margin: 20px 0 32px; line-height: 1.6; }
                .confirmation-actions { display: flex; gap: 12px; justify-content: center; }
                .btn-cancel, .btn-confirm { padding: 12px 24px; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; min-width: 100px; }
                .btn-cancel { background: #f1f5f9; color: #64748b; }
                .btn-cancel:hover { background: #e2e8f0; }
                .btn-confirm { background: #ef4444; color: white; }
                .btn-confirm:hover { background: #dc2626; transform: translateY(-1px); }

                /* --- Message Modal --- */
                .message-modal { max-width: 600px; background: white; }
                .message-header-info { display: flex; align-items: center; gap: 16px; }
                .message-icon { width: 48px; height: 48px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; }
                .message-header-info h3 { margin: 0 0 4px; font-size: 18px; font-weight: 600; }
                .message-header-info p { margin: 0; color: #64748b; font-size: 14px; }
                .character-count { text-align: right; font-size: 12px; color: #64748b; margin-top: 8px; }
                .message-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px; }
                .btn-send { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; padding: 12px 20px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 600; transition: all 0.2s ease; }
                .btn-send:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }
                .btn-send:disabled { opacity: 0.7; cursor: not-allowed; }

                /* --- Funnel Selection Modal --- */
                .funnel-selection-modal { max-width: 800px; }
                .funnel-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
                .funnel-card { padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; cursor: pointer; transition: all 0.3s ease; background: white; position: relative; overflow: hidden; }
                .funnel-card:hover { border-color: #6366f1; transform: translateY(-4px); box-shadow: 0 8px 24px rgba(99, 102, 241, 0.1); }
                .funnel-icon { width: 56px; height: 56px; background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; color: #6366f1; }
                .funnel-info h4 { margin: 0 0 8px; font-size: 16px; font-weight: 600; color: #1e293b; text-align: center; }
                .funnel-info p { margin: 0 0 12px; font-size: 14px; color: #64748b; text-align: center; }

                /* --- Create Lead Modal --- */
                .create-lead-modal { max-width: 800px; }
                .create-lead-header { display: flex; align-items: center; gap: 16px; }
                .lead-form { display: flex; flex-direction: column; gap: 24px; }
                .form-section { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
                .form-section h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; display: flex; align-items: center; gap: 8px; }
                .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
                .form-group { display: flex; flex-direction: column; gap: 8px; }
                .form-group label { font-size: 14px; font-weight: 600; color: #374151; }
                .form-group input, .form-group select, .form-group textarea { padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.2s ease; background: #f8fafc; width: 100%; }
                .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1); background: white; }
                .form-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 16px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
                .btn-submit { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.2s ease; }
                .btn-submit:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }

                /* --- Lead Details Modal --- */
                .lead-details-modal { max-width: 900px; }
                .lead-header-info { display: flex; justify-content: space-between; align-items: flex-start; width: 100%; }
                .lead-header-info > div:first-child h3 { margin: 0 0 8px; font-size: 24px; font-weight: 700; }
                .lead-quick-info { display: flex; gap: 12px; align-items: center; }
                .temp-badge { padding: 6px 12px; border-radius: 16px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 4px; border: 1px solid transparent; }
                .temp-badge.temp-hot { background: #fef2f2; color: #dc2626; border-color: #fecaca; }
                .temp-badge.temp-warm { background: #fffbeb; color: #d97706; border-color: #fed7aa; }
                .temp-badge.temp-cold { background: #f1f5f9; color: #475569; border-color: #cbd5e1; }
                .status-badge { padding: 6px 12px; background: #eef2ff; color: #4338ca; border-radius: 16px; font-size: 12px; font-weight: 600; }
                .lead-actions-bar { display: flex; justify-content: space-between; align-items: center; padding: 16px 0 24px; border-bottom: 1px solid #e2e8f0; margin-bottom: 24px; }
                .contact-actions { display: flex; gap: 12px; }
                .btn-contact { padding: 10px 16px; border: none; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; transition: all 0.2s ease; }
                .email-btn { background: #eff6ff; color: #2563eb; border: 1px solid #dbeafe; }
                .email-btn:hover { background: #dbeafe; transform: translateY(-1px); }
                .sms-btn { background: #f0fdf4; color: #16a34a; border: 1px solid #dcfce7; }
                .sms-btn:hover { background: #dcfce7; transform: translateY(-1px); }
                .lead-management-actions { display: flex; gap: 8px; }
                .btn-edit, .btn-delete { padding: 8px 12px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 14px; transition: all 0.2s ease; }
                .btn-edit { background: #f0f9ff; color: #0369a1; border: 1px solid #bae6fd; }
                .btn-edit:hover { background: #e0f2fe; }
                .btn-delete { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
                .btn-delete:hover { background: #fee2e2; }
                .tab-container { border-bottom: 1px solid #e2e8f0; margin-bottom: 24px; }
                .tabs { display: flex; gap: 32px; }
                .tabs button { padding: 12px 4px; border-bottom: 3px solid transparent; background: none; border: none; cursor: pointer; color: #64748b; font-weight: 500; font-size: 15px; transition: all 0.2s ease; }
                .tabs button.active { border-bottom-color: #6366f1; color: #6366f1; font-weight: 600; }
                .lead-info-sections { display: flex; flex-direction: column; gap: 24px; }
                .info-section { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
                .info-section h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; }
                .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; }
                .info-item { background: #f8fafc; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0; }
                .info-item label { display: block; margin: 0 0 8px; font-size: 12px; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
                .info-value { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #1e293b; font-weight: 500; }
                .notes-content { background: white; border-radius: 8px; padding: 16px; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.6; color: #374151; }

                /* --- Follow-ups Section --- */
                .followups-section { display: flex; flex-direction: column; gap: 24px; }
                .followup-form { background: white; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0; }
                .followup-form h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; }
                .followup-form textarea { width: 100%; padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px; min-height: 80px; font-size: 14px; resize: vertical; margin-bottom: 12px; }
                .btn-add-followup { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 8px; padding: 10px 16px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.2s ease; align-self: flex-end; }
                .btn-add-followup:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }
                .followup-history h4 { margin: 0 0 16px; font-size: 16px; font-weight: 600; color: #1e293b; }
                .followup-timeline { position: relative; padding-left: 24px; border-left: 2px solid #e2e8f0; }
                .followup-item { position: relative; background: white; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.03); }
                .followup-item::before { content: ''; position: absolute; left: -34px; top: 20px; width: 12px; height: 12px; background: #6366f1; border-radius: 50%; border: 3px solid #f8fafc; }
                .followup-date { font-size: 12px; color: #64748b; margin-bottom: 8px; font-weight: 600; }
                .followup-note { font-size: 14px; color: #374151; line-height: 1.5; }

                /* --- Pipeline View --- */
                .pipeline-view { display: flex; overflow-x: auto; padding-bottom: 16px; gap: 20px; min-height: 600px; }
                .pipeline-column { flex: 0 0 340px; display: flex; flex-direction: column; }
                .pipeline-column.drop-target .column-body { background: #f0f9ff; border-color: #3b82f6; }
                .column-header { display: flex; align-items: center; padding: 16px; background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; margin-bottom: 16px; }
                .column-header .color-dot { width: 10px; height: 10px; border-radius: 50%; margin-right: 12px; }
                .column-header h3 { margin: 0; font-size: 16px; font-weight: 600; color: #1e293b; flex-grow: 1; }
                .column-header .lead-count { color: #64748b; background: #f1f5f9; padding: 4px 12px; border-radius: 16px; font-size: 12px; font-weight: 600; }
                .column-body { flex-grow: 1; padding: 8px; border-radius: 12px; background: #f8fafc; overflow-y: auto; max-height: calc(100vh - 350px); min-height: 500px; border: 1px solid #e2e8f0; }
                .pipeline-lead-item { background: white; border-radius: 12px; padding: 16px; margin-bottom: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; cursor: grab; transition: all 0.3s ease; position: relative; }
                .pipeline-lead-item:hover { transform: translateY(-2px); box-shadow: 0 8px 16px rgba(0,0,0,0.08); border-color: #6366f1; }
                .pipeline-lead-item.dragging { opacity: 0.8; transform: rotate(3deg) scale(1.02); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
                .lead-item-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
                .lead-item-header h4 { margin: 0; font-size: 16px; font-weight: 600; color: #1e293b; flex: 1; }
                .lead-contact-info p { margin: 4px 0; font-size: 13px; color: #64748b; display: flex; align-items: center; gap: 8px; }
                .lead-meta { display: flex; gap: 8px; margin: 12px 0; font-size: 12px; flex-wrap: wrap; }
                .followup-badge { background: #f0f9ff; color: #0369a1; padding: 4px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
                .lead-quick-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; }
                .quick-action-btn { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; transition: all 0.2s ease; }
                .quick-action-btn:hover { transform: translateY(-1px); }

                /* --- Table View --- */
                .table-view-container { background: white; border-radius: 12px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
                .table-controls { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 16px; }
                .table-actions { display: flex; gap: 12px; }
                .btn-export, .btn-import { padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; border: none; }
                .btn-export { background: #eff6ff; color: #2563eb; }
                .btn-export:hover { background: #dbeafe; }
                .btn-import { background: #f0fdf4; color: #16a34a; }
                .btn-import:hover { background: #dcfce7; }
                .table-container { overflow-x: auto; }
                table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 14px; }
                th { text-align: left; padding: 12px 16px; background: #f8fafc; color: #64748b; font-weight: 600; white-space: nowrap; border-bottom: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s ease; }
                th:first-child { border-top-left-radius: 8px; }
                th:last-child { border-top-right-radius: 8px; }
                th:hover { background: #f1f5f9; color: #334155; }
                td { padding: 14px 16px; border-bottom: 1px solid #e2e8f0; vertical-align: middle; white-space: nowrap; }
                tr:last-child td { border-bottom: none; }
                tr:hover td { background: #f8fafc; }
                .selected-row td { background: #f0f9ff !important; }
                .lead-name-cell { cursor: pointer; }
                .lead-name-cell .name { font-weight: 600; color: #1e293b; }
                .lead-name-cell .name:hover { color: #6366f1; }
                .funnel-tag { background: #f1f5f9; color: #475569; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
                .table-actions { display: flex; gap: 8px; }
                .btn-icon { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s ease; border: none; }
                .edit-btn { background: #f0f9ff; color: #0369a1; }
                .edit-btn:hover { background: #e0f2fe; }
                .delete-btn { background: #fef2f2; color: #dc2626; }
                .delete-btn:hover { background: #fee2e2; }

                /* --- Button Spinner --- */
                .button-spinner {
                    display: block;
                    width: 16px;
                    height: 16px;
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    border-top-color: #ffffff;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }

                /* --- Bulk Actions --- */
                .bulk-actions-toolbar { background: #f8fafc; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; border: 1px solid #e2e8f0; animation: fadeIn 0.3s; }
                .bulk-actions-toolbar span { font-size: 14px; font-weight: 500; color: #475569; }
                .bulk-actions-toolbar div { display: flex; gap: 12px; }
                .bulk-actions-toolbar button { padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s ease; border: none; }
                .bulk-actions-toolbar .btn-export { background: #eff6ff; color: #2563eb; }
                .bulk-actions-toolbar .btn-export:hover { background: #dbeafe; }
                .bulk-actions-toolbar .btn-delete { background: #fef2f2; color: #dc2626; }
                .bulk-actions-toolbar .btn-delete:hover { background: #fee2e2; }

                /* --- Empty & Error States --- */
                .empty-state, .error-state { background: white; border-radius: 12px; padding: 40px; text-align: center; border: 1px dashed #e2e8f0; margin-top: 20px; }
                .empty-state h3, .error-state h3 { margin: 0 0 12px; font-size: 18px; font-weight: 600; color: #1e293b; }
                .empty-state p, .error-state p { margin: 0; color: #64748b; font-size: 14px; max-width: 400px; margin: 0 auto; }
                .error-state svg { color: #dc2626; width: 48px; height: 48px; margin-bottom: 16px; }
                .btn-retry { padding: 10px 24px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 8px; margin-top: 20px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; }
                .btn-retry:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }

                /* --- Notification --- */
                .notification { position: fixed; bottom: 24px; right: 24px; padding: 16px 24px; border-radius: 12px; display: flex; align-items: center; gap: 12px; font-weight: 500; box-shadow: 0 8px 24px rgba(0,0,0,0.12); z-index: 1100; animation: slideInUp 0.4s ease-out; }
                .notification.bg-green-100 { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
                .notification.bg-red-100 { background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; }
                .notification button { background: none; border: none; cursor: pointer; padding: 4px; margin-left: 12px; color: inherit; }
                @keyframes slideInUp { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

                /* --- Responsive Adjustments --- */
                @media (max-width: 1024px) {
                    .header-top { flex-direction: column; align-items: stretch; }
                    .header-actions { flex-direction: column; align-items: stretch; }
                    .search-bar input { width: 100%; box-sizing: border-box; }
                    .view-toggle { display: grid; grid-template-columns: 1fr 1fr; width: 100%; }
                    .btn-create { justify-content: center; }
                    .funnel-selector { flex-direction: column; align-items: stretch; }
                }
                
                @media (max-width: 768px) {
                    .leads-container { padding: 16px; }
                    .form-row { grid-template-columns: 1fr; }
                    .info-grid { grid-template-columns: 1fr; }
                    .modal { width: 95%; max-height: 85vh; }
                    .funnel-grid { grid-template-columns: 1fr; }
                    .table-controls { flex-direction: column; align-items: stretch; }
                    table { font-size: 13px; }
                    th, td { padding: 8px 12px; }
                    .lead-actions-bar { flex-direction: column; gap: 12px; align-items: stretch; }
                    .contact-actions, .lead-management-actions { justify-content: center; }
                }
            `}</style>
        </div>
    );
};

export default LeadsView;
