import React, { useState, useEffect, useRef } from "react";
import { 
  FiSearch, FiSettings, FiPlus, FiArchive, FiTrash2, FiSend, FiPaperclip, 
  FiSmile, FiStar, FiInbox, FiUsers, FiBold, FiItalic, FiUnderline, FiLink, 
  FiAlignLeft, FiAlignCenter, FiAlignRight, FiList, FiImage, FiCode, FiMail, 
  FiChevronDown, FiArrowLeft, FiMoreVertical, FiPhone, FiVideo, FiClock, 
  FiTag, FiUser, FiMessageSquare, FiChevronsLeft, FiCheck, FiX, FiDownload,
  FiVolumeX, FiFile
} from "react-icons/fi";
import { 
  BsWhatsapp, BsEnvelope, BsReply, BsReplyAll, BsForward, BsThreeDotsVertical,
  BsCheck2All, BsEmojiSmile, BsFilter
} from "react-icons/bs";
import { formatDistanceToNow, format } from 'date-fns';
import { Link } from 'react-router-dom'; // Import Link

// --- Mock Data Generator ---
const generateInitialData = () => {
  const now = new Date();
  return {
    whatsapp: [
      {
        id: 1,
        sender: "Chirag Sharma",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        phone: "+91 98765 43210",
        email: "chirag.sharma@example.com",
        status: "Online",
        lastMessage: "Congratulations, you are verified! Please find attached your verification documents.",
        time: formatDistanceToNow(new Date(now - 3600000)) + " ago",
        unread: true,
        starred: false,
        isGroup: false,
        muted: false,
        pinned: false,
        conversation: [
          { 
            id: 1,
            text: "Hi there!", 
            time: formatDistanceToNow(new Date(now - 86400000)) + " ago", 
            isSent: false,
            status: 'delivered'
          },
          { 
            id: 2,
            text: "Please send your documents for verification.", 
            time: formatDistanceToNow(new Date(now - 43200000)) + " ago", 
            isSent: false,
            status: 'read'
          },
          { 
            id: 3,
            text: "I've attached my documents. Please check.", 
            time: formatDistanceToNow(new Date(now - 21600000)) + " ago", 
            isSent: true,
            status: 'read'
          },
          { 
            id: 4,
            text: "Congratulations, you are verified! Please find attached your verification documents.", 
            time: formatDistanceToNow(new Date(now - 3600000)) + " ago", 
            isSent: false,
            status: 'delivered',
            attachment: {
              type: 'document',
              name: 'verification.pdf',
              size: '2.4 MB'
            }
          }
        ]
      },
      {
        id: 2,
        sender: "Jitender Kumar",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        phone: "+91 87654 32109",
        email: "jitender.k@example.com",
        status: "Last seen today at " + format(new Date(now - 7200000), "h:mm a"),
        lastMessage: "Your account verification is still pending. We need additional documents to complete the process.",
        time: formatDistanceToNow(new Date(now - 7200000)) + " ago",
        unread: false,
        starred: true,
        isGroup: false,
        muted: true,
        pinned: true,
        conversation: [
          { 
            id: 1,
            text: "Your account verification is still pending.", 
            time: formatDistanceToNow(new Date(now - 14400000)) + " ago", 
            isSent: false,
            status: 'read'
          },
          { 
            id: 2,
            text: "We need additional documents to complete the process.", 
            time: formatDistanceToNow(new Date(now - 7200000)) + " ago", 
            isSent: false,
            status: 'read'
          }
        ]
      },
      {
        id: 5,
        sender: "WA Group: Project Alpha",
        avatar: "https://placehold.co/48x48/8a2be2/ffffff?text=PA",
        phone: null,
        email: null,
        status: "5 members, last seen today",
        lastMessage: "Meeting at 10 AM tomorrow to discuss Q3 strategy. Please be prepared.",
        time: formatDistanceToNow(new Date(now - 1200000)) + " ago",
        unread: true,
        starred: false,
        isGroup: true,
        muted: false,
        pinned: false,
        conversation: [
          { 
            id: 1,
            sender: "Amit Patel",
            text: "Hi team, let's discuss the project timeline.", 
            time: formatDistanceToNow(new Date(now - 86400000)) + " ago", 
            isSent: false
          },
          { 
            id: 2,
            sender: "You",
            text: "I'll share the updated timeline by EOD.", 
            time: formatDistanceToNow(new Date(now - 43200000)) + " ago", 
            isSent: true,
            status: 'read'
          },
          { 
            id: 3,
            sender: "Priya Sharma",
            text: "Meeting at 10 AM tomorrow to discuss Q3 strategy. Please be prepared.", 
            time: formatDistanceToNow(new Date(now - 1200000)) + " ago", 
            isSent: false
          }
        ],
        participants: [
          { name: "Amit Patel", avatar: "https://randomuser.me/api/portraits/men/3.jpg" },
          { name: "Priya Sharma", avatar: "https://randomuser.me/api/portraits/women/1.jpg" },
          { name: "Rahul Verma", avatar: "https://randomuser.me/api/portraits/men/4.jpg" },
          { name: "Neha Gupta", avatar: "https://randomuser.me/api/portraits/women/2.jpg" }
        ]
      },
    ],
    email: [
      {
        id: 1,
        sender: "Herbalife Support",
        avatar: "https://placehold.co/48x48/22c55e/ffffff?text=H",
        email: "support@herbalife.com",
        subject: "Congratulations! Your account is verified",
        preview: "Thank you for completing the verification process. Your account is now fully active...",
        time: formatDistanceToNow(new Date(now - 7200000)) + " ago",
        unread: true,
        starred: false,
        labels: ["important"],
        body: `<p>Dear Customer,</p>
               <p>Thank you for completing the verification process. Your account is now fully active with all features available.</p>
               <p>You can now:</p>
               <ul>
                 <li>Access all products</li>
                 <li>Place orders</li>
                 <li>View your transaction history</li>
               </ul>
               <p>If you have any questions, please don't hesitate to contact our support team.</p>
               <p>Best regards,<br/>Herbalife Support Team</p>`,
        attachments: [
          { type: 'document', name: 'welcome_guide.pdf', size: '1.2 MB' },
          { type: 'image', name: 'products.jpg', size: '3.4 MB', preview: "https://placehold.co/600x400/22c55e/ffffff?text=Products" }
        ]
      },
      {
        id: 2,
        sender: "Account Security",
        avatar: "https://placehold.co/48x48/f97316/ffffff?text=S",
        email: "security@notice.com",
        subject: "Your request has been received",
        preview: "We've received your password reset request. If you didn't make this request, please ignore this email...",
        time: formatDistanceToNow(new Date(now - 10800000)) + " ago",
        unread: false,
        starred: true,
        labels: ["security"],
        body: `<p>Hello,</p>
               <p>We've received a request to reset your password. Click the link below to proceed:</p>
               <p><a href="#" class="text-blue-600">Reset Password</a></p>
               <p>If you didn't request this, please ignore this email or contact support if you have questions.</p>
               <p>Thank you,<br/>Security Team</p>`
      },
      {
        id: 3,
        sender: "Amazon India",
        avatar: "https://placehold.co/48x48/ff9900/ffffff?text=A",
        email: "no-reply@amazon.in",
        subject: "Your order #403-1234567-8912345 has been shipped",
        preview: "Your order is on its way. Expected delivery: Friday, June 10",
        time: formatDistanceToNow(new Date(now - 14400000)) + " ago",
        unread: false,
        starred: false,
        labels: ["shopping"],
        body: `<p>Hello,</p>
               <p>Your order has been shipped and is on its way to you.</p>
               <p><strong>Order #:</strong> 403-1234567-8912345</p>
               <p><strong>Expected delivery:</strong> Friday, June 10</p>
               <p><strong>Shipping to:</strong> 123 Main St, Bangalore, KA 560001</p>
               <p>You can track your package using the following link:</p>
               <p><a href="#" class="text-blue-600">Track Package</a></p>
               <p>Thank you for shopping with us!</p>
               <p>Amazon India</p>`,
        attachments: [
          { type: 'document', name: 'invoice_4031234567.pdf', size: '0.5 MB' }
        ]
      }
    ]
  };
};

