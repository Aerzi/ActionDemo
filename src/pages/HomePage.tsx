import { Header } from '../components/Header'
import { HeroTitle } from '../components/HeroTitle'
import { MainInputCard } from '../components/MainInputCard'
import { FeatureCards } from '../components/FeatureCards'
import { TemplateSection } from '../components/TemplateSection'
import {
  MainPanel,
  PageLayout,
  TemplatePanel,
} from '../components/layout/PageLayout'
import { HomeCreationProvider } from '../features/aippt/HomeCreationContext'

export function HomePage() {
  return (
    <HomeCreationProvider>
      <PageLayout
        header={<Header />}
        sticky={
          <MainPanel>
            <HeroTitle />
            <MainInputCard />
            <FeatureCards />
          </MainPanel>
        }
      >
        <TemplatePanel>
          <TemplateSection />
        </TemplatePanel>
      </PageLayout>
    </HomeCreationProvider>
  )
}
