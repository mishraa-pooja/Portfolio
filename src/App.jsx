import { useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'
import HeroScene from './scenes/HeroScene'
import AboutScene from './scenes/AboutScene'
import SkillsScene from './scenes/SkillsScene'
import ExperienceScene from './scenes/ExperienceScene'
import ProjectsScene from './scenes/ProjectsScene'
import ContactScene from './scenes/ContactScene'
import AudioControls from './components/AudioControls'
import ParticleSystem from './components/ParticleSystem'
import useAudioManager from './hooks/useAudioManager'

function App() {
  const [currentSection, setCurrentSection] = useState('hero')
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const { toggleAudio, isPlaying } = useAudioManager()

  useEffect(() => {
    // Simulate loading
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + 10
      })
    }, 200)

    return () => clearInterval(interval)
  }, [])

  const handleSectionChange = (section) => {
    setCurrentSection(section)
  }

  return (
    <>
      {isLoading && <LoadingScreen progress={loadingProgress} />}
      
      <div className="fixed inset-0 z-0">
        <Canvas
          shadows
          camera={{ position: [0, 0, 5], fov: 75 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            {currentSection === 'hero' && <HeroScene />}
            {currentSection === 'about' && <AboutScene />}
            {currentSection === 'skills' && <SkillsScene />}
            {currentSection === 'experience' && <ExperienceScene />}
            {currentSection === 'projects' && <ProjectsScene />}
            {currentSection === 'contact' && <ContactScene />}
          </Suspense>
        </Canvas>
      </div>

      <ParticleSystem type="embers" />
      <ParticleSystem type="snow" />
      
      <Navigation 
        currentSection={currentSection} 
        onSectionChange={handleSectionChange} 
      />
      
      <AudioControls 
        isPlaying={isPlaying} 
        onToggle={toggleAudio} 
      />

      <main className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
          {currentSection === 'hero' && <HeroContent onExplore={() => handleSectionChange('about')} />}
          {currentSection === 'about' && <AboutContent />}
          {currentSection === 'skills' && <SkillsContent />}
          {currentSection === 'experience' && <ExperienceContent />}
          {currentSection === 'projects' && <ProjectsContent />}
          {currentSection === 'contact' && <ContactContent />}
        </div>
      </main>
    </>
  )
}

// Hero Content Component
const HeroContent = ({ onExplore }) => (
  <section className="section-container">
    <div className="text-center space-y-8 fade-in">
      <h1 className="text-7xl md:text-9xl font-cinzel font-black text-got-gold text-glow animate-glow">
        POOJA MISHRA
      </h1>
      <p className="text-2xl md:text-4xl font-im-fell text-got-gold opacity-80">
        Software Engineer & DevOps Warrior
      </p>
      <div className="text-xl md:text-2xl max-w-3xl mx-auto px-4 italic font-crimson">
        "In the game of code, you either deploy or you debug. There is no middle ground."
      </div>
      <div className="flex gap-6 justify-center pt-8">
        <button onClick={onExplore} className="btn-royal">
          Enter the Realm
        </button>
        <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })} 
                className="btn-royal bg-transparent text-got-gold hover:bg-got-gold hover:text-got-black">
          Send a Raven
        </button>
      </div>
      <div className="scroll-indicator">
        <span className="text-got-gold text-sm uppercase tracking-wider">Scroll to Explore</span>
        <svg className="w-6 h-6 text-got-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  </section>
)

