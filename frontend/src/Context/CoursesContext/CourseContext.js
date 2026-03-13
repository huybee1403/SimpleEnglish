// context/AuthContext.js
import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
import { createCourse, uploadStudents, createTodaySession, updateAttendance, updateCourse, deleteCourse, createMakeupSession, sendTeachingCode, confirmTeachingCode } from "../../utils/api";

const CoursesContext = createContext();

const CoursesProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);

    const handleCreateCourse = async (values, onSuccess) => {
        setLoading(true);
        try {
            const response = await createCourse(values);
            toast.success(response?.message || "Tạo lớp học thành công!");
            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Lỗi khi tạo lớp học!");
        } finally {
            setLoading(false);
        }
    };

    const handleUploadStudents = async (file, classId, resetForm, onSuccess) => {
        setLoading(true);
        try {
            const response = await uploadStudents(file, classId);
            if (!response.count) {
                toast.warning("Danh Sách Đã Được Đăng Ký");
            } else {
                toast.success(`Upload Thành Công ${response.count} Học Sinh`);
            }
            if (resetForm) resetForm();
            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Upload thất bại!");
        } finally {
            setLoading(false);
        }
    };

    const createTodaySessionForClass = async (classId) => {
        try {
            const res = await createTodaySession(classId);
            if (res) {
                toast.info(res.message);
            }
            return res;
        } catch (error) {
            console.error("Lỗi tạo session hôm nay:", error);
            throw error;
        }
    };

    const createTodaySessionWithSubTeacher = async (classId, subTeacherId) => {
        try {
            const res = await createTodaySession(classId, subTeacherId);

            if (res) {
                toast.info(res.message);
            }

            return res;
        } catch (error) {
            console.error("Lỗi tạo session giáo viên dạy thay:", error);
            throw error;
        }
    };

    const createMakeupSessionForClass = async (classId, offDate, makeupDate, startTime, endTime, substituteTeacherId) => {
        try {
            const res = await createMakeupSession(classId, offDate, makeupDate, startTime, endTime, substituteTeacherId);

            if (res) {
                toast.success(res.message || "Tạo buổi học bù thành công!");
            }

            return res;
        } catch (error) {
            console.error("Lỗi tạo buổi học bù:", error);
            toast.error(error?.message || "Tạo buổi học bù thất bại!");
            throw error;
        }
    };

    const handleUpdateAttendance = async (sessionId, studentId, status, onSuccess, onError) => {
        try {
            const res = await updateAttendance(sessionId, studentId, status);
            console.log("Cập nhật thành công:", res);
            if (onSuccess) onSuccess();
        } catch (err) {
            console.error("Lỗi cập nhật:", err);
            if (onError) onError(err);
        }
    };

    const handleUpdateCourse = async (values, onSuccess) => {
        setLoading(true);
        try {
            const response = await updateCourse(values);
            toast.success(response?.message || "Cập nhật lớp học thành công!");
            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Lỗi khi cập nhật lớp học!");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteCourse = async (id, onSuccess) => {
        setLoading(true);
        try {
            const response = await deleteCourse(id);
            toast.success(response?.message || "Xoá lớp học thành công!");
            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Lỗi khi xoá lớp học!");
        } finally {
            setLoading(false);
        }
    };

    const handleSendTeachingCode = async (sessionId, onSuccess) => {
        setLoading(true);
        try {
            const response = await sendTeachingCode(sessionId); // xài API của bạn

            toast.success(response?.message || "Đã gửi mã xác thực thành công!");

            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Lỗi khi gửi mã xác thực!");
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmTeachingCode = async (sessionId, code, onSuccess) => {
        setLoading(true);
        try {
            const response = await confirmTeachingCode(sessionId, code);

            toast.success(response?.message || "Xác nhận buổi dạy thành công!");

            if (onSuccess) onSuccess();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Mã xác thực không đúng!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <CoursesContext.Provider
            value={{
                handleCreateCourse,
                handleUploadStudents,
                loading,
                createTodaySessionForClass,
                handleUpdateAttendance,
                handleUpdateCourse,
                handleDeleteCourse,
                createMakeupSessionForClass,
                createTodaySessionWithSubTeacher,
                handleSendTeachingCode,
                handleConfirmTeachingCode,
            }}
        >
            {children}
        </CoursesContext.Provider>
    );
};

const useCourses = () => useContext(CoursesContext);

export { CoursesProvider, useCourses };
