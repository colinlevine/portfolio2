import { useState } from 'react';
import useReveal from './hooks/useReveal';
import Arrow from './components/arrow';
import Card from './components/card';
import Name from './components/name';

function SectionHeader({
  title,
  condensed,
  skipReveal = false,
  onToggle,
}: {
  title: string;
  condensed: boolean;
  skipReveal?: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`transition-[margin] duration-500 ease-in-out ${condensed ? 'mb-0' : '-mb-[32px]'}`}>
      <div className={`flex items-center justify-between gap-4 ${skipReveal ? '' : 'reveal reveal-left'}`}>
        <h2 className='font-sans text-[64px] text-bright-blue font-semibold'>{title}</h2>
        <button
          type='button'
          onClick={onToggle}
          aria-expanded={!condensed}
          aria-label={condensed ? `Expand ${title}` : `Condense ${title}`}
          title={condensed ? `Expand ${title}` : `Condense ${title}`}
          className='hidden sm:flex items-center justify-center translate-y-[7px] text-bright-blue cursor-pointer p-2 rounded-lg hover:bg-bright-blue/10 transition-colors duration-200 flex-shrink-0'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
            className={`w-11 h-11 transition-transform duration-300 ${condensed ? 'rotate-180' : 'rotate-0'}`}
          >
            <polyline points='18 15 12 9 6 15' />
          </svg>
        </button>
      </div>
    </div>
  );
}

