import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import "./ListUser.css";
import { debounce } from "lodash";
import * as Yup from "yup";
import { getAllUser } from "../../../utils/api";
import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useUser } from "../../../Context/UserContext/UserContext";
import { useAuth } from "../../../Context/AuthContext/AuthContext";
import usePagination from "../../../utils/usePagination";

// Schema validate cho form
const validationSchema = Yup.object({
    new_password: Yup.string().min(6, "Ít nhất 6 ký tự").required("Bắt buộc"),
    role: Yup.string().required("Bắt buộc"),
});
const validationSchemaAccount = Yup.object({
    email: Yup.string().email("Email không hợp lệ").required("Bắt buộc"),
    password: Yup.string().min(6, "Ít nhất 6 ký tự").required("Bắt buộc"),
    repassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Không khớp")
        .required("Bắt buộc"),
});

const ListUser = () => {
    // Lấy hàm từ context
    const { handleUpdateAccount, handleDeleteAccount } = useUser();
    const { handleRegister } = useAuth();

    // State quản lý danh sách và filter
    const [users, setUsers] = useState([]);
    const [searchEmail, setSearchEmail] = useState("");
    const [filterRole, setFilterRole] = useState("");

    // Ref lưu modal và dropdown để detect click outside
    const [activeEditModalId, setActiveEditModalId] = useState(null);
    const [activeDeleteModalId, setActiveDeleteModalId] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    // Ref lưu modal và dropdown để detect click outside
    const modalRefs = useRef({});
    const createModalRef = useRef(null);
    const dropdownRef = useRef(null);

    // Lấy danh sách users
    const fetchAllUser = useCallback(async () => {
        try {
            setUsers(await getAllUser());
        } catch (e) {
            console.error(e);
        }
    }, []);
    useEffect(() => {
        fetchAllUser();
    }, [fetchAllUser]);

    // Debounce filter
    const [debouncedEmail, setDebouncedEmail] = useState("");
    useEffect(() => {
        const handler = debounce(() => setDebouncedEmail(searchEmail), 300);
        handler();
        return () => handler.cancel();
    }, [searchEmail]);

    // Lọc users theo email + role
    const filteredUsers = useMemo(
        () => users.filter((u) => u.email.toLowerCase().includes(debouncedEmail.toLowerCase()) && (filterRole === "" || u.user_type === filterRole)),
        [users, debouncedEmail, filterRole]
    );

    // Phân trang
    const { currentPage, totalPages, currentItems, itemsPerPage, handlePageChange } = usePagination(users, filteredUsers);

    // Đóng dropdown khi click ngoài
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setActiveDropdown(null);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    // Đóng modal khi click ngoài
    useEffect(() => {
        const handler = (e) => {
            if (activeEditModalId && modalRefs.current[`edit-${activeEditModalId}`] && !modalRefs.current[`edit-${activeEditModalId}`].contains(e.target)) setActiveEditModalId(null);
            if (activeDeleteModalId && modalRefs.current[`delete-${activeDeleteModalId}`] && !modalRefs.current[`delete-${activeDeleteModalId}`].contains(e.target)) setActiveDeleteModalId(null);
            if (isCreateModalOpen && createModalRef.current && !createModalRef.current.contains(e.target)) setIsCreateModalOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [activeEditModalId, activeDeleteModalId, isCreateModalOpen]);

    return (
        <>
            <div className="layout-top">
                <h1 className="headline-1">Quản lý tài khoản</h1>
                <button className="c-button-1" onClick={() => setIsCreateModalOpen(true)}>
                    <i className="fa-regular fa-square-plus" /> Thêm tài khoản
                </button>
            </div>

            <div className="layout-box">
                <div className="layout-filter">
                    <div className="form-group">
                        <i className="fa-solid fa-magnifying-glass" />
                        <input type="text" className="c_input" placeholder="Tìm tài khoản..." value={searchEmail} onChange={(e) => setSearchEmail(e.target.value)} />
                    </div>
                    <div className="form-role">
                        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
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

            <div className="layout-box">
                <div className="table-container">
                    <table className="table-1">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Tài khoản</th>
                                <th>Quyền</th>
                                <th>Trạng thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="5">Không tìm thấy tài khoản nào phù hợp.</td>
                                </tr>
                            ) : (
                                currentItems.map((item, i) => (
                                    <tr key={item.id}>
                                        <td>{(currentPage - 1) * itemsPerPage + i + 1}</td>
                                        <td>{item.email}</td>
                                        <td style={{ textTransform: "capitalize" }}>{item.user_type}</td>
                                        <td>
                                            <div className={`tag-${item.is_online === 1 ? "on" : "off"}`}>{item.is_online === 1 ? "Online" : "Offline"}</div>
                                        </td>
                                        <td>
                                            <div className={`dropdown_account ${activeDropdown === item.id ? "active" : ""}`} ref={activeDropdown === item.id ? dropdownRef : null}>
                                                <span onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}>
                                                    <i className="fa fa-ellipsis-h" />
                                                </span>
                                                <ul>
                                                    <li>
                                                        <Link to="#" onClick={() => setActiveEditModalId(item.id)}>
                                                            <i className="fa-regular fa-pen-to-square" /> Chỉnh sửa
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link to="#" onClick={() => setActiveDeleteModalId(item.id)}>
                                                            <i className="fa fa-trash" /> Xoá
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            <div className={`modal ${activeEditModalId ? "active" : ""}`} ref={(r) => r && (modalRefs.current[`edit-${activeEditModalId}`] = r)}>
                {activeEditModalId && (
                    <div className="modal_box">
                        <div className="modal-close" onClick={() => setActiveEditModalId(null)}>
                            <i className="fa-solid fa-xmark" />
                        </div>
                        <Formik
                            enableReinitialize
                            initialValues={{
                                email: users.find((u) => u.id === activeEditModalId)?.email || "",
                                new_password: "",
                                role: users.find((u) => u.id === activeEditModalId)?.user_type || "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={(v) =>
                                handleUpdateAccount(v, () => {
                                    fetchAllUser();
                                    setActiveEditModalId(null);
                                })
                            }
                        >
                            <Form>
                                <div>
                                    <label>Email</label>
                                    <Field type="text" name="email" readOnly />
                                </div>
                                <div>
                                    <label>Password</label>
                                    <Field type="password" name="new_password" />
                                    <ErrorMessage name="new_password" component="div" className="err" />
                                </div>
                                <div>
                                    <label>Role</label>
                                    <Field as="select" name="role">
                                        <option value="">Select</option>
                                        <option value="admin">Admin</option>
                                        <option value="student">Student</option>
                                        <option value="teacher">Teacher</option>
                                    </Field>
                                    <ErrorMessage name="role" component="div" className="err" />
                                </div>
                                <button type="submit">
                                    <i className="fa-solid fa-floppy-disk" /> Save
                                </button>
                            </Form>
                        </Formik>
                    </div>
                )}
            </div>

            {/* Delete Modal */}
            <div className={`modal ${activeDeleteModalId ? "active" : ""}`} ref={(r) => r && (modalRefs.current[`delete-${activeDeleteModalId}`] = r)}>
                {activeDeleteModalId && (
                    <div className="modal_box">
                        <div className="confirm_infor">
                            <i className="fa fa-trash" />
                            <h3>Bạn chắc chắn?</h3>
                        </div>
                        <div className="confirm_button">
                            <button className="out-button" onClick={() => setActiveDeleteModalId(null)}>
                                Thoát
                            </button>
                            <button
                                className="delete-button"
                                onClick={() =>
                                    handleDeleteAccount(activeDeleteModalId, () => {
                                        fetchAllUser();
                                        setActiveDeleteModalId(null);
                                    })
                                }
                            >
                                Xóa
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Create Modal */}
            <div className={`modal ${isCreateModalOpen ? "active" : ""}`} ref={createModalRef}>
                {isCreateModalOpen && (
                    <div className="modal_box">
                        <div className="modal-close" onClick={() => setIsCreateModalOpen(false)}>
                            <i className="fa-solid fa-xmark" />
                        </div>
                        <Formik
                            initialValues={{ email: "", password: "", repassword: "" }}
                            validationSchema={validationSchemaAccount}
                            onSubmit={(value, { resetForm }) =>
                                handleRegister(value, () => {
                                    resetForm();
                                    fetchAllUser();
                                    setIsCreateModalOpen(false);
                                })
                            }
                        >
                            <Form>
                                <div>
                                    <label>Email</label>
                                    <Field type="email" name="email" />
                                    <ErrorMessage name="email" component="div" className="err" />
                                </div>
                                <div>
                                    <label>Password</label>
                                    <Field type="password" name="password" />
                                    <ErrorMessage name="password" component="div" className="err" />
                                </div>
                                <div>
                                    <label>Re-Password</label>
                                    <Field type="password" name="repassword" />
                                    <ErrorMessage name="repassword" component="div" className="err" />
                                </div>
                                <button type="submit">Create Account</button>
                            </Form>
                        </Formik>
                    </div>
                )}
            </div>
        </>
    );
};
export default ListUser;
