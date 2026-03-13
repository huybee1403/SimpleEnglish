import React, { useState } from "react";
import Sidebar from "../../global/sidebar/Sidebar";
import Header from "../../global/header/header";
import "./Home.css";
import { Outlet } from "react-router-dom";

const Home = () => {
    const [sidebarActive, setSidebarActive] = useState(false);

    const activeSidebar = () => {
        setSidebarActive(true);
    };
    const removeActiveSidebar = () => {
        setSidebarActive(false);
    };

    return (
        <div className="layout">
            <Sidebar active={sidebarActive} offSidebar={removeActiveSidebar}></Sidebar>
            <div className="layout_content">
                <Header onSidebar={activeSidebar}></Header>
                <Outlet />
            </div>
        </div>
    );
};

export default Home;
