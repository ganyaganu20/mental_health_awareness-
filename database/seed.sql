-- =============================================================================
-- ELEVATE – Mental Health Awareness and Verified Helpline Directory
-- Seed Data (Verified Official Helplines, MindWatch News, Wellness, FAQs, i18n)
-- Note: Sample community/demo records are clearly marked with is_sample = 1.
-- =============================================================================

USE elevate_db;

-- Categories
INSERT IGNORE INTO categories (id, slug, name, module_type, description, sort_order) VALUES
(1, 'crisis-support', 'Crisis & Suicide Prevention', 'helpline', '24/7 crisis intervention and suicide prevention services', 1),
(2, 'general-counselling', 'General Mental Health Counselling', 'helpline', 'Confidential tele-counselling and psychological support', 2),
(3, 'youth-student', 'Youth & Student Support', 'helpline', 'Support for academic stress, children, and young adults', 3),
(4, 'emergency-services', 'Emergency Response', 'helpline', 'Pan-India emergency health and rescue response', 4),
(5, 'specialist-institute', 'National Mental Health Institutes', 'helpline', 'Apex clinical and research mental health institutions', 5),
(6, 'understand-core', 'Understand Mental Health', 'article', 'Educational guides on mental health topics', 1),
(7, 'everyone-groups', 'Mental Health for Everyone', 'everyone', 'Support guides across professions and generations', 1),
(8, 'indian-news', 'Indian Mental Health News', 'news', 'Developments from MoHFW, NIMHANS, and Indian initiatives', 1),
(9, 'global-who', 'WHO & Global Updates', 'news', 'World Health Organization updates and global campaigns', 2),
(10, 'workplace-student-news', 'Student & Workplace Wellness', 'news', 'Research and campaigns for campuses and workplaces', 3),
(11, 'wellness-daily', 'Daily Wellness & Mindset', 'wellness', 'Tips, affirmations, and positive habits', 1),
(12, 'community-outreach', 'Community & Campus Activities', 'activity', 'CIT Gubbi CSE societal outreach and awareness programmes', 1),
(13, 'faq-education', 'Educational FAQs', 'faq', 'Common questions on mental health awareness', 1);

-- Verified Helplines (Official Government, NIMHANS, and Authoritative NGOs)
-- Last verified on 2026-12-14 against official sources.
INSERT IGNORE INTO helplines (
  id, organization_name, phone_number, alternate_phone, state_location, city,
  languages, category_id, support_type, operating_hours, is_toll_free,
  official_website, official_source_url, description, verification_status,
  last_verified_date, next_reverify_date, is_sample
) VALUES
(1, 'Tele-MANAS (Ministry of Health & Family Welfare, Govt. of India)', '14416', '1800-891-4416', 'Pan-India (All 36 States/UTs)', 'Bengaluru (Apex: NIMHANS)',
 'English, Kannada, Hindi, Telugu, Tamil, Malayalam + 14 more Indian languages', 2, 'General Counselling & Crisis Support', '24/7 (365 days)', 1,
 'https://telemanas.mohfw.gov.in', 'https://telemanas.mohfw.gov.in',
 'National Tele Mental Health Programme of India providing free, confidential 24/7 counselling by trained mental health professionals and referrals across 20 languages.',
 'verified', '2026-12-14', '2027-03-14', 0),

(2, 'KIRAN Mental Health Helpline (DEPwD, Govt. of India)', '1800-599-0019', NULL, 'Pan-India', 'National',
 'English, Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Gujarati, Bengali, Punjabi, Assamese, Odia, Urdu', 2, 'Anxiety, Stress, Depression & Early Screening', '24/7', 1,
 'https://depwd.gov.in', 'https://depwd.gov.in',
 'Toll-free national helpline launched by the Department of Empowerment of Persons with Disabilities for anxiety, stress, depression, and mental health guidance.',
 'verified', '2026-12-14', '2027-03-14', 0),

