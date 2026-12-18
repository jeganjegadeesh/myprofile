import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, FileText, Trash2, Upload } from 'lucide-react';
import { AVAILABLE_ICON_NAMES, DynamicIcon } from '@/Components/DynamicIcon';

export const Card: React.FC<{ title?: string; description?: string; children: React.ReactNode; actions?: React.ReactNode }> = ({
    title,
    description,
    children,
    actions,
}) => (
    <section className="rounded-2xl border border-[#303238] bg-[#191B20] p-5 sm:p-6">
        {(title || actions) && (
            <div className="mb-5 flex flex-col gap-3 border-b border-[#303238] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    {title && <h2 className="text-base font-bold text-white">{title}</h2>}
                    {description && <p className="mt-0.5 text-xs text-[#B7BAC2]">{description}</p>}
                </div>
                {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
            </div>
        )}
        {children}
    </section>
);

export const Field: React.FC<{
    label: string;
    error?: string;
    hint?: string;
    required?: boolean;
    children: React.ReactNode;
}> = ({ label, error, hint, required, children }) => (
    <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
            {label}
            {required && <span className="ml-1 text-[var(--accent)]">*</span>}
        </label>
        {children}
        {hint && !error && <p className="mt-1 text-[11px] text-[#B7BAC2]/75">{hint}</p>}
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
);

export const inputClass =
    'w-full rounded-xl border border-[#303238] bg-[#101114] px-3.5 py-2.5 text-sm text-white placeholder-[#B7BAC2]/40 focus:border-[var(--accent)] focus:outline-none';

export const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
    className = '',
    style,
    children,
    ...rest
}) => (
    <button
        {...rest}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition hover:brightness-105 disabled:opacity-50 ${className}`}
        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)', ...style }}
    >
        {children}
    </button>
);

export const ToggleSwitch: React.FC<{
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
}> = ({ checked, onChange, label }) => (
    <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border border-[#303238] transition-colors ${
                checked ? 'bg-[var(--accent)]' : 'bg-[#101114]'
            }`}
        >
            <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    checked ? 'translate-x-5' : 'translate-x-0.5'
                }`}
            />
        </button>
        <span className="text-xs font-medium text-[#B7BAC2]">{label}</span>
    </label>
);

export const ImageUploadField: React.FC<{
    label: string;
    currentPath?: string | null;
    file: File | null;
    removed?: boolean;
    onFileChange: (file: File | null) => void;
    onRemove?: () => void;
    error?: string;
    accept?: string;
}> = ({
    label,
    currentPath,
    file,
    removed = false,
    onFileChange,
    onRemove,
    error,
    accept = 'image/png,image/jpeg,image/webp,image/svg+xml',
}) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!file) {
            setPreviewUrl(null);
            return;
        }
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const activeSrc = previewUrl || (!removed && currentPath ? `/${currentPath}` : null);

    return (
        <Field label={label} error={error}>
            <div className="flex flex-col gap-3 rounded-xl border border-dashed border-[#303238] bg-[#101114] p-4 sm:flex-row sm:items-center">
                {activeSrc ? (
                    <img
                        src={activeSrc}
                        alt={label}
                        className="h-20 w-20 shrink-0 rounded-xl border border-[#303238] bg-[#191B20] object-cover"
                    />
                ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#303238] bg-[#191B20] text-[#B7BAC2]">
                        <Upload className="h-5 w-5" />
                    </div>
                )}

                <div className="flex flex-1 flex-wrap items-center gap-2">
                    <label className="cursor-pointer rounded-xl border border-[#303238] bg-[#191B20] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[var(--accent)]">
                        <span>{activeSrc ? 'Replace Image' : 'Upload Image'}</span>
                        <input
                            type="file"
                            accept={accept}
                            className="hidden"
                            onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
                        />
                    </label>

                    {activeSrc && onRemove && (
                        <button
                            type="button"
                            onClick={() => {
                                onFileChange(null);
                                onRemove();
                            }}
                            className="inline-flex items-center gap-1 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/20"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                        </button>
                    )}
                </div>
            </div>
        </Field>
    );
};

export const FileUploadField: React.FC<{
    label: string;
    currentPath?: string | null;
    file: File | null;
    removed?: boolean;
    onFileChange: (file: File | null) => void;
    onRemove?: () => void;
    error?: string;
    accept?: string;
}> = ({
    label,
    currentPath,
    file,
    removed = false,
    onFileChange,
    onRemove,
    error,
    accept = '.pdf,application/pdf,image/*',
}) => {
    const hasExisting = !removed && Boolean(currentPath);

    return (
        <Field label={label} error={error}>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#303238] bg-[#101114] p-4">
                <div className="flex items-center gap-2.5 text-xs text-[#B7BAC2]">
                    <FileText className="h-4 w-4 text-[var(--accent)]" />
                    {file ? (
                        <span className="text-white">{file.name}</span>
                    ) : hasExisting && currentPath ? (
                        <a
                            href={`/${currentPath}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] underline"
                        >
                            View uploaded file
                        </a>
                    ) : (
                        <span>No file uploaded</span>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <label className="cursor-pointer rounded-xl border border-[#303238] bg-[#191B20] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[var(--accent)]">
                        <span>{file || hasExisting ? 'Replace File' : 'Upload File'}</span>
                        <input
                            type="file"
                            accept={accept}
                            className="hidden"
                            onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
                        />
                    </label>
                    {(file || hasExisting) && onRemove && (
                        <button
                            type="button"
                            onClick={() => {
                                onFileChange(null);
                                onRemove();
                            }}
                            className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400"
                        >
                            Remove
                        </button>
                    )}
                </div>
            </div>
        </Field>
    );
};

export const IconPicker: React.FC<{
    value: string;
    onChange: (value: string) => void;
}> = ({ value, onChange }) => (
    <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#303238] bg-[#101114] text-[var(--accent)]">
            <DynamicIcon name={value} className="h-5 w-5" />
        </span>
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={inputClass}
        >
            {AVAILABLE_ICON_NAMES.map((name) => (
                <option key={name} value={name}>
                    {name}
                </option>
            ))}
        </select>
    </div>
);

export const ReorderButtons: React.FC<{
    index: number;
    total: number;
    onMove: (direction: -1 | 1) => void;
}> = ({ index, total, onMove }) => (
    <div className="inline-flex items-center gap-1">
        <button
            type="button"
            disabled={index === 0}
            aria-label="Move up"
            onClick={() => onMove(-1)}
            className="rounded-lg border border-[#303238] bg-[#101114] p-1.5 text-[#B7BAC2] hover:text-white disabled:opacity-30"
        >
            <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
            type="button"
            disabled={index >= total - 1}
            aria-label="Move down"
            onClick={() => onMove(1)}
            className="rounded-lg border border-[#303238] bg-[#101114] p-1.5 text-[#B7BAC2] hover:text-white disabled:opacity-30"
        >
            <ArrowDown className="h-3.5 w-3.5" />
        </button>
    </div>
);
