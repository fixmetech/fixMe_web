import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: false,
  theme: 'light',
  notifications: [],
  loading: {
    global: false,
    auth: false,
    registration: false,
    payment: false,
  },
  modals: {
    confirmDialog: {
      open: false,
      title: '',
      message: '',
      onConfirm: null,
      onCancel: null,
    },
    errorDialog: {
      open: false,
      title: '',
      message: '',
    },
  },
  toast: {
    open: false,
    message: '',
    type: 'info', // info, success, warning, error
    duration: 5000,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.push({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...action.payload,
      });
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload
      );
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    setGlobalLoading: (state, action) => {
      state.loading.global = action.payload;
    },
    setAuthLoading: (state, action) => {
      state.loading.auth = action.payload;
    },
    setRegistrationLoading: (state, action) => {
      state.loading.registration = action.payload;
    },
    setPaymentLoading: (state, action) => {
      state.loading.payment = action.payload;
    },
    openConfirmDialog: (state, action) => {
      state.modals.confirmDialog = {
        open: true,
        ...action.payload,
      };
    },
    closeConfirmDialog: (state) => {
      state.modals.confirmDialog = {
        open: false,
        title: '',
        message: '',
        onConfirm: null,
        onCancel: null,
      };
    },
    openErrorDialog: (state, action) => {
      state.modals.errorDialog = {
        open: true,
        ...action.payload,
      };
    },
    closeErrorDialog: (state) => {
      state.modals.errorDialog = {
        open: false,
        title: '',
        message: '',
      };
    },
    showToast: (state, action) => {
      state.toast = {
        open: true,
        ...action.payload,
      };
    },
    hideToast: (state) => {
      state.toast = {
        ...state.toast,
        open: false,
      };
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  addNotification,
  removeNotification,
  clearNotifications,
  setGlobalLoading,
  setAuthLoading,
  setRegistrationLoading,
  setPaymentLoading,
  openConfirmDialog,
  closeConfirmDialog,
  openErrorDialog,
  closeErrorDialog,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;