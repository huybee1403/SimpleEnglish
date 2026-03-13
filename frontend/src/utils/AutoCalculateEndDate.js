import { useFormikContext } from "formik";
import { useEffect } from "react";

const AutoCalculateEndDate = () => {
    const { values, setFieldValue } = useFormikContext();

    useEffect(() => {
        const { start_date, duration } = values;
        if (start_date && duration > 0) {
            const start = new Date(start_date);
            const end = new Date(start);
            // duration = số tuần → cộng duration * 7 ngày
            end.setDate(start.getDate() + parseInt(duration) * 7);

            // Format yyyy-mm-dd
            const iso = end.toISOString().split("T")[0];
            setFieldValue("end_date", iso);
        }
    }, [values.start_date, values.duration, setFieldValue]);

    return null;
};

export default AutoCalculateEndDate;
