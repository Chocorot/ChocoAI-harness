import { Geist, Geist_Mono } from 'next/font/google'

const sans = Geist({ subsets: ['latin'], variable: '--font-sans' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

/** For the root layout and for `global-error.tsx`, which replaces it. */
export const fontClass = `${sans.variable} ${mono.variable}`
