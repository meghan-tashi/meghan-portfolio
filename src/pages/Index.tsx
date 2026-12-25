import StatusBar from '@/components/StatusBar';
import PixelName from '@/components/PixelName';
import Shell from '@/components/Shell';
import { Prompt } from '@/components/Section';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { about, contacts } from '@/content';

const heroLinks = contacts.filter(({ label }) => ['Email', 'GitHub', 'LinkedIn'].includes(label));

const Index = () => (
  <div id="top">
    <StatusBar />
    <main>
      <header className="grid border-b border-line lg:min-h-[min(calc(100svh-2.75rem),46rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:py-16 xl:pl-[max(2.5rem,calc(50vw-36rem))]">
          <div aria-hidden="true" className="mb-8">
            <Prompt>whoami</Prompt>
          </div>
          <PixelName />
          <p className="mt-10 text-lg font-bold md:text-xl">{about.role}</p>
          <p className="mt-2 max-w-[52ch] text-dim">{about.intro}</p>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2">
            {heroLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="link"
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line lg:relative lg:border-l lg:border-t-0">
          <div className="lg:absolute lg:inset-0">
            <Shell />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[77rem] px-5 md:px-10">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </div>
    </main>
    <div className="mx-auto max-w-[77rem] px-5 md:px-10">
      <Footer />
    </div>
  </div>
);

export default Index;
