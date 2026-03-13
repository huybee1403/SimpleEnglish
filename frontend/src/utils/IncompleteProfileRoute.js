import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const IncompleteProfileRoute = ({ element }) => {
    const token = localStorage.getItem("token");

    if (!token) return <Navigate to="/login" replace />;

    try {
        const decoded = jwtDecode(token);
        console.log(decoded);

        const currentTime = Date.now() / 1000;

        if (decoded.exp < currentTime) {
            localStorage.removeItem("token");
            return <Navigate to="/login" replace />;
        }

        if (decoded.isProfileComplete) {
            switch (decoded.type) {
                case "admin":
                    return <Navigate to="/list-user" replace />;
                case "teacher":
                    return <Navigate to="/list-courses" replace />;
                case "student":
                    return <Navigate to="/list-calender" replace />;
                default:
                    return <Navigate to="/404" />;
            }
        } else {
            return element;
        }
    } catch (err) {
        localStorage.removeItem("token");
        return <Navigate to="/login" replace />;
    }
};

export default IncompleteProfileRoute;
