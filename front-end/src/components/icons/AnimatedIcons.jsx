import React from 'react';
import { motion } from 'motion/react';
import './AnimatedIcons.css';

const defaultTransition = { type: 'spring', stiffness: 400, damping: 25 };

const baseSvgProps = (size, strokeWidth, animClass, className, style, props) => ({
	width: size,
	height: size,
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	className: `anim-icon ${animClass} ${className}`.trim(),
	style: { flexShrink: 0, ...style },
	...props,
});

export function HomeIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1, y: -1 }}
			whileTap={{ scale: 0.95 }}
			transition={defaultTransition}
		>
			<path d="M3 9.5 12 3l9 6.5" />
			<path d="M5 10v10h14V10" />
		</motion.svg>
	);
}

export function LayersIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1 }}
			whileTap={{ scale: 0.95 }}
			transition={defaultTransition}
		>
			<rect x="3" y="4" width="18" height="6" rx="1.5" />
			<rect x="3" y="14" width="18" height="6" rx="1.5" />
		</motion.svg>
	);
}

export function BarChartIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1 }}
			whileTap={{ scale: 0.95 }}
			transition={defaultTransition}
		>
			<path d="M4 20V10" />
			<path d="M12 20V4" />
			<path d="M20 20v-7" />
		</motion.svg>
	);
}

export function CalendarIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1, y: -1 }}
			whileTap={{ scale: 0.95 }}
			transition={defaultTransition}
		>
			<rect x="3" y="4" width="18" height="18" rx="2" />
			<line x1="16" y1="2" x2="16" y2="6" />
			<line x1="8" y1="2" x2="8" y2="6" />
			<line x1="3" y1="10" x2="21" y2="10" />
		</motion.svg>
	);
}

export function SettingsIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin', className, style, props)}
			whileHover={{ rotate: 90, scale: 1.08 }}
			whileTap={{ scale: 0.95 }}
			transition={{ type: 'spring', stiffness: 300, damping: 20 }}
		>
			<circle cx="12" cy="12" r="3" />
			<path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.04 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.04H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.04-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.56 1.04H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15Z" />
		</motion.svg>
	);
}

export function UserIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.1 }}
			whileTap={{ scale: 0.95 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="8" r="4" />
			<path d="M4 21c1.5-4.5 5-6 8-6s6.5 1.5 8 6" />
		</motion.svg>
	);
}

export function ChevronsLeftIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--nudge-left', className, style, props)}
			whileHover={{ x: -2 }}
			whileTap={{ scale: 0.95 }}
			transition={defaultTransition}
		>
			<path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
		</motion.svg>
	);
}

export function SearchIcon({ size = 15, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--tilt', className, style, props)}
			whileHover={{ scale: 1.12, rotate: -10 }}
			transition={defaultTransition}
		>
			<circle cx="11" cy="11" r="7" />
			<path d="m21 21-4.3-4.3" />
		</motion.svg>
	);
}

export function SunIcon({ size = 17, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin', className, style, props)}
			whileHover={{ rotate: 45, scale: 1.1 }}
			whileTap={{ scale: 0.92 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="12" r="5" />
			<path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
		</motion.svg>
	);
}

export function MoonIcon({ size = 17, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--tilt', className, style, props)}
			whileHover={{ rotate: -15, scale: 1.1 }}
			whileTap={{ scale: 0.92 }}
			transition={defaultTransition}
		>
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		</motion.svg>
	);
}

export function BellIcon({ size = 17, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--ring', className, style, props)}
			whileHover={{ rotate: [0, -14, 14, -8, 8, 0] }}
			whileTap={{ scale: 0.92 }}
			transition={{ duration: 0.45 }}
		>
			<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
			<path d="M13.73 21a2 2 0 0 1-3.46 0" />
		</motion.svg>
	);
}

export function PlusIcon({ size = 20, strokeWidth = 2.4, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin', className, style, props)}
			whileHover={{ rotate: 90, scale: 1.1 }}
			whileTap={{ scale: 0.9 }}
			transition={defaultTransition}
		>
			<path d="M12 5v14M5 12h14" />
		</motion.svg>
	);
}

export function CreditCardIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1, y: -1 }}
			transition={defaultTransition}
		>
			<rect width="20" height="14" x="2" y="5" rx="2" />
			<line x1="2" x2="22" y1="10" y2="10" />
		</motion.svg>
	);
}

export function TrendingUpIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1, x: 1, y: -1 }}
			transition={defaultTransition}
		>
			<path d="M22 7 13.5 15.5l-4-4L2 17" />
			<path d="M16 7h6v6" />
		</motion.svg>
	);
}

export function LineChartIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--bounce', className, style, props)}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<path d="M3 3v18h18" />
			<path d="m19 9-5 5-4-4-3 3" />
		</motion.svg>
	);
}

export function LightbulbIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--tilt', className, style, props)}
			whileHover={{ scale: 1.15, rotate: 6 }}
			transition={defaultTransition}
		>
			<path d="M9 18h6" />
			<path d="M10 22h4" />
			<path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 5.5V17a2 2 0 0 0 4 0v-2.5c1.5-1 3-3 3-5.5a7 7 0 0 0-7-7z" />
		</motion.svg>
	);
}

