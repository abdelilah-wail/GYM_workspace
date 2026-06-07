import * as XLSX from "xlsx"

// Builds and downloads a multi-sheet .xlsx workbook from a report payload.
export function exportReportExcel(report) {
  const wb = XLSX.utils.book_new()
  const addSheet = (name, rows) => {
    const safe = rows && rows.length ? rows : [{ note: "No data" }]
    const ws = XLSX.utils.json_to_sheet(safe)
    XLSX.utils.book_append_sheet(wb, ws, name)
  }
  addSheet("Summary", report.summary)
  addSheet("Trend", report.trend)
  addSheet("Members", report.members)
  addSheet("Expenses", report.expenses)
  XLSX.writeFile(wb, report.fileName || "gymflow-report.xlsx")
}
