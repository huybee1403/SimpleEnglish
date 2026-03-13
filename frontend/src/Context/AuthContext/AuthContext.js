import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { jwtDecode } from "jwt-decode";
import { loginUser, registerUser, requestPasswordReset, resetPassword, updateProfile, logoutUser, heartbeatUser } from "../../utils/api";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token") || "");

    // Decode user mỗi khi token thay đổi
    useEffect(() => {
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUser(decoded);
                setError(null);
            } catch (err) {
                console.error("Invalid token", err);
                setUser(null);
                setError("Invalid token");
            }
        } else {
            setUser(null);
        }
    }, [token]);

    // Lấy token từ localStorage lúc đầu
    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        if (storedToken) {
            setToken(storedToken);
            const decodedUser = jwtDecode(storedToken);
            setUser(decodedUser);

            const isOnline = localStorage.getItem("is_online");
            if (isOnline !== null) {
                setUser((prev) => ({
                    ...prev,
                    is_online: JSON.parse(isOnline),
                }));
            }

            heartbeatUser(decodedUser.id)
                .then((res) => {
                    setUser((prev) => ({
                        ...prev,
                        is_online: res.is_online,
                    }));
                    localStorage.setItem("is_online", res.is_online);
                })
                .catch(() => console.warn("Heartbeat failed after reload"));
        }
        setLoading(false);
    }, []);

    // Heartbeat mỗi 60s
    useEffect(() => {
        if (user?.id) {
            const interval = setInterval(() => {
                heartbeatUser(user.id).catch(() => console.warn("Heartbeat failed"));
            }, 60000);
            return () => clearInterval(interval);
        }
    }, [user]);

    // Xử lý trước khi tắt tab
    useEffect(() => {
        const handleUnload = () => {
            if (token) {
                try {
                    const decoded = jwtDecode(token);
                    if (decoded?.id) logoutUser(decoded.id).catch(() => {});
                } catch {}
            }
        };
        window.addEventListener("beforeunload", handleUnload);
        return () => window.removeEventListener("beforeunload", handleUnload);
    }, [token]);

    // Hàm xử lý logic dùng chung
    const handleAction = async (actionFn, values, { onSuccess, onError, onFinally } = {}) => {
        setLoading(true);
        try {
            const result = await actionFn(values);
            if (onSuccess) onSuccess(result);
        } catch (err) {
            const msg = err?.response?.data?.message || "Something went wrong";
            toast.error(msg);
            if (onError) onError(err);
        } finally {
            setLoading(false);
            if (onFinally) onFinally();
        }
    };

    // Login
    const handleLogin = (values, callbacks = {}) =>
        handleAction(
            async () => {
                const response = await loginUser(values);
                toast.success(response?.message || "Login Successfully");
                localStorage.setItem("token", response.token);
                setToken(response.token); // <- Cập nhật token để useEffect chạy

                const decoded = jwtDecode(response.token);
                const heartbeat = await heartbeatUser(decoded.id);
                setUser((prev) => ({
                    ...prev,
                    is_online: heartbeat.is_online,
                }));
                localStorage.setItem("is_online", heartbeat.is_online);

                return response;
            },
            values,
            callbacks
        );

    // Register
    const handleRegister = (values, callbacks = {}) =>
        handleAction(
            async () => {
                const response = await registerUser(values);
                toast.success(response?.message || "Registered Successfully!");
                return response;
            },
            values,
            callbacks
        );

    // Complete Profile
    const handleCompleteProfile = (values, callbacks = {}) =>
        handleAction(
            async () => {
                const response = await updateProfile(values);
                toast.success(response?.message || "Profile updated successfully!");
                localStorage.setItem("token", response.token);
                setToken(response.token); // <- Cập nhật token để useEffect chạy
                return response;
            },
            values,
            callbacks
        );

    // Reset Password
    const handleResetPass = (values, token, callbacks = {}) =>
        handleAction(
            async () => {
                const response = await resetPassword(token, values.new_password);
                toast.success(response?.message || "Đổi mật khẩu thành công!");
                return response;
            },
            null,
            callbacks
        );

    // Request Reset
    const handleRequest = (values, callbacks = {}) =>
        handleAction(
            async () => {
                const response = await requestPasswordReset(values);
                toast.success(response?.message || "Check your email!");
                return response;
            },
            values,
            callbacks
        );

    // Logout
    const handleLogout = async ({ onSuccess, onError, onFinally } = {}) => {
        try {
            if (token) {
                const decoded = jwtDecode(token);
                if (decoded?.id) await logoutUser(decoded.id);
            }
            localStorage.removeItem("token");
            localStorage.removeItem("is_online");
            setToken("");
            setUser(null);
            toast.success("Đăng xuất thành công");
            if (onSuccess) onSuccess();
            setTimeout(() => navigate("/login"), 1000);
        } catch (err) {
            toast.error("Logout failed");
            if (onError) onError(err);
        } finally {
            setLoading(false);
            if (onFinally) onFinally();
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                error,
                handleLogin,
                handleRegister,
                handleLogout,
                handleCompleteProfile,
                handleRequest,
                handleResetPass,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };
