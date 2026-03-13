import { Routes, Route } from "react-router-dom";
import RegisterPage from "./component/authentication/RegisterPage/RegisterPage";
import { Slide, ToastContainer } from "react-toastify";
import LoginPage from "./component/authentication/LoginPage/LoginPage";
import RequestReset from "./component/authentication/RequestReset/RequestReset";
import ResetPassword from "./component/authentication/ResetPassword/ResetPassword";
import Home from "./component/pages/home/Home";
import CompleteProfile from "./component/authentication/CompleteProfile/CompleteProfile";
import ProtectedRoute from "./utils/ProtectedRoute";
import IncompleteProfileRoute from "./utils/IncompleteProfileRoute";
import PublicRoute from "./utils/PublicRoute";
import { useAuth } from "./Context/AuthContext/AuthContext";
import { DNA } from "react-loader-spinner";
import { useUser } from "./Context/UserContext/UserContext";
import ListUser from "./component/pages/ListUser/ListUser";
import ListCourses from "./component/pages/ListCourses/ListCourses";
import ClassDetail from "./component/pages/ClassDetail/ClassDetail";
import ListStudent from "./component/pages/ListStudent/ListStudent";
import "./App.css";
import ListTeacher from "./component/pages/ListTeacher/ListTeacher";
import AccountDetail from "./component/pages/Account/AccountDetail";
import NotFound from "./component/pages/404/NotFound";
import RoleRoute from "./utils/RoleRoute";
import ListCalender from "./component/pages/ListCalender/ListCalender";
import ListSalary from "./component/pages/ListSalary/ListSalary";
import MySalary from "./component/pages/TeacherSalary/MySalary";
import SettingPage from "./component/pages/Setting/SettingPage";

function App() {
    const { loading } = useAuth();
    const { loading_2 } = useUser();
    if (loading) {
        // Nếu đang loading, hiển thị spinner
        return (
            <>
                <div className="loading">
                    <DNA visible={true} height="160" width="160" ariaLabel="dna-loading" wrapperStyle={{}} wrapperClass="dna-wrapper" />
                </div>
                <ToastContainer position="top-center" autoClose={2000} transition={Slide} pauseOnHover={false} />
            </>
        );
    }
    if (loading_2) {
        // Nếu đang loading, hiển thị spinner
        return (
            <>
                <div className="loading">
                    <DNA visible={true} height="160" width="160" ariaLabel="dna-loading" wrapperStyle={{}} wrapperClass="dna-wrapper" />
                </div>
                <ToastContainer position="top-center" autoClose={1000} transition={Slide} pauseOnHover={false} />
            </>
        );
    }

    return (
        <>
            <Routes>
                <Route path="/" element={<ProtectedRoute element={<Home />} />}>
                    <Route index element={<RoleRoute element={<ListUser />} allowedRoles={["admin"]} />} />
                    <Route path="list-user" element={<RoleRoute element={<ListUser />} allowedRoles={["admin"]} />} />
                    <Route path="list-courses" element={<RoleRoute element={<ListCourses />} allowedRoles={["admin", "teacher", "student"]} />} />
                    <Route path="list-student" element={<RoleRoute element={<ListStudent />} allowedRoles={["admin"]} />} />
                    <Route path="list-teacher" element={<RoleRoute element={<ListTeacher />} allowedRoles={["admin"]} />} />
                    <Route path="class-detail/:id" element={<RoleRoute element={<ClassDetail />} allowedRoles={["admin", "teacher"]} />} />
                    <Route path="account-detail" element={<AccountDetail />} />
                    <Route path="list-calender" element={<RoleRoute element={<ListCalender />} allowedRoles={["admin", "teacher", "student"]} />} />
                    <Route path="list-salary" element={<RoleRoute element={<ListSalary />} allowedRoles={["admin"]} />}></Route>
                    <Route path="my-salary" element={<RoleRoute allowedRoles={["teacher"]} element={<MySalary />} />} />
                    <Route path="setting" element={<RoleRoute element={<SettingPage />} allowedRoles={["admin"]} />}></Route>
                </Route>
                <Route path="login" element={<PublicRoute element={<LoginPage />} />} />
                <Route path="register" element={<PublicRoute element={<RegisterPage />} />} />
                <Route path="request-reset" element={<RequestReset />} />
                <Route path="reset-password/:token" element={<ResetPassword />} />
                <Route path="complete-profile" element={<IncompleteProfileRoute element={<CompleteProfile />} />} />
                <Route path="404" element={<NotFound />} />
            </Routes>
            <ToastContainer position="top-center" autoClose={1000} transition={Slide} pauseOnHover={false} />
        </>
    );
}

export default App;
