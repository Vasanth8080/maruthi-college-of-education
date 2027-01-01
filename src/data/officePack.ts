/** College office's information sheets and photographs received 31 December 2026.
 * Recovered selectively from earlier PR #13, with corroborating group PR #42.
 * The office supplied a provisional affiliation order, not evidence that its
 * four conditions have since been fulfilled. Do not equate it with recognition.
 */
export const officePack = {
  source: 'College office programme sheets, December 2026',
  affiliation: {
    order: 'TNTEU/R/Cont. Affln./2025/01669',
    date: '19 November 2025',
    period: '2025–26 to 2027–28',
    collegeCode: '11817',
    bed: 100,
    med: 50,
  },
  bedPedagogy: ['Tamil', 'English', 'Mathematics', 'Physical Science', 'Biological Science', 'History', 'Computer Science'],
  medSubjectOptions: ['Tamil', 'English', 'Mathematics', 'Physical Science', 'Biological Science', 'History', 'Computer Science', 'Commerce', 'Economics'],
  results: {
    bed: { batch: '2024–26', appeared: 75, passed: 65, percentage: '87%', distinction: 43, firstClass: 22 },
    med: { batch: '2024–26', appeared: 50, passed: 41, percentage: '82%', distinction: 41 },
  },
  medTopics: ['Teaching aptitude of B.Ed students', 'Problems faced by school students'],
} as const;
