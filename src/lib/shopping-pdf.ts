import { jsPDF } from "jspdf";
/** Build locally: no address, names or health data in this document. */
export function shoppingPdf(text: string): jsPDF {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  pdf.setFont("helvetica"); pdf.setFontSize(11);
  let y = 18;
  for (const paragraph of text.replace(/—/g, "-").split("\n")) {
    const lines: string[] = pdf.splitTextToSize(paragraph || " ", 178);
    for (const line of lines) {
      if (y > 275) { pdf.addPage(); y = 18; }
      pdf.text(line, 16, y); y += 6;
    }
  }
  for (let page = 1; page <= pdf.getNumberOfPages(); page++) {
    pdf.setPage(page); pdf.setFontSize(9); pdf.text(`Familia Segura | ${page}/${pdf.getNumberOfPages()}`, 16, 289);
  }
  return pdf;
}
