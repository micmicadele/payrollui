import { ParseCurrency } from "src/hooks/peso-formatter";

export const advances_col = [
  {
    name: "AdvancesID",
    required: true,
    label: "ID",
    align: "left",
    field: "AdvancesID",
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: "Description",
    required: true,
    label: "Description",
    align: "left",
    field: "Description",
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: "Name",
    required: true,
    label: "Name",
    align: "left",
    field: "Name",
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: "Payment",
    required: true,
    label: "Payment",
    align: "right",
    field: "Payment",
    format: (val) => `${ParseCurrency(val)}`,
    sortable: true,
  },
  {
    name: "Balance",
    required: true,
    label: "Current Balance",
    align: "right",
    field: "Balance",
    format: (val) => `${ParseCurrency(val)}`,
    sortable: true,
  },
];
