import { jsPDF } from "jspdf"
import autoTable from "jspdf-autotable"
import { formatMoney } from "./format"

// Generates and downloads a printable thermal-style receipt for a POS order.
export function receiptPdf(order, settings = {}) {
  const doc = new jsPDF({ unit: "pt", format: [320, 600] })
  const left = 24
  const right = 296
  let y = 42

  doc.setFont("helvetica", "bold")
  doc.setFontSize(18)
  doc.text(settings.gymName || "GYMFLOW PRO", left, y)

  y += 16
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)
  doc.setTextColor(130)
  if (settings.location) {
    doc.text(settings.location, left, y)
    y += 12
  }
  if (settings.phone) {
    doc.text(settings.phone, left, y)
    y += 12
  }

  y += 8
  doc.setTextColor(30)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(11)
  doc.text("Receipt", left, y)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)
  doc.setTextColor(130)
  doc.text("#" + order.id, right, y, { align: "right" })

  y += 14
  doc.text(new Date(order.date).toLocaleString(), left, y)
  doc.text(String(order.payment || "cash").toUpperCase(), right, y, { align: "right" })

  y += 10
  doc.setDrawColor(220)
  doc.line(left, y, right, y)
  y += 18

  doc.setTextColor(30)
  doc.setFontSize(10)
  order.items.forEach((it) => {
    doc.text(it.qty + "x  " + it.name, left, y)
    doc.text(formatMoney(it.price * it.qty), right, y, { align: "right" })
    y += 16
  })

  y += 4
  doc.setDrawColor(220)
  doc.line(left, y, right, y)
  y += 18

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text("Subtotal", left, y)
  doc.text(formatMoney(order.subtotal), right, y, { align: "right" })
  y += 20

  doc.setFont("helvetica", "bold")
  doc.setFontSize(13)
  doc.text("Total", left, y)
  doc.text(formatMoney(order.total), right, y, { align: "right" })
  y += 26

  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)
  doc.setTextColor(130)
  doc.text("Thank you for training with us!", left, y)

  doc.save("receipt-" + order.id + ".pdf")
  return doc
}

// Generates and downloads a formatted analytics report PDF.
export function reportPdf(report, settings = {}) {
  const doc = new jsPDF({ unit: "pt", format: "a4" })
  const left = 40
  let y = 56

  doc.setFont("helvetica", "bold")
  doc.setFontSize(20)
  doc.text(settings.gymName || "GYMFLOW PRO", left, y)

  y += 18
  doc.setFont("helvetica", "normal")
  doc.setFontSize(12)
  doc.setTextColor(110)
  doc.text(report.title || "Performance report", left, y)

  y += 14
  doc.setFontSize(9)
  doc.text("Generated " + new Date().toLocaleString(), left, y)

  doc.setTextColor(30)
  autoTable(doc, {
    startY: y + 18,
    head: [["Metric", "Value"]],
    body: (report.summary || []).map((row) => [String(row.Metric), String(row.Value)]),
    theme: "grid",
    headStyles: { fillColor: [17, 24, 39] },
    styles: { fontSize: 10, cellPadding: 6 },
  })

  if (report.trend && report.trend.length) {
    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 24,
      head: [["Period", "Income", "Expense"]],
      body: report.trend.map((r) => [r.label, formatMoney(r.income), formatMoney(r.expense)]),
      theme: "striped",
      headStyles: { fillColor: [17, 24, 39] },
      styles: { fontSize: 10, cellPadding: 6 },
    })
  }

  const fileName = report.fileName
    ? report.fileName.replace(/\.xlsx$/, ".pdf")
    : "gymflow-report.pdf"
  doc.save(fileName)
  return doc
}
