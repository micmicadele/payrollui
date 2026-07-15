import { defineStore } from "pinia";
import { ref } from "vue";
import { api } from "src/boot/axios";

const storeName = "payregh";

export const usePayRegStore = defineStore(storeName, () => {
  const extractPayReg = async (formData) => {
    const response = await api.post("/extractPayroll", formData); //lagay mo dito pre api mo
    const result = response.data;

    // console.log(result.data.monthlies);
    // return;
    const monthly = result.data.monthlies.map((record) => ({
      EMPLOYEE: record.wname,
      BASICPAY: record.bpay.toLocaleString("en-US"),
      SUSPABS: (record.absent + record.sus).toLocaleString("en-US"),
      OT: record.ot.toLocaleString("en-US"), //san to?
      ND: record.nd.toLocaleString("en-US"),
      LATEUT: (record.late + record.ut).toLocaleString("en-US"),
      ADJ: "", //san to?
      ECOLA: record.ecola.toLocaleString("en-US"),
      OTHERS: "",
      GROSSPAY: record.gross.toLocaleString("en-US"),
      WTAX: record.wtax.toLocaleString("en-US"),
      PREMSSS: record.sssprem.toLocaleString("en-US"),
      SSSMPF: record.sssmpf.toLocaleString("en-US"),
      PHILHEALTH: record.phealth.toLocaleString("en-US"),
      PREMPAGIBIG: record.pagprem.toLocaleString("en-US"),
      KTFEQUITY: record.ktfequity.toLocaleString("en-US"),
      ADV: record.advances,
      SSS: (record.sssmpf + record.sssprem).toLocaleString("en-US"),
      PAGIBIG: "", //san to?
      KTF: record.ktfequity.toLocaleString("en-US"),
      FIGLIC: 0, //san to?
      CSBI: 0, //san to?
      CALFUND: record.cfund.toLocaleString("en-US"),
      EGPMC: 0, //san to?
      OTHERS: "", //san to?
      FLIFE: 0, //san to?
      MCARD: "", //san to?
      EPI: "", //san to?
      TOTALDEDUCTION: record.deduc.toLocaleString("en-US"),
      PAYNET: record.net.toLocaleString("en-US"),
    }));

    const semiMonthly = result.data["semi-monthlies"].map((record) => ({
      EMPLOYEE: record.wname,
      ACCCODE: "",
      DW: record.dw,
      LV: "",
      HOL: record.hol.toLocaleString("en-US"),
      DAILYRATE: record.drate.toLocaleString("en-US"),
      BASICPAY: "",
      OT: record.ot.toLocaleString("en-US"),
      ND: record.nd.toLocaleString("en-US"),
      LATEUT: record.late.toLocaleString("en-US"), //san yung ut ?
      ADJ: record.adjust.toLocaleString("en-US"),
      ECOLA: "", //san to?
      Other: "", //san to?
      GROSSPAY: record.gross.toLocaleString("en-US"),
      WTAX: record.tax.toLocaleString("en-US"),
      PREMSSS: record.sssmpf.toLocaleString("en-US"),
      PHILHEALTH: "", //san to?
      PAGIBIG: "", //san to?
      KTFEQUITY: record.ktfequity.toLocaleString("en-US"),
      ADV: record.advance.toLocaleString("en-US"),
      SSS: record.sssloan.toLocaleString("en-US"),
      PAGIBIG: "", //san to?
      KTF: record.ktfloan.toLocaleString("en-US"),
      FIGLIC: 0, //san to?
      KEYFIN: record.keyfin,
      CSBI: 0, //san to?
      EGPMC: 0, //san to?
      NHMFC: record.nhmfc,
      CALFUND: record.cfund.toLocaleString("en-US"),
      FLIFE: record.flife,
      MCARD: "", //san to?
      EPI: record.epi,
      TOTALDEDUCTION: record.totalded.toLocaleString("en-US"),
      NETPAY: "",
    }));

    return { monthly, semiMonthly };
  };

  const printPayrollRegister = async (formData) => {
    //
    const response = await api.post(`payroll/generate-payreg`, formData, {
      responseType: "blob",
      headers: {
        Accept: "application/pdf",
      },
    });

    const { data } = response;

    const blob = new Blob([data], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);

    return url;
  };

  return {
    extractPayReg,
    printPayrollRegister,
  };
});
