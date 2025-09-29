const API_BASE_URL = "http://127.0.0.1:8000/api";

export const authService = {
  // Login user
  async login(email, password) {
    try {
      console.log("[authService.login] called with:", { email, password });

      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      console.log("[authService.login] raw response:", response);

      const data = await response.json();
      console.log("[authService.login] parsed data:", data);

      if (!response.ok) {
        console.error("[authService.login] error response:", data);
        throw new Error(data?.message || "Login failed");
      }

      // Store auth data
      const payload = data?.data || {};
      const userInfo = { ...(payload.user || {}) };  ;
      if (payload?.access_token) {
        console.log("[authService.login] storing token:", payload.access_token);
        localStorage.setItem("auth_token", payload.access_token);
        localStorage.setItem("token_type", payload.token_type || "Bearer");

        
        if (userInfo.username && !userInfo.name) {
          userInfo.name = userInfo.username;
        }

        console.log("[authService.login] storing user info:", userInfo);
        localStorage.setItem("user_name", userInfo.name);
        localStorage.setItem("user_email", userInfo.email || email);
        localStorage.setItem("user_id", userInfo.id || "");
        localStorage.setItem("user_role", userInfo.role);
      }

      return {
        success: true,
        user: userInfo,
        token: payload.access_token,
      };
    } catch (error) {
      console.error("[authService.login] caught error:", error);
      return {
        success: false,
        error: error.message || "Login failed",
      };
    }
  },

  // Register user
  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Registration failed");
      }

      return {
        success: true,
        message: data?.message || "Registration successful",
        user: data?.user,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Registration failed",
      };
    }
  },

  // Logout user
  async logout() {
    try {
      const token = localStorage.getItem("auth_token");
      if (token) {
        await fetch(`${API_BASE_URL}/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
      }
    } catch (error) {
      console.warn("Logout request failed:", error);
    } finally {
      // Clear local storage regardless of API response
      localStorage.removeItem("auth_token");
      localStorage.removeItem("token_type");
      localStorage.removeItem("user_name");
      localStorage.removeItem("user_email");
      localStorage.removeItem("user_id");
      localStorage.removeItem("user_role");
    }

    return { success: true };
  },

  // Get current user info
  async getCurrentUser() {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        return {
          success: false,
          error: "No authentication token found",
        };
      }

      const response = await fetch(`${API_BASE_URL}/me`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Failed to get user info");
      }

      return {
        success: true,
        user: data?.user || data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Failed to get user info",
      };
    }
  },

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem("auth_token");
    return Boolean(token);
  },

  // Get stored user info
  getStoredUserInfo() {
    return {
      name: localStorage.getItem("user_name") || "",
      email: localStorage.getItem("user_email") || "",
      id: localStorage.getItem("user_id") || "",
    };
  },

  // Refresh token
  async refreshToken() {
    try {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        return {
          success: false,
          error: "No token to refresh",
        };
      }

      const response = await fetch(`${API_BASE_URL}/refresh`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Token refresh failed");
      }

      // Update stored token
      if (data?.access_token) {
        localStorage.setItem("auth_token", data.access_token);
      }

      return {
        success: true,
        token: data?.access_token,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || "Token refresh failed",
      };
    }
  },
};
