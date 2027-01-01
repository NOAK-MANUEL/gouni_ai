const site = "https://gouni.edu.ng";

// pages on the main site
const paths = [
  // about
  "about-us", "history-of-godfrey-okoye-university", "administration", "scorecard", "rankings",
  "accreditation", "liaison-offices", "location", "contact-2", "university-lake",
  "gouni-teaching-hospital", "achievers-corner", "media-news", "institutional-collaborations",
  "recruitment", "personnel/rev-fr-prof-dr-christian-anieke",
  // admissions, courses, fees
  "fill-admission-form", "all-courses", "how-to-make-payment", "scholarships",
  // academics
  "faculty-of-education", "exams-and-records", "entrepreneurship", "academic-calendar",
  "lecture-time-table", "exam-timetable", "summer-exam-timetable", "nysc", "downloads",
  // campus
  "request-hostel-accommodation", "hostel-accommodation",
  // directorates
  "directorates", "directorate-of-academic-planning", "directorate-of-medical-services",
  "directorate-of-university-research-publications-and-rankings",
  "directorate-of-alternative-energy-research-and-use", "directorate-of-ethics",
  "directorate-of-linkages-and-international-collaboration",
  "directorate-of-spirituality-and-inter-religious-dialogue", "directorate-of-ict",
  "directorate-of-sports", "directorate-of-student-mentorship-and-parent-relations",
  "directorate-of-research-and-innovation",
  // publications
  "ijcss", "international-journal-of-education-ijoe", "oer", "inaugural-lectures",
  "godfrey-okoye-university-wide-artificial-intelligence-ai-policy",
  // group of institutions
  "nursery-primary-school", "nanny-education",
];

export const urls: string[] = [
  `${site}/`,
  ...paths.map((p) => `${site}/${p}/`),
  
  "https://fees.gouni.edu.ng/",
  "https://pg.gouni.edu.ng/",
  "https://doe.gouni.edu.ng/",
  "https://dicom.gouni.edu.ng/",
  "https://library.gouni.edu.ng/",
  "http://libraries.gouni.edu.ng/",
  "http://eprints.gouni.edu.ng/",
  "https://gojournals.gouni.edu.ng/index.php/gouijoe",
];