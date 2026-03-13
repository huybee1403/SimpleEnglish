import { useEffect, useRef, useState, useMemo } from "react";
import { getAllCourse, getAllUserByRole } from "../../../utils/api";
import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "./ListCourses.css";
import { useCourses } from "../../../Context/CoursesContext/CourseContext";
import AutoCalculateEndDate from "../../../utils/AutoCalculateEndDate";
import AutoCalculateEndTime from "../../../utils/AutoCalculateEndTime";
import usePagination from "../../../utils/usePagination";
import { getTodayVN, getTomorrowVN } from "../../../utils/dateUtils";
import { useAuth } from "../../../Context/AuthContext/AuthContext";

const ListCourses = () => {
    // CRUD từ context
    const { handleCreateCourse, handleUpdateCourse, handleDeleteCourse } = useCourses();

    // Dữ liệu + filter
    const { user } = useAuth();

    const [courses, setCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedTeacherId, setSelectedTeacherId] = useState("");
    const [status, setStatus] = useState("");

    // Modal
    const [activeModal, setActiveModal] = useState(null); // "create", "edit-1", "delete-2"
    const modalRefs = useRef({});
    const [editCourse, setEditCourse] = useState(null);

    // Lọc dữ liệu
    const filteredCourses = useMemo(() => {
        return courses.filter((c) => {
            const byStatus = status ? c.status === status : true; // ongoing | completed
            const byTeacher = selectedTeacherId ? c.teacher_id === parseInt(selectedTeacherId) : true;
            const bySearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());

            return byStatus && byTeacher && bySearch;
        });
    }, [courses, status, selectedTeacherId, searchTerm]);

    // Phân trang
    const { currentPage, totalPages, currentItems, handlePageChange } = usePagination(filteredCourses);

    // Lấy dữ liệu
    const fetchAllCourse = async () => {
        try {
            setCourses(await getAllCourse());
        } catch (e) {
            console.error("Lỗi lấy danh sách lớp:", e);
        }
    };
    const fetchAllTeacher = async () => {
        try {
            setTeachers(await getAllUserByRole("teacher"));
        } catch (e) {
            console.error("Lỗi lấy danh sách giáo viên:", e);
        }
    };

    useEffect(() => {
        fetchAllCourse();
        fetchAllTeacher();
    }, []);

    // Click ngoài để đóng modal
    useEffect(() => {
        const handler = (e) => {
            if (activeModal && modalRefs.current[activeModal] && !modalRefs.current[activeModal].contains(e.target)) {
                setActiveModal(null);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [activeModal]);

    // Validation schema
    const validationSchemaCourse = Yup.object().shape({
        name: Yup.string().required("Tên lớp không được để trống"),
        description: Yup.string(),
        duration: Yup.number().required("Số tuần học không được để trống").positive("Phải là số dương").integer("Phải là số nguyên").min(4, "Ít nhất 4 tuần").max(12, "Nhiều nhất 12 tuần"),
        teacher_id: Yup.string().required("Phải chọn giáo viên"),
        start_date: Yup.date().required("Chọn ngày bắt đầu").min(getTomorrowVN(), "Ngày bắt đầu phải sau ngày hôm nay"),
        end_date: Yup.date().required("Chọn ngày kết thúc").min(Yup.ref("start_date"), "Ngày kết thúc phải sau ngày bắt đầu"),
        days_of_week: Yup.string().required("Nhập các ngày học"),
        number_of_sessions_per_week: Yup.number().required().min(2, "Ít nhất 2 buổi/tuần").max(7, "Nhiều nhất 7 buổi/tuần"),
        start_time: Yup.string()
            .required("Chọn giờ bắt đầu")
            .test("start-time-range", "Giờ bắt đầu phải từ 07:30 đến 19:30 (kết thúc trước 22:30)", (value) => {
                if (!value) return false;
                const [h, m] = value.split(":").map(Number);
                const startMinutes = h * 60 + m;
                const minStart = 7 * 60 + 30; // 07:30
                const maxStart = 19 * 60 + 30; // 19:30 → +3h = 22:30
                return startMinutes >= minStart && startMinutes <= maxStart;
            }),
        end_time: Yup.string()
            .required("Chọn giờ kết thúc")
            .test("end-time-range", "Giờ kết thúc phải trước 22:30", (value) => {
                if (!value) return false;

                const [h, m] = value.split(":").map(Number);
                const totalMinutes = h * 60 + m;

                const minMinutes = 7 * 60 + 30; // 07:30 = 450 phút
                const maxMinutes = 22 * 60 + 30; // 22:30 = 1350 phút

                return totalMinutes >= minMinutes && totalMinutes <= maxMinutes;
            }),
    });

    // Validation schema chỉnh sửa
    const validationSchemaEditCourse = Yup.object().shape({
        name: Yup.string().required("Tên lớp không được để trống"),
        description: Yup.string(),
        duration: Yup.number().required("Số tuần học không được để trống").positive("Phải là số dương").integer("Phải là số nguyên").min(4, "Ít nhất 4 tuần").max(12, "Nhiều nhất 12 tuần"),
        teacher_id: Yup.string().required("Phải chọn giáo viên"),
        start_date: Yup.date().required("Chọn ngày bắt đầu").min(getTodayVN(), "Ngày bắt đầu phải từ ngày hôm nay trở đi"),
        end_date: Yup.date().required("Chọn ngày kết thúc").min(Yup.ref("start_date"), "Ngày kết thúc phải sau ngày bắt đầu"),
        days_of_week: Yup.string().required("Nhập các ngày học"),
        number_of_sessions_per_week: Yup.number().required().min(2, "Ít nhất 2 buổi/tuần").max(7, "Nhiều nhất 7 buổi/tuần"),
        start_time: Yup.string()
            .required("Chọn giờ bắt đầu")
            .test("start-time-range", "Giờ bắt đầu phải từ 07:30 đến 19:30 (kết thúc trước 22:30)", (value) => {
                if (!value) return false;
                const [h, m] = value.split(":").map(Number);
                const startMinutes = h * 60 + m;
                const minStart = 7 * 60 + 30; // 07:30
                const maxStart = 19 * 60 + 30; // 19:30 → +3h = 22:30
                return startMinutes >= minStart && startMinutes <= maxStart;
            }),
        end_time: Yup.string()
            .required("Chọn giờ kết thúc")
            .test("end-time-range", "Giờ kết thúc phải trước 22:30", (value) => {
                if (!value) return false;

                const [h, m] = value.split(":").map(Number);
                const totalMinutes = h * 60 + m;

                const minMinutes = 7 * 60 + 30; // 07:30 = 450 phút
                const maxMinutes = 22 * 60 + 30; // 22:30 = 1350 phút

                return totalMinutes >= minMinutes && totalMinutes <= maxMinutes;
            }),
    });

    const CourseForm = ({ teachers }) => {
        return (
            <>
                <div>
                    <label htmlFor="name">Tên lớp học</label>
                    <Field type="text" name="name" />
                    <ErrorMessage name="name" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="description">Mô tả</label>
                    <Field as="textarea" name="description" />
                </div>

                <div>
                    <label htmlFor="duration">Số tuần học</label>
                    <Field type="number" name="duration" />
                    <ErrorMessage name="duration" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="teacher_id">Giáo viên</label>
                    <Field as="select" name="teacher_id">
                        <option value="">-- Chọn giáo viên --</option>
                        {teachers.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.first_name} {t.last_name}
                            </option>
                        ))}
                    </Field>
                    <ErrorMessage name="teacher_id" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="start_date">Ngày bắt đầu</label>
                    <Field type="date" name="start_date" />
                    <ErrorMessage name="start_date" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="end_date">
                        Ngày kết thúc <span style={{ fontSize: "14px", color: "red" }}>(Dự kiến)</span>
                    </label>
                    <Field type="date" name="end_date" readOnly />
                    <ErrorMessage name="end_date" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="number_of_sessions_per_week">Số buổi/tuần</label>
                    <Field type="number" name="number_of_sessions_per_week" />
                    <ErrorMessage name="number_of_sessions_per_week" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="days_of_week">Ngày học</label>
                    <Field as="select" name="days_of_week">
                        <option value="">-- Chọn ngày học --</option>
                        <option value="2,4,6">Thứ 2, 4, 6</option>
                        <option value="3,5,7">Thứ 3, 5, 7</option>
                    </Field>
                    <ErrorMessage name="days_of_week" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="start_time">Giờ bắt đầu</label>
                    <Field type="time" name="start_time" />
                    <ErrorMessage name="start_time" component="div" className="err" />
                </div>

                <div>
                    <label htmlFor="end_time">Giờ kết thúc</label>
                    <Field type="time" name="end_time" readOnly />
                    <ErrorMessage name="end_time" component="div" className="err" />
                </div>

                <AutoCalculateEndTime />
                <AutoCalculateEndDate />
            </>
        );
    };

    return (
        <>
            {/* Tiêu đề */}
            <div className="layout-top">
                <h1 className="headline-1">{user?.type === "admin" ? "Quản lý lớp học" : user?.type === "teacher" ? "Danh sách lớp dạy" : "Danh sách lớp học"}</h1>

                {user.type !== "student" && user.type !== "teacher" && (
                    <button className="c-button-1" onClick={() => setActiveModal("create")}>
                        <i className="fa-regular fa-square-plus"></i> Thêm Lớp Học
                    </button>
                )}
            </div>
            <div className="layout-box">
                <div className="layout-filter">
                    <div className="tab untab">
                        <ul className="tab-menu">
                            <li className={status === "ongoing" ? "active" : ""} onClick={() => setStatus("ongoing")}>
                                Lớp đang hoạt động <span>({courses.filter((c) => c.status === "ongoing").length})</span>
                            </li>
                            <li className={status === "completed" ? "active" : ""} onClick={() => setStatus("completed")}>
                                Đã hoàn thành <span>({courses.filter((c) => c.status === "completed").length})</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            {/* Filter + search + phân trang */}
            <div className="layout-box">
                <div className="layout-filter">
                    <div className="form-group">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input type="text" className="c_input" placeholder="Tìm lớp học..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <select value={selectedTeacherId} onChange={(e) => setSelectedTeacherId(e.target.value)} className="c_input">
                            <option value="">Lọc theo giáo viên</option>
                            {teachers.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.first_name} {t.last_name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="pagination">
                        <div className="pagination_number">
                            <span>{currentPage}</span>/<span>{totalPages}</span>
                        </div>
                        <div className="pagination_arrow">
                            <span className={currentPage === 1 ? "disable" : ""} onClick={() => handlePageChange("prev")}>
                                <i className="fa fa-angle-left" />
                            </span>
                            <span className={currentPage === totalPages ? "disable" : ""} onClick={() => handlePageChange("next")}>
                                <i className="fa fa-angle-right" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bảng danh sách */}
            <div className="layout-box">
                <div className="table-container">
                    <table className="table-1">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th className="text-left">Lớp</th>
                                <th>Giáo Viên</th>
                                <th>Ngày bắt đầu</th>
                                <th>Ngày kết thúc</th>
                                {user.type !== "student" && user.type !== "teacher" && (
                                    <>
                                        <th>Sửa</th>
                                        <th>Xóa</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {currentItems.length === 0 ? (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: "center" }}>
                                        Không có lớp học phù hợp.
                                    </td>
                                </tr>
                            ) : (
                                currentItems.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{(currentPage - 1) * 7 + index + 1}</td>
                                        <td>
                                            {user.type === "student" ? (
                                                <span className="name">{item.name}</span> // chỉ hiển thị text
                                            ) : (
                                                <Link className="name" to={`/class-detail/${item.id}`}>
                                                    {item.name}
                                                </Link>
                                            )}
                                        </td>
                                        <td>
                                            {item.teacher_first_name} {item.teacher_last_name}
                                        </td>
                                        <td>{new Date(item.start_date).toLocaleDateString("vi-VN")}</td>
                                        <td>{new Date(item.end_date).toLocaleDateString("vi-VN")}</td>
                                        {user.type !== "student" && user.type !== "teacher" && (
                                            <>
                                                <td>
                                                    <i
                                                        className="fa-solid fa-pencil"
                                                        onClick={() => {
                                                            setEditCourse(item);
                                                            setActiveModal(`edit-${item.id}`);
                                                        }}
                                                    />
                                                </td>
                                                <td>
                                                    <i className="fa-solid fa-trash" onClick={() => setActiveModal(`delete-${item.id}`)} />
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal tạo */}
            {activeModal === "create" && user.type !== "student" && user.type !== "teacher" && (
                <div className={`modal ${activeModal === "create" ? "active" : ""}`} ref={(r) => r && (modalRefs.current["create"] = r)}>
                    {activeModal === "create" && (
                        <div className="modal_box">
                            <div className="modal-close" onClick={() => setActiveModal(null)}>
                                <i className="fa-solid fa-xmark"></i>
                            </div>
                            <h2 className="headline">Tạo Lớp Học</h2>
                            <Formik
                                initialValues={{
                                    name: "",
                                    description: "",
                                    duration: 4,
                                    teacher_id: "",
                                    start_date: getTodayVN(),
                                    end_date: "",
                                    days_of_week: "",
                                    number_of_sessions_per_week: 3,
                                    start_time: "07:30",
                                    end_time: "10:30",
                                }}
                                validationSchema={validationSchemaCourse}
                                onSubmit={(values, { resetForm }) => {
                                    handleCreateCourse(values, () => {
                                        resetForm();
                                        setActiveModal(null);
                                        fetchAllCourse();
                                    });
                                }}
                            >
                                <Form>
                                    <CourseForm teachers={teachers} />
                                    <button type="submit">Tạo lớp học</button>
                                </Form>
                            </Formik>
                        </div>
                    )}
                </div>
            )}

            {/* Modal sửa */}
            {editCourse && activeModal === `edit-${editCourse.id}` && user.type !== "student" && user.type !== "teacher" && (
                <div className={`modal ${activeModal === `edit-${editCourse.id}` ? "active" : ""}`} ref={(r) => r && (modalRefs.current[`edit-${editCourse.id}`] = r)}>
                    {activeModal === `edit-${editCourse.id}` && (
                        <div className="modal_box">
                            <div className="modal-close" onClick={() => setActiveModal(null)}>
                                <i className="fa-solid fa-xmark"></i>
                            </div>
                            <h2 className="headline">Chỉnh sửa Lớp Học</h2>
                            <Formik
                                initialValues={{
                                    ...editCourse,
                                    start_date: editCourse?.start_date ? new Date(editCourse.start_date).toISOString().split("T")[0] : "",
                                }}
                                validationSchema={validationSchemaEditCourse}
                                enableReinitialize
                                onSubmit={(values) => {
                                    if (!editCourse?.id) return; // tránh lỗi undefined
                                    handleUpdateCourse({ ...values, id: editCourse.id }, () => {
                                        setActiveModal(null);
                                        fetchAllCourse();
                                    });
                                }}
                            >
                                <Form>
                                    <CourseForm teachers={teachers} />
                                    <button type="submit">Lưu thay đổi</button>
                                </Form>
                            </Formik>
                        </div>
                    )}
                </div>
            )}

            {/* Modal xoá */}
            {activeModal?.startsWith("delete-") && user.type !== "student" && user.type !== "teacher" && (
                <div className="modal active" ref={(r) => r && (modalRefs.current[activeModal] = r)}>
                    <div className="modal_box">
                        <div className="confirm_infor">
                            <i className="fa fa-trash"></i>
                            <h3>Bạn chắc chắn muốn xoá lớp học này?</h3>
                        </div>
                        <div className="confirm_button">
                            <button className="out-button" onClick={() => setActiveModal(null)}>
                                Thoát
                            </button>
                            <button
                                className="delete-button"
                                onClick={() => {
                                    const courseId = parseInt(activeModal.split("-")[1]);
                                    handleDeleteCourse(courseId, () => {
                                        fetchAllCourse();
                                        setActiveModal(null);
                                    });
                                }}
                            >
                                Xoá
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ListCourses;
