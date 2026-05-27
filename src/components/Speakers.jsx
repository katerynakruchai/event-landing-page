import { useState } from 'react'
import SpeakerModal from './SpeakerModal'

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

const speakers = [
  {
    initials: 'AK',
    name: 'Anna Kovalenko',
    title: 'Principal AI Architect',
    company: 'EPAM Systems',
    bio: 'Anna leads enterprise AI adoption programs across EPAM, specializing in LLM deployment strategies and compliance-first architecture.',
    fullBio:
      'Anna Kovalenko is a Principal AI Architect at EPAM Systems with over 12 years of experience designing large-scale distributed systems and, for the past four years, enterprise-grade Generative AI platforms. She has led AI adoption programs for Fortune 500 clients in financial services, healthcare, and insurance — always with a focus on data privacy, regulatory compliance, and measurable business outcomes. Anna is the author of EPAM\'s internal "AI Readiness Framework" and a frequent speaker at European tech conferences. Outside work, she mentors early-career women engineers through the EPAM Talent Program.',
    linkedin: '#',
    twitter: '#',
    talks: [
      { time: '09:30', title: 'Keynote: The Future of AI in Enterprise — From Hype to Production' },
      { time: '13:30', title: 'Workshop: Building a RAG Pipeline — Hands-On with Azure OpenAI' },
    ],
  },
  {
    initials: 'MS',
    name: 'Michael Stern',
    title: 'VP of Engineering',
    company: 'CloudOps Inc.',
    bio: 'Michael has scaled engineering organizations from 5 to 500 and is a recognized expert in platform engineering and AI infrastructure strategy.',
    fullBio:
      'Michael Stern is VP of Engineering at CloudOps Inc., where he oversees a 400-person engineering organization building cloud-native infrastructure products used by over 2,000 enterprises worldwide. Before CloudOps, he spent eight years at Amazon Web Services as a Principal Solutions Architect. Michael is best known for his work on FinOps for AI workloads — helping teams cut LLM inference costs by 40–60% through smart caching, model routing, and quantization strategies. He writes a widely-read newsletter on engineering leadership and AI infrastructure with over 35,000 subscribers.',
    linkedin: '#',
    twitter: '#',
    talks: [
      { time: '14:45', title: 'Measuring AI ROI: KPIs, Cost Models & Business Value Frameworks' },
    ],
  },
  {
    initials: 'OB',
    name: 'Olena Bondarenko',
    title: 'AI/ML Tech Lead',
    company: 'EPAM Systems',
    bio: 'Olena leads a research team integrating Generative AI into enterprise developer tooling and holds a PhD in Computer Science from KPI Kyiv.',
    fullBio:
      'Olena Bondarenko is an AI/ML Tech Lead at EPAM Systems and holds a PhD in Computer Science from the National Technical University of Ukraine (KPI). Her research focuses on retrieval-augmented generation, fine-tuning strategies for domain-specific models, and AI-assisted software development. Over the past two years Olena\'s team has shipped AI-powered code review, documentation generation, and incident triage tools that are now used daily by over 8,000 EPAM engineers. She is a core contributor to two open-source LLM evaluation frameworks and regularly publishes on arXiv.',
    linkedin: '#',
    twitter: '#',
    talks: [
      { time: '10:30', title: 'Deep Dive: Scaling Generative AI Solutions Across GPO Teams' },
      { time: '15:45', title: 'Closing Keynote: Responsible AI — Principles in Practice' },
    ],
  },
  {
    initials: 'RP',
    name: 'Rafael Pereira',
    title: 'Head of Data Governance',
    company: 'FinEdge Group',
    bio: 'Rafael specializes in AI compliance, GDPR strategy, and EU AI Act readiness for regulated financial services organizations.',
    fullBio:
      'Rafael Pereira is Head of Data Governance at FinEdge Group, a pan-European financial services firm. With a background in data law and software engineering, Rafael sits at the intersection of legal compliance and technical implementation — a rare combination that has made him one of the most sought-after voices on the EU AI Act and GDPR implications for LLM deployments. He has advised the European Banking Authority on AI risk classification and authored FinEdge\'s publicly available "AI Compliance Playbook," downloaded over 20,000 times. Rafael is passionate about making compliance accessible and pragmatic for engineering teams rather than purely a legal concern.',
    linkedin: '#',
    twitter: '#',
    talks: [
      { time: '11:30', title: 'Panel: AI Compliance, Data Governance & the EU AI Act' },
    ],
  },
]

function Speakers() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="speakers section--gray" id="speakers">
      <div className="container">
        <h2 className="section__title">Speakers</h2>
        <p className="speakers__hint">Click on a speaker card to see their full bio and sessions.</p>
        <div className="speakers__grid">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="speaker-card"
              onClick={() => setSelected(speaker)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(speaker)}
              aria-label={`View ${speaker.name}'s profile`}
            >
              <div className="speaker-card__avatar">{speaker.initials}</div>
              <h3 className="speaker-card__name">{speaker.name}</h3>
              <p className="speaker-card__title">{speaker.title}</p>
              <p className="speaker-card__company">{speaker.company}</p>
              <div className="speaker-card__social">
                <span className="speaker-card__social-icon" aria-label="LinkedIn">
                  <LinkedInIcon />
                </span>
                <span className="speaker-card__social-icon" aria-label="Twitter/X">
                  <XIcon />
                </span>
              </div>
              <p className="speaker-card__bio">{speaker.bio}</p>
              <span className="speaker-card__cta">View profile →</span>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <SpeakerModal speaker={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}

export default Speakers
