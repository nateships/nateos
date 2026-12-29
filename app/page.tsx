import { HOME_TITLE } from '@/lib/seo'
import { HomeClient } from './HomeClient'

export default function Home() {
  return (
    <>
      <h1 className="sr-only">{HOME_TITLE}</h1>
      <HomeClient />
    </>
  )
}