export function ClockIcon({ size = 18, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="12" r="10" />
			<polyline points="12 6 12 12 16 14" />
		</motion.svg>
	);
}

export function CheckCircleIcon({ size = 18, strokeWidth = 2.2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			initial={{ scale: 0.85, opacity: 0.8 }}
			animate={{ scale: 1, opacity: 1 }}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
			<polyline points="22 4 12 14.01 9 11.01" />
		</motion.svg>
	);
}

export function XCircleIcon({ size = 18, strokeWidth = 2.2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			initial={{ scale: 0.85, opacity: 0.8 }}
			animate={{ scale: 1, opacity: 1 }}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="12" r="10" />
			<line x1="15" y1="9" x2="9" y2="15" />
			<line x1="9" y1="9" x2="15" y2="15" />
		</motion.svg>
	);
}

export function InfoIcon({ size = 18, strokeWidth = 2.2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="12" r="10" />
			<line x1="12" y1="16" x2="12" y2="12" />
			<line x1="12" y1="8" x2="12.01" y2="8" />
		</motion.svg>
	);
}

export function AlertTriangleIcon({ size = 18, strokeWidth = 2.2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
			<line x1="12" y1="9" x2="12" y2="13" />
			<line x1="12" y1="17" x2="12.01" y2="17" />
		</motion.svg>
	);
}

export function CheckIcon({ size = 15, strokeWidth = 2.4, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.15 }}
			transition={defaultTransition}
		>
			<polyline points="20 6 9 17 4 12" />
		</motion.svg>
	);
}

export function XIcon({ size = 15, strokeWidth = 2.4, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin', className, style, props)}
			whileHover={{ rotate: 90, scale: 1.1 }}
			whileTap={{ scale: 0.9 }}
			transition={defaultTransition}
		>
			<line x1="18" y1="6" x2="6" y2="18" />
			<line x1="6" y1="6" x2="18" y2="18" />
		</motion.svg>
	);
}

export function TrashIcon({ size = 15, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--tilt', className, style, props)}
			whileHover={{ scale: 1.12, rotate: -6 }}
			whileTap={{ scale: 0.92 }}
			transition={defaultTransition}
		>
			<polyline points="3 6 5 6 21 6" />
			<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
		</motion.svg>
	);
}

export function EditIcon({ size = 15, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--tilt', className, style, props)}
			whileHover={{ scale: 1.12, rotate: -8 }}
			whileTap={{ scale: 0.92 }}
			transition={defaultTransition}
		>
			<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
			<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
		</motion.svg>
	);
}

export function ChevronLeftIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--nudge-left', className, style, props)}
			whileHover={{ x: -2 }}
			transition={defaultTransition}
		>
			<polyline points="15 18 9 12 15 6" />
		</motion.svg>
	);
}

export function ChevronRightIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--nudge-right', className, style, props)}
			whileHover={{ x: 2 }}
			transition={defaultTransition}
		>
			<polyline points="9 18 15 12 9 6" />
		</motion.svg>
	);
}

export function ChevronDownIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--nudge-down', className, style, props)}
			whileHover={{ y: 1.5 }}
			transition={defaultTransition}
		>
			<polyline points="6 9 12 15 18 9" />
		</motion.svg>
	);
}

export function LogOutIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--nudge-right', className, style, props)}
			whileHover={{ x: 2 }}
			transition={defaultTransition}
		>
			<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
			<polyline points="16 17 21 12 16 7" />
			<line x1="21" y1="12" x2="9" y2="12" />
		</motion.svg>
	);
}

export function ShieldIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
		</motion.svg>
	);
}

export function MailIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.1 }}
			transition={defaultTransition}
		>
			<rect width="20" height="16" x="2" y="4" rx="2" />
			<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
		</motion.svg>
	);
}

export function GlobeIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin', className, style, props)}
			whileHover={{ rotate: 20, scale: 1.08 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="12" r="10" />
			<line x1="2" y1="12" x2="22" y2="12" />
			<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
		</motion.svg>
	);
}

export function DownloadIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--nudge-down', className, style, props)}
			whileHover={{ y: 2 }}
			transition={defaultTransition}
		>
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
			<polyline points="7 10 12 15 17 10" />
			<line x1="12" y1="15" x2="12" y2="3" />
		</motion.svg>
	);
}

export function MoreHorizontalIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--pulse', className, style, props)}
			whileHover={{ scale: 1.15 }}
			transition={defaultTransition}
		>
			<circle cx="12" cy="12" r="1" />
			<circle cx="19" cy="12" r="1" />
			<circle cx="5" cy="12" r="1" />
		</motion.svg>
	);
}

export function SparklesIcon({ size = 16, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin', className, style, props)}
			whileHover={{ rotate: 15, scale: 1.12 }}
			transition={defaultTransition}
		>
			<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
		</motion.svg>
	);
}

export function RefreshCwIcon({ size = 15, strokeWidth = 2, className = '', style, ...props }) {
	return (
		<motion.svg
			{...baseSvgProps(size, strokeWidth, 'anim-icon--spin-full', className, style, props)}
			whileHover={{ rotate: 180 }}
			transition={{ type: 'spring', stiffness: 260, damping: 20 }}
		>
			<path d="M21.5 2v6h-6M2.5 22v-6h6" />
			<path d="M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
		</motion.svg>
	);
}
