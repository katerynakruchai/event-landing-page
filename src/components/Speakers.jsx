const speakers = [
  {
    initials: 'AK',
    name: 'Anna Kovalenko',
    title: 'Principal Architect',
    company: 'EPAM Systems',
    bio: 'Anna specializes in large-scale distributed systems and has led architecture for 10+ enterprise clients across fintech and healthcare.',
  },
  {
    initials: 'MS',
    name: 'Michael Stern',
    title: 'VP of Engineering',
    company: 'CloudOps Inc.',
    bio: 'Michael has built and scaled engineering organizations from 5 to 500 people. He is a frequent speaker on platform engineering and DevOps culture.',
  },
  {
    initials: 'OB',
    name: 'Olena Bondarenko',
    title: 'AI/ML Tech Lead',
    company: 'EPAM Systems',
    bio: 'Olena leads a research team focused on integrating generative AI into developer tooling. She holds a PhD in Computer Science from KPI.',
  },
  {
    initials: 'RP',
    name: 'Rafael Pereira',
    title: 'Staff Software Engineer',
    company: 'DataStream',
    bio: 'Rafael is a contributor to several open-source streaming frameworks and specializes in real-time data pipelines at petabyte scale.',
  },
]

function Speakers() {
  return (
    <section className="speakers section--gray" id="speakers">
      <div className="container">
        <h2 className="section__title">Speakers</h2>
        <div className="speakers__grid">
          {speakers.map((speaker, index) => (
            <div key={index} className="speaker-card">
              <div className="speaker-card__avatar">{speaker.initials}</div>
              <h3 className="speaker-card__name">{speaker.name}</h3>
              <p className="speaker-card__title">{speaker.title}</p>
              <p className="speaker-card__company">{speaker.company}</p>
              <p className="speaker-card__bio">{speaker.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers
