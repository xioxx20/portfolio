import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './sections/Hero/Hero';
import { SelectedWork } from './sections/SelectedWork/SelectedWork';
import { About } from './sections/About/About';
import { Footer } from './sections/Footer/Footer';
import { CaseStudy } from './pages/CaseStudy/CaseStudy';
import { ScrollManager } from './components/common/ScrollManager';

export function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollManager />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <SelectedWork />
                <About />
              </>
            }
          />
          <Route path="/:projectId" element={<CaseStudy />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
