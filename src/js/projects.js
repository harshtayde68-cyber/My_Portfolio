export const projects = [
  {
    title: 'LogMind AI',
    category: 'Incident analysis',
    description: 'A log-analysis workspace that groups incidents, prioritizes failures, and matches them with past solutions.',
    technologies: ['React', 'JavaScript', 'CSS'],
    previewClass: 'logmind',
    image: {
      src: 'assets/projects/logmind.webp',
      small: 'assets/projects/logmind-560.webp',
      alt: 'LogMind AI overview with incident counts and severity charts.',
    },
    contribution: 'I built the dashboard and log-upload interface for the hackathon prototype.',
    repository: 'https://github.com/harshtayde68-cyber/LogMind-Ai',
    demo: 'https://logmind-ai.web.app/',
  },
  {
    title: 'TravelMate',
    category: 'Travel planning',
    description: 'Built with my hackathon team, Tripzy brings Indian destinations, local guides, and the TravelMate AI trip planner into one place.',
    technologies: ['JavaScript', 'FastAPI', 'LangChain'],
    previewClass: 'travelmate',
    image: {
      src: 'assets/projects/travelmate.webp',
      small: 'assets/projects/travelmate-560.webp',
      alt: 'Tripzy’s destination discovery homepage.',
    },
    repository: 'https://github.com/harshtayde68-cyber/TravelMate',
    demo: 'https://tripzy-travelmate.onrender.com/',
  },
  {
    title: 'FIZZL: Tilt Board',
    category: 'Browser game',
    description: 'A wooden labyrinth in the browser. Guide a marble through 20 boards using a phone’s tilt sensors, a gamepad, or the keyboard.',
    technologies: ['JavaScript', 'Canvas', 'Gamepad API'],
    previewClass: 'fizzl',
    image: {
      src: 'assets/projects/fizzl.webp',
      small: 'assets/projects/fizzl-560.webp',
      alt: 'The first FIZZL wooden maze, with bottle caps and tilt controls.',
    },
    repository: 'https://github.com/harshtayde68-cyber/FIZZL-Tilt_Board',
    demo: 'https://board12-five.vercel.app/',
  },
  {
    title: 'Aster',
    category: 'Crypto dashboard',
    description: 'A digital asset dashboard with interactive charts, a market overview, and a portfolio built around fictional sample data.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    previewClass: 'aster',
    image: {
      src: 'assets/projects/aster.webp',
      small: 'assets/projects/aster-560.webp',
      alt: 'Aster’s digital asset overview and interactive price chart.',
    },
    repository: 'https://github.com/harshtayde68-cyber/Aster',
  },
  {
    title: 'StudentPay',
    category: 'Personal finance',
    description: 'A student expense tracker for recording purchases, setting a monthly budget, and reviewing weekly and monthly spending.',
    technologies: ['JavaScript', 'Web Storage', 'Firebase Auth'],
    previewClass: 'studentpay',
    image: {
      src: 'assets/projects/studentpay.webp',
      small: 'assets/projects/studentpay-560.webp',
      alt: 'The StudentPay sign-in interface.',
    },
    repository: 'https://github.com/harshtayde68-cyber/StudentPay-_Student_expense_tracker',
    demo: 'https://studentpay-2326.web.app/',
  },
  {
    title: 'Java Lab',
    category: 'Problem-solving',
    description: 'My Java lab notebook, with small programs for stack operations, string reversal, and balanced bracket checks.',
    technologies: ['Java', 'Data structures'],
    previewClass: 'java',
    code: {
      filename: 'Q2.java',
      source: `Stack<Character> st = new Stack<>();

for (int i = 0; i < s.length(); i++) {
    st.push(s.charAt(i));
}`,
    },
    repository: 'https://github.com/harshtayde68-cyber/JAVA_LAB',
  },
];