(3, 'NIMHANS (National Institute of Mental Health and Neuro Sciences)', '+91-80-26995000', '+91-80-26995100', 'Karnataka', 'Bengaluru',
 'English, Kannada, Hindi, Tamil, Telugu', 5, 'Clinical Psychiatry, Neurology & Outpatient Enquiries', 'Check official website for OPD & emergency timings', 0,
 'https://www.nimhans.ac.in', 'https://www.nimhans.ac.in',
 'Institute of National Importance and apex centre for mental health and neurosciences education, clinical care, and Tele-MANAS coordination in India.',
 'verified', '2026-12-14', '2027-03-14', 0),

(4, 'iCALL Psychosocial Helpline (TISS Mumbai)', '9152987821', '022-25521111', 'Maharashtra / Pan-India', 'Mumbai',
 'English, Hindi, Marathi, Gujarati, Bengali, Assamese, Kashmiri, Punjabi, Tamil, Telugu, Malayalam', 2, 'Psychosocial Counselling & Youth Support', 'Mon–Sat, 10:00 AM – 8:00 PM', 0,
 'https://icallhelpline.org', 'https://icallhelpline.org',
 'Free, confidential phone and email-based counselling service run by the School of Human Ecology, Tata Institute of Social Sciences (TISS).',
 'verified', '2026-12-14', '2027-03-14', 0),

(5, 'Vandrevala Foundation Mental Health Helpline', '+91-9999666555', NULL, 'Pan-India', 'National',
 'English, Hindi, Kannada, Tamil, Telugu, Malayalam, Gujarati, Marathi', 1, 'Crisis Intervention & Emotional Support', '24/7', 0,
 'https://www.vandrevalafoundation.com', 'https://www.vandrevalafoundation.com',
 '24/7 multilingual helpline offering confidential emotional support and crisis intervention via phone and WhatsApp.',
 'verified', '2026-12-14', '2027-03-14', 0),

(6, 'AASRA Suicide Prevention & Crisis Helpline', '+91-9820466726', '+91-22-27546669', 'Maharashtra / Pan-India', 'Navi Mumbai',
 'English, Hindi', 1, 'Crisis & Suicide Prevention', '24/7', 0,
 'https://www.aasra.info', 'https://www.aasra.info',
 'Non-profit voluntary crisis helpline providing confidential emotional support to people experiencing distress or suicidal thoughts.',
 'verified', '2026-12-14', '2027-03-14', 0),

(7, 'Sneha India (Suicide Prevention Centre)', '+91-44-24640050', '+91-44-24640060', 'Tamil Nadu / Pan-India', 'Chennai',
 'English, Tamil', 1, 'Crisis & Emotional Support', 'Daily, 8:00 AM – 10:00 PM (Verify on website)', 0,
 'https://snehaindia.org', 'https://snehaindia.org',
 'Established non-profit offering non-judgmental, confidential emotional listening support.',
 'verified', '2026-12-14', '2027-03-14', 0),

(8, 'Sahai Helpline (Medico-Pastoral Association)', '080-25497777', NULL, 'Karnataka', 'Bengaluru',
 'English, Kannada, Hindi', 2, 'Emotional Support & Distress Counselling', 'Check official source for current shift hours', 0,
 'https://www.medicopastoralassociation.com', 'https://www.medicopastoralassociation.com',
 'Bengaluru-based volunteer counselling helpline run by the Medico-Pastoral Association offering empathetic listening and referrals.',
 'verified', '2026-12-14', '2027-03-14', 0),

(9, 'Fortis National Mental Health Helpline', '+91-8376804102', NULL, 'Pan-India', 'National',
 'English, Hindi, Regional languages', 3, 'Stress, Exam Anxiety & Mental Well-being', '24/7 (Check official website)', 0,
 'https://www.fortishealthcare.com', 'https://www.fortishealthcare.com',
 'Managed by the Fortis Department of Mental Health and Behavioral Sciences for students, parents, and adults experiencing stress.',
 'verified', '2026-12-14', '2027-03-14', 0),

(10, 'Child Helpline India (Ministry of Women & Child Development)', '1098', '112', 'Pan-India', 'National',
 'English, Hindi, Kannada, Tamil, Telugu, Malayalam & State languages', 3, 'Child & Adolescent Protection and Support', '24/7', 1,
 'https://www.childlineindia.org', 'https://wcd.gov.in',
 '24-hour emergency outreach helpline for children and adolescents needing immediate care, safety, or support.',
 'verified', '2026-12-14', '2027-03-14', 0),

