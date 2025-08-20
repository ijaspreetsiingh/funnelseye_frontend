import { createSlice } from '@reduxjs/toolkit';

// Updated data structure with the new 'email' field and funnel-specific statuses
const initialLeadsData = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav.s@example.com', number: '9876543210', whatsapp_number: '9876543210', value: '', status: 'registered_vsl_training', color: '#0ea5e9', type: 'calendar_funnel' },
  { id: 2, name: 'Priya Patel', email: 'priya.p@example.com', number: '8765432109', whatsapp_number: '8765432109', value: '5000', status: 'registered_paid', color: '#6366f1', type: 'payment_funnel' },
  { id: 3, name: 'Rohan Mehta', email: 'rohan.m@example.com', number: '7654321098', whatsapp_number: '7654321098', value: '', status: 'registered_webinar', color: '#0ea5e9', type: 'meeting_funnel' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha.g@example.com', number: '6543210987', whatsapp_number: '6543210987', value: '12500', status: 'sale_closed', color: '#22c55e', type: 'payment_funnel' },
  { id: 5, name: 'Vikram Singh', email: 'vikram.s@example.com', number: '5432109876', whatsapp_number: '5432109876', value: '', status: 'watched_50', color: '#ec4899', type: 'calendar_funnel' },
  { id: 6, name: 'Anjali Reddy', email: 'anjali.r@example.com', number: '4321098765', whatsapp_number: '4321098765', value: '', status: 'attended_live_day1', color: '#ec4899', type: 'meeting_funnel' },
  { id: 7, name: 'Karan Malhotra', email: 'karan.m@example.com', number: '3210987654', whatsapp_number: '3210987654', value: '', status: 'call_booked', color: '#f97316', type: 'calendar_funnel' },
  { id: 8, name: 'Diya Kumar', email: 'diya.k@example.com', number: '2109876543', whatsapp_number: '2109876543', value: '8000', status: 'call_done_not_closed_payment', color: '#d97706', type: 'payment_funnel' },
];

const initialState = {
  items: initialLeadsData,
  currentLeadToEdit: null,
  isLeadFormModalOpen: false,
};

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    addLead: (state, action) => {
      const newLead = {
        id: state.items.length > 0 ? Math.max(...state.items.map(l => l.id)) + 1 : 1,
        ...action.payload
      };
      state.items.push(newLead);
    },
    updateLead: (state, action) => {
      const index = state.items.findIndex(lead => lead.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteLead: (state, action) => {
      state.items = state.items.filter(lead => lead.id !== action.payload);
    },
    updateLeadStatus: (state, action) => {
      const { id, toStatus } = action.payload;
      const lead = state.items.find(l => l && l.id === id);
      if (lead) {
        lead.status = toStatus;
      }
    },
    setCurrentLeadToEdit: (state, action) => {
      state.currentLeadToEdit = action.payload;
    },
    closeLeadFormModal: (state) => {
      state.isLeadFormModalOpen = false;
    },
    openLeadFormModal: (state) => {
      state.isLeadFormModalOpen = true;
    },
  },
});

export const { addLead, updateLead, deleteLead, updateLeadStatus, setCurrentLeadToEdit, closeLeadFormModal, openLeadFormModal } = leadsSlice.actions;

export default leadsSlice.reducer;
