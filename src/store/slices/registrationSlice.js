import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../config/firebase";
import { doc, setDoc, serverTimestamp, query, collection, getDocs, where } from "firebase/firestore";

// Async thunk for service center registration
export const registerServiceCenter = createAsyncThunk(
  "registration/registerServiceCenter",
  async (registrationData, { rejectWithValue }) => {
    try {
      // 1. Check if business name already exists
      const serviceCentersRef = collection(db, "serviceCenters");
      const q = query(
        serviceCentersRef,
        where("businessName", "==", registrationData.businessName)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        if (isOwner) {
          return rejectWithValue({
            code: "business-name-taken",
            message: "Business name already exists.",
          });
        }
      }
      // 2. Register the service center
      // Remove uid from registrationData to avoid Firestore write issues
      const { uid, ...dataWithoutUid } = registrationData;

      if (!uid) {
        throw new Error("Missing user UID");
      }

      const serviceCenterRef = doc(db, "serviceCenters", uid);

      await setDoc(serviceCenterRef, {
        ...dataWithoutUid,
        createdAt: serverTimestamp(),
      });

      return { success: true };
    } catch (error) {
      return rejectWithValue({
        message: error.message || "Firestore write failed",
      });
    }
  }
);

// Async thunk for payment processing
export const processPayment = createAsyncThunk(
  "registration/processPayment",
  async ({ paymentData, registrationId }, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/payments/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...paymentData,
          registrationId,
        }),
      });

      if (!response.ok) {
        throw new Error("Payment processing failed");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue({
        message: error.message || "Payment processing failed",
      });
    }
  }
);

// Async thunk for account activation
export const activateAccount = createAsyncThunk(
  "registration/activateAccount",
  async ({ registrationId, paymentId }, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/service-centers/activate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          registrationId,
          paymentId,
        }),
      });

      if (!response.ok) {
        throw new Error("Account activation failed");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue({
        message: error.message || "Account activation failed",
      });
    }
  }
);

const initialState = {
  currentStep: 1,
  maxSteps: 4,
  formData: {
    businessInfo: {},
    planSelection: {},
    accountSetup: {},
    paymentInfo: {},
  },
  registrationId: null,
  paymentId: null,
  loading: false,
  error: null,
  registrationStatus: "idle", // idle, registering, payment, activating, completed, failed
  paymentStatus: "idle", // idle, processing, completed, failed
  activationStatus: "idle", // idle, activating, completed, failed
};

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    nextStep: (state) => {
      if (state.currentStep < state.maxSteps) {
        state.currentStep += 1;
      }
    },
    prevStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    updateFormData: (state, action) => {
      const { step, data } = action.payload;
      state.formData[step] = { ...state.formData[step], ...data };
    },
    clearFormData: (state) => {
      state.formData = {
        businessInfo: {},
        planSelection: {},
        accountSetup: {},
        paymentInfo: {},
      };
    },
    clearError: (state) => {
      state.error = null;
    },
    resetRegistration: (state) => {
      return { ...initialState };
    },
    setRegistrationStatus: (state, action) => {
      state.registrationStatus = action.payload;
    },
    setPaymentStatus: (state, action) => {
      state.paymentStatus = action.payload;
    },
    setActivationStatus: (state, action) => {
      state.activationStatus = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Service center registration cases
      .addCase(registerServiceCenter.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.registrationStatus = "registering";
      })
      .addCase(registerServiceCenter.fulfilled, (state, action) => {
        state.loading = false;
        state.registrationId = action.payload.registrationId;
        state.registrationStatus = "completed";
        state.currentStep = 3; // Move to payment step
      })
      .addCase(registerServiceCenter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.registrationStatus = "failed";
      })
      // Payment processing cases
      .addCase(processPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.paymentStatus = "processing";
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentId = action.payload.paymentId;
        state.paymentStatus = "completed";
        state.currentStep = 4; // Move to activation step
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.paymentStatus = "failed";
      })
      // Account activation cases
      .addCase(activateAccount.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.activationStatus = "activating";
      })
      .addCase(activateAccount.fulfilled, (state, action) => {
        state.loading = false;
        state.activationStatus = "completed";
        state.registrationStatus = "completed";
      })
      .addCase(activateAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.activationStatus = "failed";
      });
  },
});

export const {
  setCurrentStep,
  nextStep,
  prevStep,
  updateFormData,
  clearFormData,
  clearError,
  resetRegistration,
  setRegistrationStatus,
  setPaymentStatus,
  setActivationStatus,
} = registrationSlice.actions;

export default registrationSlice.reducer;
