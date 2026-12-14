const understandArticles = [
  {
    slug: 'stress',
    title: 'Stress',
    sort_order: 1,
    image_url: '/assets/images/office_workers.jpg',
    image_alt: 'Adult pausing for a calm breath during a busy workday',
    summary: 'Understanding how everyday pressures affect the body and mind, and practical ways to recover before stress becomes overwhelming.',
    content_json: {
      simple_explanation: 'Stress is the body and mind’s natural response to demands, deadlines, financial worries, caregiving duties, or sudden changes. Short-term stress can help us stay alert, while ongoing stress without adequate rest wears down our energy and mood.',
      common_signs: [
        'Persistent headaches, tight shoulders, or stomach discomfort',
        'Feeling irritable, restless, or easily frustrated',
        'Trouble concentrating or making everyday decisions',
        'Changes in sleep or appetite',
        'Feeling like your mind cannot switch off'
      ],
      contributing_factors: [
        'Heavy academic, workplace, or household workloads',
        'Financial uncertainty or irregular shift hours',
        'Family responsibilities or caregiving strain',
        'Lack of sleep, rest breaks, or social support'
      ],
      everyday_effects: 'Long-term stress can reduce concentration during classes or work, strain patience in family conversations, lower immunity, and make even small tasks feel exhausting.',
      self_care: [
        'Break large tasks into one small 10-minute step at a time',
        'Take short 5-minute movement, water, or breathing breaks between work blocks',
        'Protect a regular sleep and meal schedule whenever possible',
        'Talk openly with a trusted friend, elder, or colleague instead of carrying worries alone'
      ],
      support_someone: [
        'Listen calmly without immediately offering judgement or lectures',
        'Offer practical help with one small chore or errand',
        'Encourage rest and remind them it is okay to take a breather'
      ],
      when_to_seek_help: 'Seek guidance from a doctor, counsellor, or verified helpline such as Tele-MANAS (14416) if stress lasts for weeks, disrupts sleep or work, or causes frequent panic or hopelessness.'
    },
    references_json: [
      { label: 'World Health Organization – Stress Q&A', url: 'https://www.who.int/news-room/questions-and-answers/item/stress' },
      { label: 'Tele-MANAS National Portal (MoHFW / NIMHANS)', url: 'https://telemanas.mohfw.gov.in' }
    ]
  },
  {
    slug: 'anxiety',
    title: 'Anxiety',
    sort_order: 2,
    image_url: '/assets/images/meditation_peace.svg',
    image_alt: 'Person practising calm grounding in a peaceful natural garden',
    summary: 'Recognising persistent worry, physical tension, and panic responses, along with grounding steps and professional support pathways.',
    content_json: {
      simple_explanation: 'Anxiety is a feeling of fear, nervousness, or persistent worry about what might happen. While occasional worry before an exam or interview is normal, ongoing anxiety that feels hard to control can interfere with daily peace.',
      common_signs: [
        'Racing thoughts or expecting the worst outcome',
        'Fast heartbeat, shallow breathing, sweating, or trembling',
        'Muscle tension, restlessness, or feeling constantly on edge',
        'Avoiding places, conversations, or tasks due to fear',
        'Difficulty falling asleep due to overthinking'
      ],
      contributing_factors: [
        'Prolonged academic, career, or financial uncertainty',
        'Past stressful or traumatic experiences',
        'Family history or biological sensitivity to stress',
        'Excessive caffeine, poor sleep, or constant alarming news'
      ],
      everyday_effects: 'Anxiety can make speaking in class, driving, meeting people, or completing daily duties feel intimidating, and may cause physical exhaustion.',
      self_care: [
        'Use the 5-4-3-2-1 sensory grounding exercise to return to the present moment',
        'Practise slow 4-7-8 or box breathing for 3–5 minutes',
        'Write worries down and separate what is within your control today',
        'Reduce excessive caffeine and constant late-night screen scrolling'
      ],
      support_someone: [
        'Stay calm and speak in a reassuring, steady voice',
        'Avoid saying "just stop worrying" — validate that the feeling is uncomfortable',
        'Breathe slowly alongside them or offer a glass of water in a quiet space'
      ],
      when_to_seek_help: 'Speak with a qualified mental health professional or call KIRAN (1800-599-0019) or Tele-MANAS (14416) if anxiety occurs most days, triggers panic attacks, or limits daily life. Self-care supports calm but does not replace professional care.'
    },
    references_json: [
      { label: 'WHO – Anxiety Disorders Fact Sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders' },
      { label: 'NIMHANS Official Information', url: 'https://www.nimhans.ac.in' }
    ]
  },
  {
    slug: 'depression',
    title: 'Depression',
    sort_order: 3,
    image_url: '/assets/images/support_friends.jpg',
    image_alt: 'Supportive friend sitting calmly beside someone during a difficult moment',
    summary: 'Understanding persistent low mood and loss of energy with compassion, clarity, and non-diagnostic pathways to care.',
    content_json: {
      simple_explanation: 'Depression is more than temporary sadness after a bad day. It is a common health condition marked by persistent low mood or loss of interest in activities for two weeks or longer, affecting sleep, energy, and outlook.',
      common_signs: [
        'Ongoing sadness, emptiness, or numbness most of the day',
        'Losing interest in hobbies, studies, work, or family time',
        'Deep fatigue even after resting, or slowed movements',
        'Changes in sleep (sleeping too little or too much) and appetite',
        'Feelings of worthlessness, guilt, or hopelessness'
      ],
      contributing_factors: [
        'Complex interplay of biological, psychological, and social factors',
        'Grief, major life transitions, loneliness, or long-term financial strain',
        'Chronic physical illness or prolonged unmanaged stress'
      ],
      everyday_effects: 'Even routine activities like waking up, attending class, finishing a shift, or replying to messages can feel heavy and exhausting.',
      self_care: [
        'Keep expectations gentle — focus on basic meals, hydration, and light sunlight',
        'Stay connected with at least one safe person, even with a brief check-in',
        'Remember that self-care supports daily comfort but cannot cure clinical depression on its own'
      ],
      support_someone: [
        'Check in warmly without forcing them to "cheer up"',
        'Offer simple companionship such as sitting together or helping book a doctor visit',
        'If they express thoughts of self-harm, stay with them and contact Tele-MANAS (14416), emergency 112, or a doctor immediately'
      ],
      when_to_seek_help: 'Professional evaluation by a psychiatrist, clinical psychologist, or primary care doctor is essential when low mood lasts beyond two weeks or affects daily functioning. Effective, confidential care is available.'
    },
    references_json: [
      { label: 'WHO – Depressive Disorder Fact Sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/depression' },
      { label: 'Tele-MANAS 24/7 Support', url: 'https://telemanas.mohfw.gov.in' }
    ]
  },
  {
    slug: 'student-mental-health',
    title: 'Student Mental Health',
    sort_order: 4,
    image_url: '/assets/images/students.jpg',
    image_alt: 'School and college students studying together calmly on campus',
    summary: 'Navigating academic expectations, competitive exams, hostel transitions, and peer pressure while keeping health first.',
    content_json: {
      simple_explanation: 'School and college years involve major transitions—new campuses, exams, career choices, and living away from home. Caring for mental well-being helps students learn better and stay resilient.',
      common_signs: [
        'Blanking out or intense fear before exams or viva sessions',
        'Pulling repeated all-nighters and feeling burned out',
        'Comparing grades or placements constantly with peers',
        'Homesickness or withdrawing from friends and campus clubs'
      ],
      contributing_factors: [
        'Heavy syllabus loads and back-to-back assessments',
        'Family or societal pressure around marks and career paths',
        'Irregular sleep, skipped meals, and social media comparison'
      ],
      everyday_effects: 'Exhaustion makes memory retention harder, increases exam anxiety, and diminishes enjoyment of learning and friendships.',
      self_care: [
        'Study in focused 25–45 minute blocks with real screen-free breaks',
        'Keep a steady sleep window—memory consolidates during sleep',
        'Stay connected with classmates, mentors, and family beyond marks'
      ],
      support_someone: [
        'Remind students that their value as a person is far bigger than any mark sheet',
        'Listen to their worries before giving advice about study timetables',
        'Encourage taking campus counselling or Tele-MANAS calls early'
      ],
      when_to_seek_help: 'Reach out to a college counsellor, trusted faculty advisor, parent, or Tele-MANAS (14416) / iCALL (9152987821) if exam stress triggers panic, sleeplessness, or despair.'
    },
    references_json: [
      { label: 'MoHFW Tele-MANAS Student Support', url: 'https://telemanas.mohfw.gov.in' },
      { label: 'iCALL TISS Psychosocial Helpline', url: 'https://icallhelpline.org' }
    ]
  },
  {
    slug: 'workplace-stress',
    title: 'Workplace Stress',
    sort_order: 5,
    image_url: '/assets/images/office_workers.jpg',
    image_alt: 'Workplace colleagues having a respectful, calm conversation',
    summary: 'Understanding burnout, unclear boundaries, and shift fatigue across offices, shops, roads, and factories.',
    content_json: {
      simple_explanation: 'Workplace stress happens when job demands, hours, or work environments consistently exceed the rest, resources, and support available to an employee or worker.',
      common_signs: [
        'Dreading the start of the workday or feeling emotionally drained',
        'Cynicism, irritability, or feeling unappreciated',
        'Frequent neck/back stiffness, eye strain, or disturbed sleep',
        'Difficulty switching off from work messages after shift hours'
      ],
      contributing_factors: [
        'Unrealistic deadlines, long shifts, or insufficient breaks',
        'Unclear job roles, micromanagement, or fear of job insecurity',
        'Lack of respectful communication or supportive leadership'
      ],
      everyday_effects: 'Unmanaged workplace strain reduces focus, raises accident risk in physical or driving jobs, and spills tension into family life.',
      self_care: [
        'Take brief posture, hydration, and breathing resets during shifts',
        'Separate work notifications from personal rest hours wherever feasible',
        'Use leave or rest days genuinely to recover rather than catching up on chores only'
      ],
      support_someone: [
        'Managers and peers can check workload fairness and listen respectfully',
        'Families can offer warm, pressure-free evenings after demanding shifts',
        'Share confidential helpline options openly in staff rooms without stigma'
      ],
      when_to_seek_help: 'Consult a healthcare professional or confidential helpline when burnout causes persistent exhaustion, chest tightness, sleeplessness, or dread that does not ease with rest.'
    },
    references_json: [
      { label: 'WHO – Mental Health at Work Guidelines', url: 'https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work' }
    ]
  },
  {
    slug: 'emotional-wellbeing',
    title: 'Emotional Well-being',
    sort_order: 6,
    image_url: '/assets/images/family_home.svg',
    image_alt: 'Multigenerational family sharing warm conversation at home',
    summary: 'Building emotional awareness, healthy expression, and daily balance across every stage of life.',
    content_json: {
      simple_explanation: 'Emotional well-being is our ability to notice, understand, and navigate both pleasant and difficult feelings while maintaining supportive relationships and meaning in daily life.',
      common_signs: [
        'Being able to name emotions honestly without shame',
        'Bouncing back gradually after setbacks with support',
        'Knowing when you need rest, connection, or help'
      ],
      contributing_factors: [
        'Safe relationships where feelings can be expressed respectfully',
        'Adequate sleep, movement, sunlight, and creative or spiritual outlets',
        'Community belonging and purposeful routines'
      ],
      everyday_effects: 'Nurturing emotional well-being improves decision-making, patience in relationships, and resilience during life changes.',
      self_care: [
        'Pause once a day for a gentle mood check-in or private journal reflection',
        'Practise gratitude alongside acknowledging genuine challenges',
        'Stay engaged in hobbies, music, nature walks, or community volunteering'
      ],
      support_someone: [
        'Model openness by talking about everyday feelings calmly at home',
        'Celebrate effort and kindness, not just achievements'
      ],
      when_to_seek_help: 'Even people with strong habits can face tough seasons. Talking to a counsellor or trusted doctor is always a healthy choice whenever emotions feel heavy.'
    },
    references_json: [
      { label: 'WHO – Promoting Mental Health', url: 'https://www.who.int/health-topics/mental-health' }
    ]
  },
  {
    slug: 'sleep-and-mental-health',
    title: 'Sleep and Mental Health',
    sort_order: 7,
    image_url: '/assets/images/nature_peace.svg',
    image_alt: 'Calm evening twilight landscape symbolizing restful sleep',
    summary: 'How sleep and emotional health closely influence one another, and gentle routines for better rest.',
    content_json: {
      simple_explanation: 'Sleep is essential recovery time for the brain. During quality sleep, the mind processes emotions and memories. Poor sleep makes stress harder to handle, while worry can also make falling asleep harder.',
      common_signs: [
        'Lying awake for long periods with racing thoughts',
        'Waking up frequently or feeling unrefreshed in the morning',
        'Daytime drowsiness, brain fog, or heightened irritability'
      ],
      contributing_factors: [
        'Late-night phone/social media use and bright blue light',
        'Irregular shift schedules or late-evening caffeine/heavy meals',
        'Unresolved daytime stress or uncomfortable sleeping environments'
      ],
      everyday_effects: 'Sleep deprivation lowers patience, impairs memory and road alertness, and intensifies anxious or low moods.',
      self_care: [
        'Aim for consistent wake-up and wind-down times',
        'Keep the last 30 minutes before bed screen-free with calming audio or breathing',
        'Keep the sleeping area cool, dark, and quiet as far as possible'
      ],
      support_someone: [
        'Respect quiet resting hours at home for night-shift workers, students, and seniors',
        'Help loved ones create calm evening routines without late-night arguments'
      ],
      when_to_seek_help: 'Consult a doctor if sleeplessness persists for several weeks, involves loud snoring/breathing pauses, or severely affects daytime safety and mood.'
    },
    references_json: [
      { label: 'NIMHANS Healthy Lifestyle & Sleep Guidance', url: 'https://www.nimhans.ac.in' }
    ]
  },
  {
    slug: 'loneliness',
    title: 'Loneliness',
    sort_order: 8,
    image_url: '/assets/images/senior_citizens.jpg',
    image_alt: 'Older adults chatting warmly on a park bench surrounded by greenery',
    summary: 'Understanding social isolation in cities, hostels, and retirement, and rebuilding meaningful human connection.',
    content_json: {
      simple_explanation: 'Loneliness is the painful feeling of lacking meaningful connection—and it can happen even in a crowded hostel, busy office, or large city. Being alone and feeling lonely are not the same.',
      common_signs: [
        'Feeling unseen or disconnected even around other people',
        'Spending long stretches without genuine conversation',
        'Hesitating to reach out for fear of bothering others'
      ],
      contributing_factors: [
        'Moving to a new city for studies or work',
        'Long solo work shifts (such as driving or remote work)',
        'Bereavement, retirement, or mobility challenges in older age'
      ],
      everyday_effects: 'Long-term loneliness can lower motivation, disturb sleep, and deepen sadness or self-doubt.',
      self_care: [
        'Start small: greet a neighbour, call a relative, or join a local hobby/walking group',
        'Volunteer in campus or neighbourhood community activities',
        'Use real voice or in-person conversations alongside text chats'
      ],
      support_someone: [
        'Make a regular 10-minute phone call to elders living alone or friends who moved away',
        'Invite quieter classmates or colleagues to lunch or tea'
      ],
      when_to_seek_help: 'If loneliness brings persistent sadness or thoughts of not mattering, speak with a counsellor or call Tele-MANAS (14416) or Sahai (080-25497777).'
    },
    references_json: [
      { label: 'WHO Commission on Social Connection', url: 'https://www.who.int/groups/commission-on-social-connection' }
    ]
  },
  {
    slug: 'social-media-and-mental-health',
    title: 'Social Media and Mental Health',
    sort_order: 9,
    image_url: '/assets/images/delivery_partner.svg',
    image_alt: 'Young adult taking a mindful break away from smartphone screens outdoors',
    summary: 'Creating healthier digital boundaries against comparison, doomscrolling, and online pressure.',
    content_json: {
      simple_explanation: 'Digital platforms help us learn and stay in touch, yet endless short-video feeds, unrealistic comparisons, and late-night notifications can quietly drain attention and self-confidence.',
      common_signs: [
        'Feeling worse, inadequate, or tense after scrolling',
        'Checking phones automatically first thing in the morning and late at night',
        'Losing hours to feeds when intending to rest or study'
      ],
      contributing_factors: [
        'Algorithms designed to keep attention hooked',
        'Comparing everyday reality to curated highlight reels',
        'Exposure to harsh online comments or alarming news cycles'
      ],
      everyday_effects: 'Excessive screen use fragments focus, delays sleep, and replaces restorative offline hobbies and face-to-face connection.',
      self_care: [
        'Mute non-essential notifications and keep phones outside the bed at night',
        'Use a 20-minute Digital Detox break daily for walking, reading, or chatting offline',
        'Curate feeds toward educational, uplifting, and realistic voices'
      ],
      support_someone: [
        'Create screen-free family meal times without judgement',
        'Talk openly with children and teens about online safety and cyberbullying'
      ],
      when_to_seek_help: 'Seek trusted adult, school, or professional support immediately if online harassment, blackmail, or distressing content affects safety or emotional health.'
    },
    references_json: [
      { label: 'WHO Adolescent & Digital Health Resources', url: 'https://www.who.int/health-topics/adolescent-health' }
    ]
  },
  {
    slug: 'mental-health-myths-and-facts',
    title: 'Mental Health Myths and Facts',
    sort_order: 10,
    image_url: '/assets/images/community_workshop.svg',
    image_alt: 'Community awareness session sharing accurate mental health information',
    summary: 'Replacing common misconceptions with respectful, evidence-based understanding across families and communities.',
    content_json: {
      simple_explanation: 'Myths about mental health often stop people from speaking up early or seeking qualified care. Learning accurate facts builds safer homes, colleges, and workplaces.',
      common_signs: [
        'Believing people can "just snap out of" depression or severe anxiety',
        'Assuming mental health services are only for severe crises',
        'Fearing judgement from neighbours or employers for visiting a counsellor'
      ],
      contributing_factors: [
        'Lack of accessible local-language education',
        'Portrayal of mental illness in dramatic media stereotypes',
        'Generational silence around emotional struggles'
      ],
      everyday_effects: 'Stigma delays support for months or years, turning manageable stress into deeper suffering.',
      self_care: [
        'Use respectful, non-labelling language when speaking about mental health',
        'Share verified helpline cards like Tele-MANAS (14416) openly as normal health resources'
      ],
      support_someone: [
        'Treat mental health appointments with the same respect as dental or heart check-ups',
        'Challenge stigma gently when you hear unfair jokes or myths'
      ],
      when_to_seek_help: 'Any time emotional pain, sleep disruption, or worry feels persistent, reaching out to a qualified professional is wise and proactive.'
    },
    references_json: [
      { label: 'WHO – Mental Health Stigma & Rights', url: 'https://www.who.int/health-topics/mental-health' },
      { label: 'NIMHANS Public Education', url: 'https://www.nimhans.ac.in' }
    ]
  }
];

