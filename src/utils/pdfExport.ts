import { jsPDF } from 'jspdf';
import { EligibilityResult, Scheme } from '../types/schemes';

export function downloadSchemePdf(scheme: Scheme): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const addWrapped = (text: string, fontSize = 10, bold = false, gap = 6) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    for (const line of lines) {
      if (y > 770) {
        doc.addPage();
        y = 52;
      }
      doc.text(line, margin, y);
      y += fontSize * 1.38;
    }
    y += gap;
  };

  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, pageWidth, 82, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('Digital Insurance & Pension Scheme Awareness Tool', margin, 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Verified Scheme Information Sheet · Updated ${scheme.lastUpdated}`, margin, 56);

  doc.setTextColor(15, 23, 42);
  y = 112;

  addWrapped(scheme.name, 16, true, 4);
  addWrapped(`${scheme.subCategory} · ${scheme.ministryOrRegulator}`, 10, false, 12);
  addWrapped(scheme.description, 10.5, false, 12);

  addWrapped('Eligibility & Age Limit', 12, true, 4);
  addWrapped(`Age: ${scheme.ageDisplay}`, 10, false, 3);
  addWrapped(scheme.eligibilitySummary, 10, false, 10);

  addWrapped('Contribution / Premium & Benefits', 12, true, 4);
  addWrapped(`Contribution / Premium: ${scheme.contributionOrPremium}`, 10, false, 3);
  addWrapped(`Coverage / Pension: ${scheme.coverageOrPension}`, 10, false, 6);
  scheme.benefits.forEach((b) => addWrapped(`• ${b}`, 10, false, 2));
  y += 8;

  addWrapped('Key Exclusions', 12, true, 4);
  scheme.exclusions.forEach((ex) => addWrapped(`• ${ex}`, 10, false, 2));
  y += 8;

  addWrapped('Required Documents', 12, true, 4);
  scheme.documentsRequired.forEach((d) => addWrapped(`• ${d}`, 10, false, 2));
  y += 8;

  addWrapped('How to Apply', 12, true, 4);
  scheme.applicationProcess.forEach((step, idx) => addWrapped(`${idx + 1}. ${step}`, 10, false, 3));
  y += 8;

  addWrapped(`Official Portal: ${scheme.officialUrl}`, 10, true, 8);
  addWrapped(
    'Disclaimer: This summary is for public awareness only. Final eligibility and enrollment are determined by the official authority.',
    9,
    false,
    0,
  );

  doc.save(`${scheme.id}-scheme-information.pdf`);
}

export function downloadEligibilitySummaryPdf(result: EligibilityResult): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const addLine = (text: string, fontSize = 10, bold = false, gap = 5) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    for (const line of lines) {
      if (y > 770) {
        doc.addPage();
        y = 52;
      }
      doc.text(line, margin, y);
      y += fontSize * 1.38;
    }
    y += gap;
  };

  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, pageWidth, 78, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text('Smart Eligibility Assessment Summary', margin, 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Digital Insurance & Pension Scheme Awareness Tool', margin, 54);

  doc.setTextColor(15, 23, 42);
  y = 106;

  addLine(`Potentially Eligible (${result.potentiallyEligible.length})`, 13, true, 6);
  result.potentiallyEligible.forEach((item) => {
    addLine(`• ${item.scheme.name}: ${item.explanation}`, 10, false, 4);
  });
  y += 8;

  addLine(`Additional Verification Required (${result.verificationRequired.length})`, 13, true, 6);
  result.verificationRequired.forEach((item) => {
    addLine(`• ${item.scheme.name}: ${item.explanation}`, 10, false, 4);
  });
  y += 8;

  addLine(`Not Eligible (${result.notEligible.length})`, 13, true, 6);
  result.notEligible.forEach((item) => {
    addLine(`• ${item.scheme.name}: ${item.explanation}`, 10, false, 4);
  });

  y += 10;
  addLine(
    'Disclaimer: This report does not guarantee enrollment. Final approval is determined by the official government department, bank, CSC, or insurer.',
    9,
    false,
    0,
  );

  doc.save('eligibility-assessment-summary.pdf');
}
