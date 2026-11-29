import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { MPI_CONFIG } from '../config/mpiConfig';
import { InquiryState } from '../types/mpi';

export interface PdfExportParams {
  state: InquiryState;
  chartCanvas: HTMLCanvasElement | null;
  levelLabel: string;
  earnedBadges: string[];
}

export function exportInquiryPdf({
  state,
  chartCanvas,
  levelLabel,
  earnedBadges,
}: PdfExportParams): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const maxContentWidth = pageWidth - marginX * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 16;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(14);
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(167, 243, 208);
    doc.roundedRect(marginX, y, maxContentWidth, 8, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(22, 101, 52);
    doc.text(title, marginX + 3, y + 5.5);
    y += 11;
  };

  const addLabeledText = (label: string, value: string) => {
    const cleanVal = value.trim() || '-';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(24, 34, 27);
    const labelLines = doc.splitTextToSize(`${label}:`, maxContentWidth);
    ensureSpace(labelLines.length * 4.5 + 8);
    doc.text(labelLines, marginX, y);
    y += labelLines.length * 4.5 + 0.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(54, 68, 59);
    const valLines = doc.splitTextToSize(cleanVal, maxContentWidth);
    for (const line of valLines) {
      ensureSpace(5);
      doc.text(line, marginX + 2, y);
      y += 4.5;
    }
    y += 2;
  };

  // Header Banner
  doc.setFillColor(21, 128, 61);
  doc.rect(0, 0, pageWidth, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`LKPD DIGITAL: ${MPI_CONFIG.topicTitle.toUpperCase()}`, marginX, 10.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `${MPI_CONFIG.schoolName} | ${MPI_CONFIG.subject} ${MPI_CONFIG.gradePhase} | Tema: ${MPI_CONFIG.storyTheme}`,
    marginX,
    17.5
  );

  y = 31;

  // Identitas Siswa
  addSectionTitle('A. Identitas Siswa & Capaian Petualangan');
  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 2.5, textColor: [24, 34, 27] },
    headStyles: { fillColor: [242, 245, 240], textColor: [24, 34, 27], fontStyle: 'bold' },
    body: [
      ['Nama Siswa', state.studentName || '-', 'Kelas / No. Absen', `${state.studentClass || '-'} / ${state.studentAbsent || '-'}`],
      ['Tanggal Pengerjaan', state.sessionDate || '-', 'Tanggal Cetak PDF', new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })],
      ['Skor Evaluasi', `${state.m7Score} / 100`, 'Total Poin & Level', `${state.points} poin (${levelLabel})`],
    ],
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

  addLabeledText('Lencana yang Diraih', earnedBadges.length > 0 ? earnedBadges.join(', ') : 'Belum ada lencana');

  // Tujuan Pembelajaran
  addSectionTitle('B. Tujuan Pembelajaran');
  MPI_CONFIG.learningObjectives.forEach((obj, idx) => {
    addLabeledText(`Tujuan ${idx + 1}`, obj);
  });

  // Misi 1
  addSectionTitle('C. Misi 1 — Temukan Masalah (Identifikasi & Hipotesis)');
  addLabeledText('Pertanyaan Penyelidikan Siswa', state.m1Question);
  addLabeledText('Dugaan Awal (Hipotesis)', state.m1Hypothesis);

  // Misi 2
  addSectionTitle('D. Misi 2 — Pelajari Konsep Tanaman Obat');
  MPI_CONFIG.matchingConcepts.forEach((item, idx) => {
    addLabeledText(
      `Konsep ${idx + 1} (${item.prompt})`,
      state.m2MatchingAnswers[item.id] || '-'
    );
  });

  // Misi 3: Tabel Data Lab Maya
  addSectionTitle('E. Misi 3 — Lab Maya Prakarya (Data Simulasi)');
  addLabeledText('Variabel Bebas', state.m3VarFree);
  addLabeledText('Variabel Terikat', state.m3VarDependent);
  addLabeledText('Variabel Kontrol', state.m3VarControl);
  addLabeledText('Catatan Pengamatan Siswa', state.m3Notes);

  ensureSpace(25);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(82, 96, 87);
  doc.text('Catatan: Tabel berikut berisi DATA SIMULASI dari model agronomi sederhana Lab Maya.', marginX, y);
  y += 4;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'striped',
    styles: { fontSize: 8.5, cellPadding: 2, textColor: [24, 34, 27] },
    headStyles: { fillColor: [21, 128, 61], textColor: [255, 255, 255], fontStyle: 'bold' },
    head: [
      ['No', 'Tanaman Obat', 'Sekam (%)', 'Air (mL)', 'Dalam (cm)', 'Porositas (%)', 'Mutu (%)', 'Hasil Simulasi (g)', 'Pengaplikasian'],
    ],
    body:
      state.m3Trials.length > 0
        ? state.m3Trials.map((t) => [
            String(t.trialNumber),
            t.plantName,
            `${t.huskPct}%`,
            `${t.waterMl}`,
            `${t.depthCm}`,
            `${t.porosityPct}%`,
            `${t.qualityScore}%`,
            `${t.estimatedYieldGram} g`,
            t.applicationProduct,
          ])
        : [['-', 'Belum ada data simulasi terekam', '-', '-', '-', '-', '-', '-', '-']],
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

  // Misi 4: Olah Data & Canvas Grafik
  addSectionTitle('F. Misi 4 — Olah Data & Grafik Hasil Simulasi');
  if (chartCanvas) {
    try {
      const imgData = chartCanvas.toDataURL('image/png');
      const chartWidth = maxContentWidth;
      const chartHeight = Math.min(72, (chartCanvas.height / chartCanvas.width) * chartWidth);
      ensureSpace(chartHeight + 10);
      doc.addImage(imgData, 'PNG', marginX, y, chartWidth, chartHeight);
      y += chartHeight + 4;
    } catch {
      addLabeledText('Grafik Simulasi', 'Grafik tidak dapat disisipkan pada perangkat ini.');
    }
  }
  addLabeledText('Interpretasi Pola Data Siswa', state.m4PatternInterpretation);

  // Misi 5
  addSectionTitle('G. Misi 5 — Rancang Solusi Teknologi & Rekayasa Kebun TOGA');
  addLabeledText('Tanaman Obat Pilihan', state.m5TargetPlant);
  addLabeledText('Rancangan Budidaya & Produk Aplikasi', state.m5DesignPlan);
  addLabeledText('Alasan Ilmiah', state.m5ScientificReason);
  addLabeledText('Prediksi Hasil', state.m5Prediction);

  // Misi 6
  addSectionTitle('H. Misi 6 — Kesimpulan & Refleksi Diri');
  addLabeledText('Kesimpulan terhadap Hipotesis Awal', state.m6Conclusion);
  addLabeledText('Kaitan dengan Kehidupan Sehari-hari', state.m6DailyLifeLink);
  addLabeledText('Refleksi Pembelajaran', state.m6Reflection);

  // Misi 7
  addSectionTitle('I. Misi 7 — Rekap Jawaban Evaluasi');
  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.2, textColor: [24, 34, 27] },
    headStyles: { fillColor: [24, 34, 27], textColor: [255, 255, 255], fontStyle: 'bold' },
    head: [['No', 'Pertanyaan Ringkas', 'Jawaban Siswa', 'Status']],
    body: MPI_CONFIG.evaluationQuestions.map((q, idx) => {
      const chosenId = state.m7Answers[q.id];
      const chosenOpt = q.options.find((o) => o.id === chosenId);
      const isRight = chosenId === q.correctId;
      return [
        String(idx + 1),
        q.question,
        chosenOpt ? chosenOpt.label : 'Belum dijawab',
        chosenId ? (isRight ? 'Benar' : 'Kurang Tepat') : '-',
      ];
    }),
  });

  // Footer page numbering
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${MPI_CONFIG.schoolName} · ${MPI_CONFIG.topicTitle} · Halaman ${i} dari ${totalPages}`,
      marginX,
      pageHeight - 8
    );
  }

  const safeStudentName = (state.studentName || 'Siswa')
    .trim()
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .replace(/\s+/g, '_');
  const filename = `LKPD_Budidaya_Tanaman_Obat_${safeStudentName || 'Siswa'}.pdf`;
  doc.save(filename);
}
