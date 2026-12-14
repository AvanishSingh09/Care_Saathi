import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import { loginUser } from "../api/authApi";
import api from "../api/axiosInstance";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [expiresAt, setExpiresAt] = useState(null);

  // LOGIN
  async function login(credentials) {

    console.log("AuthContext login called");

    const response = await loginUser(credentials);

    const {
      token: accessToken,
      expiresAt: expiry,
      ...userDetails
    } = response.data;

    if (!accessToken) {
      throw new Error("JWT token not received.");
    }

    const expiryTime = new Date(expiry).getTime();

    if (!Number.isFinite(expiryTime)) {
      throw new Error("Invalid token expiry.");
    }

    if (expiryTime <= Date.now()) {
      throw new Error("Token has already expired.");
    }

    // Attach token to future API requests
    api.defaults.headers.common.Authorization =
      `Bearer ${accessToken}`;

    // Update authentication state
    setUser(userDetails);
    setToken(accessToken);
    setExpiresAt(expiry);

    console.log("Login status:", response.status);
    console.log("User details:", userDetails);
    console.log("Token received:", !!accessToken);

    return userDetails;
  }

  // LOGOUT
  const logout = useCallback(() => {

    console.log("Logout triggered");

    delete api.defaults.headers.common.Authorization;

    setUser(null);
    setToken(null);
    setExpiresAt(null);

  }, []);

  // AUTOMATIC TOKEN EXPIRATION
  useEffect(() => {

    if (!token || !expiresAt) return;

    const remainingTime =
      new Date(expiresAt).getTime() - Date.now();

    console.log("Remaining token time:", remainingTime);

    if (
      !Number.isFinite(remainingTime) ||
      remainingTime <= 0
    ) {
      logout();
      return;
    }

    const timer = setTimeout(() => {

      console.log("Token expired");
      logout();

    }, remainingTime);

    return () => clearTimeout(timer);

  }, [token, expiresAt, logout]);

  // HANDLE UNAUTHORIZED API REQUESTS
  useEffect(() => {

    const interceptor = api.interceptors.response.use(

      response => response,

      error => {

        const status = error.response?.status;
        const url = error.config?.url || "";

        if (
          status === 401 &&
          !url.endsWith("/auth/login")
        ) {

          console.log("Unauthorized API:", url);

          logout();
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };

  }, [logout]);

  // AUTHENTICATION STATUS
  const isAuthenticated = Boolean(user && token);

  // DEBUG AUTHENTICATION STATE
  useEffect(() => {

    console.log("Current user:", user);
    console.log("Is authenticated:", isAuthenticated);

  }, [user, isAuthenticated]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        expiresAt,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// CUSTOM AUTH HOOK
export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}