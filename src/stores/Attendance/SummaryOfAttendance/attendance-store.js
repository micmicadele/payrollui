import { defineStore } from "pinia";
import { ref } from "vue";
import { api } from "src/boot/axios";

const storeName = "attendance";

export const useAttendanceStore = defineStore(storeName, () => {
  const getCutoff = async (year) => {
    const response = await api.get(`/attendance/cutoff/${year}`);

    const { data } = response;

    if (data.length > 0) {
      const result = data.map((data, index) => ({
        no: ++index,
        ...data,
      }));

      return result;
    }

    return [];
  };

  const finalizeDTR = async (formData) => {
    try {
      const response = await api.post("/attendance/summary", formData);
      const { data } = response;

      if (data.data.length > 0) {
        const attendance = data.data.map((record, index) => ({
          ...record.attendance,
          ot: record.ot.map((data) => ({
            OVERTIMEDESCRIPTION: data.ov_desc,
            OVERTIMEMINUTES: data.total_minutes,
          })),
        }));

        const summaryAttendance = attendance.map((record, index) => ({
          No: ++index,
          EMPLOYEENAME: record.wname,
          DAYSWORKED: record.days_work,
          ABS: record.absent,
          SUS: record.suspension,
          LT: record.late,
          UT: record.undertime,
          OVERTIMEDESCRIPTION: record.ot,
          OVERTIMEMINUTES: record.ot,
          ND: record.night_diff,
          OB: record.official_business,
          RD: record.rest_days,
          OT: record.ot_count,
          WORKSUS: record.work_suspension,
          VL: record.vacation_leave,
          SL: record.sick_leave,
          PL: record.paternity_leave,
          ML: record.maternity_leave,
          BL: record.bereavement_leave,
          SHUNRENDERED: record.unrendered_SH,
          SHRENDERED: record.rendered_SH,
          LGUNRENDERED: record.unrendered_LH,
          LGRENDERED: record.rendered_LH,
        }));

        return summaryAttendance;
      }
    } catch (error) {
      return error.response;
    }

    // There are no finalized time logs yet!
  };

  return { finalizeDTR, getCutoff };
});