(11, 'Emergency Response Support System (ERSS)', '112', NULL, 'Pan-India', 'National',
 'English, Hindi & State official languages', 4, 'Immediate Medical, Police & Emergency Rescue', '24/7', 1,
 'https://112.gov.in', 'https://112.gov.in',
 'Single pan-India emergency response number for immediate life-safety, ambulance, or crisis emergencies.',
 'verified', '2026-12-14', '2027-03-14', 0),

(12, '[SAMPLE / PENDING VERIFICATION] Karnataka District Mental Health Desk (Demo Record)', '080-0000-0000', NULL, 'Karnataka', 'Tumakuru',
 'Kannada, English', 2, 'District Outreach Demo', 'Pending official confirmation', 0,
 'https://telemanas.mohfw.gov.in', 'https://mohfw.gov.in',
 'Sample placeholder record demonstrating TrustTrack Pending Re-verification workflow in Admin. Do not call; verify via Tele-MANAS 14416.',
 'pending', NULL, '2026-12-01', 1);

-- Verification Logs (TrustTrack history)
INSERT IGNORE INTO verification_logs (id, helpline_id, previous_status, new_status, source_checked, verification_notes, verified_on) VALUES
(1, 1, 'pending', 'verified', 'https://telemanas.mohfw.gov.in', 'Confirmed toll-free numbers 14416 and 1800-891-4416, 24/7 availability, and 20 regional languages via MoHFW/Tele-MANAS official portal.', '2026-12-14'),
(2, 2, 'pending', 'verified', 'https://depwd.gov.in', 'Confirmed KIRAN toll-free 1800-599-0019 operating 24/7 across 13 Indian languages.', '2026-12-14'),
(3, 3, 'pending', 'verified', 'https://www.nimhans.ac.in', 'Verified NIMHANS Bengaluru exchange numbers +91-80-26995000 / 5100 on official site.', '2026-12-14'),
(4, 4, 'pending', 'verified', 'https://icallhelpline.org', 'Verified iCALL TISS helpline 9152987821 and 022-25521111, Mon-Sat 10 AM - 8 PM.', '2026-12-14'),
(5, 5, 'pending', 'verified', 'https://www.vandrevalafoundation.com', 'Verified +91-9999666555 24/7 support.', '2026-12-14'),
(6, 12, NULL, 'pending', 'Pending District Directory Check', 'Sample record added to demonstrate TrustTrack re-verification queue.', '2026-12-01');

-- MindWatch News Items (Real, verifiable updates from WHO, MoHFW, PIB)
INSERT IGNORE INTO news_items (
  id, headline, summary, category_id, topic_tag, publication_date,
  source_name, source_url, image_url, image_alt, is_featured, is_sample
) VALUES
(1, 'Tele-MANAS Expands to 53 Cells Across 36 States and UTs in 20 Languages',
 'India''s National Tele Mental Health Programme (Tele-MANAS), coordinated with NIMHANS as apex centre, operates 24/7 toll-free (14416) across all 36 States and Union Territories, handling millions of calls with video consultation and mobile app support.',
 8, 'Government Initiatives', '2025-10-10', 'Press Information Bureau / MoHFW', 'https://telemanas.mohfw.gov.in',
 '/assets/images/community_workshop.svg', 'Community mental health awareness and digital support session in India', 1, 0),

(2, 'WHO World Mental Health Day 2024: Prioritizing Mental Health in the Workplace',
 'WHO highlighted that safe, healthy working environments act as a protective factor for mental health, while excessive workloads, stigma, and harassment increase distress. Employers and communities are urged to build supportive workplaces.',
 9, 'Workplace Wellness', '2024-10-10', 'World Health Organization (WHO)', 'https://www.who.int/campaigns/world-mental-health-day/2024',
 '/assets/images/office_workers.jpg', 'Office employees collaborating in a supportive, balanced workplace', 1, 0),

