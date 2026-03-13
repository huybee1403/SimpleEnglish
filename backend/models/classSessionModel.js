const db = require("../config/db");
const { getTodayStr } = require("../utils/dateUtils");

const updateTeachingCode = async (sessionId, code, expiry) => {
    await db.execute(`UPDATE class_sessions SET teaching_code=?, code_expiry=? WHERE id=?`, [code, expiry, sessionId]);
};

const confirmTeachingCode = async (sessionId, code) => {
    const [result] = await db.execute(
        `UPDATE class_sessions
         SET confirmed=TRUE
         WHERE id=? 
         AND teaching_code=? 
         AND code_expiry >= NOW()`,
        [sessionId, code]
    );
    return result.affectedRows > 0;
};

const getTodaySessionById = async (sessionId) => {
    const todayVN = getTodayStr();
    const [rows] = await db.execute("SELECT * FROM class_sessions WHERE id = ? AND session_date = ? AND is_canceled = FALSE", [sessionId, todayVN]);
    return rows[0];
};

const getSessionsForTeacherInMonth = async (teacherId, month, year) => {
    const [rows] = await db.execute(
        `
        SELECT cs.*, cc.teacher_id as main_teacher_id
        FROM class_sessions cs
        JOIN course_classes cc ON cc.id = cs.class_id
        WHERE (cc.teacher_id=? OR cs.substitute_teacher_id=?)
          AND MONTH(cs.session_date + INTERVAL 7 HOUR) = ?
          AND YEAR(cs.session_date + INTERVAL 7 HOUR) = ?
          AND cs.is_canceled = FALSE
          AND cs.confirmed = TRUE
        `,
        [teacherId, teacherId, month, year]
    );
    return rows;
};

module.exports = { getTodaySessionById, updateTeachingCode, confirmTeachingCode, getSessionsForTeacherInMonth };