function App() {
  const [experienceCondensed, setExperienceCondensed] = useState(false);
  const [projectsCondensed, setProjectsCondensed] = useState(false);
  const [experienceRevealSkipped, setExperienceRevealSkipped] = useState(false);
  const [projectsRevealSkipped, setProjectsRevealSkipped] = useState(false);

  const toggleExperience = () => {
    setExperienceRevealSkipped(true);
    setProjectsRevealSkipped(true);
    setExperienceCondensed((prev) => !prev);
  };

  const toggleProjects = () => {
    setProjectsRevealSkipped(true);
    setProjectsCondensed((prev) => !prev);
  };

  useReveal();

  return (
    <>
      <Arrow />

      <main className='flex flex-col gap-[64px] px-4 md:px-[32px] lg:px-[64px]'>
        {/* Header */}
        <section id="hero" className='h-dvh flex flex-col justify-start pt-[25vh] gap-[24px]'>
          <Name />
          <p className='text-5xl font-serif mt-4 text-deep-blue reveal reveal-up'>software engineer // computer science & economics student</p>

          <div className='flex gap-6 mt-8 reveal reveal-up'>
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/colinlevine" className='hover:scale-[1.1] transition-all duration-200'>
              <img src="/linkedin.svg" alt="LinkedIn" />
            </a>

            {/* GitHub */}
            <a href="https://github.com/colinlevine" className='hover:scale-[1.1] transition-all duration-200'>
              <img src="/github.svg" alt="GitHub" />
            </a>

            {/* Email */}
            <a href="mailto:hi@colin.tools" className='hover:scale-[1.1] transition-all duration-200'>
              <img src="/mail.svg" alt="Email" />
            </a>
          </div>

        </section>

        {/* Experience Section */}
        <section id="experience" className={`flex flex-col transition-[gap] duration-500 ease-in-out ${experienceCondensed ? 'gap-[16px]' : 'gap-[64px]'}`}>
          <SectionHeader
            title="work experience"
            condensed={experienceCondensed}
            skipReveal={experienceRevealSkipped}
            onToggle={toggleExperience}
          />

          <Card
            title="Afterword - Founder"
            subheadings={['Jan 2026 – Aug 2026 | Dallas, TX', 'TypeScript, React Native (Expo), Open-source Embedding Models, Stripe, Azure, Supabase']}
            link="https://afterword.app"
            condensed={experienceCondensed}
            skipReveal={experienceRevealSkipped}
          >
            <li>Reached <span className='font-semibold'>100+ users in less than 2 months</span> and <span className='font-semibold'>paid out $100 to creators</span> on the platform.</li>
            <li>Launched a social media app for creative writing (poems, essays, book excerpts, etc.) in June 2026 with a platform-wide subscription (instead of per publication) and a customizable full-screen vertical feed.</li>
            <li><span className='font-semibold'>Shipped iOS app</span> and 3-server architecture: main API, embeddings, and web server for browser version.</li>
            <li>Users describe in natural language what they want to see more or less of in the feed.</li>
            <li>From a user: “It was such a small moment that made me feel incredibly seen and encouraged as a writer.”</li>
          </Card>

          <Card
            title="Microsoft AI - Software Engineer Intern"
            subheadings={['Edge Fundamentals Performance | May 2025 – Aug 2025 | Redmond, WA']}
            condensed={experienceCondensed}
            skipReveal={experienceRevealSkipped}
          >
            <li>Enhanced the AI tool used to <span className='font-semibold'>triage every browser performance bug</span>, using vector databases and <span className='font-semibold'>GPT-4o</span> to determine which Git commits were most likely to have introduced a regression.</li>
            <li>Expanded the tool (originally designed for Edge) into a <span className='font-semibold'>flexible, multi-purpose commit analysis system</span> that can be used across any internal repo.</li>
            <li><span className='font-semibold'>Redesigned UI in Figma</span> for greater usability and implemented frontend using <span className='font-semibold'>React and TypeScript</span>, while improving backend logic in <span className='font-semibold'>Python</span>.</li>
            <li>My implementation was the blueprint for integrating this tool into <span className='font-semibold'>Microsoft’s MCP server ecosystem</span>.</li>
          </Card>

          <Card
            title={<>Microsoft AI - Explore Intern <span className='font-normal'>(SWE & PM)</span></>}
            subheadings={['Edge Consumer Engagement Verticals | May 2024 – Aug 2024 | Redmond, WA']}
            condensed={experienceCondensed}
            skipReveal={experienceRevealSkipped}
          >
            <li>Optimized the delivery mechanism of a crucial asset used by both the <span className='font-semibold'>Edge sidebar and Windows Copilot</span>, impacting <span className='font-semibold'>250M+ users</span> globally.</li>
            <li>Achieved an <span className='font-semibold'>83% reduction in CDN asset delivery costs</span> for the entire browser and <span className='font-semibold'>improved browser launch times by 3-4 seconds on P90 and P95 devices</span>.</li>
            <li>Involved in every phase of the project, from product specs to engineering implementation, utilizing <span className='font-semibold'>C++ and Python</span>.</li>
            <li>Was an early contributor to an unreleased browser feature, focusing on <span className='font-semibold'>TypeScript</span> for UI and C++, collaborating with designers, PMs, and SWEs to deliver on the product.</li>
          </Card>

          <Card
            title={<>Flashback - Founder <span className='font-normal'>(part-time)</span></>}
            subheadings={['Apr 2024 – Jul 2025 | Texas & Washington', 'Next.js, Azure, Vercel, Supabase (PostgreSQL), Anthropic, Stripe, Notion']}
            link="https://flashbackstudy.com"
            condensed={experienceCondensed}
            skipReveal={experienceRevealSkipped}
          >
            <li>Bootstrapped consumer education app to <span className='font-semibold'>3,000+ users</span> who generated <span className='font-semibold'>30,000+ flashcards</span>.</li>
            <li>Flashback is an <span className='font-semibold'>AI study partner that turns any course material into memory-boosting study sessions</span>, converting Notion pages, text inputs, PDFs, and YouTube videos into flashcards, multiple-choice quizzes, and AI-evaluated free response questions.</li>
            <li>Launched in January 2025 and was used internationally by college students, medical doctors, and homeschool parents.</li>
          </Card>
        </section>

        {/* Projects Section */}
        <section id="projects" className={`flex flex-col mt-[64px] transition-[gap] duration-500 ease-in-out ${projectsCondensed ? 'gap-[16px]' : 'gap-[64px]'}`}>
          <SectionHeader
            title="recent projects"
            condensed={projectsCondensed}
            skipReveal={projectsRevealSkipped}
            onToggle={toggleProjects}
          />

          <Card
            title="skia-rust"
            subheadings={['Nov 2026 – Dec 2026', 'Rust, Gemini 4 Neon agents']}
            link="https://github.com/colinlevine/skia-rust"
            linkText="GitHub"
            condensed={projectsCondensed}
            skipReveal={projectsRevealSkipped}
          >
            <li><span className='font-semibold'>Orchestrated 150+ Gemini 4 Neon agents</span> in Antigravity to port Skia, the <span className='font-semibold'>515k-line 2D graphics library</span> behind Chromium and the Android UI, from <span className='font-semibold'>C++ to Rust</span>, using dependency graphs for disjoint file access among agents.</li>
            <li>Outputs are 100% bit-exact to C++ across 20,283 rendering tasks.</li>
            <li>It compiles <span className='font-semibold'>2.36x faster</span> and cuts render time by up to 30%.</li>
          </Card>

          <Card
            title="rl-drones"
            subheadings={['Jan 2026', 'Python, PyTorch']}
            link="https://github.com/colinlevine/rl-drones"
            linkText="GitHub"
            condensed={projectsCondensed}
            skipReveal={projectsRevealSkipped}
            media={
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <img
                  src="/circle.gif"
                  alt="Autonomous RL drone racing through the Circle Track in 3D simulation and chase-cam FPV"
                  loading="lazy"
                  className='w-full h-auto rounded-lg border border-deep-blue/15'
                />
                <img
                  src="/split_s.gif"
                  alt="Autonomous RL drone racing through the Split-S Track in 3D simulation and chase-cam FPV"
                  loading="lazy"
                  className='w-full h-auto rounded-lg border border-deep-blue/15'
                />
              </div>
            }
          >
            <li>Constructed a <span className='font-semibold'>GPU-batched quadrotor physics simulator</span> for RL training of autonomous racing drones.</li>
            <li>Trained a <span className='font-semibold'>ConvNeXt + EPro-PnP</span> perception model that estimates gate pose and velocity from camera.</li>
            <li>Trained a <a href="https://arxiv.org/abs/2512.24880" target="_blank" rel="noopener noreferrer" className='font-semibold underline hover:text-bright-blue transition-colors duration-200'>Manifold-Constrained Hyper-Connections</a> policy with <span className='font-semibold'>PPO</span> that is adaptable to any drone/perception model via a 150D state interface.</li>
          </Card>

          <Card
            title="Savira - AI Security"
            subheadings={['Sep 2025 – Jan 2026', 'Open-source LLMs, custom classifier, Python, Hugging Face, PyTorch']}
            link="https://github.com/colinlevine/savira-ml"
            linkText="GitHub"
            condensed={projectsCondensed}
            skipReveal={projectsRevealSkipped}
          >
            <li>Utilized traditional deep learning principles around image classification to create text classification models capable of detecting prompt injection attacks with 90%+ accuracy on leading benchmarks.</li>
            <li>Used Qwen3-4B base model as the backbone and attached a classification head, training with <span className='font-semibold'>Low-Rank Adaptation (LoRA)</span> on an <span className='font-semibold'>NVIDIA A100 GPU</span>.</li>
          </Card>

          <div className={`transition-[margin] duration-500 ease-in-out ${projectsCondensed ? 'mt-0' : '-mt-[40px]'}`}>
            <div className={`flex justify-start ${projectsRevealSkipped ? '' : 'reveal reveal-left'}`}>
              <a
                href="https://github.com/colinlevine"
                className='inline-flex items-center gap-2.5 font-sans text-xl sm:text-2xl text-deep-blue/45 hover:text-bright-blue transition-colors duration-200'
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 93 112"
                  fill="none"
                  aria-hidden="true"
                  className='h-4 sm:h-5 w-auto translate-y-[0.1em]'
                >
                  <path
                    d="M33.2132 13.2544L33.2132 61.262L22.6775 50.7512C17.4893 45.5754 9.066 45.5754 3.89112 50.7512C-1.29704 55.9271 -1.29704 64.3172 3.89112 69.493L46.4992 112L89.1072 69.493C91.7046 66.9084 93 63.5153 93 60.1221C93 56.729 91.7046 53.3425 89.1072 50.7512C83.9191 45.5754 75.4958 45.5754 70.3209 50.7512L59.7851 61.262L59.7851 13.2544C59.7851 5.93798 53.833 0 46.4992 0C39.1587 0 33.2132 5.93798 33.2132 13.2544Z"
                    fill="currentColor"
                  />
                </svg>
                <span>more projects</span>
              </a>
            </div>
          </div>

        </section>

        {/* Footer: the padding lines the middle of the two-line text block up with the middle of the scroll arrow when you reach the bottom */}
        <footer className='sm:mt-[96px] pb-[29px] sm:pb-[44px] overflow-clip'>
          <div className={projectsRevealSkipped ? '' : 'reveal reveal-up'}>
            <p className='font-sans text-2xl text-deep-blue'>last updated December 28, 2026</p>
            <p className='font-sans text-sm font-light text-deep-blue/60 mt-1'>This site uses Google analytics.</p>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
