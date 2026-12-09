import NeonClickEffect from './components/NeonClickEffect'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import GithubReposSection from './components/GithubReposSection'
import BlogSection from './components/BlogSection'
import MusicPlayerSection from './components/MusicPlayerSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <NeonClickEffect />
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <ProjectsSection />
        <GithubReposSection />
        <BlogSection />
        <MusicPlayerSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App