'use client'

/** The root layout itself broke: this page stands in for it, so it brings its own document, styles, fonts and theme. */
import './globals.css'
import { CrashPage } from '@chocorot/design/shell/crash-page'
import { ThemeProvider } from '@chocorot/design/shell/theme-provider'
import { ChocoAiMark } from '../ui/brand-icon'
import { fontClass } from './fonts'

export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="en" className={`font-sans ${fontClass}`} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <title>ChocoAI</title>
        <ThemeProvider><CrashPage icon={ChocoAiMark} error={error} retry={retry} /></ThemeProvider>
      </body>
    </html>
  )
}
