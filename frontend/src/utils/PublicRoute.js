import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const PublicRoute = ({ element }) => {
    const token = localStorage.getItem("token");

    if (!token) return element;

    try {
        const decoded = jwtDecode(token);
        const currentTime = Date.now() / 1000;

        if (decoded.exp < currentTime) {
            localStorage.removeItem("token");
            return element;
        }

        if (decoded.isProfileComplete) {
            switch (decoded.type) {
                case "admin":
                    return <Navigate to="/list-user" replace />;
                case "teacher":
                    return <Navigate to="/list-courses" replace />;
                case "student":
                    return <Navigate to="/list-courses" replace />;
                default:
                    return <Navigate to="/404" />;
            }
        } else {
            return <Navigate to="/complete-profile" replace />;
        }
    } catch (err) {
        localStorage.removeItem("token");
        return element;
    }
};

export default PublicRoute;
