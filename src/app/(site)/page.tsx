import { HomePage } from '@/components/pages/HomePage'
import { liveSource, loadHomePage } from '@/server/content/source'

export default async function Page() {
  return <HomePage data={await loadHomePage(liveSource)} />
}
