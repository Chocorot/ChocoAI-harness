import Link from 'next/link'
import { Button } from '@chocorot/design/ui/button'
import { ErrorPage } from '@chocorot/design/shell/error-page'
import { ChocoAiMark } from '../ui/brand-icon'

export default function NotFound() {
  return (
    <ErrorPage icon={ChocoAiMark} code="404" title="Not found">
      <Button asChild size="xl" className="w-full"><Link href="/">Go to the chat</Link></Button>
    </ErrorPage>
  )
}
