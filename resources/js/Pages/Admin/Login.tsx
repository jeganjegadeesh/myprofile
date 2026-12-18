import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Lock, LogIn } from 'lucide-react';
import { Field, PrimaryButton, inputClass } from '@/Components/Admin/FormControls';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#101114] px-4 text-white">
            <Head title="Admin Login" />

            <div className="w-full max-w-md rounded-3xl border border-[#303238] bg-[#191B20] p-8 shadow-2xl">
                <div className="mb-6 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C5F467] text-[#101114]">
                        <Lock className="h-5 w-5" />
                    </span>
                    <div>
                        <h1 className="text-xl font-bold text-white">Admin Sign In</h1>
                        <p className="text-xs text-[#B7BAC2]">Portfolio Content Management</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Field label="Email" error={errors.email} required>
                        <input
                            type="email"
                            required
                            autoFocus
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@portfolio.local"
                            className={inputClass}
                        />
                    </Field>

                    <Field label="Password" error={errors.password} required>
                        <input
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                            className={inputClass}
                        />
                    </Field>

                    <label className="flex items-center gap-2 text-xs text-[#B7BAC2]">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="h-4 w-4 rounded border-[#303238] bg-[#101114] accent-[#C5F467]"
                        />
                        Keep me signed in
                    </label>

                    <PrimaryButton type="submit" disabled={processing} className="w-full py-3">
                        <LogIn className="h-4 w-4" />
                        {processing ? 'Signing in...' : 'Sign In'}
                    </PrimaryButton>
                </form>

                <div className="mt-6 border-t border-[#303238] pt-4 text-center">
                    <a href="/" className="text-xs text-[#B7BAC2] transition hover:text-[#C5F467]">
                        ← Back to Public Portfolio
                    </a>
                </div>
            </div>
        </div>
    );
}
