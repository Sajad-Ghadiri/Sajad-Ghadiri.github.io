/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for everything on the homepage.
 *  Edit this file to update bio, education, experience, skills, honors, etc.
 *  Projects live in src/content/projects/*.md, posts in src/content/posts/*.md,
 *  gallery captions in src/data/gallery.ts.
 *
 *  Search for "TODO" to find every value that still needs your confirmation.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type IconName =
  | 'mail' | 'github' | 'linkedin' | 'scholar' | 'orcid' | 'school' | 'pin'
  | 'robot' | 'control' | 'brain' | 'chip' | 'code' | 'tool' | 'factory';

export interface ProfileLink {
  label: string;
  url: string;
  icon: IconName;
}

export interface TimelineItem {
  title: string;
  org: string;
  /** Optional organisation website. */
  orgUrl?: string;
  location?: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM; omit for "Present"
  /** Plain text or simple inline HTML. */
  summary?: string;
  bullets?: string[];
  tags?: string[];
}

export const profile = {
  name: 'Sajad Ghadiri',
  /** Short headline under your name. Keep it identical to your LinkedIn headline. */
  role: 'M.Sc. Automation & Control Engineering · Robotics, Control & Machine Learning',
  location: 'Milan, Italy',
  email: 'ghadiriisajad@gmail.com',
  /** One sentence for Google results and link previews (≈150 characters). */
  description:
    'Sajad Ghadiri — M.Sc. student in Automation and Control Engineering at Politecnico di Milano. Robotics, control and machine learning. Open to internships from March 2027.',

  /**
   * "Open to work" banner. This is what recruiters scan first: say WHAT, WHERE, and WHEN.
   * Set `enabled: false` to hide it.
   */
  availability: {
    enabled: true,
    text: 'Open to internships in robotics, control systems and machine learning',
    detail: 'March – July 2027 · Milan, Italy',
  },

  organizations: [
    { name: 'Politecnico di Milano', url: 'https://www.polimi.it/en' },
    { name: 'Amirkabir University of Technology', url: 'https://aut.ac.ir/en' },
  ],

  links: [
    { label: 'Email', url: 'mailto:ghadiriisajad@gmail.com', icon: 'mail' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sajad-ghadiri-222797189/', icon: 'linkedin' },
    { label: 'GitHub', url: 'https://github.com/Sajad-Ghadiri', icon: 'github' },
    // TODO: uncomment when you have them
    // { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=XXXX', icon: 'scholar' },
    // { label: 'ORCID', url: 'https://orcid.org/0000-0000-0000-0000', icon: 'orcid' },
  ] satisfies ProfileLink[],

  /** Professional interests shown as chips in the hero. Broad on purpose: control applies across industries. */
  interests: [
    'Robotics & Autonomous Systems',
    'Control Systems',
    'Process Control & Instrumentation',
    'Energy Systems',
    'Machine Learning',
    'Computer Vision',
    'Industrial Automation',
    'IoT & Embedded Systems',
  ],

  /** Bio paragraphs (inline HTML allowed). Written in third person reads well to recruiters; first person feels warmer. Pick one. */
  bio: [
    'I am an M.Sc. student in <b>Automation and Control Engineering</b> at <b>Politecnico di Milano</b>. I came to control engineering from physics and mathematics, and I like the point where theory meets hardware: models, controllers and the robots that run them.',
    'At <b>Amirkabir University of Technology</b> (B.Sc. Electrical Engineering, Control Systems) I designed and built a <b>12-DoF quadruped robot</b> with on-board vision for my thesis, worked as a control engineer on a <b>painter robot</b> at intelliCo, and taught linear algebra and linear control as a teaching assistant.',
    'At Polimi I am extending this toward <b>autonomous mobile robots</b>, IoT and machine learning. I am looking for an <b>internship</b> where control and learning methods have to work on real systems, whether that is a robot, an energy plant, a process line or an instrument.',
  ],

  /** Big-number cards. Recruiters remember numbers. TODO: add Polimi-era results when you have them. */
  highlights: [
    { value: 'Top 0.2%', label: 'National entrance exam', detail: 'among 144,437 participants in the Iranian university entrance exam' },
    { value: '12 DoF', label: 'Quadruped built from scratch', detail: 'B.Sc. thesis: SolidWorks design, 3D printing, STM32 + ESP32-CAM, OpenCV obstacle avoidance' },
    { value: '3.8 / 4', label: 'Last-two-years GPA', detail: 'B.Sc. Electrical Engineering (Control), Amirkabir University of Technology' },
    { value: '15 mo', label: 'Industry R&D', detail: 'control engineer on a painter robot at intelliCo LLC (STM32, servos, mechanics)' },
  ],

  education: [
    {
      title: 'M.Sc. Automation and Control Engineering',
      org: 'Politecnico di Milano',
      orgUrl: 'https://www.polimi.it/en',
      location: 'Milan, Italy',
      start: '2025-09',
      // summary: 'Track: …', // TODO: add your study track/orientation if it helps your positioning
      bullets: [
        'Internet of Things course: power-consumption optimisation (Wokwi) and packet-sniffing challenges',
        // TODO: GPA so far, relevant courses, scholarship (e.g. DSU / Polimi merit), thesis topic & supervisor
      ],
    },
    {
      title: 'B.Sc. Electrical Engineering — Control Systems',
      org: 'Amirkabir University of Technology (Tehran Polytechnic)',
      orgUrl: 'https://aut.ac.ir/en',
      location: 'Tehran, Iran',
      start: '2018-09',
      end: '2023-08',
      bullets: [
        'GPA 3.72/4 (17.2/20); last two years 3.8/4 (17.4/20)',
        'Thesis: <i>Design and manufacturing of a quadruped robot and implementation of a path-planning algorithm, improved with image processing</i>',
        'Advisor: Dr. Mohammad A. Khosravi',
      ],
    },
    {
      title: 'Diploma in Mathematics and Physics',
      org: 'Modarress Private High School',
      location: 'Tehran, Iran',
      start: '2014-09',
      end: '2018-06',
      summary: 'GPA 19.69/20 · tuition waiver for 1st place in the school entrance exam',
    },
  ] satisfies TimelineItem[],

  experience: [
    {
      title: 'Research Assistant',
      org: 'Interactive Robotics Laboratory (InRoLab), Amirkabir University of Technology',
      orgUrl: 'https://inrolab.ir/',
      location: 'Tehran, Iran',
      start: '2023', // year-only dates are fine; use YYYY-MM when you know the month
      end: '2024',
      bullets: [
        'Presented an internal seminar on <a href="/uploads/llm-applications-talk.pdf">applications of Large Language Models</a> (Dec 2023).',
      ],
      tags: ['Robotics', 'AI'],
    },
    {
      title: 'Student Committee Member · Session Chair · Reviewer',
      org: 'ICROM — International Conference on Robotics and Mechatronics',
      orgUrl: 'http://www.icrom.ir',
      location: 'Tehran, Iran',
      start: '2020',
      end: '2023',
      bullets: [
        '<b>2020:</b> member of the student committee.',
        '<b>2021:</b> chaired a presentation session.',
        '<b>2023:</b> peer reviewer for submitted papers.',
      ],
      tags: ['Academic service', 'Peer review'],
    },
    {
      title: 'Control Engineer · R&D (Internship)',
      org: 'intelliCo LLC',
      location: 'Tehran, Iran',
      start: '2021-08',
      end: '2022-11',
      bullets: [
        'Worked on the early research stages of a <b>painter robot</b>: colour-mixing mechanism and mechanical parts.',
        'Developed embedded control for servomotors on <b>STM32 (ARM Cortex-M)</b> microcontrollers.',
        'Took part in mechanical design projects and hands-on prototyping.',
      ],
      tags: ['STM32', 'Embedded C', 'Servo control', 'Mechanical design'],
    },
  ] satisfies TimelineItem[],

  teaching: [
    {
      title: 'Teaching Assistant — Linear Algebra',
      org: 'EE Department, Amirkabir University of Technology',
      start: '2022-01',
      end: '2022-06',
      summary: 'Instructor: <a class="quiet-link" href="https://scholar.google.com/citations?user=jPxFy5MAAAAJ&hl=en" target="_blank" rel="noopener">Dr. H. Atrianfar</a>. Wrote and graded homework, built MATLAB & Python exercises, ran student support.',
    },
    {
      title: 'Teaching Assistant — Linear Control Systems',
      org: 'EE Department, Amirkabir University of Technology',
      start: '2021-09',
      end: '2022-01',
      summary: 'Instructor: <a class="quiet-link" href="https://scholar.google.com/citations?user=gJSDVtwAAAAJ&hl=en" target="_blank" rel="noopener">Dr. I. Sharifi</a>. MATLAB educator; created and managed homework.',
    },
  ] satisfies TimelineItem[],

  skills: [
    { name: 'Control & Robotics', icon: 'control', items: ['State-space & observer design', 'PID / fuzzy control', 'Robot kinematics (DH, IK, Jacobian)', 'Mobile robots', 'MIMO decoupling'] },
    { name: 'AI & Vision', icon: 'brain', items: ['TensorFlow', 'scikit-learn', 'CNNs', 'OpenCV', 'NumPy / Pandas'] },
    { name: 'Programming', icon: 'code', items: ['Python', 'C / C++', 'MATLAB', 'JavaScript / React', 'VHDL', 'LaTeX', 'Git', 'Linux'] },
    { name: 'Embedded & IoT', icon: 'chip', items: ['STM32 (CubeMX, Keil)', 'ESP32', 'Arduino', 'Wokwi', 'Proteus'] },
    { name: 'Industrial Automation', icon: 'factory', items: ['PLC (Kinco, Siemens SIMATIC)', 'Process control', 'Instrumentation'] },
    { name: 'Design & Simulation', icon: 'tool', items: ['Simulink', 'SolidWorks', '3D printing', 'Visual Studio'] },
    // TODO: add ROS 2? Gazebo? PyTorch? Only list what you can defend in an interview.
  ] satisfies { name: string; icon: IconName; items: string[] }[],

  honors: [
    { title: 'Top 0.2% in the national university entrance exam', detail: 'among 144,437 participants', year: '2018' },
    { title: 'Ranked 7th in Control Systems', detail: 'Electrical Engineering, Amirkabir University of Technology, among 40+ students', year: '2023' },
    { title: '1st place, school entrance exam', detail: 'tuition waiver, Modarress High School', year: '2014' },
    // TODO: Polimi scholarships / awards
  ],

  languages: [
    { name: 'Persian', level: 'Native', percent: 100 },
    { name: 'English', level: 'Professional · IELTS Academic 6.5', percent: 80 },
    { name: 'Italian', level: 'Elementary (A2)', percent: 30 },
  ],

  hobbies: ['Hiking & mountains', 'Camping', 'Travel photography', 'Cooking for friends'], // TODO

  license: { name: 'CC BY-NC-ND 4.0', url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/' },
};
