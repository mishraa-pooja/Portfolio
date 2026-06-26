import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'
import AmbientScene from './scenes/AmbientScene'
import AudioControls from './components/AudioControls'
import ParticleSystem from './components/ParticleSystem'
import useAudioManager from './hooks/useAudioManager'

function App() {
  const [currentSection, setCurrentSection] = useState('hero')
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const { toggleAudio, isPlaying } = useAudioManager()

  useEffect(() => {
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

  return (
    <>
      {isLoading && <LoadingScreen progress={loadingProgress} />}

      <div className="fixed inset-0 z-0 bg-got-black">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 1.5]}
        >
          <AmbientScene />
        </Canvas>
        <div className="absolute inset-0 bg-gradient-to-b from-got-black/40 via-transparent to-got-black/80 pointer-events-none" />
      </div>

      <ParticleSystem type="embers" />

      <Navigation
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />

      <AudioControls isPlaying={isPlaying} onToggle={toggleAudio} />

      <main className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
          {currentSection === 'hero' && (
            <HeroContent
              onExplore={() => setCurrentSection('about')}
              onContact={() => setCurrentSection('contact')}
            />
          )}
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

const HeroContent = ({ onExplore, onContact }) => (
  <section className="section-container">
    <div className="text-center space-y-8 fade-in max-w-5xl px-4">
      <p className="text-sm md:text-base font-cinzel text-got-bronze uppercase tracking-[0.3em]">
        MLOps · Platform Engineering · LLMaaS
      </p>
      <h1 className="text-6xl md:text-8xl font-cinzel font-black text-got-gold text-glow">
        POOJA MISHRA
      </h1>
      <p className="text-2xl md:text-3xl font-im-fell text-got-gold opacity-90">
        MLOps & Platform Engineer
      </p>
      <p className="text-lg md:text-xl max-w-3xl mx-auto font-crimson text-white/80 leading-relaxed">
        Deploying large language models and embedding workloads to GPU clusters,
        building RAG pipelines, and owning end-to-end platform flows from
        development through production.
      </p>
      <div className="flex flex-wrap gap-4 justify-center pt-4">
        <button onClick={onExplore} className="btn-royal">
          Enter the Realm
        </button>
        <a
          href="/PoojaMishraJune2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-royal bg-transparent text-got-gold hover:bg-got-gold hover:text-got-black inline-block"
        >
          View Scroll (Resume)
        </a>
        <button
          onClick={onContact}
          className="btn-royal bg-transparent text-got-gold hover:bg-got-gold hover:text-got-black"
        >
          Send a Raven
        </button>
      </div>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        {['Llama 3.3', 'Granite Embeddings', 'KubeRay', 'Knative', 'Kafka', 'Argo Workflows'].map(tag => (
          <span key={tag} className="px-3 py-1 text-sm border border-got-gold/30 rounded-full text-got-gold/90 font-cinzel">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </section>
)

const AboutContent = () => (
  <section className="section-container">
    <div className="glass-panel max-w-6xl mx-4 fade-in parchment">
      <h2 className="text-4xl md:text-5xl font-cinzel text-got-gold mb-8 text-center">The Maester&apos;s Chronicle</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <p className="text-lg font-crimson leading-relaxed">
            I am a <strong className="text-got-gold">DevOps & MLOps engineer</strong> with 5+ years
            of experience shipping reliable platforms on Kubernetes, AWS, and GPU-backed clusters.
            At Cisco, I build and operate <strong className="text-got-gold">LLMaaS</strong> and{' '}
            <strong className="text-got-gold">GPUaaS</strong> workflows — from model serving with
            NVIDIA NIM and KubeRay to consumer onboarding, observability, and production promotion.
          </p>
          <p className="text-lg font-crimson leading-relaxed">
            Since Q2FY26, I have owned high-impact platform flows: S3 data connections for GPU
            workloads, FMS promotions across environments, Kafka-driven consumer sync, Knative
            validation guardrails, and InfraDash alerting — reducing manual operations and moving
            capabilities safely from dev to production.
          </p>
          <p className="text-lg font-crimson leading-relaxed">
            Recently I have been deploying <strong className="text-got-gold">Llama</strong> and{' '}
            <strong className="text-got-gold">Granite embedding</strong> models to GPU clusters,
            and built a <strong className="text-got-gold">finance RAG pipeline</strong> for document
            retrieval and question answering.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-cinzel text-got-gold mb-4">Core Domains</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              'MLOps / LLMaaS',
              'GPU Orchestration',
              'Kubernetes',
              'Knative',
              'Kafka',
              'Argo Workflows',
              'Kubeflow',
              'CI/CD & GitOps',
            ].map(skill => (
              <div key={skill} className="stagger-item glass-panel text-center p-3 hover:scale-105 transition-transform">
                <span className="text-got-gold font-cinzel text-sm">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)

const SkillsContent = () => {
  const skills = {
    mlops: [
      { name: 'LLM Serving (NIM / RayServe)', level: 92 },
      { name: 'KubeRay & GPU Scheduling', level: 90 },
      { name: 'RAG Pipelines', level: 88 },
      { name: 'Kubeflow & Argo Workflows', level: 85 },
    ],
    platform: [
      { name: 'Kubernetes', level: 93 },
      { name: 'Knative', level: 88 },
      { name: 'Kafka Event Pipelines', level: 88 },
      { name: 'Terraform / IaC', level: 85 },
    ],
    engineering: [
      { name: 'Python', level: 92 },
      { name: 'Go', level: 78 },
      { name: 'Docker & CI/CD', level: 93 },
      { name: 'Observability (Grafana/Prometheus)', level: 87 },
    ],
  }

  const labels = {
    mlops: 'MLOps & Model Serving',
    platform: 'Platform & Cloud',
    engineering: 'Engineering & Automation',
  }

  return (
    <section className="section-container">
      <div className="max-w-7xl mx-4 fade-in">
        <h2 className="text-4xl md:text-5xl font-cinzel text-got-gold mb-4 text-center">Arsenal of Skills</h2>
        <p className="text-center text-white/70 font-crimson mb-10 max-w-2xl mx-auto">
          Specialized in taking ML workloads from notebook to production — GPU allocation,
          model cache readiness, endpoint health, and platform automation.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="glass-panel space-y-5">
              <h3 className="text-xl font-cinzel text-got-gold text-center mb-4">
                {labels[category]}
              </h3>
              {items.map(skill => (
                <div key={skill.name} className="stagger-item space-y-2">
                  <div className="flex justify-between items-center gap-2">
                    <span className="font-cinzel text-sm md:text-base">{skill.name}</span>
                    <span className="text-got-gold font-bold text-sm">{skill.level}%</span>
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

const ExperienceContent = () => {
  const experiences = [
    {
      title: 'Software Engineer III — MLOps & Platform',
      company: 'Cisco Systems',
      period: 'Nov 2024 — Present',
      description:
        'Building GPU Kubernetes LLM serving workflows with NVIDIA NIM, KubeRay, and RayServe. Deploying Llama 3.3 70B, GPT-OSS 120B, Nemotron, and Granite embedding models to production GPU clusters.',
      achievements: [
        'Multi-GPU model serving: Ray worker placement, GPU allocation, cache readiness',
        'Argo Workflows for LLMaaS user onboarding across 30+ users',
        'KubeFlow S3 data connection for notebook & pipeline dataset access',
        'Go-based Knative service for APISIX consumer validation (−40% form errors)',
        'OAuth 2.0 via Dex with fine-grained RBAC on Kubernetes',
      ],
    },
    {
      title: 'Software Engineer II — DevOps & Automation',
      company: 'Cisco Systems',
      period: 'Nov 2022 — Oct 2024',
      description:
        'Automated infrastructure, CI/CD, and platform operations across AWS and Kubernetes environments.',
      achievements: [
        'NetApp Trident K8s deployment via GitHub Actions & IaC (−60% setup time)',
        'Containerised Java/Spring Boot services — 50% faster response times',
        'Terraform + AWS CI/CD pipelines — 40% faster deployments',
        'Ceph OS upgrades, Venafi SSL rotation via GitLab CI & Ansible Tower',
      ],
    },
    {
      title: 'Platform Engineering — GPUaaS, FMS & MCMP',
      company: 'Recent Focus (Q2FY26)',
      period: '2025 — Present',
      description:
        'Owning end-to-end platform flows: client-demanded GPUaaS features, FMS promotion, and consumer lifecycle automation.',
      achievements: [
        'End-to-end S3 data connection for GPUaaS workloads',
        'Led FMS promotion dev → stage → production in MCMP',
        'SIP/CPP consumer CRUD with MCMP usage visibility',
        'Kafka AIS-FMS consumer sync & InfraDash → Webex alerts',
      ],
    },
  ]

  return (
    <section className="section-container">
      <div className="max-w-5xl mx-4 fade-in">
        <h2 className="text-4xl md:text-5xl font-cinzel text-got-gold mb-12 text-center">Battle Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="stagger-item glass-panel hover:scale-[1.01] transition-transform">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/4 shrink-0">
                  <div className="text-got-gold font-cinzel text-sm md:text-base">{exp.period}</div>
                </div>
                <div className="md:w-3/4 space-y-4">
                  <h3 className="text-xl md:text-2xl font-cinzel text-got-gold">{exp.title}</h3>
                  <p className="text-got-bronze font-bold">{exp.company}</p>
                  <p className="font-crimson text-base md:text-lg leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.achievements.map((achievement, j) => (
                      <span key={j} className="px-3 py-1 bg-got-gold bg-opacity-20 border border-got-gold rounded-full text-xs md:text-sm">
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

const ProjectsContent = () => {
  const projects = [
    {
      title: 'Finance Document RAG Pipeline',
      sigil: '📜',
      description:
        'End-to-end retrieval-augmented generation pipeline for finance document Q&A — ingestion, chunking, embedding with Granite, vector retrieval, and LLM-powered answering.',
      tech: ['RAG', 'Granite Embeddings', 'Llama', 'Python', 'Vector DB'],
      highlight: true,
    },
    {
      title: 'GPU Cluster LLM Deployment',
      sigil: '🐲',
      description:
        'Production deployment of Llama 3.3 70B and large-model workloads on GPU Kubernetes clusters using NVIDIA NIM, KubeRay, RayService, and RayCluster.',
      tech: ['Llama 3.3', 'NVIDIA NIM', 'KubeRay', 'Kubernetes', 'GPU'],
      highlight: true,
    },
    {
      title: 'Granite Embedding Model Serving',
      sigil: '⚡',
      description:
        'Deploying IBM Granite embedding models to GPU clusters for semantic search and RAG retrieval — covering scheduling, health checks, and endpoint availability.',
      tech: ['Granite', 'Embeddings', 'GPU', 'MLOps', 'RayServe'],
      highlight: true,
    },
    {
      title: 'GPUaaS S3 Data Gateway',
      sigil: '🏰',
      description:
        'Client-demanded S3 data connection for GPUaaS — linking object storage to GPU workloads with K8s-native credential handling and namespace-level config.',
      tech: ['GPUaaS', 'S3', 'Kubeflow', 'Kubernetes'],
    },
    {
      title: 'LLMaaS Onboarding Workflows',
      sigil: '⚔️',
      description:
        'Argo Workflows for seamless LLMaaS user onboarding with dynamic resource provisioning through the Control Plane UI — 30+ users supported.',
      tech: ['Argo Workflows', 'LLMaaS', 'Control Plane', 'Automation'],
    },
    {
      title: 'Consumer Lifecycle Automation',
      sigil: '🛡️',
      description:
        'Knative duplicate-ID validation, SIP/CPP consumer CRUD, and Kafka-driven AIS-FMS sync keeping platform and cluster state aligned.',
      tech: ['Knative', 'Kafka', 'CPP', 'MCMP', 'Go'],
    },
  ]

  return (
    <section className="section-container py-16">
      <div className="max-w-7xl mx-4 fade-in">
        <h2 className="text-4xl md:text-5xl font-cinzel text-got-gold mb-4 text-center">Conquered Realms</h2>
        <p className="text-center text-white/70 font-crimson mb-10">
          Platform engineering and MLOps work — from RAG pipelines to GPU model serving at scale.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`stagger-item glass-panel hover:scale-[1.02] transition-all rune-card ${
                project.highlight ? 'border-got-gold/50' : ''
              }`}
            >
              <div className="text-4xl mb-3">{project.sigil}</div>
              <h3 className="text-xl font-cinzel text-got-gold mb-3">{project.title}</h3>
              <p className="font-crimson text-sm md:text-base mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(tech => (
                  <span key={tech} className="px-2 py-1 bg-got-gold bg-opacity-10 border border-got-gold/40 rounded text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href="https://github.com/mishraa-pooja"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-block"
          >
            View GitHub Repositories
          </a>
        </div>
      </div>
    </section>
  )
}

const ContactContent = () => (
  <section className="section-container">
    <div className="glass-panel max-w-4xl mx-4 fade-in">
      <h2 className="text-4xl md:text-5xl font-cinzel text-got-gold mb-6 text-center">Send a Raven</h2>
      <p className="text-center text-lg mb-8 font-crimson text-white/80">
        Open to MLOps, platform engineering, and LLM infrastructure roles.
        Reach out for collaborations or to discuss GPU/LLM platform work.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: '📧', title: 'Email', value: 'poojaaa.mishraa@gmail.com', href: 'mailto:poojaaa.mishraa@gmail.com' },
          { icon: '💼', title: 'LinkedIn', value: 'linkedin.com/in/poojamishra', href: 'https://linkedin.com/in/poojamishra' },
          { icon: '⚔️', title: 'GitHub', value: 'github.com/mishraa-pooja', href: 'https://github.com/mishraa-pooja' },
        ].map((method, i) => (
          <a
            key={i}
            href={method.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel text-center space-y-2 hover:scale-105 transition-transform p-6"
          >
            <div className="text-4xl">{method.icon}</div>
            <div className="font-cinzel text-got-gold">{method.title}</div>
            <div className="text-sm opacity-80 break-all">{method.value}</div>
          </a>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a
          href="/PoojaMishraJune2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-royal inline-block"
        >
          Download Resume (PDF)
        </a>
      </div>
    </div>
  </section>
)

export default App
