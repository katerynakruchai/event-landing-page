import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Registration from './components/Registration'
import { useLanguage } from './context/LanguageContext'

function PageContent() {
  const { t } = useLanguage()
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Program />
      <Speakers />
      <Gallery />
      <FAQ />
      <Registration />
      <footer className="footer">
        <div className="container">{t.footer}</div>
      </footer>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  )
}

export default App
