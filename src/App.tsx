import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { About } from '@/components/sections/about';
import { Certifications } from '@/components/sections/certifications';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';
import { Hero } from '@/components/sections/hero';
import { Navbar } from '@/components/sections/navbar';
import { Portfolio } from '@/components/sections/portfolio';
import { Services } from '@/components/sections/services';
// import { Testimonials } from '@/components/sections/testimonials';
import { ScrollToTop } from '@/components/ui/scroll-to-top';

function App() {
  const { t } = useTranslation();
  // "Request a quote" links preselect the service in the contact form
  const [service, setService] = useState('');

  return (
    <>
      <a
        href="#contenido"
        className="btn btn-primary fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
      >
        {t('a11y.skip')}
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Services onQuote={setService} />
        <About />
        <Portfolio />
        <Certifications />
        {/* <Testimonials testimonials={...} /> */}
        <Contact service={service} onServiceChange={setService} />
        {/* Inside a landmark so screen reader users can find it */}
        <ScrollToTop />
      </main>
      <Footer />
    </>
  );
}

export default App;
