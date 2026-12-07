// Recovered from Portfolio (Full), Grundfos page 1:2. This is reference content,
// not a live event programme or a verified employee directory.
export type GuideEvent = { id: string; kind: string; title: string; speaker: string; time: string; agenda?: string; venue?: string; address?: string; detailTime?: string };
export type ScheduleSection = { name: string; events: GuideEvent[] };
function event(id: string, kind: string, title: string, speaker: string, time: string): GuideEvent { return { id, kind, title, speaker, time }; }
export const todaySections: ScheduleSection[] = [
  { name: 'Morning', events: [
    { ...event('infrastructure', 'Strategy Session', 'Driving Innovation in IT Infrastructure', 'Sarah Johnson', '09:00 AM - 10:00 AM'), detailTime: '09:00 AM - 12:00 PM', venue: 'Poul Due Jensen Academy, Room 2', address: 'Poul Due Jensens Vej 21, 8850 Bjerringbro', agenda: 'Join Sarah Johnson as she discusses the evolving landscape of digital transformation within the Information Solutions department, highlighting key strategies for leveraging emerging technologies to drive business success.' },
    event('privacy', 'Workshop', 'Implementing Robust Data Privacy Measures', 'Linda Thompson', '10:15 AM - 11:15 AM'),
    event('cloud', 'Tech Demo', 'Cloud Solutions for Scalable Business Growth', 'David Kim', '11:30 AM - 12:30 PM'),
  ] },
  { name: 'Afternoon', events: [
    event('automation', 'Breakout Session', 'Optimizing IT Operations with Automation', 'Susan Patel', '1:30 PM - 2:30 PM'),
    event('collaboration', 'Roundtable', 'Global Collaboration: Bridging Time Zones and Cultures', 'Alex Morgan', '2:45 PM - 3:45 PM'),
    event('cybersecurity', 'Panel Discussion', 'Navigating the Future of Cybersecurity', 'Mark Stevens, Linda Thompson, Emily Zhang', '4:00 PM - 5:00 PM'),
  ] },
  { name: 'Evening', events: [event('ai', 'Interactive Q&A', 'The Role of AI in Tomorrow’s IT Solutions', 'TBA', '6:00 PM - 7:00 PM')] },
];
// Day screen 1:42388 is Monday; do not duplicate it onto undocumented weekdays.
export const mondaySections: ScheduleSection[] = [
  { name: 'Morning', events: [
    event('transformation', 'Keynote', 'Navigating Digital Transformation in Information Solutions', 'Sarah Johnson', '09:00 AM - 10:00 AM'),
    event('data', 'Breakout Session', 'Optimizing Data Management for Global Operations', 'David Lee', '10:15 AM - 11:15 AM'),
    event('resilience', 'Workshop', 'Improving IT Infrastructure Resilience', 'Michael Green', '11:30 AM - 12:30 PM'),
  ] },
  { name: 'Afternoon', events: [
    event('future', 'Panel Discussion', 'The Future of Information Solutions: Trends and Predictions', 'Rachel Adams, Michael Green, Laura Chen', '1:30 PM - 2:30 PM'),
    event('departments', 'Roundtable', 'Collaborative Strategies for Cross-Departmental Success', 'Rachel Adams, Michael Green, Laura Chen', '1:30 PM - 2:30 PM'),
  ] },
  { name: 'Evening', events: [] },
];
export const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;
export type Day = typeof week[number];
export type GuidePerson = { id: string; name: string; role?: string; department?: string; country?: string; bio?: string; excerpt?: string };
export const people: GuidePerson[] = [
  { id: 'sarah', name: 'Sarah Johnson', role: 'Head of IT Operations', department: 'IT Operations (9101)', country: 'USA', bio: 'Efficiency and optimization are my focus areas in IT operations. When I’m not working, I’m usually running marathons or trying out new coffee blends. I’m excited to connect with others who are passionate about automation and operational excellence.' },
  { id: 'david', name: 'David Lee', excerpt: 'I specialize in designing cloud solutions that scale with business growth. Outside of work, you’ll find me exploring new…' }, { id: 'rachel', name: 'Rachel Adams', excerpt: 'With over 15 years in data privacy, I’m committed to helping organizations navigate the complex world of…' }, { id: 'michael', name: 'Michael Green', excerpt: 'Global collaboration and IT innovation are at the heart of what I do. I’m also a big fan of cultural experiences, and I love to learn…' }, { id: 'mark', name: 'Mark Stevens', excerpt: 'With a focus on building resilient and scalable IT infrastructure…' },
];
export const allEvents = [...todaySections, ...mondaySections].flatMap(section => section.events);
export type StartView = 'today' | 'week' | 'people' | 'login' | 'registered' | 'event' | 'profile';
export function parseStartView(value: unknown): StartView { return typeof value === 'string' && ['today', 'week', 'people', 'login', 'registered', 'event', 'profile'].includes(value) ? value as StartView : 'today'; }
export function searchPeople(query: string) { const term = query.trim().toLocaleLowerCase(); return people.filter(person => `${person.name} ${person.role ?? ''} ${person.department ?? ''} ${person.country ?? ''}`.toLocaleLowerCase().includes(term)); }
