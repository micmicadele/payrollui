import moment from "moment";
export const usePayMonth = () => {
  const getFirstDayOfMonth = (month, year) => {
    return `${year}-${month}-01`;
  };

  const getEndDayOfMonth = (month, year) => {
    const lastDayOfMonth = moment({ year, month: month - 1 }).endOf("month");
    return lastDayOfMonth.format("YYYY-MM-DD");
  };

  return { getFirstDayOfMonth, getEndDayOfMonth };
};
