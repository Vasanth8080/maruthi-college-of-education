/**
 * Photography and logos for Maruthi College of Education.
 */

export interface Photo {
  src: string;
  alt: string;
  srcset?: string;
}

const p = (src: string, alt: string): Photo => ({ src: `/images/${src}`, alt });

export const photos = {
  campusAerialFront: p('campus/aerial-front.webp', 'Aerial view of the Maruthi campus buildings and grounds, with hills in the background'),
  campusMain: p('campus/main-building.webp', 'Maruthi campus building with palm trees and lawns'),
  campusAerialWide: p('campus/aerial-wide.webp', 'Aerial view of the Maruthi campus on NH 79 near Attur'),
  buses: p('campus/buses.webp', 'Row of Maruthi school and college buses on campus'),
  lobby: p('campus/lobby.webp', 'Reception lobby in a Maruthi campus building'),
  corridor: p('campus/corridor.webp', 'Covered walkway beside a garden on the Maruthi campus'),
  entrance: p('campus/entrance-road.webp', 'Campus entrance from the highway'),
  campusGround: p('campus/aerial-ground.webp', 'Aerial view of the campus sports ground and main building, with hills behind'),

  eduBuilding: p('education/building.webp', 'Maruthi College of Education building'),
  eduStudentTeachers: p('education/student-teachers.webp', 'Student-teachers of Maruthi College of Education'),
  eduLanguageLab: p('education/language-lab.webp', 'Language lab with student-teachers at headset stations'),
  eduIct: p('education/ict-centre.webp', 'ICT resource centre at Maruthi College of Education'),
  eduLanguageRoom: p('education/language-lab-room.webp', 'Language lab at Maruthi College of Education'),
  eduLibrary: p('education/library.webp', 'Library at Maruthi College of Education'),
  eduReadingRoom: p('education/reading-room.webp', 'Reading room at Maruthi College of Education'),
  eduSeminarHall: p('education/seminar-hall.webp', 'Seminar hall at Maruthi College of Education'),
  eduBiologyLab: p('education/biology-lab.webp', 'Student-teachers using microscopes in the biology lab'),
  eduPsychologyLab: p('education/psychology-lab.webp', 'Psychology lab at Maruthi College of Education'),
  eduTeaching: p('education/teaching.webp', 'Student-teacher conducting a classroom session'),

  eduEnnum: p('news/coe/ennum-2024-certificates.webp', 'Student-teachers with their Ennum Ezhuthum certificates, September 2024'),
  eduAbacus: p('news/coe/abacus-2025-demo.webp', 'A trainer demonstrating an abacus in the seminar hall, February 2025'),
  eduActivityModels: p('news/coe/refresher-2024-paper.webp', 'Student-teachers with models they made from newspaper, February 2024'),
  eduNas: p('news/coe/nas-2024-training.webp', 'Student-teachers at survey training given by DIET faculty, November 2024'),
  eduPongal: p('news/coe/pongal-2024-courtyard.webp', 'Student-teachers and staff celebrating Pongal in the college courtyard'),
  eduTour: p('news/coe/ooty-2024.webp', 'Student-teachers on an educational tour to Ooty, April 2024'),
  eduConvocation: p('news/coe/convocation-2026-degree.webp', 'A graduate receiving a degree at the ninth convocation of Maruthi College of Education, July 2026'),
  eduMedViva: p('news/coe/med-viva-voce.webp', 'M.Ed students and staff in a group photograph outside the college building on viva-voce day'),
  eduMathsLab: p('education/maths-lab.webp', 'Maths lab with geometric models, an abacus and charts on the wall'),
  eduOoty2026: p('news/coe/ooty-2026.webp', 'Student-teachers and staff in a pine forest on the educational tour to Ooty, March 2026'),
  eduPongal2026: p('news/coe/pongal-2026.webp', 'Student-teachers and staff around the Pongal pot and kolam in the college courtyard, January 2026'),
  eduConvocationCeremony: p('news/coe/convocation-2026-ceremony.webp', 'Guests and the Principal on stage with a graduate holding her degree certificate at the ninth convocation, July 2026'),
  eduWomensDay: p('news/coe/womens-day-2025-ring.webp', 'Student-teachers around a Women’s Day courtyard drawing, March 2025'),

  lifePongal: p('life/pongal.webp', 'Students and staff celebrating Pongal on campus'),
  lifeKabaddi: p('life/kabaddi.webp', 'Maruthi kabaddi team receiving a trophy'),
  lifeFest: p('life/fest.webp', 'Large crowd of students at a Maruthi campus festival'),
} as const;

export const logos = {
  group: '/images/logos/group-240.png',
  groupMark: '/images/logos/group-mark.webp',
  groupOnDark: '/images/logos/group-on-dark-240.png',
  'college-of-education': '/images/logos/education-200.webp',
} as const;

export const ogImage = '/images/og/maruthi-campus.jpg';
export const ogImageAlt = 'Aerial view of the Maruthi College of Education campus on NH 79 near Attur';
