import Hero from './components/Hero'
import About from './components/About'
import Program from './components/Program'
import Speakers from './components/Speakers'
import FAQ from './components/FAQ'
import Registration from './components/Registration'

function App() {
  return (
    <>
      <Hero />
      <About />
      <Program />
      <Speakers />
      <FAQ />
      <Registration />
      <footer className="footer">
        <div className="container">
          © 2026 EPAM TechSummit. All rights reserved.
        </div>
      </footer>
    </>
  )
}

export default App
