const translations = {
  en: {
    nav: {
      about: 'About',
      program: 'Program',
      speakers: 'Speakers',
      gallery: 'Gallery',
      faq: 'FAQ',
      register: 'Register',
    },

    hero: {
      label: 'October 15, 2026 · EPAM Kyiv Office & Online',
      title: 'AI Adoption & Innovation Summit 2026',
      subtitle:
        'Where enterprise leaders, engineers, and AI practitioners come together to accelerate responsible AI adoption — from strategy to production.',
      cta: 'Register Now',
      countdownStarted: 'Event Started!',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },

    about: {
      title: 'About the Event',
      p1: 'The AI Adoption & Innovation Summit 2026 is a one-day conference dedicated to helping GPO teams and enterprise leaders scale Generative AI solutions from proof-of-concept to production — covering architecture patterns, model selection, cost optimization, and the organizational change management required to make AI adoption stick.',
      p2: 'A core theme this year is overcoming compliance and data governance challenges: our sessions address GDPR and EU AI Act implications, responsible AI frameworks, and practical approaches to maintaining data privacy while still unlocking the full potential of large language models in regulated industries such as healthcare, finance, and insurance.',
      p3: 'Whether you are an engineering lead driving the technical roadmap or a business stakeholder looking to quantify ROI, every session is designed to deliver clear, actionable insights that you can bring back to your team on Monday morning — driving measurable business value across GPO teams and beyond.',
      highlight: 'AI Adoption & Innovation Summit 2026',
      theme: '"Engineering at Scale"',
    },

    program: {
      title: 'Program',
      items: [
        { time: '09:00 – 09:30', title: 'Registration, Networking & Morning Coffee', type: 'break' },
        { time: '09:30 – 10:15', title: 'Keynote: The Future of AI in Enterprise — From Hype to Production', type: 'talk' },
        { time: '10:30 – 11:15', title: 'Deep Dive: Scaling Generative AI Solutions Across GPO Teams', type: 'talk' },
        { time: '11:30 – 12:30', title: 'Panel: AI Compliance, Data Governance & the EU AI Act', type: 'panel' },
        { time: '12:30 – 13:30', title: 'Lunch Break & Sponsor Demos', type: 'break' },
        { time: '13:30 – 14:30', title: 'Workshop: Building a RAG Pipeline — Hands-On with Azure OpenAI', type: 'workshop' },
        { time: '14:45 – 15:30', title: 'Measuring AI ROI: KPIs, Cost Models & Business Value Frameworks', type: 'talk' },
        { time: '15:45 – 16:15', title: 'Closing Keynote: Responsible AI — Principles in Practice', type: 'talk' },
        { time: '16:15 – 17:00', title: 'Networking Reception', type: 'break' },
      ],
      tags: { talk: 'Talk', workshop: 'Workshop', panel: 'Panel', break: 'Break' },
    },

    speakers: {
      title: 'Speakers',
      hint: 'Click on a speaker card to see their full bio and sessions.',
      about: 'About',
      sessions: 'Sessions at the Summit',
      list: [
        {
          initials: 'AK',
          name: 'Anna Kovalenko',
          title: 'Principal AI Architect',
          company: 'EPAM Systems',
          bio: 'Anna leads enterprise AI adoption programs across EPAM, specializing in LLM deployment strategies and compliance-first architecture.',
          fullBio:
            "Anna Kovalenko is a Principal AI Architect at EPAM Systems with over 12 years of experience designing large-scale distributed systems and, for the past four years, enterprise-grade Generative AI platforms. She has led AI adoption programs for Fortune 500 clients in financial services, healthcare, and insurance — always with a focus on data privacy, regulatory compliance, and measurable business outcomes. Anna is the author of EPAM's internal \"AI Readiness Framework\" and a frequent speaker at European tech conferences. Outside work, she mentors early-career women engineers through the EPAM Talent Program.",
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
            "Michael Stern is VP of Engineering at CloudOps Inc., where he oversees a 400-person engineering organization building cloud-native infrastructure products used by over 2,000 enterprises worldwide. Before CloudOps, he spent eight years at Amazon Web Services as a Principal Solutions Architect. Michael is best known for his work on FinOps for AI workloads — helping teams cut LLM inference costs by 40–60% through smart caching, model routing, and quantization strategies. He writes a widely-read newsletter on engineering leadership and AI infrastructure with over 35,000 subscribers.",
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
            "Olena Bondarenko is an AI/ML Tech Lead at EPAM Systems and holds a PhD in Computer Science from the National Technical University of Ukraine (KPI). Her research focuses on retrieval-augmented generation, fine-tuning strategies for domain-specific models, and AI-assisted software development. Over the past two years Olena's team has shipped AI-powered code review, documentation generation, and incident triage tools that are now used daily by over 8,000 EPAM engineers. She is a core contributor to two open-source LLM evaluation frameworks and regularly publishes on arXiv.",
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
            "Rafael Pereira is Head of Data Governance at FinEdge Group, a pan-European financial services firm. With a background in data law and software engineering, Rafael sits at the intersection of legal compliance and technical implementation — a rare combination that has made him one of the most sought-after voices on the EU AI Act and GDPR implications for LLM deployments. He has advised the European Banking Authority on AI risk classification and authored FinEdge's publicly available \"AI Compliance Playbook,\" downloaded over 20,000 times. Rafael is passionate about making compliance accessible and pragmatic for engineering teams rather than purely a legal concern.",
          linkedin: '#',
          twitter: '#',
          talks: [
            { time: '11:30', title: 'Panel: AI Compliance, Data Governance & the EU AI Act' },
          ],
        },
      ],
    },

    gallery: {
      title: 'Past Events',
      subtitle: 'Highlights from our previous summits. Click any photo to enlarge.',
      close: 'Close',
      photos: [
        { id: 1, seed: 'conference1', caption: 'Opening Keynote — Summit 2025' },
        { id: 2, seed: 'workshop2',   caption: 'Hands-On AI Workshop' },
        { id: 3, seed: 'audience3',   caption: 'Main Hall — Full Capacity' },
        { id: 4, seed: 'panel4',      caption: 'Expert Panel Discussion' },
        { id: 5, seed: 'networking5', caption: 'Networking & Coffee Breaks' },
        { id: 6, seed: 'awards6',     caption: 'Innovation Awards Ceremony' },
      ],
    },

    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Will sessions be recorded and shared after the event?',
          answer:
            'Yes — all keynotes, talks, and the panel discussion will be recorded and made available to every registered attendee within 10 business days after the event. Workshop recordings are also shared, though some hands-on sections may be edited for clarity.',
        },
        {
          question: 'Can I attend remotely if I cannot make it to Kyiv in person?',
          answer:
            'Absolutely. The summit runs in hybrid mode. Remote attendees receive a live-stream link and a dedicated Slack channel for Q&A. All sessions are streamed in real time with a 5-minute delay, and the recording is identical to the on-site cut.',
        },
        {
          question: 'Are there any technical prerequisites for the workshop?',
          answer:
            'For the RAG Pipeline workshop you will need a laptop with a modern browser and an active Azure account (free tier is sufficient). Step-by-step setup instructions will be emailed to registered attendees one week before the event. No prior Azure OpenAI experience is required.',
        },
        {
          question: 'Who should attend this summit?',
          answer:
            'The summit is aimed at software engineers, architects, AI/ML practitioners, product managers, and business leaders who are involved in planning or delivering AI initiatives inside their organizations. Sessions span both technical depth and strategic perspective, so there is value for attendees at all levels.',
        },
        {
          question: 'Is there a cost to attend, and how do I get a refund if I cannot make it?',
          answer:
            'Attendance is completely free for all registered participants. If your plans change, simply email summit@epam.com to cancel your spot so we can offer it to someone on the waitlist — no penalties or refund process needed.',
        },
      ],
    },

    registration: {
      title: 'Register for Free',
      subtitle: 'Secure your spot at AI Adoption & Innovation Summit 2026. It only takes a minute.',
      namePlaceholder: 'Jane Smith',
      emailPlaceholder: 'jane@example.com',
      companyPlaceholder: 'EPAM Systems',
      nameLabel: 'Full Name *',
      emailLabel: 'Email Address *',
      companyLabel: 'Company *',
      cta: 'Register Now',
      successTitle: "You're registered!",
      successMessage: (name, email) =>
        `Thank you, ${name}! We've received your registration for AI Adoption & Innovation Summit 2026. Check your inbox at ${email} for a confirmation email.`,
      errors: {
        nameRequired: 'Full name is required.',
        emailRequired: 'Email is required.',
        emailInvalid: 'Please enter a valid email address.',
        companyRequired: 'Company is required.',
      },
    },

    footer: '© 2026 AI Adoption & Innovation Summit. All rights reserved.',
  },

  // ─────────────────────────────────────────────
  // UKRAINIAN
  // ─────────────────────────────────────────────
  ua: {
    nav: {
      about: 'Про захід',
      program: 'Програма',
      speakers: 'Спікери',
      gallery: 'Галерея',
      faq: 'Питання',
      register: 'Реєстрація',
    },

    hero: {
      label: '15 жовтня 2026 · Офіс EPAM Київ та Онлайн',
      title: 'Саміт з AI-адопції та інновацій 2026',
      subtitle:
        'Місце, де корпоративні лідери, інженери та AI-практики об\'єднуються для прискорення відповідального впровадження ШІ — від стратегії до продакшну.',
      cta: 'Зареєструватись',
      countdownStarted: 'Захід розпочато!',
      days: 'Днів',
      hours: 'Годин',
      minutes: 'Хвилин',
      seconds: 'Секунд',
    },

    about: {
      title: 'Про захід',
      p1: 'Саміт з AI-адопції та інновацій 2026 — це одноденна конференція, присвячена допомозі GPO-командам та корпоративним лідерам у масштабуванні рішень на основі генеративного ШІ від концепції до продакшну: архітектурні патерни, вибір моделей, оптимізація витрат та управління змінами.',
      p2: 'Ключова тема цього року — подолання викликів відповідності та управління даними: сесії охоплюють вимоги GDPR та Закону ЄС про ШІ, фреймворки відповідального AI та практичні підходи до збереження конфіденційності даних у регульованих галузях — охороні здоров\'я, фінансах та страхуванні.',
      p3: 'Незалежно від того, чи є ви технічним керівником, що формує дорожню карту, чи бізнес-стейкхолдером, який шукає ROI — кожна сесія надасть чіткі, практичні висновки, з якими ви повернетесь до своєї команди вже наступного ранку.',
      highlight: 'Саміт з AI-адопції та інновацій 2026',
      theme: '"Інженерія у масштабі"',
    },

    program: {
      title: 'Програма',
      items: [
        { time: '09:00 – 09:30', title: 'Реєстрація, нетворкінг та ранкова кава', type: 'break' },
        { time: '09:30 – 10:15', title: 'Кейноут: Майбутнє ШІ в корпораціях — від хайпу до продакшну', type: 'talk' },
        { time: '10:30 – 11:15', title: 'Поглиблений огляд: масштабування генеративного AI в GPO-командах', type: 'talk' },
        { time: '11:30 – 12:30', title: 'Панель: AI-відповідність, управління даними та Закон ЄС про ШІ', type: 'panel' },
        { time: '12:30 – 13:30', title: 'Обідня перерва та демо від партнерів', type: 'break' },
        { time: '13:30 – 14:30', title: 'Воркшоп: Побудова RAG-пайплайну — практика з Azure OpenAI', type: 'workshop' },
        { time: '14:45 – 15:30', title: 'Вимірювання ROI від ШІ: KPI, моделі витрат та фреймворки бізнес-цінності', type: 'talk' },
        { time: '15:45 – 16:15', title: 'Закриваючий кейноут: Відповідальний ШІ — принципи на практиці', type: 'talk' },
        { time: '16:15 – 17:00', title: 'Нетворкінг-рецепція', type: 'break' },
      ],
      tags: { talk: 'Доповідь', workshop: 'Воркшоп', panel: 'Панель', break: 'Перерва' },
    },

    speakers: {
      title: 'Спікери',
      hint: 'Натисніть на картку спікера, щоб побачити повне біо та сесії.',
      about: 'Про спікера',
      sessions: 'Сесії на саміті',
      list: [
        {
          initials: 'АК',
          name: 'Анна Коваленко',
          title: 'Головний AI-архітектор',
          company: 'EPAM Systems',
          bio: 'Анна керує програмами корпоративного впровадження ШІ в EPAM, спеціалізується на стратегіях розгортання LLM та архітектурі з пріоритетом відповідності.',
          fullBio:
            'Анна Коваленко — Головний AI-архітектор EPAM Systems з понад 12-річним досвідом проектування великомасштабних розподілених систем. Протягом останніх чотирьох років вона очолює корпоративні AI-платформи на основі генеративного ШІ для клієнтів зі списку Fortune 500 у сферах фінансів, охорони здоров\'я та страхування. Анна є автором внутрішнього "AI Readiness Framework" EPAM та регулярним спікером на європейських технологічних конференціях.',
          linkedin: '#',
          twitter: '#',
          talks: [
            { time: '09:30', title: 'Кейноут: Майбутнє ШІ в корпораціях — від хайпу до продакшну' },
            { time: '13:30', title: 'Воркшоп: Побудова RAG-пайплайну — практика з Azure OpenAI' },
          ],
        },
        {
          initials: 'МС',
          name: 'Майкл Стерн',
          title: 'VP of Engineering',
          company: 'CloudOps Inc.',
          bio: 'Майкл масштабував інженерні організації від 5 до 500 людей і є визнаним експертом у платформній інженерії та стратегії AI-інфраструктури.',
          fullBio:
            'Майкл Стерн — VP of Engineering у CloudOps Inc., де керує командою з 400 інженерів. До цього вісім років працював Principal Solutions Architect в Amazon Web Services. Майкл відомий своєю роботою з FinOps для AI-навантажень — допомагає командам скорочувати витрати на LLM-інференс на 40–60% завдяки смарт-кешуванню та маршрутизації моделей. Веде популярний newsletter з більш ніж 35 000 підписників.',
          linkedin: '#',
          twitter: '#',
          talks: [
            { time: '14:45', title: 'Вимірювання ROI від ШІ: KPI, моделі витрат та фреймворки бізнес-цінності' },
          ],
        },
        {
          initials: 'ОБ',
          name: 'Олена Бондаренко',
          title: 'AI/ML Tech Lead',
          company: 'EPAM Systems',
          bio: 'Олена керує командою, яка інтегрує генеративний ШІ в корпоративний інструментарій розробників, і має ступінь PhD з комп\'ютерних наук КПІ.',
          fullBio:
            'Олена Бондаренко — AI/ML Tech Lead в EPAM Systems та має ступінь PhD з комп\'ютерних наук Національного технічного університету України (КПІ). Її дослідження зосереджені на RAG, стратегіях файн-тюнінгу доменних моделей та AI-асистованій розробці програмного забезпечення. Команда Олени розробила AI-інструменти для перевірки коду та генерації документації, які щодня використовують понад 8 000 інженерів EPAM.',
          linkedin: '#',
          twitter: '#',
          talks: [
            { time: '10:30', title: 'Поглиблений огляд: масштабування генеративного AI в GPO-командах' },
            { time: '15:45', title: 'Закриваючий кейноут: Відповідальний ШІ — принципи на практиці' },
          ],
        },
        {
          initials: 'РП',
          name: 'Рафаель Перейра',
          title: 'Керівник з управління даними',
          company: 'FinEdge Group',
          bio: 'Рафаель спеціалізується на AI-відповідності, стратегії GDPR та готовності до Закону ЄС про ШІ для регульованих фінансових організацій.',
          fullBio:
            'Рафаель Перейра — Керівник з управління даними у FinEdge Group, пан\'європейській фінансовій компанії. Завдяки поєднанню юридичного та технічного досвіду він є одним із найбільш затребуваних голосів щодо імплікацій Закону ЄС про ШІ та GDPR для розгортання LLM. Консультував Європейський банківський регулятор з питань класифікації AI-ризиків та є автором публічного "AI Compliance Playbook", завантаженого понад 20 000 разів.',
          linkedin: '#',
          twitter: '#',
          talks: [
            { time: '11:30', title: 'Панель: AI-відповідність, управління даними та Закон ЄС про ШІ' },
          ],
        },
      ],
    },

    gallery: {
      title: 'Минулі заходи',
      subtitle: 'Найкращі моменти наших попередніх самітів. Натисніть на фото для збільшення.',
      close: 'Закрити',
      photos: [
        { id: 1, seed: 'conference1', caption: 'Відкриваючий кейноут — Саміт 2025' },
        { id: 2, seed: 'workshop2',   caption: 'Практичний AI-воркшоп' },
        { id: 3, seed: 'audience3',   caption: 'Головна зала — повна аудиторія' },
        { id: 4, seed: 'panel4',      caption: 'Експертна панельна дискусія' },
        { id: 5, seed: 'networking5', caption: 'Нетворкінг та кавові паузи' },
        { id: 6, seed: 'awards6',     caption: 'Церемонія нагород за інновації' },
      ],
    },

    faq: {
      title: 'Часті запитання',
      items: [
        {
          question: 'Чи будуть записані та надіслані сесії після заходу?',
          answer:
            'Так — усі кейноути, доповіді та панельні дискусії будуть записані та доступні кожному зареєстрованому учаснику протягом 10 робочих днів після заходу. Записи воркшопів також надаються, хоча деякі інтерактивні частини можуть бути відредаговані для зрозумілості.',
        },
        {
          question: 'Чи можу я відвідати захід онлайн, якщо не можу приїхати до Києва?',
          answer:
            'Звісно. Саміт проходить у гібридному форматі. Онлайн-учасники отримують посилання на прямий ефір та доступ до окремого Slack-каналу для запитань. Усі сесії транслюються в реальному часі з 5-хвилинною затримкою.',
        },
        {
          question: 'Чи є технічні вимоги для участі у воркшопі?',
          answer:
            'Для воркшопу з RAG-пайплайну вам знадобиться ноутбук із сучасним браузером та активний обліковий запис Azure (достатньо безкоштовного рівня). Інструкції з налаштування будуть надіслані зареєстрованим учасникам за тиждень до заходу. Попередній досвід роботи з Azure OpenAI не потрібен.',
        },
        {
          question: 'Для кого призначений цей саміт?',
          answer:
            'Саміт орієнтований на інженерів-програмістів, архітекторів, AI/ML-фахівців, продакт-менеджерів та бізнес-лідерів, які беруть участь у плануванні або реалізації AI-ініціатив у своїх організаціях. Сесії поєднують технічну глибину та стратегічну перспективу.',
        },
        {
          question: 'Чи є плата за участь і як скасувати реєстрацію?',
          answer:
            'Участь абсолютно безкоштовна для всіх зареєстрованих учасників. Якщо ваші плани зміняться, просто надішліть листа на summit@epam.com, щоб скасувати місце — без штрафів. Ми будемо вдячні за попередження, щоб запропонувати ваше місце комусь із листа очікування.',
        },
      ],
    },

    registration: {
      title: 'Безкоштовна реєстрація',
      subtitle: 'Забезпечте собі місце на Саміті AI 2026. Це займе лише хвилину.',
      namePlaceholder: 'Олена Шевченко',
      emailPlaceholder: 'olena@example.com',
      companyPlaceholder: 'EPAM Systems',
      nameLabel: 'Повне ім\'я *',
      emailLabel: 'Електронна пошта *',
      companyLabel: 'Компанія *',
      cta: 'Зареєструватись',
      successTitle: 'Вас зареєстровано!',
      successMessage: (name, email) =>
        `Дякуємо, ${name}! Ми отримали вашу реєстрацію на Саміт AI 2026. Перевірте вашу поштову скриньку ${email} — там буде лист із підтвердженням.`,
      errors: {
        nameRequired: 'Будь ласка, введіть ваше ім\'я.',
        emailRequired: 'Будь ласка, введіть email.',
        emailInvalid: 'Введіть дійсну адресу електронної пошти.',
        companyRequired: 'Будь ласка, введіть назву компанії.',
      },
    },

    footer: '© 2026 Саміт з AI-адопції та інновацій. Усі права захищені.',
  },
}

export default translations
