'use client'

/** A page that broke. The error itself is in the log of the server. */
import { CrashPage } from '@chocorot/design/shell/crash-page'
import { ChocoAiMark } from '../ui/brand-icon'

export default function PageError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <CrashPage icon={ChocoAiMark} error={error} retry={retry} />
}
