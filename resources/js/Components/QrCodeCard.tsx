import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode } from 'lucide-react';

interface QrCodeCardProps {
    url: string;
    label?: string;
    compact?: boolean;
}

export const QrCodeCard: React.FC<QrCodeCardProps> = ({
    url,
    label = 'Scan to open portfolio',
    compact = false,
}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [ready, setReady] = useState(false);

    const safeUrl = url && url.trim() ? url.trim() : window.location.origin;

    useEffect(() => {
        let active = true;
        if (!canvasRef.current) return;

        QRCode.toCanvas(
            canvasRef.current,
            safeUrl,
            {
                width: compact ? 132 : 200,
                margin: 2,
                errorCorrectionLevel: 'H',
                color: {
                    dark: '#101114',
                    light: '#FFFFFF',
                },
            },
            (err) => {
                if (active && !err) {
                    setReady(true);
                }
            }
        );

        return () => {
            active = false;
        };
    }, [safeUrl, compact]);

    const handleDownloadPng = async () => {
        const dataUrl = await QRCode.toDataURL(safeUrl, {
            width: 1024,
            margin: 3,
            errorCorrectionLevel: 'H',
            color: {
                dark: '#101114',
                light: '#FFFFFF',
            },
        });

        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'portfolio-qr-code.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="inline-flex flex-col items-center gap-3 rounded-2xl border border-[#303238] bg-[#191B20] p-4 print:border-black print:bg-white">
            <div className="rounded-xl bg-white p-2 shadow-sm">
                <canvas
                    ref={canvasRef}
                    aria-label={`QR code for ${safeUrl}`}
                    className="block rounded-md"
                />
            </div>

            <div className="text-center">
                <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#B7BAC2] print:text-black">
                    <QrCode className="h-3.5 w-3.5 text-[var(--accent)] print:text-black" />
                    <span>{label}</span>
                </p>
                <p className="mt-0.5 max-w-[200px] truncate text-[11px] text-[#B7BAC2]/70 print:text-black">
                    {safeUrl}
                </p>
            </div>

            {ready && (
                <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#101114] px-3 py-1.5 text-xs font-medium text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                    <Download className="h-3.5 w-3.5" />
                    Download PNG
                </button>
            )}
        </div>
    );
};