const everyoneArticles = [
  {
    slug: 'students',
    title: 'School & College Students',
    sort_order: 1,
    image_url: '/assets/images/students.jpg',
    image_alt: 'Indian school and college students learning together outdoors',
    summary: 'Navigating exams, career choices, hostel adjustments, and peer expectations with healthy balance.',
    content_json: {
      everyday_challenges: [
        'Board exams, entrance tests, semester deadlines, and placement worries',
        'Adjusting to hostels, new cities, or language differences',
        'Comparison with peers and fear of disappointing parents'
      ],
      self_care: [
        'Use structured study blocks (like 25-minute Pomodoro) with real rest breaks',
        'Protect 7–8 hours of sleep instead of last-minute all-nighters',
        'Keep one offline hobby, sport, or friend circle outside academics'
      ],
      family_friend_support: [
        'Listen to effort and worries without comparing marks with cousins or classmates',
        'Remind students that setbacks are detours, never the end of their future'
      ],
      when_to_seek_help: 'Speak with a campus counsellor, trusted teacher, parent, or call Tele-MANAS (14416) / iCALL (9152987821) if anxiety or low mood persists.',
      note: 'Every student experiences academics differently; many thrive while others face hidden pressure—support should always be personalized and respectful.'
    }
  },
  {
    slug: 'it-office',
    title: 'IT & Office Employees',
    sort_order: 2,
    image_url: '/assets/images/office_workers.jpg',
    image_alt: 'Office employees taking a mindful stretch and conversation break',
    summary: 'Managing screen fatigue, tight sprints, remote isolation, and work-life boundaries.',
    content_json: {
      everyday_challenges: [
        'Long screen hours, back-to-back meetings, and tight release deadlines',
        'Blurred boundaries between office hours and home rest when working remotely',
        'Posture strain, eye fatigue, and job-market uncertainty'
      ],
      self_care: [
        'Follow the 20-20-20 eye rule and take brief standing/stretch breaks every hour',
        'Set a clear end-of-day wind-down routine away from work chat apps',
        'Eat regular meals away from your keyboard'
      ],
      family_friend_support: [
        'Encourage unplugged evening walks or shared meals without laptop multitasking',
        'Managers can promote realistic timelines and psychological safety'
      ],
      when_to_seek_help: 'If burnout leads to constant exhaustion, dread, or sleeplessness, reach out to an EAP counsellor, doctor, or Tele-MANAS (14416).',
      note: 'Office cultures vary widely; not every employee feels the same pressure, and healthy workplaces foster open dialogue.'
    }
  },
  {
    slug: 'auto-taxi-drivers',
    title: 'Auto & Taxi Drivers',
    sort_order: 3,
    image_url: '/assets/images/auto_driver.jpg',
    image_alt: 'Auto-rickshaw driver resting calmly with water during a short break',
    summary: 'Caring for physical and mental stamina through traffic noise, irregular earnings, and long road hours.',
    content_json: {
      everyday_challenges: [
        'Heavy traffic, honking noise, heat/rain exposure, and long hours seated',
        'Unpredictable daily earnings, fuel costs, and platform/meter pressures',
        'Skipped meals or holding off rest breaks to catch peak rides'
      ],
      self_care: [
        'Keep drinking water in the vehicle and stretch shoulders/back at stands',
        'Take 5 minutes of quiet breathing away from traffic during lunch breaks',
        'Stay connected with fellow drivers at stands for mutual encouragement'
      ],
      family_friend_support: [
        'Family warmth and peaceful sleep at home help offset noisy road shifts',
        'Community stands can display regional-language toll-free numbers like 14416'
      ],
      when_to_seek_help: 'If road exhaustion, anger, financial worry, or sleeplessness grows heavy, free confidential support in Kannada, Hindi, Tamil, Telugu, or Malayalam is available at Tele-MANAS (14416).',
      note: 'Many drivers find deep pride and independence in serving commuters; support is about protecting their well-being alongside their livelihood.'
    }
  },
  {
    slug: 'bus-truck-drivers',
    title: 'Bus & Truck Drivers',
    sort_order: 4,
    image_url: '/assets/images/bus_truck_driver.svg',
    image_alt: 'Commercial highway driver resting safely at a shaded highway stop',
    summary: 'Supporting alertness, sleep hygiene, and connection during long routes and time away from family.',
    content_json: {
      everyday_challenges: [
        'Long highway stretches, night shifts, and irregular sleep schedules',
        'Time spent away from children, parents, and home communities',
        'Pressure to meet tight delivery or route schedules safely'
      ],
      self_care: [
        'Prioritize safe rest stops—never trade essential sleep for extra kilometres',
        'Do simple calf, neck, and lower-back stretches at every halt',
        'Call family at a regular calm time rather than rushing while tired'
      ],
      family_friend_support: [
        'Understand night-shift sleep needs when drivers return home during the day',
        'Fleet operators can schedule realistic rest intervals without penalty'
      ],
      when_to_seek_help: 'Seek medical or Tele-MANAS (14416) support if chronic fatigue, loneliness, or anxiety affects sleep or safe concentration.',
      note: 'Commercial drivers keep cities and supply chains moving; respecting their rest and dignity benefits everyone on the road.'
    }
  },
  {
    slug: 'delivery-partners',
    title: 'Delivery Partners',
    sort_order: 5,
    image_url: '/assets/images/delivery_partner.svg',
    image_alt: 'Delivery partner taking a hydrated break in a shaded park area',
    summary: 'Balancing app timers, weather conditions, and constant phone alerts with safe pacing and rest.',
    content_json: {
      everyday_challenges: [
        'Time-bound delivery alerts, traffic pressure, and weather challenges',
        'Constant smartphone notifications and navigation strain',
        'Variable incentives and standing/riding fatigue'
      ],
      self_care: [
        'Pause in shade, hydrate, and eat balanced meals between peak slots',
        'Log off completely during chosen rest days to let your mind recover',
        'Use voice navigation safely and avoid checking messages while riding'
      ],
      family_friend_support: [
        'Customers and restaurants can show patience, politeness, and offer drinking water',
        'Peers can share safe rest spots and check in on one another'
      ],
      when_to_seek_help: 'If ongoing financial pressure, exhaustion, or distress builds up, free toll-free help is available 24/7 via Tele-MANAS (14416).',
      note: 'Delivery partners show remarkable resilience daily; kindness from the public makes a meaningful difference.'
    }
  },
  {
    slug: 'farmers',
    title: 'Farmers & Agricultural Workers',
    sort_order: 6,
    image_url: '/assets/images/farmers.jpg',
    image_alt: 'Indian farmers walking together peacefully beside green agricultural fields',
    summary: 'Standing alongside rural communities through unpredictable monsoons, market swings, and seasonal labour.',
    content_json: {
      everyday_challenges: [
        'Uncertainty around rainfall, crop yields, pests, and market prices',
        'Debt or seasonal income gaps between harvests',
        'Physical exhaustion during sowing and harvest seasons'
      ],
      self_care: [
        'Share worries openly with trusted family, panchayat elders, or farmer groups',
        'Hydrate in shaded spaces and protect sleep during demanding farm work',
        'Focus on one practical step at a time during uncertain weather seasons'
      ],
      family_friend_support: [
        'Listen without blaming; remind loved ones that crop outcomes do not define human worth',
        'Neighbours and cooperatives can watch out for isolation and share local-language helplines'
      ],
      when_to_seek_help: 'Please call Tele-MANAS (14416) in Kannada, Hindi, Telugu, Tamil, or Malayalam—or visit the nearest District Mental Health Programme / Primary Health Centre—whenever distress feels overwhelming.',
      note: 'Rural communities hold strong traditions of mutual aid; asking for professional support strengthens that resilience.'
    }
  },
  {
    slug: 'factory-workers',
    title: 'Factory Workers',
    sort_order: 7,
    image_url: '/assets/images/factory_workers.svg',
    image_alt: 'Industrial factory workers smiling together during a tea break',
    summary: 'Protecting emotional steadiness and physical safety across repetitive shifts and noisy floor environments.',
    content_json: {
      everyday_challenges: [
        'Rotational day/night shifts disrupting biological sleep rhythms',
        'High noise levels, repetitive tasks, and strict production targets',
        'Limited quiet spaces during short meal breaks'
      ],
      self_care: [
        'Keep meals nutritious and step outside into fresh air during breaks when possible',
        'Maintain a dark, quiet room for daytime sleep after night shifts',
        'Stretch hands, wrists, and lower back gently after shifts'
      ],
      family_friend_support: [
        'Supervisors can encourage respectful shift handovers and safety without intimidation',
        'Families can keep noise low while night-shift members sleep'
      ],
      when_to_seek_help: 'Contact workplace medical officers, ESIC clinics, or Tele-MANAS (14416) if persistent sleeplessness, worry, or low mood develops.',
      note: 'Every industrial unit differs; safe working conditions and open dialogue support both safety and well-being.'
    }
  },
  {
    slug: 'daily-wage-workers',
    title: 'Daily-Wage Workers',
    sort_order: 8,
    image_url: '/assets/images/daily_wage_workers.svg',
    image_alt: 'Workers resting together respectfully in shaded courtyard after work',
    summary: 'Supporting dignity, steady community ties, and accessible zero-cost resources through uncertain workdays.',
    content_json: {
      everyday_challenges: [
        'Day-to-day income uncertainty and worry about household expenses',
        'Heavy physical labour without paid sick or rest leave',
        'Migration away from home villages and limited awareness of free care'
      ],
      self_care: [
        'Rest and hydrate properly after physically demanding days',
        'Stay connected with family back home or trusted co-workers nearby',
        'Remember that government helplines like 14416 and 1800-599-0019 are 100% free'
      ],
      family_friend_support: [
        'Contractors and communities can treat workers with dignity and fair communication',
        'Share free local health centre and helpline information in spoken local languages'
      ],
      when_to_seek_help: 'Visit any nearby government hospital / Primary Health Centre or call toll-free 14416 or 1800-599-0019 if sadness, sleeplessness, or panic persists.',
      note: 'Hardworking daily-wage earners deserve accessible, zero-barrier mental health information without judgement.'
    }
  },
  {
    slug: 'shopkeepers',
    title: 'Shopkeepers & Business Owners',
    sort_order: 9,
    image_url: '/assets/images/shopkeeper.svg',
    image_alt: 'Friendly neighbourhood shopkeeper smiling calmly at a tidy shop counter',
    summary: 'Balancing long shop hours, customer demands, credit/cash-flow worries, and personal rest.',
    content_json: {
      everyday_challenges: [
        'Opening early and closing late seven days a week',
        'Fluctuating sales, inventory, rent, and supplier credit stress',
        'Rarely taking uninterrupted holidays or sick days'
      ],
      self_care: [
        'Schedule even one short weekly afternoon or family meal completely off-duty',
        'Do light seated breathing or short walks near the shop during quiet hours',
        'Separate business financial worries from self-worth'
      ],
      family_friend_support: [
        'Family members can help share counter hours so owners get regular rest',
        'Local merchant associations can create supportive peer check-ins'
      ],
      when_to_seek_help: 'If ongoing worry about business or debt interferes with sleep, health, or peace of mind, reach out to a doctor or Tele-MANAS (14416).',
      note: 'Small businesses anchor neighbourhoods; caring for the owner’s health helps the whole shop thrive.'
    }
  },
  {
    slug: 'teachers',
    title: 'Teachers & Educators',
    sort_order: 10,
    image_url: '/assets/images/teachers.svg',
    image_alt: 'School and college teachers collaborating warmly in a staff room',
    summary: 'Sustaining emotional energy while mentoring classrooms, grading, and supporting students’ challenges.',
    content_json: {
      everyday_challenges: [
        'Preparing lessons, grading papers, and administrative duties beyond class hours',
        'Caring deeply for struggling students while managing large class sizes',
        'Vocal fatigue and constant emotional attentiveness'
      ],
      self_care: [
        'Leave unurgent grading for set hours so evenings include genuine rest',
        'Share teaching ideas and emotional debriefs with supportive staff-room peers',
        'Use brief 2-minute calm breathing between intense lecture periods'
      ],
      family_friend_support: [
        'Students and parents can offer respect, patience, and clear communication',
        'Schools and colleges can build manageable schedules and staff wellness days'
      ],
      when_to_seek_help: 'Speak with a doctor, colleague support network, or Tele-MANAS (14416) if compassion fatigue or burnout persists.',
      note: 'Teachers shape generations; looking after their own emotional balance is vital, not selfish.'
    }
  },
  {
    slug: 'healthcare-workers',
    title: 'Healthcare Workers',
    sort_order: 11,
    image_url: '/assets/images/healthcare_workers.svg',
    image_alt: 'Healthcare professionals sharing a calm supportive moment in a hospital corridor',
    summary: 'Caring for the caregivers—navigating emergency shifts, patient loss, and high responsibility.',
    content_json: {
      everyday_challenges: [
        'Long hospital shifts, night duties, and high-stakes clinical decisions',
        'Emotional weight from witnessing patient pain and emergencies',
        'Often putting patients’ needs ahead of personal rest or help-seeking'
      ],
      self_care: [
        'Use brief grounding rituals after difficult cases before heading home',
        'Protect sleep and nutrition during rotational duty weeks',
        'Give yourself permission to receive support—caregivers need care too'
      ],
      family_friend_support: [
        'Peer debrief groups in hospitals reduce isolation after intense shifts',
        'Families can honour quiet rest time without expecting immediate chores'
      ],
      when_to_seek_help: 'Confidential peer or specialist support (including Tele-MANAS 14416 and institutional counselling) should be accessed early whenever emotional exhaustion sets in.',
      note: 'Seeking help as a doctor, nurse, paramedic, or ASHA worker is a mark of wisdom and professionalism.'
    }
  },
  {
    slug: 'homemakers-parents',
    title: 'Homemakers & Parents',
    sort_order: 12,
    image_url: '/assets/images/family_home.svg',
    image_alt: 'Parents and family members smiling warmly together in a bright home',
    summary: 'Recognising invisible caregiving labour, parenting pressures, and the right to personal rest.',
    content_json: {
      everyday_challenges: [
        'Round-the-clock household management, cooking, and elder or child care',
        'Feeling that unpaid caregiving work goes unseen or never ends',
        'Worrying about children’s studies, health, and family harmony'
      ],
      self_care: [
        'Carve out 20 minutes daily for personal quiet time, music, or a walk',
        'Stay connected with friends and hobbies outside household duties',
        'Ask family members to share everyday tasks openly'
      ],
      family_friend_support: [
        'Partners and children can notice and appreciate daily care work consistently',
        'Share chores equitably so homemakers get real breaks and health check-ups'
      ],
      when_to_seek_help: 'Postpartum mood changes, persistent exhaustion, or feeling overwhelmed deserve prompt, non-judgemental care from a doctor or Tele-MANAS (14416).',
      note: 'Caregiving holds families together; caregivers deserve equal rest, respect, and emotional support.'
    }
  },
  {
    slug: 'senior-citizens',
    title: 'Senior Citizens',
    sort_order: 13,
    image_url: '/assets/images/senior_citizens.jpg',
    image_alt: 'Senior citizens enjoying a peaceful morning walk and conversation in a garden',
    summary: 'Addressing retirement transitions, loneliness, physical changes, and staying connected across generations.',
    content_json: {
      everyday_challenges: [
        'Adjusting after retirement, bereavement, or children moving away',
        'Managing chronic health conditions, mobility changes, or sleep shifts',
        'Feeling left behind by fast-changing digital technology'
      ],
      self_care: [
        'Keep gentle morning routines: light walks, sunlight, reading, or gardening',
        'Stay socially active through neighbourhood groups, parks, or family calls',
        'Learn digital tools at a comfortable pace with patient guidance'
      ],
      family_friend_support: [
        'Involve elders in family decisions and listen to their stories patiently',
        'Check regularly on sleep, appetite, and mood—never dismiss sadness as "just old age"'
      ],
      when_to_seek_help: 'Consult a doctor or Tele-MANAS (14416) if persistent low mood, memory concerns, or loneliness affects daily enjoyment and sleep.',
      note: 'Senior citizens bring wisdom and warmth to communities; emotional well-being matters at every age.'
    }
  },
  {
    slug: 'general-public',
    title: 'General Public & Community Members',
    sort_order: 14,
    image_url: '/assets/images/support_friends.jpg',
    image_alt: 'Diverse neighbours and community members supporting one another warmly',
    summary: 'Practical mental health literacy for anyone navigating everyday life, change, or supporting a loved one.',
    content_json: {
      everyday_challenges: [
        'Everyday life transitions, grief, economic shifts, and global news overload',
        'Not knowing how to respond when a friend or neighbour is struggling',
        'Uncertainty about which helplines or professionals are trustworthy'
      ],
      self_care: [
        'Build simple daily anchors: regular sleep, movement, hydration, and human connection',
        'Practise mindfulness, breathing, or gratitude tools in our Wellness Corner',
        'Save verified helpline numbers like Tele-MANAS (14416) before a crisis ever happens'
      ],
      family_friend_support: [
        'Listen with empathy, avoid stigma, and point friends toward verified resources',
        'Support community awareness drives in schools, workplaces, and neighbourhoods'
      ],
      when_to_seek_help: 'Whenever emotional distress feels persistent, intense, or hard to carry alone, reaching out to a qualified professional or verified helpline is always okay.',
      note: 'Mental health belongs to everyone—Every Person. Every Profession. Every Generation.'
    }
  }
];

module.exports = { understandArticles, everyoneArticles };
