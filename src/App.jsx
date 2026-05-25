import { useState } from 'react'
import Intro    from './components/Intro'
import Cursor   from './components/Cursor'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Skills   from './components/Skills'
import Projects from './components/Projects'
import AISpotlight from './components/AISpotlight'
import Journey  from './components/Journey'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      {introDone && (
        <>
          <Cursor />
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <AISpotlight />
          <Journey />
          <Contact />
          <Footer />
        </>
      )}
    </>
  )
}
