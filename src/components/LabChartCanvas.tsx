import React, { useEffect } from 'react';
import { LabTrialRecord } from '../types/mpi';

interface LabChartCanvasProps {
  trials: LabTrialRecord[];
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const LabChartCanvas: React.FC<LabChartCanvasProps> = ({
  trials,
  canvasRef,
}) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = '#FAFBF9';
    ctx.fillRect(0, 0, w, h);

    // Border
    ctx.strokeStyle = '#E2E6DF';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);

    // Title
    ctx.fillStyle = '#18221B';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Grafik Data Simulasi: Skor Mutu (%) & Estimasi Hasil Panen (g)', 18, 26);

    ctx.fillStyle = '#526057';
    ctx.font = '11px sans-serif';
    ctx.fillText('Label: Data Simulasi Lab Maya Prakarya SMPN 2 Panti', 18, 43);

    const padLeft = 52;
    const padRight = 54;
    const padTop = 64;
    const padBottom = 46;
    const plotW = w - padLeft - padRight;
    const plotH = h - padTop - padBottom;

    // Grid & Y Axis (0..100%)
    ctx.strokeStyle = '#E2E6DF';
    ctx.lineWidth = 1;
    ctx.font = '11px monospace';
    for (let pct = 0; pct <= 100; pct += 25) {
      const y = padTop + plotH - (pct / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(padLeft + plotW, y);
      ctx.stroke();

      ctx.fillStyle = '#15803D';
      ctx.textAlign = 'right';
      ctx.fillText(`${pct}%`, padLeft - 8, y + 4);

      const gramVal = Math.round((pct / 100) * 650);
      ctx.fillStyle = '#0284C7';
      ctx.textAlign = 'left';
      ctx.fillText(`${gramVal}g`, padLeft + plotW + 8, y + 4);
    }

    if (trials.length === 0) {
      ctx.fillStyle = '#6B7A70';
      ctx.textAlign = 'center';
      ctx.font = '13px sans-serif';
      ctx.fillText('Belum ada percobaan terekam di Misi 3.', w / 2, padTop + plotH / 2);
      return;
    }

    // Bars for Yield (g) and Line for Quality (%)
    const slotW = plotW / Math.max(trials.length, 1);
    const barW = Math.min(36, slotW * 0.42);

    trials.forEach((t, idx) => {
      const cx = padLeft + idx * slotW + slotW / 2;
      const yieldH = Math.min(1, t.estimatedYieldGram / 650) * plotH;
      const barY = padTop + plotH - yieldH;

      // Bar (Yield gram)
      ctx.fillStyle = 'rgba(2, 132, 199, 0.25)';
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 1.5;
      ctx.fillRect(cx - barW / 2, barY, barW, yieldH);
      ctx.strokeRect(cx - barW / 2, barY, barW, yieldH);

      // X-axis label
      ctx.fillStyle = '#18221B';
      ctx.textAlign = 'center';
      ctx.font = '11px sans-serif';
      ctx.fillText(`Uji ${t.trialNumber}`, cx, padTop + plotH + 18);
      ctx.fillStyle = '#526057';
      ctx.font = '10px sans-serif';
      ctx.fillText(`${t.waterMl}mL`, cx, padTop + plotH + 32);
    });

    // Quality polyline
    ctx.beginPath();
    ctx.strokeStyle = '#15803D';
    ctx.lineWidth = 2.5;
    trials.forEach((t, idx) => {
      const cx = padLeft + idx * slotW + slotW / 2;
      const qY = padTop + plotH - (Math.min(100, t.qualityScore) / 100) * plotH;
      if (idx === 0) ctx.moveTo(cx, qY);
      else ctx.lineTo(cx, qY);
    });
    ctx.stroke();

    // Quality points & value labels
    trials.forEach((t, idx) => {
      const cx = padLeft + idx * slotW + slotW / 2;
      const qY = padTop + plotH - (Math.min(100, t.qualityScore) / 100) * plotH;
      ctx.fillStyle = '#15803D';
      ctx.beginPath();
      ctx.arc(cx, qY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#14532D';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${t.qualityScore}%`, cx, qY - 9);
    });

    // Legend
    ctx.textAlign = 'left';
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#15803D';
    ctx.fillText('● Garis Hijau: Skor Mutu (%)', padLeft, h - 8);
    ctx.fillStyle = '#0284C7';
    ctx.fillText('■ Batang Biru: Hasil Panen Simulasi (g)', padLeft + 185, h - 8);
  }, [trials, canvasRef]);

  return (
    <div className="w-full overflow-x-auto">
      <canvas
        ref={canvasRef}
        width={640}
        height={290}
        className="w-full max-w-[640px] h-auto rounded-lg border border-[#E2E6DF] mx-auto block"
      />
    </div>
  );
};
