// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Validation helpers
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePassword = (password) => password.length >= 8;
const validateUsername = (username) => username.length >= 3;

// Initial state
const initialState = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,
  isAuthenticated: !!localStorage.getItem("currentUser"),
  loading: false,
  ui: {
    activeTab: "login",
    showPassword: false,
    error: "",
    success: "",
    inputs: { username: "", email: "", password: "" },
    // rememberMe: false,
  },
};

// Async thunks
export const registerUserAsync = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    const { username, email, password } = userData;

    if (!validateUsername(username)) return rejectWithValue("Nom ≥ 3 caractères");
    if (!validateEmail(email)) return rejectWithValue("Email invalide");
    if (!validatePassword(password)) return rejectWithValue("Mot de passe ≥ 8 caractères");

    await new Promise((r) => setTimeout(r, 500)); // simulate API delay
    return { id: Date.now(), username, email, password };
  }
);

export const loginUserAsync = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    const { email, password } = credentials;
    if (!validateEmail(email)) return rejectWithValue("Email invalide");
    if (!password) return rejectWithValue("Mot de passe requis");

    await new Promise((r) => setTimeout(r, 500)); // simulate API delay
    return { email, password };
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.ui.activeTab = action.payload;
      state.ui.error = "";
      state.ui.success = "";
      state.ui.inputs = { username: "", email: "", password: "" };
      state.ui.showPassword = false;
    },
    toggleShowPassword: (state) => {
      state.ui.showPassword = !state.ui.showPassword;
    },
    setInputValue: (state, action) => {
      const { field, value } = action.payload;
      state.ui.inputs[field] = value;
      state.ui.error = "";
    },
    setRememberMe: (state, action) => {
      state.ui.rememberMe = action.payload;
    },
    clearMessages: (state) => {
      state.ui.error = "";
      state.ui.success = "";
    },
    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      localStorage.removeItem("currentUser");
    },
  },
  extraReducers: (builder) => {
    // Register
    builder
      .addCase(registerUserAsync.pending, (state) => {
        state.loading = true;
        state.ui.error = "";
      })
      .addCase(registerUserAsync.fulfilled, (state, action) => {
        state.loading = false;
        const newUser = action.payload;
        if (state.users.some((u) => u.email.toLowerCase() === newUser.email.toLowerCase())) {
          state.ui.error = "Cet email existe déjà";
          return;
        }
        state.users.push(newUser);
        localStorage.setItem("users", JSON.stringify(state.users));
        state.ui.success = "Inscription réussie ! Connectez-vous.";
        state.ui.activeTab = "login";
        state.ui.inputs = { username: "", email: "", password: "" };
      })
      .addCase(registerUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.ui.error = action.payload || "Échec inscription";
      });

    // Login
    builder
      .addCase(loginUserAsync.pending, (state) => {
        state.loading = true;
        state.ui.error = "";
      })
      .addCase(loginUserAsync.fulfilled, (state, action) => {
        state.loading = false;
        const { email, password } = action.payload;
        const user = state.users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (user) {
          state.currentUser = { id: user.id, username: user.username, email: user.email };
          state.isAuthenticated = true;
          if (state.ui.rememberMe) localStorage.setItem("currentUser", JSON.stringify(state.currentUser));
          state.ui.success = "";
        } else {
          state.ui.error = "Email ou mot de passe incorrect";
        }
      })
      .addCase(loginUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.ui.error = action.payload || "Échec connexion";
      });
  },
});

export const {
  setActiveTab,
  toggleShowPassword,
  setInputValue,
  setRememberMe,
  clearMessages,
  logoutUser,
} = authSlice.actions;

export default authSlice.reducer;
