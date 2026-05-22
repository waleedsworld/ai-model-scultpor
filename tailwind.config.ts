
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
			},
			boxShadow: {
				'glow-sm': '0 0 0 1px hsl(var(--primary) / 0.15), 0 4px 20px -4px hsl(var(--primary) / 0.25)',
				'glow': '0 0 0 1px hsl(var(--primary) / 0.2), 0 8px 40px -8px hsl(var(--primary) / 0.35)',
				'elevated': '0 1px 2px rgba(16,24,40,0.04), 0 12px 32px -8px rgba(16,24,40,0.16)',
				'card-hover': '0 2px 4px rgba(16,24,40,0.05), 0 24px 48px -12px rgba(16,24,40,0.22)',
			},
			backgroundImage: {
				'grid-fade': 'linear-gradient(to bottom, hsl(var(--foreground)/0.04) 1px, transparent 1px), linear-gradient(to right, hsl(var(--foreground)/0.04) 1px, transparent 1px)',
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-out': {
					'0%': { opacity: '1', transform: 'translateY(0)' },
					'100%': { opacity: '0', transform: 'translateY(10px)' }
				},
				'scale-in': {
					'0%': { transform: 'scale(0.98)', opacity: '0' },
					'100%': { transform: 'scale(1)', opacity: '1' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'spin-slow': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' }
				},
				'pulse-subtle': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.8' }
				},
				'pulse-slow': {
					'0%, 100%': { opacity: '0.35' },
					'50%': { opacity: '0.15' }
				},
				'shimmer': {
					'100%': { transform: 'translateX(100%)' }
				},
				'gradient-pan': {
					'0%, 100%': { 'background-position': '0% 50%' },
					'50%': { 'background-position': '100% 50%' }
				},
				'aurora-drift': {
					'0%': { transform: 'translate3d(-4%, -2%, 0) scale(1)' },
					'50%': { transform: 'translate3d(4%, 3%, 0) scale(1.08)' },
					'100%': { transform: 'translate3d(-4%, -2%, 0) scale(1)' }
				},
				'rise-in': {
					'0%': { opacity: '0', transform: 'translateY(16px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'glow-ring': {
					'0%, 100%': { 'box-shadow': '0 0 0 0 hsl(var(--primary) / 0.35)' },
					'50%': { 'box-shadow': '0 0 0 8px hsl(var(--primary) / 0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.4s ease-out',
				'fade-out': 'fade-out 0.4s ease-out',
				'scale-in': 'scale-in 0.5s ease-out',
				'float': 'float 6s ease-in-out infinite',
				'spin-slow': 'spin-slow 10s linear infinite',
				'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
				'pulse-slow': 'pulse-slow 7s ease-in-out infinite',
				'shimmer': 'shimmer 1.8s infinite',
				'gradient-pan': 'gradient-pan 6s ease infinite',
				'aurora-drift': 'aurora-drift 18s ease-in-out infinite',
				'rise-in': 'rise-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
				'glow-ring': 'glow-ring 2.4s ease-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