(3, 'WHO World Mental Health Day 2025: Access to Services in Catastrophes and Emergencies',
 'WHO emphasized integrating Mental Health and Psychosocial Support (MHPSS) into emergency preparedness and primary healthcare, noting that roughly 1 in 5 people affected by emergencies experience mental health challenges.',
 9, 'WHO Updates', '2025-10-10', 'World Health Organization (WHO)', 'https://www.who.int/campaigns/world-mental-health-day/2025',
 '/assets/images/support_friends.jpg', 'People offering compassionate emotional support to one another', 0, 0),

(4, 'WHO World Mental Health Day 2026: Lived Experiences Heard – Real Voices, Real Change',
 'The 2026 global campaign spotlights partnering with people with lived experience to shape community-based, human-rights-oriented mental health care and strengthen suicide prevention dialogues.',
 9, 'Awareness Campaigns', '2026-10-10', 'World Health Organization (WHO)', 'https://www.who.int/campaigns/world-mental-health-day',
 '/assets/images/meditation_peace.svg', 'Person practising calm mindfulness outdoors in peaceful greenery', 1, 0),

(5, 'Tele-MANAS Mobile App & Video Consultations Strengthen Student and Youth Access',
 'Launched by MoHFW, the Tele-MANAS mobile platform complements the 14416 helpline with self-help resources and video-enabled specialist referrals, supporting young adults navigating exam and career stress.',
 10, 'Student Mental Health', '2024-10-10', 'Ministry of Health & Family Welfare', 'https://www.mohfw.gov.in',
 '/assets/images/students.jpg', 'Indian college students studying together in a supportive campus setting', 0, 0),

(6, 'District Mental Health Programme (DMHP) Integrates With Ayushman Arogya Mandirs',
 'India continues expanding community-level psychiatric and counselling care through over 760 District Mental Health Programme units linked with primary health centres for local referrals.',
 8, 'Indian Mental Health News', '2025-02-01', 'Ministry of Health & Family Welfare', 'https://www.mohfw.gov.in',
 '/assets/images/farmers.jpg', 'Rural agricultural workers walking peacefully in green fields', 0, 0);

-- Wellness Resources: Daily Tips, Affirmations, Little Acts, Kindness Acts, Myth vs Fact, Glossary, Video Config
INSERT IGNORE INTO wellness_resources (id, resource_type, title, content, extra_json, category_id, file_url, sort_order) VALUES
(1, 'daily_tip', 'Take a 5-Minute Sunlight Break', 'Step outside for five minutes without your phone. Notice the breeze, trees, and sky to give your eyes and mind a gentle reset.', NULL, 11, NULL, 1),
(2, 'daily_tip', 'Hydrate Before Reaching for Caffeine', 'Mild dehydration can worsen fatigue and irritability. Drink a glass of plain water when you wake up and between work blocks.', NULL, 11, NULL, 2),
(3, 'daily_tip', 'Name What You Feel Without Judging', 'Putting a feeling into words — such as "I feel overwhelmed right now" — helps calm the nervous system and clarifies what support you need.', NULL, 11, NULL, 3),
(4, 'daily_tip', 'Protect Your Last 30 Minutes Before Sleep', 'Dim bright screens and shift to calm reading, slow breathing, or soft audio half an hour before bedtime.', NULL, 11, NULL, 4),
(5, 'daily_tip', 'Break Big Tasks Into One Small Step', 'When an assignment or workday feels too heavy, pick just the first 10-minute step rather than trying to finish everything at once.', NULL, 11, NULL, 5),

(6, 'affirmation', 'Self-Worth', 'My worth is not measured by a single exam, shift, or difficult day. I deserve care and rest.', NULL, 11, NULL, 1),
(7, 'affirmation', 'Asking for Help', 'Reaching out to someone I trust is an act of courage, not weakness.', NULL, 11, NULL, 2),
(8, 'affirmation', 'One Step at a Time', 'I do not have to figure out everything today. One gentle step forward is enough.', NULL, 11, NULL, 3),
(9, 'affirmation', 'Calm Breath', 'In this moment, I can pause, breathe slowly, and treat myself with the kindness I would offer a friend.', NULL, 11, NULL, 4),
(10, 'affirmation', 'Belonging', 'Every person, every profession, and every generation matters — including me.', NULL, 11, NULL, 5),

