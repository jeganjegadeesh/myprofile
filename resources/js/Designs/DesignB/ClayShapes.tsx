import React from 'react';
import { motion } from 'framer-motion';

export const ClayPyramid: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
    <motion.svg
        animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 80 80"
        className={className}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="clayOrangeL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF7E47" />
                <stop offset="100%" stopColor="#F94706" />
            </linearGradient>
            <linearGradient id="clayOrangeR" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F94706" />
                <stop offset="100%" stopColor="#B92B00" />
            </linearGradient>
        </defs>
        <path d="M40 8 L12 58 L40 70 Z" fill="url(#clayOrangeL)" />
        <path d="M40 8 L68 58 L40 70 Z" fill="url(#clayOrangeR)" />
    </motion.svg>
);

export const ClaySphere: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
    <motion.svg
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        viewBox="0 0 80 80"
        className={className}
        aria-hidden="true"
    >
        <defs>
            <radialGradient id="clayPeriwinkle" cx="32%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#B4BAFF" />
                <stop offset="55%" stopColor="#6670FF" />
                <stop offset="100%" stopColor="#4149C9" />
            </radialGradient>
        </defs>
        <circle cx="40" cy="40" r="32" fill="url(#clayPeriwinkle)" />
    </motion.svg>
);

export const ClayStar: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
    <motion.svg
        animate={{ y: [0, -8, 0], rotate: [0, 14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        viewBox="0 0 80 80"
        className={className}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="clayMint" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#99FFE6" />
                <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
        </defs>
        <path
            d="M40 8 L48 28 L70 30 L53 45 L58 67 L40 55 L22 67 L27 45 L10 30 L32 28 Z"
            fill="url(#clayMint)"
            strokeLinejoin="round"
        />
    </motion.svg>
);

export const ClayCube: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
    <motion.svg
        animate={{ y: [0, 9, 0], rotate: [8, -6, 8] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        viewBox="0 0 80 80"
        className={className}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="clayLime" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DEFF8B" />
                <stop offset="100%" stopColor="#84CC16" />
            </linearGradient>
        </defs>
        <rect x="14" y="14" width="52" height="52" rx="16" fill="url(#clayLime)" />
    </motion.svg>
);

export const ClayPill: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
    <motion.svg
        animate={{ y: [0, -9, 0], rotate: [-18, -8, -18] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        viewBox="0 0 80 80"
        className={className}
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="clayYellow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
        </defs>
        <rect x="14" y="24" width="52" height="32" rx="16" fill="url(#clayYellow)" />
    </motion.svg>
);

export const ScrollDownStamp: React.FC<{ href?: string }> = ({ href = '#about' }) => (
    <a
        href={href}
        aria-label="Scroll down"
        className="group relative inline-flex h-24 w-24 items-center justify-center rounded-full"
    >
        <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
            <defs>
                <path
                    id="scrollCirclePath"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
            </defs>
            <text
                fill="#808080"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="2.4"
                className="uppercase"
            >
                <textPath href="#scrollCirclePath">
                    ✦ SCROLL DOWN ✦ KNOW MORE ✦
                </textPath>
            </text>
        </svg>
        <span className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F3FF] text-[#6670FF] transition group-hover:bg-[#F94706] group-hover:text-white">
            ↓
        </span>
    </a>
);
