import { useAppStore } from './store/useAppStore'
import { Layout } from './components/Layout'
import { DadPage } from './pages/dad/DadPage'
import { MomPage } from './pages/mom/MomPage'
import { BabyPage } from './pages/baby/BabyPage'

export default function App() {
  const role = useAppStore(s => s.role)

  return (
    <Layout>
      {role === 'dad' && <DadPage />}
      {role === 'mom' && <MomPage />}
      {role === 'baby' && <BabyPage />}
    </Layout>
  )
}
