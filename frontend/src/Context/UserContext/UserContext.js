import { createContext, useContext, useState } from "react";
import { deleteAccount, updateAccount, updateAccountDetail } from "../../utils/api";
import { toast } from "react-toastify";
import { useAuth } from "../AuthContext/AuthContext";
import { jwtDecode } from "jwt-decode";

const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const { setUser } = useAuth();

    const handleUpdateAccount = async (values, onSuccess) => {
        setLoading(true);
        try {
            const response = await updateAccount(values);
            toast.success(response?.message || "Password changed successfully!");
            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateAccountDetail = async (values, { onSuccess, resetForm }) => {
        setLoading(true);
        try {
            // Tạo formData vì có file (avatar)
            const formData = new FormData();
            for (const key in values) {
                if (values[key]) {
                    formData.append(key, values[key]);
                }
            }

            const response = await updateAccountDetail(formData);
            localStorage.setItem("token", response.token);
            toast.success(response?.message || "Cập nhật tài khoản thành công!");

            // Giải mã token và cập nhật user context
            const decodedUser = jwtDecode(response.token);
            setUser(decodedUser); // cập nhật vào AuthContext ngay

            if (onSuccess) onSuccess();
            if (resetForm) resetForm();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Cập nhật thất bại!");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAccount = async (id, onSuccess) => {
        setLoading(true);
        try {
            const response = await deleteAccount(id);
            toast.success(response?.message || "Account deleted successfully!");
            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return <UserContext.Provider value={{ handleUpdateAccount, handleDeleteAccount, handleUpdateAccountDetail, loading }}>{children}</UserContext.Provider>;
};

const useUser = () => useContext(UserContext);

export { UserProvider, useUser };
