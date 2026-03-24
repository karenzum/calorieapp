import { redirect } from 'next/navigation'

// The root "/" redirects: real routing happens under /[lang]/
// The proxy.ts handles locale detection and redirects,
// but this page is a fallback just in case.
export default function RootPage() {
  redirect('/es')
}
