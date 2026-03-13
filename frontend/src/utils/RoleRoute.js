import { Navigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function RoleRoute({ element, allowedRoles }) {
    const token = localStorage.getItem("token");
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    try {
        const decoded = jwtDecode(token);

        if (!allowedRoles.includes(decoded.type)) {
            // ❗ truyền state để 404 biết trang trước
            return <Navigate to="/404" replace state={{ from: location.pathname }} />;
        }

        return element;
    } catch (err) {
        return <Navigate to="/login" replace />;
    }
}