(11, 'little_act', 'Take a 10-minute walk outdoors', 'Walk around your street, campus, or park without checking notifications.', NULL, 11, NULL, 1),
(12, 'little_act', 'Call or message a trusted friend or family member', 'Share a genuine hello or check in on how they are doing today.', NULL, 11, NULL, 2),
(13, 'little_act', 'Take a 20-minute screen break', 'Step away from phones, TVs, and laptops to rest your eyes and posture.', NULL, 11, NULL, 3),
(14, 'little_act', 'Drink 6–8 glasses of water today', 'Keep a bottle nearby during classes, driving shifts, or office work.', NULL, 11, NULL, 4),
(15, 'little_act', 'Do 3 minutes of shoulder & neck stretches', 'Gently release tension built up from sitting, studying, or driving.', NULL, 11, NULL, 5),

(16, 'kindness_act', 'Listen without interrupting', 'Give someone in your family or workplace 5 minutes of undivided, patient attention.', NULL, 11, NULL, 1),
(17, 'kindness_act', 'Thank someone whose work often goes unnoticed', 'Say a warm thank you to a bus driver, delivery partner, security staff, or cleaner.', NULL, 11, NULL, 2),
(18, 'kindness_act', 'Send an encouraging note to a friend under stress', 'Remind a classmate or colleague that they are doing their best and you are cheering for them.', NULL, 11, NULL, 3),
(19, 'kindness_act', 'Speak kindly to yourself today', 'Replace one self-critical thought with a fair, supportive statement.', NULL, 11, NULL, 4),

(20, 'myth_fact', 'Mental health concerns are a sign of personal weakness.', 'Mental health conditions are real health experiences influenced by biology, life stress, environment, and support — never a character flaw or weakness.', '{"status":"Myth"}', 11, NULL, 1),
(21, 'myth_fact', 'Talking openly about distress makes things worse.', 'Safe, compassionate conversations reduce isolation and often help people seek timely, appropriate support.', '{"status":"Myth"}', 11, NULL, 2),
(22, 'myth_fact', 'Only people with severe diagnoses need to care for mental well-being.', 'Just like physical health, every person benefits from rest, connection, stress management, and supportive habits.', '{"status":"Myth"}', 11, NULL, 3),
(23, 'myth_fact', 'Seeking help early improves recovery and daily quality of life.', 'Reaching out to trained counsellors, doctors, or verified helplines early makes support much more effective.', '{"status":"Fact"}', 11, NULL, 4),
(24, 'myth_fact', 'Self-care alone cures all clinical mental health conditions.', 'Self-care supports everyday resilience, but clinical conditions like persistent depression or severe anxiety require qualified professional evaluation and care.', '{"status":"Myth"}', 11, NULL, 5),
(25, 'myth_fact', 'Mental health affects students, workers, drivers, farmers, and seniors alike.', 'Mental well-being matters across every age, occupation, income group, and community.', '{"status":"Fact"}', 11, NULL, 6),

(26, 'glossary', 'Mental Well-being', 'A state of emotional, psychological, and social balance in which a person can cope with everyday stresses, work productively, and contribute to their community.', NULL, 11, NULL, 1),
(27, 'glossary', 'Stress', 'The body and mind''s natural response to demanding situations, deadlines, financial worries, or sudden life changes.', NULL, 11, NULL, 2),
(28, 'glossary', 'Burnout', 'A state of physical, emotional, and mental exhaustion caused by prolonged or unmanaged workplace, caregiving, or academic stress.', NULL, 11, NULL, 3),
(29, 'glossary', 'Stigma', 'Negative stereotypes or unfair judgement directed toward people experiencing mental health challenges, which often prevents them from seeking help.', NULL, 11, NULL, 4),
(30, 'glossary', 'Grounding', 'Simple sensory techniques (such as 5-4-3-2-1) that help bring attention back to the present moment when feeling overwhelmed.', NULL, 11, NULL, 5),
(31, 'glossary', 'Psychiatrist', 'A qualified medical doctor (MBBS + MD/DPM) trained to diagnose mental health conditions and prescribe medical treatment alongside therapy.', NULL, 11, NULL, 6),
(32, 'glossary', 'Clinical Psychologist', 'A qualified specialist (often RCI-registered in India) trained in psychological assessment and evidence-based therapies such as CBT.', NULL, 11, NULL, 7),
(33, 'glossary', 'Tele-MANAS', 'India''s 24/7 toll-free National Tele Mental Health Helpline (14416 / 1800-891-4416) managed by MoHFW with NIMHANS as apex centre.', NULL, 11, NULL, 8),

