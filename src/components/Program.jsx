const scheduleItems = [
  {
    time: '09:00 – 09:30',
    title: 'Registration, Networking & Morning Coffee',
    type: 'break',
  },
  {
    time: '09:30 – 10:15',
    title: 'Keynote: The Future of AI in Enterprise — From Hype to Production',
    type: 'talk',
  },
  {
    time: '10:30 – 11:15',
    title: 'Deep Dive: Scaling Generative AI Solutions Across GPO Teams',
    type: 'talk',
  },
  {
    time: '11:30 – 12:30',
    title: 'Panel: AI Compliance, Data Governance & the EU AI Act',
    type: 'panel',
  },
  {
    time: '12:30 – 13:30',
    title: 'Lunch Break & Sponsor Demos',
    type: 'break',
  },
  {
    time: '13:30 – 14:30',
    title: 'Workshop: Building a RAG Pipeline — Hands-On with Azure OpenAI',
    type: 'workshop',
  },
  {
    time: '14:45 – 15:30',
    title: 'Measuring AI ROI: KPIs, Cost Models & Business Value Frameworks',
    type: 'talk',
  },
  {
    time: '15:45 – 16:15',
    title: 'Closing Keynote: Responsible AI — Principles in Practice',
    type: 'talk',
  },
  {
    time: '16:15 – 17:00',
    title: 'Networking Reception',
    type: 'break',
  },
]

const typeLabel = {
  talk: 'Talk',
  workshop: 'Workshop',
  panel: 'Panel',
  break: 'Break',
}

function Program() {
  return (
    <section className="program section--white" id="program">
      <div className="container">
        <h2 className="section__title">Program</h2>
        <div className="timeline">
          {scheduleItems.map((item, index) => (
            <div key={index} className={`timeline__item timeline__item--${item.type}`}>
              <div className="timeline__time">{item.time}</div>
              <div className="timeline__dot" />
              <div className="timeline__body">
                <span className={`timeline__tag timeline__tag--${item.type}`}>
                  {typeLabel[item.type]}
                </span>
                <p className="timeline__title">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Program