// About Content Component
const AboutContent = () => (
  <section className="section-container">
    <div className="glass-panel max-w-6xl mx-4 fade-in parchment">
      <h2 className="text-5xl font-cinzel text-got-gold mb-8 text-center">The Maester's Chronicle</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="text-8xl text-got-gold opacity-30 font-cinzel leading-none">I</div>
          <p className="text-lg font-crimson leading-relaxed">
            In the vast realm of technology, I stand as a skilled <strong className="text-got-gold">Software Engineer</strong> and 
            <strong className="text-got-gold"> DevOps practitioner</strong>, wielding the ancient arts of code and the modern weapons 
            of cloud infrastructure.
          </p>
          <p className="text-lg font-crimson leading-relaxed">
            Since Q2FY26, my focus has been GPUaaS, FMS, MCMP, and LLMaaS platform workflows — building 
            client-demanded capabilities, reducing manual operations, and ensuring changes move safely from 
            development to production. I have grown from contributing individual components to owning broader 
            flows with <strong className="text-got-gold">business impact</strong>.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-cinzel text-got-gold mb-4">The Maester's Chain</h3>
          <div className="grid grid-cols-2 gap-4">
            {['Kubernetes', 'Knative', 'Kafka', 'Python', 'Docker', 'AWS', 'React', 'CI/CD'].map((skill, i) => (
              <div key={skill} className="stagger-item glass-panel text-center p-4 hover:scale-105 transition-transform">
                <span className="text-got-gold font-cinzel">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)

// Skills Content Component
const SkillsContent = () => {
  const skills = {
    frontend: [
      { name: 'JavaScript', level: 95, icon: '🗡️' },
      { name: 'React', level: 90, icon: '🛡️' },
      { name: 'Vue.js', level: 85, icon: '🏹' },
      { name: 'TypeScript', level: 88, icon: '⚔️' }
    ],
    backend: [
      { name: 'Python', level: 92, icon: '🐍' },
      { name: 'Node.js', level: 87, icon: '⚡' },
      { name: 'Java', level: 80, icon: '☕' },
      { name: 'Go', level: 75, icon: '🐹' }
    ],
    devops: [
      { name: 'Kubernetes', level: 90, icon: '⚙️' },
      { name: 'Knative', level: 85, icon: '🏰' },
      { name: 'Kafka', level: 88, icon: '📜' },
      { name: 'Docker', level: 93, icon: '🐳' }
    ]
  }

  return (
    <section className="section-container">
      <div className="max-w-7xl mx-4 fade-in">
        <h2 className="text-5xl font-cinzel text-got-gold mb-12 text-center">Arsenal of Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="glass-panel space-y-6">
              <h3 className="text-2xl font-cinzel text-got-gold capitalize text-center mb-6">
                {category === 'frontend' && '⚔️ Frontend Weapons'}
                {category === 'backend' && '🐉 Backend Dragons'}
                {category === 'devops' && '☁️ Cloud Kingdoms'}
              </h3>
              {items.map((skill, i) => (
                <div key={skill.name} className="stagger-item space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-2 text-lg">
                      <span className="text-2xl">{skill.icon}</span>
                      <span className="font-cinzel">{skill.name}</span>
                    </span>
                    <span className="text-got-gold font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-got-gold to-got-bronze transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Content Component
const ExperienceContent = () => {
  const experiences = [
    {
      title: 'Platform Engineer — GPUaaS, FMS & MCMP',
      company: 'The Cloud Citadel',
      period: 'Q2FY26 — Present',
      description: 'Owning end-to-end platform flows across GPUaaS, FMS, MCMP, and CPP — from client-demanded features through stage and production promotion.',
      achievements: [
        'End-to-end S3 data connection for GPUaaS workloads',
        'Led FMS promotion from dev → stage → production',
        'SIP/CPP consumer CRUD onboarding with MCMP visibility',
        'Knative validation guardrails against duplicate client IDs',
        'Kafka-driven AIS-FMS consumer sync to cluster',
        'InfraDash alerts to Webex on CPP consumer failures'
      ]
    },
    {
      title: 'Software & DevOps Engineer',
      company: 'House Mishra',
      period: 'Ongoing',
      description: 'Full-stack development, cloud orchestration, and automation across Kubernetes, event-driven systems, and platform observability.',
      achievements: [
        'Kubernetes services & Knative automation',
        'Kafka-based event pipelines',
        'CI/CD and release readiness ownership',
        'Cross-team validation across platform boundaries'
      ]
    }
  ]

  return (
    <section className="section-container">
      <div className="max-w-5xl mx-4 fade-in">
        <h2 className="text-5xl font-cinzel text-got-gold mb-12 text-center">Battle Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="stagger-item glass-panel hover:scale-102 transition-transform">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/4">
                  <div className="text-got-gold font-cinzel text-lg">{exp.period}</div>
                </div>
                <div className="md:w-3/4 space-y-4">
                  <h3 className="text-2xl font-cinzel text-got-gold">{exp.title}</h3>
                  <p className="text-got-bronze font-bold">{exp.company}</p>
                  <p className="font-crimson text-lg">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.achievements.map((achievement, j) => (
                      <span key={j} className="px-3 py-1 bg-got-gold bg-opacity-20 border border-got-gold rounded-full text-sm">
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Content Component
const ProjectsContent = () => {
  const projects = [
    {
      title: 'GPUaaS S3 Data Gateway',
      sigil: '🐲',
      description: 'End-to-end S3 data connection for GPUaaS — a client-demanded capability linking object storage to GPU workloads from configuration through backend validation.',
      tech: ['GPUaaS', 'S3', 'Kubernetes', 'Platform APIs'],
      github: 'https://github.com/mishraa-pooja',
      demo: '#'
    },
    {
      title: 'FMS Promotion Pipeline',
      sigil: '🏰',
      description: 'Led FMS changes from development through stage to production in MCMP — coordination, validation, and safe promotion without breaking dependent workflows.',
      tech: ['FMS', 'MCMP', 'Release Engineering', 'CI/CD'],
      github: 'https://github.com/mishraa-pooja',
      demo: '#'
    },
    {
      title: 'Consumer Onboarding Realm',
      sigil: '⚔️',
      description: 'SIP/CPP consumer CRUD, Knative duplicate-ID validation, and Kafka-driven AIS-FMS sync — event-driven automation keeping platform and cluster state aligned.',
      tech: ['Knative', 'Kafka', 'CPP', 'MCMP'],
      github: 'https://github.com/mishraa-pooja',
      demo: '#'
    },
    {
      title: 'InfraDash Watchtower',
      sigil: '📊',
      description: 'Operational alerting when CPP consumer creation fails — Webex notifications via InfraDash for faster detection and fewer silent failures.',
      tech: ['InfraDash', 'Observability', 'Webex', 'Alerting'],
      github: 'https://github.com/mishraa-pooja',
      demo: '#'
    }
  ]

  return (
    <section className="section-container">
      <div className="max-w-7xl mx-4 fade-in">
        <h2 className="text-5xl font-cinzel text-got-gold mb-12 text-center">Conquered Realms</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="stagger-item glass-panel hover:scale-105 transition-all rune-card">
              <div className="text-6xl text-center mb-4">{project.sigil}</div>
              <h3 className="text-2xl font-cinzel text-got-gold text-center mb-4">{project.title}</h3>
              <p className="font-crimson mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, j) => (
                  <span key={j} className="px-3 py-1 bg-got-gold bg-opacity-10 border border-got-gold rounded text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.demo} className="btn-royal flex-1 text-center text-sm py-2">
                  View Kingdom
                </a>
                <a href={project.github} className="btn-royal bg-transparent text-got-gold hover:bg-got-gold hover:text-got-black flex-1 text-center text-sm py-2">
                  Battle Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Content Component
const ContactContent = () => (
  <section className="section-container">
    <div className="glass-panel max-w-4xl mx-4 fade-in">
      <h2 className="text-5xl font-cinzel text-got-gold mb-8 text-center">Send a Raven</h2>
      <p className="text-center text-lg mb-8 font-crimson">
        The realm awaits your message. Send word via raven, and I shall respond with the speed of Arya's blade.
      </p>
      <form className="space-y-6">
        <div>
          <label className="block text-got-gold font-cinzel mb-2">Your Name</label>
          <input type="text" className="w-full px-4 py-3 bg-black bg-opacity-50 border border-got-gold rounded focus:outline-none focus:ring-2 focus:ring-got-gold" placeholder="Lord/Lady..." />
        </div>
        <div>
          <label className="block text-got-gold font-cinzel mb-2">Raven's Return Address</label>
          <input type="email" className="w-full px-4 py-3 bg-black bg-opacity-50 border border-got-gold rounded focus:outline-none focus:ring-2 focus:ring-got-gold" placeholder="lord@winterfell.north" />
        </div>
        <div>
          <label className="block text-got-gold font-cinzel mb-2">Purpose of Audience</label>
          <select className="w-full px-4 py-3 bg-black bg-opacity-50 border border-got-gold rounded focus:outline-none focus:ring-2 focus:ring-got-gold">
            <option>Form an Alliance (Job Opportunity)</option>
            <option>Discuss a Quest (Project Collaboration)</option>
            <option>Seek Council (Consultation)</option>
            <option>General Discourse</option>
          </select>
        </div>
        <div>
          <label className="block text-got-gold font-cinzel mb-2">Your Message</label>
          <textarea rows="5" className="w-full px-4 py-3 bg-black bg-opacity-50 border border-got-gold rounded focus:outline-none focus:ring-2 focus:ring-got-gold" placeholder="Write your message here..."></textarea>
        </div>
        <button type="submit" className="btn-royal w-full">
          🐦‍⬛ Send Raven
        </button>
      </form>
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {[
          { icon: '📧', title: 'Electronic Raven', value: 'pooja@houseofcode.dev', href: 'mailto:pooja@houseofcode.dev' },
          { icon: '💼', title: 'Professional Court', value: 'linkedin.com/in/poojamishra', href: 'https://linkedin.com/in/poojamishra' },
          { icon: '⚔️', title: 'Code Repository', value: 'github.com/mishraa-pooja', href: 'https://github.com/mishraa-pooja' }
        ].map((method, i) => (
          <a key={i} href={method.href} target="_blank" rel="noopener noreferrer" className="text-center space-y-2 hover:opacity-90 transition-opacity">
            <div className="text-4xl">{method.icon}</div>
            <div className="font-cinzel text-got-gold">{method.title}</div>
            <div className="text-sm opacity-80">{method.value}</div>
          </a>
        ))}
      </div>
    </div>
  </section>
)

export default App