(34, 'poster', 'It Is Okay to Ask for Help – Verified Helplines Poster', 'Printable A4 community awareness poster featuring Tele-MANAS (14416), KIRAN (1800-599-0019), and ELEVATE''s supportive message for noticeboards and campuses.', '{"format":"Printable SVG/HTML","language":"English & Regional"}', 11, '/assets/posters/poster-ask-for-help.html', 1),
(35, 'poster', '5-4-3-2-1 Grounding & Calm Breathing Poster', 'Classroom and workplace wall poster explaining simple grounding and box breathing steps.', '{"format":"Printable SVG/HTML","language":"English"}', 11, '/assets/posters/poster-grounding-breathing.html', 2),
(36, 'guide', 'Student & Exam Well-Being Pocket Guide', 'Practical guide on study-life balance, healthy sleep before exams, and managing academic pressure without burnout.', '{"format":"Printable Guide"}', 11, '/assets/posters/guide-student-wellbeing.html', 3),
(37, 'guide', 'Family & Workplace Support Conversation Guide', 'How parents, friends, and supervisors can listen calmly without judgement and connect loved ones to verified care.', '{"format":"Printable Guide"}', 11, '/assets/posters/guide-supporting-others.html', 4),

(38, 'video_config', 'ELEVATE 1-Minute Introduction Video', 'What mental health is, why it matters for every generation and profession, and how ELEVATE helps.', '{"videoUrl":"","durationSeconds":60,"caption":"CIT Gubbi CSE Societal Project – 1-Minute Introduction"}', 11, '', 1);

-- Community Activities (Clearly marked is_sample=1 where illustrative CIT Gubbi societal outreach templates)
INSERT IGNORE INTO activities (
  id, title, activity_type, category_id, event_date, location, summary, details,
  image_url, image_alt, is_sample, is_published
) VALUES
(1, '[Sample Initiative] Campus Mental Health & Exam Calm Workshop', 'college_activity', 12, '2026-12-20', 'CIT Campus, Gubbi, Tumakuru',
 'Student-led interactive session introducing healthy study routines, breathing tools, and Tele-MANAS 14416 awareness for engineering undergraduates.',
 'Sample societal project template organized by CSE students at Channabasaveshwara Institute of Technology (CIT), Gubbi to promote peer support and share verified helpline cards.',
 '/assets/images/students.jpg', 'College students participating in a supportive campus wellness session', 1, 1),

(2, '[Sample Initiative] Rural & Farmer Well-being Outreach Camp', 'outreach', 12, '2026-12-28', 'Gubbi Taluk Community Hall, Karnataka',
 'Multilingual Kannada & English awareness drive sharing practical stress management and local Karnataka / national helpline contacts.',
 'Community-focused awareness material designed to make mental health resources accessible in Kannada without stigma.',
 '/assets/images/farmers.jpg', 'Farmers and rural community members in peaceful green fields', 1, 1),

(3, '[Sample Initiative] Drivers & Delivery Partners Hydration & Rest Awareness Drive', 'outreach', 12, '2027-01-05', 'Tumakuru Bus Stand & Auto Stand',
 'Sharing pocket cards on sleep hygiene, shoulder stretches during breaks, and free 24/7 Kannada/Hindi helpline access.',
 'Focused on practical physical and emotional wellness tips tailored for long-hour road workers.',
 '/assets/images/auto_driver.jpg', 'Auto rickshaw driver resting peacefully during a short break', 1, 1),

