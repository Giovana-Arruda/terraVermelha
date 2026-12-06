<<<<<<< HEAD
import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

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
				display: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
			},
			colors: {
				border: 'hsl(var(--border))',
				'border-strong': 'hsl(var(--border-strong))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				backdrop: 'hsl(var(--backdrop))',
				'surface-raised': 'hsl(var(--surface-raised))',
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
					foreground: 'hsl(var(--destructive-foreground))',
					surface: 'hsl(var(--danger-surface))'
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
				evidence: {
					DEFAULT: 'hsl(var(--evidence))',
					surface: 'hsl(var(--evidence-surface))'
				},
				terminal: {
					DEFAULT: 'hsl(var(--terminal))',
					surface: 'hsl(var(--terminal-surface))'
				},
				suspicion: {
					low: 'hsl(var(--suspicion-low))',
					mid: 'hsl(var(--suspicion-mid))',
					high: 'hsl(var(--suspicion-high))'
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
			transitionDuration: {
				fast: '120ms',
				standard: '240ms',
				deliberate: '480ms'
			},
			boxShadow: {
				'glow-sodium': '0 0 12px -2px hsl(var(--primary) / 0.35)',
				'glow-danger': '0 0 14px -1px hsl(var(--destructive) / 0.4)',
				device: '0 0 80px hsl(var(--backdrop) / 0.95), 0 0 0 1px hsl(var(--border-strong) / 0.25)'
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
				'message-in': {
					from: { opacity: '0', transform: 'translateY(6px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				},
				'typing-dot': {
					'0%, 60%, 100%': { opacity: '0.25', transform: 'translateY(0)' },
					'30%': { opacity: '1', transform: 'translateY(-2px)' }
				},
				'flicker': {
					'0%, 100%': { opacity: '1' },
					'42%': { opacity: '1' },
					'44%': { opacity: '0.55' },
					'46%': { opacity: '1' },
					'70%': { opacity: '0.8' },
					'72%': { opacity: '1' }
				},
				'scan': {
					from: { transform: 'translateY(-100%)' },
					to: { transform: 'translateY(100%)' }
				},
				'stamp-in': {
					from: { opacity: '0', transform: 'scale(1.35) rotate(-12deg)' },
					to: { opacity: '1', transform: 'scale(1) rotate(-12deg)' }
				},
				'drawer-up': {
					from: { opacity: '0', transform: 'translateY(14px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'message-in': 'message-in 240ms cubic-bezier(0.16, 1, 0.3, 1) both',
				'typing-dot': 'typing-dot 1.2s ease-in-out infinite',
				'flicker': 'flicker 6s ease-in-out infinite',
				'scan': 'scan 7s linear infinite',
				'stamp-in': 'stamp-in 480ms cubic-bezier(0.16, 1, 0.3, 1) both',
				'drawer-up': 'drawer-up 240ms cubic-bezier(0.16, 1, 0.3, 1) both'
			}
		}
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;
=======
import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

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
				display: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
			},
			colors: {
				border: 'hsl(var(--border))',
				'border-strong': 'hsl(var(--border-strong))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				backdrop: 'hsl(var(--backdrop))',
				'surface-raised': 'hsl(var(--surface-raised))',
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
					foreground: 'hsl(var(--destructive-foreground))',
					surface: 'hsl(var(--danger-surface))'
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
				evidence: {
					DEFAULT: 'hsl(var(--evidence))',
					surface: 'hsl(var(--evidence-surface))'
				},
				terminal: {
					DEFAULT: 'hsl(var(--terminal))',
					surface: 'hsl(var(--terminal-surface))'
				},
				suspicion: {
					low: 'hsl(var(--suspicion-low))',
					mid: 'hsl(var(--suspicion-mid))',
					high: 'hsl(var(--suspicion-high))'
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
			transitionDuration: {
				fast: '120ms',
				standard: '240ms',
				deliberate: '480ms'
			},
			boxShadow: {
				'glow-sodium': '0 0 12px -2px hsl(var(--primary) / 0.35)',
				'glow-danger': '0 0 14px -1px hsl(var(--destructive) / 0.4)',
				device: '0 0 80px hsl(var(--backdrop) / 0.95), 0 0 0 1px hsl(var(--border-strong) / 0.25)'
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
				'message-in': {
					from: { opacity: '0', transform: 'translateY(6px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				},
				'typing-dot': {
					'0%, 60%, 100%': { opacity: '0.25', transform: 'translateY(0)' },
					'30%': { opacity: '1', transform: 'translateY(-2px)' }
				},
				'flicker': {
					'0%, 100%': { opacity: '1' },
					'42%': { opacity: '1' },
					'44%': { opacity: '0.55' },
					'46%': { opacity: '1' },
					'70%': { opacity: '0.8' },
					'72%': { opacity: '1' }
				},
				'scan': {
					from: { transform: 'translateY(-100%)' },
					to: { transform: 'translateY(100%)' }
				},
				'stamp-in': {
					from: { opacity: '0', transform: 'scale(1.35) rotate(-12deg)' },
					to: { opacity: '1', transform: 'scale(1) rotate(-12deg)' }
				},
				'drawer-up': {
					from: { opacity: '0', transform: 'translateY(14px)' },
					to: { opacity: '1', transform: 'translateY(0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'message-in': 'message-in 240ms cubic-bezier(0.16, 1, 0.3, 1) both',
				'typing-dot': 'typing-dot 1.2s ease-in-out infinite',
				'flicker': 'flicker 6s ease-in-out infinite',
				'scan': 'scan 7s linear infinite',
				'stamp-in': 'stamp-in 480ms cubic-bezier(0.16, 1, 0.3, 1) both',
				'drawer-up': 'drawer-up 240ms cubic-bezier(0.16, 1, 0.3, 1) both'
			}
		}
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;
>>>>>>> 58feac7436306a775719b4078535026d8161f92d
