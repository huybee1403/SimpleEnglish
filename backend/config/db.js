const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    timezone: "+07:00",
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed: " + err.stack);
        return;
    }
    console.log("Connected to the database.");

    db.query("CREATE DATABASE IF NOT EXISTS test", (err) => {
        if (err) {
            console.error("Error creating database:", err);
            return;
        }
        console.log("Database 'test' is ready.");
    });

    db.changeUser({ database: "test" }, (err) => {
        if (err) {
            console.error("Error switching to 'test' database:", err);
            return;
        }
        console.log("Switched to 'test' database.");

        const createUsersTable = `
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_type ENUM('student', 'teacher', 'admin') NOT NULL DEFAULT 'student',
                first_name VARCHAR(100) NOT NULL,
                last_name VARCHAR(100) NOT NULL,
                avatar VARCHAR(255),
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                phone_number VARCHAR(20),
                address TEXT,
                date_of_birth DATE,
                is_online BOOLEAN DEFAULT FALSE,
                last_seen DATETIME DEFAULT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            );
        `;
        db.query(createUsersTable, async (err) => {
            if (err) {
                console.error("Error creating users table:", err);
                return;
            }
            console.log("Users table created.");

            // Seed default admin user
            try {
                const [rows] = await db.promise().execute("SELECT * FROM users WHERE email = ?", ["admin@example.com"]);
                if (rows.length === 0) {
                    const hashedPassword = await bcrypt.hash("Huy142003", 10);
                    const insertAdminQuery = `
                        INSERT INTO users (user_type, first_name, last_name, email, password)
                        VALUES ('admin', 'Trần', 'Gia Huy', 'giahuy14022003@gmail.com', ?)
                    `;
                    await db.promise().execute(insertAdminQuery, [hashedPassword]);
                    console.log("Admin user seeded.");
                } else {
                    console.log("Admin user already exists.");
                }
            } catch (error) {
                console.error("Error seeding admin user: Admin user already exists.");
            }
        });

        const createCourseClassesTable = `
            CREATE TABLE IF NOT EXISTS course_classes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                duration INT NOT NULL,
                teacher_id INT NOT NULL,
                start_date DATE NOT NULL,
                end_date DATE NULL,
                start_time TIME NOT NULL,
                end_time TIME NULL,
                status ENUM('ongoing', 'completed', 'canceled') DEFAULT 'ongoing',
                days_of_week VARCHAR(255),
                number_of_sessions_per_week INT DEFAULT 3,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (teacher_id) REFERENCES users(id)
            );
        `;
        db.query(createCourseClassesTable, (err) => {
            if (err) {
                console.error("Error creating course_classes table:", err);
                return;
            }
            console.log("Course_classes table created.");
        });

        // const createSchedulesTable = `
        //     CREATE TABLE IF NOT EXISTS schedules (
        //         id INT AUTO_INCREMENT PRIMARY KEY,
        //         class_id INT NOT NULL,
        //         student_id INT NOT NULL,
        //         schedule_time DATETIME NOT NULL,
        //         FOREIGN KEY (class_id) REFERENCES course_classes(id),
        //         FOREIGN KEY (student_id) REFERENCES users(id),
        //         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        //         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        //     );
        // `;
        // db.query(createSchedulesTable, (err) => {
        //     if (err) {
        //         console.error("Error creating schedules table:", err);
        //         return;
        //     }
        //     console.log("Schedules table created.");
        // });

        // const createAssignmentsTable = `
        //     CREATE TABLE IF NOT EXISTS assignments (
        //         id INT AUTO_INCREMENT PRIMARY KEY,
        //         class_id INT NOT NULL,
        //         teacher_id INT NOT NULL,
        //         title VARCHAR(255) NOT NULL,
        //         description TEXT,
        //         due_date DATETIME NOT NULL,
        //         FOREIGN KEY (class_id) REFERENCES course_classes(id),
        //         FOREIGN KEY (teacher_id) REFERENCES users(id),
        //         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        //         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        //     );
        // `;
        // db.query(createAssignmentsTable, (err) => {
        //     if (err) {
        //         console.error("Error creating assignments table:", err);
        //         return;
        //     }
        //     console.log("Assignments table created.");
        // });

        const createEnrollmentsTable = `
            CREATE TABLE IF NOT EXISTS enrollments (
                id INT AUTO_INCREMENT PRIMARY KEY,
                student_id INT NOT NULL,
                class_id INT NOT NULL,
                enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (student_id) REFERENCES users(id),
                FOREIGN KEY (class_id) REFERENCES course_classes(id)
            );
        `;
        db.query(createEnrollmentsTable, (err) => {
            if (err) {
                console.error("Error creating enrollments table:", err);
                return;
            }
            console.log("Enrollments table created.");
        });

        const createClassSessionsTable = `
            CREATE TABLE IF NOT EXISTS class_sessions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                class_id INT NOT NULL,
                session_date DATE NOT NULL,
                start_time TIME NOT NULL,
                end_time TIME NOT NULL,
                topic VARCHAR(255),
                is_makeup BOOLEAN DEFAULT FALSE,
                is_canceled BOOLEAN DEFAULT FALSE, -- thêm trường này
                substitute_teacher_id INT NULL,
                teaching_code VARCHAR(10) NULL,
                code_expiry DATETIME NULL,
                confirmed BOOLEAN DEFAULT FALSE,
                FOREIGN KEY (class_id) REFERENCES course_classes(id),
                FOREIGN KEY (substitute_teacher_id) REFERENCES users(id),
                UNIQUE KEY unique_class_session (class_id, session_date, start_time)
            );
        `;

        db.query(createClassSessionsTable, (err) => {
            if (err) {
                console.error("Error creating class_sessions table:", err);
                return;
            }
            console.log("Class_sessions table created.");
        });

        const createAttendanceTable = `
            CREATE TABLE IF NOT EXISTS attendance (
                id INT AUTO_INCREMENT PRIMARY KEY,
                session_id INT NOT NULL,
                student_id INT NOT NULL,
                status ENUM('present', 'absent', 'late', 'excused') DEFAULT 'absent',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (session_id) REFERENCES class_sessions(id),
                FOREIGN KEY (student_id) REFERENCES users(id),
                UNIQUE KEY unique_attendance (session_id, student_id)
            );
        `;
        db.query(createAttendanceTable, (err) => {
            if (err) {
                console.error("Error creating attendance table:", err);
                return;
            }
            console.log("Attendance table created.");
        });

        const createTeacherSalariesTable = `
            CREATE TABLE IF NOT EXISTS teacher_salaries (
                id INT AUTO_INCREMENT PRIMARY KEY,
                teacher_id INT NOT NULL,
                month TINYINT NOT NULL,
                year SMALLINT NOT NULL,
                rate_per_session DECIMAL(10,2) DEFAULT 200000,       -- lương/buổi
                substitute_coefficient DECIMAL(4,2) DEFAULT 1.2,     -- hệ số dạy thay
                makeup_coefficient DECIMAL(4,2) DEFAULT 1.2,         -- hệ số buổi bù
                total_sessions INT DEFAULT 0,
                total_makeup_sessions INT DEFAULT 0,
                total_substitute_sessions INT DEFAULT 0,
                total_salary DECIMAL(15,2) DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (teacher_id) REFERENCES users(id),
                UNIQUE KEY unique_teacher_salary (teacher_id, month, year)
            );
        `;

        db.query(createTeacherSalariesTable, (err) => {
            if (err) {
                console.error("Error creating teacher_salaries table:", err);
                return;
            }
            console.log("Teacher_salaries table created.");
        });

        const createNotificationsTable = `
            CREATE TABLE IF NOT EXISTS notifications (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL, -- người nhận thông báo
                type ENUM(
                    'class_created',
                    'salary_released',
                    'today_class'
                ) NOT NULL,
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                related_id INT NULL, -- id liên quan (class_id, salary_id...)
                notify_date DATE NULL,
                is_read BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_user_read (user_id, is_read)
            );
        `;
        db.query(createNotificationsTable, (err) => {
            if (err) {
                console.error("Error creating notifications table:", err);
                return;
            }
            console.log("Notifications table created.");
        });
    });
});

module.exports = db.promise();