(4, '[Sample Reflection] Story of Hope: Learning That Rest and Conversation Help', 'story_of_hope', 12, '2026-12-10', 'Illustrative Community Reflection',
 'An illustrative, anonymized reflection showing how speaking with a trusted mentor and reaching out to a counsellor helped a final-year student regain balance.',
 'Note: Shared purely as an educational, non-clinical illustration of help-seeking. Every recovery journey is unique, and qualified professionals provide individualized care.',
 '/assets/images/support_friends.jpg', 'Two friends talking supportively in a calm outdoor space', 1, 1);

-- Educational FAQs
INSERT IGNORE INTO faqs (id, topic_slug, question, answer, category_id, sort_order) VALUES
(1, 'stress', 'Is all stress harmful?', 'No. Short-term stress can help us prepare for an exam or respond to an urgent task. Stress becomes concerning when it stays intense for weeks without enough rest or recovery.', 13, 1),
(2, 'anxiety', 'When should I speak to a professional about anxiety?', 'If worry feels constant, disrupts sleep, causes frequent panic sensations, or stops you from attending school, work, or daily activities, consulting a doctor or mental health professional is helpful.', 13, 2),
(3, 'depression', 'Is depression just feeling sad for a day?', 'No. Everyone feels sad sometimes, which is natural. Depression involves persistent low mood, loss of interest, or exhaustion lasting two weeks or more that affects daily functioning and warrants professional evaluation.', 13, 3),
(4, 'student-mental-health', 'Does ELEVATE diagnose students or give scores?', 'No. ELEVATE is an educational awareness platform. All quizzes and check-ins are purely informative and never diagnose or calculate mental health risk scores.', 13, 4),
(5, 'workplace-stress', 'How can workplaces support mental well-being?', 'Clear expectations, respectful communication, realistic deadlines, scheduled rest breaks, and stigma-free awareness of confidential support resources help create healthier workplaces.', 13, 5),
(6, 'sleep-and-mental-health', 'How does sleep connect to emotional well-being?', 'Consistent, restful sleep helps the brain regulate emotions, focus, and stress hormones. Poor sleep and emotional strain often reinforce each other, so gentle bedtime routines help.', 13, 6),
(7, 'general', 'Are the helplines on ELEVATE free and confidential?', 'Government helplines like Tele-MANAS (14416) and KIRAN (1800-599-0019) are toll-free and confidential. Other NGO services list their exact hours and details on each card and official website.', 13, 7),
(8, 'general', 'Does ELEVATE store my Personal Journal entries on a server?', 'No. Personal Journal entries, Worry-to-Action notes, and Habit Tracker items stay strictly on your own device in browser localStorage and are never uploaded to our server.', 13, 8);

-- Core Multilingual Translations in MySQL (English, Kannada, Hindi, Telugu, Tamil, Malayalam)
INSERT IGNORE INTO translations (translation_key, lang_code, translated_text, context_group) VALUES
('nav.home', 'en', 'Home', 'nav'),
('nav.home', 'kn', 'ಮುಖಪುಟ', 'nav'),
('nav.home', 'hi', 'होम', 'nav'),
('nav.home', 'te', 'హోమ్', 'nav'),
('nav.home', 'ta', 'முகப்பு', 'nav'),
('nav.home', 'ml', 'ഹോം', 'nav'),

('nav.understand', 'en', 'Understand Mental Health', 'nav'),
('nav.understand', 'kn', 'ಮಾನಸಿಕ ಆರೋಗ್ಯ ತಿಳಿಯಿರಿ', 'nav'),
('nav.understand', 'hi', 'मानसिक स्वास्थ्य को समझें', 'nav'),
('nav.understand', 'te', 'మానసిక ఆరోగ్యాన్ని అర్థం చేసుకోండి', 'nav'),
('nav.understand', 'ta', 'மனநலத்தை அறிந்துகொள்ளுங்கள்', 'nav'),
('nav.understand', 'ml', 'മാനസികാരോഗ്യം മനസ്സിലാക്കുക', 'nav'),

