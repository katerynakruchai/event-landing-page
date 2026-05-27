const scheduleItems = [
  { time: '09:00 – 09:30', title: 'Registration & Morning Coffee', type: 'break' },
  { time: '09:30 – 10:15', title: 'Keynote: Engineering at Scale — What Changed in 2025', type: 'talk' },
  { time: '10:30 – 11:15', title: 'Distributed Systems Deep Dive: Lessons from Production', type: 'talk' },
  { time: '11:30 – 12:30', title: 'Workshop: AI-Augmented Development — Hands-On', type: 'workshop' },
  { time: '12:30 – 13:30', title: 'Lunch Break & Networking', type: 'break' },
  { time: '13:30 – 14:15', title: 'Platform Engineering: Build vs Buy in 2026', type: 'talk' },
  { time: '14:30 – 15:15', title: 'Panel: Growing High-Performing Remote Teams', type: 'panel' },
  { time: '15:30 – 16:00', title: 'Closing Remarks & Q&A', type: 'break' },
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