// Simple Emoji Picker Component
const EmojiPicker = ({ onEmojiClick }) => {
  const emojis = ['😀', '😂', '😍', '😎', '👍', '❤️', '🔥', '🎉', '🙏', '😊'];
  
  return (
    <div className="absolute bottom-16 left-0 z-10 bg-white border rounded-xl shadow-lg p-3 grid grid-cols-5 gap-2">
      {emojis.map((emoji, index) => (
        <button 
          key={index} 
          className="text-2xl p-2 hover:bg-gray-100 rounded-lg"
          onClick={() => onEmojiClick(emoji)}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
};

// --- Components ---

const DeleteConfirmationModal = ({ show, onClose, onConfirm }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in font-inter">
      <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-sm w-full transform transition-all duration-300 scale-100 opacity-100 border border-gray-100 animate-scale-in">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Confirm Deletion</h3>
        <p className="text-gray-700 mb-6">Are you sure you want to delete this? This action cannot be undone.</p>
        <div className="flex justify-end space-x-3">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 shadow-sm">Cancel</button>
          <button onClick={onConfirm} className="px-5 py-2.5 rounded-xl bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200 shadow-md">Delete</button>
        </div>
      </div>
    </div>
  );
};

const UserProfile = ({ user, onClose }) => {
  if (!user) return null;
  
  return (
    <div className="absolute inset-0 bg-white z-20 flex flex-col animate-slide-in-right border-l border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center bg-gray-50">
        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 mr-4">
          <FiArrowLeft className="h-6 w-6 text-gray-700" />
        </button>
        <h3 className="text-xl font-bold text-gray-900">Profile</h3>
      </div>
      
      <div className="flex-grow overflow-y-auto p-6 text-center">
        <img 
          src={user.avatar} 
          alt={user.sender} 
          className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg border-4 border-white" 
        />
        <h2 className="text-2xl font-bold text-gray-900">{user.sender}</h2>
        <p className="text-base text-green-600 font-semibold">{user.status}</p>
        
        {user.isGroup && (
          <div className="mt-6">
            <h4 className="text-lg font-semibold mb-3">Group Participants</h4>
            <div className="grid grid-cols-3 gap-4">
              {user.participants.map((participant, index) => (
                <div key={index} className="flex flex-col items-center">
                  <img 
                    src={participant.avatar} 
                    alt={participant.name} 
                    className="w-12 h-12 rounded-full mb-1 shadow-sm border border-gray-200"
                  />
                  <p className="text-sm text-gray-700 truncate w-full text-center">{participant.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-6 text-left space-y-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <label className="text-sm font-semibold text-gray-500">Email Address</label>
            <p className="text-base text-gray-800">{user.email || 'Not available'}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <label className="text-sm font-semibold text-gray-500">Phone Number</label>
            <p className="text-base text-gray-800">{user.phone || 'Not available'}</p>
          </div>
          {user.isGroup && (
            <div className="bg-gray-50 p-4 rounded-xl">
              <label className="text-sm font-semibold text-gray-500">Group Created</label>
              <p className="text-base text-gray-800">{format(new Date(), "MMMM d, yyyy")}</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 flex justify-center space-x-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            {user.isGroup ? "Group Settings" : "Edit Contact"}
          </button>
          {!user.isGroup && (
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Start Call
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const AttachmentPreview = ({ attachment, onClose }) => {
  if (!attachment) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-4 bg-gray-100 border-b">
          <h3 className="font-medium">{attachment.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>
        
        <div className="p-4 max-h-[80vh] overflow-auto">
          {attachment.type === 'image' ? (
            <img 
              src={attachment.preview} 
              alt={attachment.name} 
              className="max-w-full max-h-[70vh] mx-auto"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-64">
              <FiFile className="text-6xl text-gray-400 mb-4" />
              <p className="text-gray-600">Preview not available for {attachment.name}</p>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">{attachment.size}</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
            <FiDownload className="mr-2" /> Download
          </button>
        </div>
      </div>
    </div>
  );
};

const MessageList = ({ 
  messages, 
  onSelect, 
  onMarkAsRead, 
  selectedMessageId, 
  searchTerm, 
  activeFilter, 
  type,
  onViewProfile,
  onPinMessage,
  onMuteMessage,
  onArchiveMessage
}) => {
  const filteredMessages = messages.filter(msg => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = msg.sender.toLowerCase().includes(searchLower) ||
                          (msg.lastMessage && msg.lastMessage.toLowerCase().includes(searchLower)) ||
                          (msg.subject && msg.subject.toLowerCase().includes(searchLower)) ||
                          (msg.email && msg.email.toLowerCase().includes(searchLower));
    
    let matchesFilter = true;
    if (activeFilter === 'starred') matchesFilter = msg.starred;
    else if (activeFilter === 'unread') matchesFilter = msg.unread;
    else if (activeFilter === 'wa_groups') matchesFilter = msg.isGroup;
    else if (activeFilter === 'pinned') matchesFilter = msg.pinned;
    else if (activeFilter === 'archived') matchesFilter = msg.archived;

    return matchesSearch && matchesFilter;
  });

  const [hoveredMessage, setHoveredMessage] = useState(null);

  return (
    <div className="divide-y divide-gray-100 flex-grow overflow-y-auto custom-scrollbar">
      {filteredMessages.length > 0 ? filteredMessages.map(message => (
        <div 
          key={message.id}
          className={`p-4 hover:bg-gray-50 cursor-pointer transition-all duration-200 flex items-center relative group
            ${selectedMessageId === message.id ? 'bg-blue-100 border-l-4 border-blue-600' : ''} 
            ${message.pinned ? 'bg-yellow-50' : ''}
            ${message.muted ? 'opacity-80' : ''}
            rounded-lg`}
          onClick={() => { onSelect(message); if (message.unread) onMarkAsRead(message.id); }}
          onMouseEnter={() => setHoveredMessage(message.id)}
          onMouseLeave={() => setHoveredMessage(null)}
        >
          {message.pinned && (
            <div className="absolute top-2 left-2 text-yellow-500">
              <FiStar className="h-3 w-3" />
            </div>
          )}
          
          <img 
            onClick={(e) => { e.stopPropagation(); onViewProfile(message); }}
            className={`h-11 w-11 rounded-full object-cover mr-3 flex-shrink-0 shadow-sm border border-gray-200 transform transition-transform duration-200 hover:scale-105
              ${message.unread ? 'ring-2 ring-blue-500' : ''}`}
            src={message.avatar} 
            alt={message.sender}
            onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/44x44/6B7280/ffffff?text=${message.sender.charAt(0).toUpperCase()}` }} 
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center">
              <p className={`text-base font-semibold ${message.unread ? 'text-blue-800' : 'text-gray-900'} truncate`}>
                {message.sender}
                {message.muted && <FiVolumeX className="ml-1 inline text-gray-400" size={14} />}
              </p>
              <p className="text-xs text-gray-500 ml-2">{message.time}</p>
            </div>
            
            <div className="flex justify-between items-center mt-0.5">
              <p className={`text-sm ${message.unread ? 'font-semibold text-gray-900' : 'text-gray-600'} truncate`}>
                {type === 'whatsapp' ? message.lastMessage : message.subject}
              </p>
              {message.unread && <div className="ml-2 flex-shrink-0"><span className="h-2 w-2 rounded-full bg-blue-600 block shadow animate-pulse"></span></div>}
            </div>
            
            {type === 'email' && message.labels && message.labels.length > 0 && (
              <div className="flex mt-1 space-x-1">
                {message.labels.map((label, index) => (
                  <span key={index} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {(hoveredMessage === message.id || selectedMessageId === message.id) && (
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1 bg-white rounded-lg shadow-sm p-1 border border-gray-200">
              <button 
                onClick={(e) => { e.stopPropagation(); onPinMessage(message.id); }} 
                className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-yellow-500"
                title={message.pinned ? "Unpin" : "Pin"}
              >
                <FiStar className={`h-4 w-4 ${message.pinned ? 'fill-yellow-400 text-yellow-500' : ''}`} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onMuteMessage(message.id); }} 
                className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-red-500"
                title={message.muted ? "Unmute" : "Mute"}
              >
                <FiVolumeX className={`h-4 w-4 ${message.muted ? 'text-red-500' : ''}`} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onArchiveMessage(message.id); }} 
                className="p-1.5 rounded hover:bg-gray-100 text-gray-600 hover:text-blue-500"
                title="Archive"
              >
                <FiArchive className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )) : <div className="p-8 text-center text-gray-500">No messages found.</div>}
    </div>
  );
};

const MessageDetail = ({ 
  message, 
  type, 
  onSendMessage, 
  onArchive, 
  onDelete, 
  onStar, 
  onViewProfile,
  onMarkAsUnread,
  onForward,
  onReply,
  onReplyAll
}) => {
  const [replyInput, setReplyInput] = useState("");
  const [emailContent, setEmailContent] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachmentOptions, setShowAttachmentOptions] = useState(false);
  const [previewAttachment, setPreviewAttachment] = useState(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const emojiPickerRef = useRef(null);
  const attachmentOptionsRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
      if (attachmentOptionsRef.current && !attachmentOptionsRef.current.contains(event.target)) {
        setShowAttachmentOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setReplyInput("");
    setEmailContent("");
    setShowEmojiPicker(false);
    setShowAttachmentOptions(false);
  }, [message]);

  const handleSendClick = () => {
    if (type === 'whatsapp' && replyInput.trim()) {
      onSendMessage(message.id, replyInput.trim(), 'whatsapp');
      setReplyInput('');
    } else if (type === 'email' && emailContent.trim()) {
      onSendMessage(message.id, { content: emailContent }, 'email');
      setEmailContent('');
    }
  };
  
  const handleEmojiClick = (emoji) => {
    if (type === 'whatsapp') {
      setReplyInput(prev => prev + emoji);
    } else {
      setEmailContent(prev => prev + emoji);
    }
    setShowEmojiPicker(false);
  };

  const handleAttachmentClick = (type) => {
    setShowAttachmentOptions(false);
    // In a real app, this would open a file picker or camera
    console.log(`Attaching ${type}`);
  };

  const renderMessageStatus = (status) => {
    switch (status) {
      case 'sent':
        return <FiCheck className="text-gray-400 ml-1" size={14} />;
      case 'delivered':
        return <BsCheck2All className="text-gray-400 ml-1" size={14} />;
      case 'read':
        return <BsCheck2All className="text-blue-500 ml-1" size={14} />;
      default:
        return null;
    }
  };

  if (!message) {
    return (
      <div className="bg-white rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center shadow-lg border border-gray-100 animate-fade-in font-inter">
        <div className="w-48 h-48 mb-6 text-gray-300"><FiMessageSquare size="100%" strokeWidth="0.5"/></div>
        <h3 className="mt-2 text-2xl font-bold text-gray-900">Select a conversation</h3>
        <p className="mt-2 text-base text-gray-600 mb-8">Choose a chat from the left panel to view its details.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg h-full flex flex-col border border-gray-100 animate-fade-in font-inter relative">
      {previewAttachment && (
        <AttachmentPreview 
          attachment={previewAttachment} 
          onClose={() => setPreviewAttachment(null)} 
        />
      )}
      
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <div className="flex items-center cursor-pointer" onClick={() => onViewProfile(message)}>
          <img 
            className="h-12 w-12 rounded-full object-cover mr-3 shadow-sm border border-gray-200" 
            src={message.avatar} 
            alt={message.sender} 
          />
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{message.sender}</h3>
            <p className="text-sm text-gray-500">
              {type === 'whatsapp' ? message.status : `From: ${message.email}`}
            </p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {type === 'whatsapp' && (
            <>
              <button 
                className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
                title="Call"
              >
                <FiPhone />
              </button>
              <button 
                className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
                title="Video Call"
              >
                <FiVideo />
              </button>
            </>
          )}
          
          <button 
            onClick={() => onMarkAsUnread(message.id)} 
            className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
            title="Mark as unread"
          >
            <FiMail />
          </button>
          
          <button 
            onClick={() => onStar(message.id)} 
            className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
            title={message.starred ? "Unstar" : "Star"}
          >
            {message.starred ? <FiStar className="fill-yellow-400 text-yellow-500"/> : <FiStar />}
          </button>
          
          <button 
            onClick={() => onArchive(message.id)} 
            className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
            title="Archive"
          >
            <FiArchive />
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowMoreOptions(!showMoreOptions)} 
              className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
              title="More options"
            >
              <BsThreeDotsVertical />
            </button>
            
            {showMoreOptions && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                <button 
                  onClick={() => { onForward(message); setShowMoreOptions(false); }} 
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Forward
                </button>
                <button 
                  onClick={() => { onDelete(message.id); setShowMoreOptions(false); }} 
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="p-6 flex-grow overflow-y-auto bg-gray-50 custom-scrollbar">
        {type === 'whatsapp' ? (
          <div className="space-y-4">
            {message.conversation.map((msg, index) => (
              <div key={index} className={`flex ${msg.isSent ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl shadow-md relative group
                    ${msg.isSent ? 'bg-blue-600 text-white animate-slide-in-right' : 'bg-white text-gray-800 animate-slide-in-left'}`}
                >
                  {!msg.isSent && message.isGroup && (
                    <p className="font-semibold text-xs mb-1">{msg.sender}</p>
                  )}
                  <p className="text-sm">{msg.text}</p>
                  
                  {msg.attachment && (
                    <div 
                      className="mt-2 border rounded-lg p-2 bg-black bg-opacity-10 cursor-pointer"
                      onClick={() => setPreviewAttachment(msg.attachment)}
                    >
                      <div className="flex items-center">
                        <FiPaperclip className="mr-2" />
                        <div>
                          <p className="text-sm font-medium">{msg.attachment.name}</p>
                          <p className="text-xs text-gray-500">{msg.attachment.size}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-end items-center mt-1">
                    <p className={`text-xs ${msg.isSent ? 'text-blue-200' : 'text-gray-500'}`}>
                      {msg.time}
                    </p>
                    {msg.isSent && msg.status && renderMessageStatus(msg.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="prose max-w-none bg-white p-6 rounded-xl shadow-md animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">{message.subject}</h2>
              <div className="flex space-x-2">
                <button 
                  onClick={() => onReply(message)} 
                  className="p-2 rounded-full hover:bg-gray-100"
                  title="Reply"
                >
                  <BsReply />
                </button>
                <button 
                  onClick={() => onReplyAll(message)} 
                  className="p-2 rounded-full hover:bg-gray-100"
                  title="Reply all"
                >
                  <BsReplyAll />
                </button>
                <button 
                  onClick={() => onForward(message)} 
                  className="p-2 rounded-full hover:bg-gray-100"
                  title="Forward"
                >
                  <BsForward />
                </button>
              </div>
            </div>
            
            <div className="flex items-center text-sm text-gray-500 border-b pb-4 mb-4">
              <div>
                <p><strong>From:</strong> {message.sender} &lt;{message.email}&gt;</p>
                <p><strong>Date:</strong> {format(new Date(), "MMMM d, yyyy 'at' h:mm a")}</p>
              </div>
            </div>
            
            <div className="text-gray-800" dangerouslySetInnerHTML={{ __html: message.body }} />
            
            {message.attachments && message.attachments.length > 0 && (
              <div className="mt-6 border-t pt-4">
                <h4 className="font-medium mb-3">Attachments ({message.attachments.length})</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {message.attachments.map((attachment, index) => (
                    <div 
                      key={index} 
                      className="border rounded-lg p-3 hover:bg-gray-50 cursor-pointer flex items-center"
                      onClick={() => setPreviewAttachment(attachment)}
                    >
                      <div className="mr-3 p-2 bg-gray-100 rounded-lg">
                        {attachment.type === 'image' ? (
                          <FiImage className="text-gray-600" size={20} />
                        ) : (
                          <FiFile className="text-gray-600" size={20} />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{attachment.name}</p>
                        <p className="text-xs text-gray-500">{attachment.size}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-100">
        {type === 'whatsapp' ? (
          <div className="relative flex items-center space-x-2">
            {showEmojiPicker && (
              <div ref={emojiPickerRef}>
                <EmojiPicker onEmojiClick={handleEmojiClick} />
              </div>
            )}
            
            <button 
              onClick={() => setShowEmojiPicker(p => !p)} 
              className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
              title="Emoji"
            >
              <BsEmojiSmile className="h-6 w-6" />
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowAttachmentOptions(p => !p)} 
                className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
                title="Attach"
              >
                <FiPaperclip className="h-6 w-6" />
              </button>
              
              {showAttachmentOptions && (
                <div 
                  ref={attachmentOptionsRef}
                  className="absolute bottom-14 left-0 bg-white border rounded-xl shadow-lg p-2 w-48 z-10"
                >
                  <button 
                    onClick={() => handleAttachmentClick('image')} 
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg flex items-center"
                  >
                    <FiImage className="mr-2" /> Photo & Video
                  </button>
                  <button 
                    onClick={() => handleAttachmentClick('document')} 
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg flex items-center"
                  >
                    <FiFile className="mr-2" /> Document
                  </button>
                  <button 
                    onClick={() => handleAttachmentClick('contact')} 
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg flex items-center"
                  >
                    <FiUser className="mr-2" /> Contact
                  </button>
                </div>
              )}
            </div>
            
            <input 
              type="text" 
              className="flex-grow border border-gray-300 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Type a message..." 
              value={replyInput} 
              onChange={(e) => setReplyInput(e.target.value)} 
              onKeyPress={(e) => e.key === 'Enter' && handleSendClick()} 
            />
            
            <button 
              className={`p-2.5 rounded-full ${replyInput.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'text-gray-400 bg-gray-200 cursor-not-allowed'}`} 
              onClick={handleSendClick} 
              title="Send"
              disabled={!replyInput.trim()}
            >
              <FiSend className="h-6 w-6" />
            </button>
          </div>
        ) : (
          <div className="space-y-4 p-4 bg-white rounded-xl shadow-inner border">
            <div className="flex items-center space-x-2 text-gray-700">
              <button 
                onClick={() => onReply(message)} 
                className="flex items-center px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                <BsReply className="mr-2"/> Reply
              </button>
              <button 
                onClick={() => onReplyAll(message)} 
                className="flex items-center px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                <BsReplyAll className="mr-2"/> Reply All
              </button>
              <button 
                onClick={() => onForward(message)} 
                className="flex items-center px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                <BsForward className="mr-2"/> Forward
              </button>
            </div>
            
            <div className="border border-gray-300 rounded-lg overflow-hidden shadow-sm">
              <div className="flex flex-wrap items-center p-2 border-b bg-gray-50">
                <button className="p-2 rounded-md hover:bg-gray-200"><FiBold /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiItalic /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiUnderline /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiLink /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiImage /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiList /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiAlignLeft /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiAlignCenter /></button>
                <button className="p-2 rounded-md hover:bg-gray-200"><FiAlignRight /></button>
              </div>
              
              <textarea 
                className="w-full p-4 resize-y min-h-[150px] focus:outline-none" 
                placeholder="Type your reply..." 
                value={emailContent} 
                onChange={(e) => setEmailContent(e.target.value)}
              ></textarea>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <div className="flex space-x-2">
                <button 
                  onClick={() => setShowAttachmentOptions(p => !p)} 
                  className="p-2.5 rounded-full text-gray-600 hover:bg-gray-200" 
                  title="Attach"
                >
                  <FiPaperclip/>
                </button>
                
                {showAttachmentOptions && (
                  <div 
                    ref={attachmentOptionsRef}
                    className="absolute bottom-16 left-4 bg-white border rounded-xl shadow-lg p-2 w-48 z-10"
                  >
                    <button 
                      onClick={() => handleAttachmentClick('document')} 
                      className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg flex items-center"
                    >
                      <FiFile className="mr-2" /> File
                    </button>
                    <button 
                      onClick={() => handleAttachmentClick('image')} 
                      className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-lg flex items-center"
                    >
                      <FiImage className="mr-2" /> Photo
                    </button>
                  </div>
                )}
              </div>
              
              <button 
                className={`bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 flex items-center
                  ${!emailContent.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleSendClick}
                disabled={!emailContent.trim()}
              >
                <FiSend className="mr-2"/> Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [activeInbox, setActiveInbox] = useState("whatsapp");
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [messages, setMessages] = useState(generateInitialData());
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);
  const [viewingProfile, setViewingProfile] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [composeEmail, setComposeEmail] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, [activeInbox]);

  const handleMarkAsRead = (id) => {
    setMessages(prev => ({
      ...prev,
      [activeInbox]: prev[activeInbox].map(msg => msg.id === id ? { ...msg, unread: false } : msg)
    }));
  };
  
  const handleMarkAsUnread = (id) => {
    setMessages(prev => ({
      ...prev,
      [activeInbox]: prev[activeInbox].map(msg => msg.id === id ? { ...msg, unread: true } : msg)
    }));
    if (selectedMessage?.id === id) {
      setSelectedMessage(prev => ({...prev, unread: true}));
    }
  };
  
  const handleSendMessage = (messageId, content, type) => {
    const now = new Date();
    const newMessage = type === 'whatsapp' ? {
      id: Date.now(),
      text: content,
      time: formatDistanceToNow(now) + " ago",
      isSent: true,
      status: 'sent'
    } : {
      id: Date.now(),
      content: content,
      time: formatDistanceToNow(now) + " ago",
      isSent: true
    };

    const updatedMessages = messages[activeInbox].map(msg => {
      if (msg.id === messageId) {
        return {
          ...msg,
          conversation: [...msg.conversation, newMessage],
          lastMessage: type === 'whatsapp' ? content : "Re: " + msg.subject,
          time: formatDistanceToNow(now) + " ago",
          unread: false,
        };
      }
      return msg;
    });
    
    setMessages(prev => ({ ...prev, [activeInbox]: updatedMessages }));
    
    if (selectedMessage?.id === messageId) {
      setSelectedMessage(prev => ({
        ...prev, 
        conversation: [...prev.conversation, newMessage],
        lastMessage: type === 'whatsapp' ? content : "Re: " + prev.subject,
        time: formatDistanceToNow(now) + " ago",
        unread: false
      }));
    }
  };

  const handleStarMessage = (id) => {
    const updatedMessages = messages[activeInbox].map(msg => 
      msg.id === id ? { ...msg, starred: !msg.starred } : msg
    );
    setMessages(prev => ({...prev, [activeInbox]: updatedMessages}));
    if (selectedMessage?.id === id) {
      setSelectedMessage(prev => ({...prev, starred: !prev.starred}));
    }
  };

  const handlePinMessage = (id) => {
    const updatedMessages = messages[activeInbox].map(msg => 
      msg.id === id ? { ...msg, pinned: !msg.pinned } : msg
    );
    setMessages(prev => ({...prev, [activeInbox]: updatedMessages}));
    if (selectedMessage?.id === id) {
      setSelectedMessage(prev => ({...prev, pinned: !prev.pinned}));
    }
  };

  const handleMuteMessage = (id) => {
    const updatedMessages = messages[activeInbox].map(msg => 
      msg.id === id ? { ...msg, muted: !msg.muted } : msg
    );
    setMessages(prev => ({...prev, [activeInbox]: updatedMessages}));
    if (selectedMessage?.id === id) {
      setSelectedMessage(prev => ({...prev, muted: !prev.muted}));
    }
  };

  const handleArchiveMessage = (id) => {
    const updatedMessages = messages[activeInbox].map(msg => 
      msg.id === id ? { ...msg, archived: true } : msg
    );
    setMessages(prev => ({...prev, [activeInbox]: updatedMessages}));
    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }
  };

  const handleDelete = (id) => {
    setMessageToDelete(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (messageToDelete) {
      setMessages(prev => ({
        ...prev,
        [activeInbox]: prev[activeInbox].filter(msg => msg.id !== messageToDelete)
      }));
      if (selectedMessage?.id === messageToDelete) setSelectedMessage(null);
      setMessageToDelete(null);
      setShowDeleteConfirm(false);
    }
  };

  const handleReply = (message) => {
    if (activeInbox === 'whatsapp') {
      setSelectedMessage(message);
      document.querySelector('.message-input')?.focus();
    } else {
      setEmailContent(`\n\nOn ${format(new Date(), "MMM d, yyyy 'at' h:mm a")} ${message.sender} <${message.email}> wrote:\n> ${message.body.replace(/<[^>]*>/g, '').split('\n').join('\n> ')}`);
    }
  };

  const handleReplyAll = (message) => {
    // In a real app, this would include all recipients
    handleReply(message);
  };

  const handleForward = (message) => {
    if (activeInbox === 'whatsapp') {
      // In a real app, this would open a contact picker
      console.log('Forwarding WhatsApp message:', message);
    } else {
      setEmailContent(`---------- Forwarded message ---------\nFrom: ${message.sender} <${message.email}>\nDate: ${format(new Date(), "MMM d, yyyy 'at' h:mm a")}\nSubject: ${message.subject}\n\n${message.body.replace(/<[^>]*>/g, '')}`);
    }
  };

  const unreadCounts = {
    whatsapp: messages.whatsapp.filter(m => m.unread).length,
    email: messages.email.filter(m => m.unread).length,
  };
  const totalUnread = unreadCounts.whatsapp + unreadCounts.email;

  const pinnedMessages = {
    whatsapp: messages.whatsapp.filter(m => m.pinned),
    email: messages.email.filter(m => m.pinned),
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-inter antialiased">
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scale-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes slide-in-left { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slide-in-right { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-slide-in-left { animation: slide-in-left 0.3s ease-out; }
        .animate-slide-in-right { animation: slide-in-right 0.3s ease-out; }
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #888; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>

      <header className="bg-white shadow-sm py-3 px-6 border-b border-gray-200">
        <div className="max-w-full mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Inbox Manager</h1>
          <div className="flex space-x-4">
             <Link to="/dashboard/whatsapp_setup"> 
            <button className="px-6 py-3 rounded-full bg-green-500 text-white font-medium shadow-md transition transform hover:scale-105 flex items-center">
              <BsWhatsapp className="mr-2"/> WhatsApp Setup
            </button></Link>
            <button className="px-6 py-3 rounded-full bg-blue-500 text-white font-medium shadow-md transition transform hover:scale-105 flex items-center">
              <FiMail className="mr-2"/> Email Setup
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-full mx-auto w-full flex h-[calc(100vh-80px)] p-4 gap-4">
        <div className={`bg-white border border-gray-200 flex flex-col shadow-xl rounded-2xl overflow-hidden transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-1/3 min-w-[350px] max-w-[450px]'}`}>
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            {!sidebarCollapsed && <h2 className="text-2xl font-bold text-gray-900">Conversations</h2>}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)} 
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <FiChevronsLeft className={`transition-transform duration-300 ${sidebarCollapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>
          
          {!sidebarCollapsed && (
            <>
              <div className="p-4 border-b border-gray-200">
                <div className="relative mb-4">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    className="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Search messages..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)} 
                  />
                </div>
                <div className="flex justify-around">
                  <button 
                    onClick={() => { setActiveInbox("whatsapp"); setSelectedMessage(null); }} 
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 ${activeInbox === 'whatsapp' ? 'bg-green-100 text-green-700' : 'text-gray-700'}`}
                  >
                    <BsWhatsapp size={18}/> WhatsApp
                    {unreadCounts.whatsapp > 0 && (
                      <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                        {unreadCounts.whatsapp}
                      </span>
                    )}
                  </button>
                  <button 
                    onClick={() => { setActiveInbox("email"); setSelectedMessage(null); }} 
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 ${activeInbox === 'email' ? 'bg-blue-100 text-blue-700' : 'text-gray-700'}`}
                  >
                    <FiMail size={18}/> Email
                    {unreadCounts.email > 0 && (
                      <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                        {unreadCounts.email}
                      </span>
                    )}
                  </button>
                </div>
              </div>
              
              <div className="p-2 flex flex-wrap gap-2 border-b border-gray-200">
                <button 
                  onClick={() => setActiveFilter("all")} 
                  className={`px-3 py-1 text-sm rounded-full ${activeFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  All
                </button>
                <button 
                  onClick={() => setActiveFilter("unread")} 
                  className={`px-3 py-1 text-sm rounded-full flex items-center gap-1 ${activeFilter === 'unread' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  Unread {totalUnread > 0 && <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{totalUnread}</span>}
                </button>
                <button 
                  onClick={() => setActiveFilter("starred")} 
                  className={`px-3 py-1 text-sm rounded-full ${activeFilter === 'starred' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  Starred
                </button>
                <button 
                  onClick={() => setActiveFilter("pinned")} 
                  className={`px-3 py-1 text-sm rounded-full ${activeFilter === 'pinned' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  Pinned
                </button>
                {activeInbox === 'whatsapp' && (
                  <button 
                    onClick={() => setActiveFilter("wa_groups")} 
                    className={`px-3 py-1 text-sm rounded-full ${activeFilter === 'wa_groups' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                  >
                    Groups
                  </button>
                )}
                <button 
                  onClick={() => setActiveFilter("archived")} 
                  className={`px-3 py-1 text-sm rounded-full ${activeFilter === 'archived' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                >
                  Archived
                </button>
              </div>
              
              {activeInbox === 'email' && (
                <button 
                  onClick={() => setComposeEmail(true)} 
                  className="mx-4 my-3 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center"
                >
                  <FiPlus className="mr-2" /> Compose Email
                </button>
              )}
            </>
          )}

          {loading ? (
            <div className="flex justify-center items-center flex-grow">
              <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-500"></div>
            </div>
          ) : (
            <MessageList 
              messages={messages[activeInbox]} 
              onSelect={setSelectedMessage} 
              onMarkAsRead={handleMarkAsRead} 
              selectedMessageId={selectedMessage?.id} 
              searchTerm={searchTerm} 
              activeFilter={activeFilter} 
              type={activeInbox} 
              onViewProfile={setViewingProfile}
              onPinMessage={handlePinMessage}
              onMuteMessage={handleMuteMessage}
              onArchiveMessage={handleArchiveMessage}
            />
          )}
        </div>

        <div className="flex-grow bg-white rounded-2xl shadow-xl overflow-hidden relative">
          <MessageDetail 
            message={selectedMessage} 
            type={activeInbox} 
            onSendMessage={handleSendMessage} 
            onArchive={handleArchiveMessage} 
            onDelete={handleDelete} 
            onStar={handleStarMessage} 
            onViewProfile={setViewingProfile}
            onMarkAsUnread={handleMarkAsUnread}
            onForward={handleForward}
            onReply={handleReply}
            onReplyAll={handleReplyAll}
          />
          {viewingProfile && <UserProfile user={viewingProfile} onClose={() => setViewingProfile(null)} />}
        </div>
      </main>

      <DeleteConfirmationModal 
        show={showDeleteConfirm} 
        onClose={() => setShowDeleteConfirm(false)} 
        onConfirm={confirmDelete} 
      />
    </div>
  );
}

export default App;
// name = bold
// url funnels-funnels
// popup-black