('nav.wellness', 'en', 'Wellness Corner', 'nav'),
('nav.wellness', 'kn', 'ಸ್ವಾಸ್ಥ್ಯ ಮೂಲೆ', 'nav'),
('nav.wellness', 'hi', 'वेलनेस कॉर्नर', 'nav'),
('nav.wellness', 'te', 'వెల్‌నెస్ కార్నర్', 'nav'),
('nav.wellness', 'ta', 'நல்வாழ்வு மூலை', 'nav'),
('nav.wellness', 'ml', 'വെൽനസ് കോർണർ', 'nav'),

('nav.everyone', 'en', 'Mental Health for Everyone', 'nav'),
('nav.everyone', 'kn', 'ಎಲ್ಲರಿಗೂ ಮಾನಸಿಕ ಆರೋಗ್ಯ', 'nav'),
('nav.everyone', 'hi', 'सभी के लिए मानसिक स्वास्थ्य', 'nav'),
('nav.everyone', 'te', 'అందరికీ మానసిక ఆరోగ్యం', 'nav'),
('nav.everyone', 'ta', 'அனைவருக்கும் மனநலம்', 'nav'),
('nav.everyone', 'ml', 'എല്ലാവർക്കും മാനസികാരോഗ്യം', 'nav'),

('nav.findHelp', 'en', 'Find Help', 'nav'),
('nav.findHelp', 'kn', 'ಸಹಾಯ ಪಡೆಯಿರಿ', 'nav'),
('nav.findHelp', 'hi', 'सहायता खोजें', 'nav'),
('nav.findHelp', 'te', 'సహాయం పొందండి', 'nav'),
('nav.findHelp', 'ta', 'உதவி பெறுங்கள்', 'nav'),
('nav.findHelp', 'ml', 'സഹായം കണ്ടെത്തുക', 'nav'),

('nav.mindwatch', 'en', 'MindWatch', 'nav'),
('nav.mindwatch', 'kn', 'ಮೈಂಡ್‌ವಾಚ್', 'nav'),
('nav.mindwatch', 'hi', 'माइंडवॉच', 'nav'),
('nav.mindwatch', 'te', 'మైండ్‌వాచ్', 'nav'),
('nav.mindwatch', 'ta', 'மைண்ட்வாட்ச்', 'nav'),
('nav.mindwatch', 'ml', 'മൈൻഡ്‌വാച്ച്', 'nav'),

('nav.community', 'en', 'Our Community', 'nav'),
('nav.community', 'kn', 'ನಮ್ಮ ಸಮುದಾಯ', 'nav'),
('nav.community', 'hi', 'हमारा समुदाय', 'nav'),
('nav.community', 'te', 'మా కమ్యూనిటీ', 'nav'),
('nav.community', 'ta', 'எங்கள் சமூகம்', 'nav'),
('nav.community', 'ml', 'നമ്മുടെ സമൂഹം', 'nav'),

('nav.about', 'en', 'About Us', 'nav'),
('nav.about', 'kn', 'ನಮ್ಮ ಬಗ್ಗೆ', 'nav'),
('nav.about', 'hi', 'हमारे बारे में', 'nav'),
('nav.about', 'te', 'మా గురించి', 'nav'),
('nav.about', 'ta', 'எங்களைப் பற்றி', 'nav'),
('nav.about', 'ml', 'ഞങ്ങളെക്കുറിച്ച്', 'nav'),

('hero.tagline', 'en', 'Every Person. Every Profession. Every Generation.', 'hero'),
('hero.tagline', 'kn', 'ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿ. ಪ್ರತಿಯೊಂದು ವೃತ್ತಿ. ಪ್ರತಿಯೊಂದು ತಲೆಮಾರು.', 'hero'),
('hero.tagline', 'hi', 'हर व्यक्ति। हर पेशा। हर पीढ़ी।', 'hero'),
('hero.tagline', 'te', 'ప్రతి వ్యక్తి. ప్రతి వృత్తి. ప్రతి తరం.', 'hero'),
('hero.tagline', 'ta', 'ஒவ்வொரு நபரும். ஒவ்வொரு தொழிலும். ஒவ்வொரு தலைமுறையும்.', 'hero'),
('hero.tagline', 'ml', 'ഓരോ വ്യക്തിയും. ഓരോ തൊഴിലും. ഓരോ തലമുറയും.', 'hero');
