import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text, Column, Tag } from "@once-ui-system/core";

// ============================================================================
// SINGLE SOURCE OF TRUTH FOR RESUME
// Replace `public/Ronak_Resume.pdf` OR update this constant once to update
// your resume link everywhere across the portfolio (Home, About, Terminal, etc.)
// ============================================================================
export const RESUME_URL = "/Ronak_Resume.pdf";

const person: Person = {
  firstName: "Ronak",
  lastName: "Gupta",
  name: `Ronak Gupta`,
  role: "Computer Science Student",
  avatar: "/images/profile_photo.jpeg",
  email: "ronakgupta3305@gmail.com", // Replace with your email address
  location: "Asia/Kolkata", 
  languages: ["English"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about computer science and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/ronakgupta03", // Replace with your GitHub URL
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/ronak-gupta-760563215/", // Replace with your LinkedIn URL
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: "Ronak Gupta \u2014 Computer Science Student",
  description: "Portfolio of Ronak Gupta, showcasing systems, algorithms, and AI/ML projects.",
  headline: <>Computer science student building systems, exploring AI, and solving problems.</>,
  featured: {
    display: false,
    title: <></>,
    href: "",
  },
  subline: (
    <>
      I'm a 3rd-year computer science engineering student at VIPS-TC. I build technical projects to understand how software works beneath the abstractions, with interests spanning systems, AI/ML, algorithms, and competitive programming.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: "About \u2014 Ronak Gupta",
  description: `About ${person.name}, a Computer Science student at VIPS-TC`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a 3rd-year computer science engineering student at VIPS-TC interested in AI/ML, systems, and algorithms. I like building technical projects that force me to understand what is happening beneath the abstractions.
      </>
    ),
  },
  work: {
    display: true, 
    title: "Activities & Leadership",
    experiences: [
      {
        company: "Srijan",
        timeframe: "Present",
        role: "Corporate Affairs & Public Relations",
        achievements: [],
        images: [],
      },
      {
        company: "ADVAIT VSET",
        timeframe: "Past",
        role: "Technical Lead",
        achievements: [],
        images: [],
      },
      {
        company: "Freedom Employability Academy",
        timeframe: "Past",
        role: "Assistant to Facilitator and Mentor",
        achievements: [
          <>
            Supported a cohort of 20 students during training sessions by facilitating discussions and learning activities.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education & Certifications",
    institutions: [
      {
        name: "Vivekananda Institute of Professional Studies (VIPS-TC)",
        description: (
          <Column gap="4">
            <Text>B.Tech in Computer Science and Engineering &middot; 2024&ndash;2028</Text>
            <Text onBackground="neutral-alpha-medium">CGPA: 8.804</Text>
          </Column>
        ),
      },
      {
        name: "NPTEL",
        description: (
          <Column gap="4">
            <Text>Mathematical Foundations for ML &middot; IISc Bangalore &middot; Monsoon 2025</Text>
            <Text onBackground="neutral-alpha-medium">Elite Certificate</Text>
          </Column>
        ),
      },
      {
        name: "NPTEL",
        description: (
          <Text>Getting Started with Competitive Programming &middot; IIT Gandhinagar &middot; Spring 2025</Text>
        ),
      },
      {
        name: "IIT Roorkee",
        description: (
          <Text>Summer Training in Cyber Security and AI/ML &middot; June&ndash;July 2025</Text>
        ),
      },
      {
        name: "IOQM",
        description: (
          <Text>Indian Olympiad Qualifier in Mathematics &middot; 2023</Text>
        ),
      }
    ],
  },
  technical: {
    display: true, 
    title: "Technical skills",
    skills: [
      {
        title: "Programming",
        description: (
          <Row gap="16" wrap>
            {['C', 'C++', 'Python', 'Java', 'PHP', 'JavaScript', 'Assembly', 'Bash'].map(skill => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </Row>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Data & Databases",
        description: (
          <Row gap="16" wrap>
            {['MySQL', 'PostgreSQL'].map(skill => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </Row>
        ),
        tags: [],
        images: [],
      },
      {
        title: "AI / ML / Data",
        description: (
          <Row gap="16" wrap>
            {['NumPy', 'pandas', 'matplotlib', 'scikit-learn', 'OpenCV', 'YOLO'].map(skill => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </Row>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Tools & Environments",
        description: (
          <Row gap="16" wrap>
            {['Git', 'Jupyter Notebook', 'VS Code', 'Vim', 'Arduino', 'LaTeX', 'Arch Linux'].map(skill => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </Row>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Other",
        description: (
          <Row gap="16" wrap>
            <Tag>PyWhatKit</Tag>
          </Row>
        ),
        tags: [],
        images: [],
      },

      {
        title: "Competitive Programming",
        description: (
          <Column gap="8">
            <Row gap="24" wrap padding="24" border="neutral-medium" radius="l" background="surface">
              <Column gap="4">
                <Text variant="heading-strong-l" onBackground="neutral-strong">1052</Text>
                <Text variant="body-default-xs" onBackground="neutral-weak">Current Rating</Text>
              </Column>
              <Column gap="4">
                <Text variant="heading-strong-l" onBackground="neutral-strong">1088</Text>
                <Text variant="body-default-xs" onBackground="neutral-weak">Max Rating</Text>
              </Column>
              <Column gap="4">
                <Text variant="heading-strong-l" onBackground="neutral-strong">200+</Text>
                <Text variant="body-default-xs" onBackground="neutral-weak">Problems Solved</Text>
              </Column>
              <Column gap="4">
                <Text variant="heading-strong-l" onBackground="neutral-strong">Newbie</Text>
                <Text variant="body-default-xs" onBackground="neutral-weak">Rank</Text>
              </Column>
            </Row>
            <Text onBackground="brand-strong">
              <a href="https://codeforces.com/profile/the.ronak.gupta" target="_blank" rel="noopener noreferrer">Codeforces Profile &rarr;</a>
            </Text>
          </Column>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Currently Learning",
        description: (
          <Row gap="16" wrap>
            <Tag>Deep Learning</Tag>
            <Tag>Algorithms</Tag>
            <Tag>Competitive Programming</Tag>
            <Tag>LLM Agents</Tag>
            <Tag>Systems</Tag>
          </Row>
        ),
        tags: [],
        images: [],
      }
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing \u2014 Ronak Gupta",
  description: `Articles and research by ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: "Selected Work \u2014 Ronak Gupta",
  description: `Systems and software projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [], 
};

type BioSegment = {
  text: string;
  hi?: boolean;
};

type CommunityEntry = {
  organization: string;
  role: string;
  timeframe: string;
  highlights: string[];
};

type BuildingProject = {
  name: string;
  status: string;
  date: string;
  stack: string;
  summary: string;
  github: string;
};

const homeV2: {
  greeting: string;
  bioParagraphs: BioSegment[][];
  tagline: string;
  resumeUrl: string;
  currentFocus: string[];
  availability: {
    status: string;
    subline: string;
  };
  building: BuildingProject[];
  currently: string[];
  community: CommunityEntry[];
} = {
  greeting: "Hi there, I'm Ronak.",
  bioParagraphs: [
    [
      { text: "I'm a 3rd\u2011year " },
      { text: "Computer Science Engineering", hi: true },
      { text: " student at " },
      { text: "VIPS\u2011TC, New Delhi", hi: true },
      { text: ". I enjoy building technical projects from first principles to understand how software actually behaves beneath the abstractions." },
    ],
    [
      { text: "Most of my time goes into " },
      { text: "systems programming", hi: true },
      { text: " — writing storage engines, native C\u2060/\u2060SDL2 graphics, and cryptographic utilities in " },
      { text: "C, C\u2060+\u2060+, Rust, and Java", hi: true },
      { text: " — alongside shipping full\u2011stack web infrastructure with PostgreSQL." },
    ],
    [
      { text: "Outside of coursework, I sharpen problem\u2011solving through " },
      { text: "competitive programming", hi: true },
      { text: " on Codeforces and explore " },
      { text: "AI\u2060/\u2060ML & LLM tooling", hi: true },
      { text: ", combining mathematical foundations with practical engineering." },
    ],
  ],
  tagline: "Peeling back the next layer of abstraction — one page, packet, or proof at a time.",
  resumeUrl: RESUME_URL,
  currentFocus: [
    "Systems & database internals",
    "Competitive programming & algorithms",
    "AI\u2060/\u2060ML & full\u2011stack tooling",
  ],
  availability: {
    status: "Open to SWE & Systems internships",
    subline: "New Delhi, India · 2026\u2060–\u20602027",
  },
  building: [
    {
      name: "Litmus — Evidence-Grounded Local AI Interview Engine",
      status: "In progress",
      date: "Dec 2026",
      stack: "python · llama-cpp · tree-sitter",
      summary:
        "Offline technical interviewer that inspects real Git history, AST symbols, and build logs before asking a single question. Pairs zero-VRAM deterministic code forensics with grammar-constrained local GGUF inference (Qwen2.5-Coder-7B) on a single T4 GPU — zero cloud APIs, exact file/line/commit citations, prompt-injection isolation, and bit-for-bit reproducible verdicts under 20s/turn.",
      github: "https://github.com/ronakgupta03/litmus",
    },
    {
      name: "Linux Incident Triage Agent",
      status: "In progress",
      date: "Dec 2026",
      stack: "Python · OpenAI SDK · Linux Logs",
      summary:
        "Incident triage and ops agent for parsing Linux error logs, diagnosing root causes, and inspecting structured LLM response envelopes.",
      github: "https://github.com/ronakgupta03/Linux-Incident-Triage-Agent",
    },
  ],
  currently: [
    "Building Litmus — Evidence-Grounded Local AI Interview Engine (python · llama-cpp · tree-sitter) with zero-VRAM code forensics and local GGUF inference.",
    "Developing Linux Incident Triage Agent — an incident triage & ops agent for analyzing Linux error logs and structured LLM outputs.",
    "Practicing algorithmic problem solving and rated contests on Codeforces while tracking consistency on Codolio.",
    "Coordinating industry outreach, partnerships, and campus events at Srijan.",
  ],
  community: [
    {
      organization: "Srijan",
      role: "Corporate Affairs & Public Relations",
      timeframe: "Present",
      highlights: [
        "Managing external partnerships, speaker outreach, and corporate communications for campus events.",
      ],
    },
    {
      organization: "ADVAIT VSET",
      role: "Technical Lead",
      timeframe: "Past",
      highlights: [
        "Led technical direction, workshops, and peer engineering initiatives for the student tech community at VIPS\u2011TC.",
        "Mentored juniors on systems fundamentals, Git workflows, and shipping end\u2011to\u2011end projects.",
      ],
    },
    {
      organization: "Freedom Employability Academy",
      role: "Assistant to Facilitator and Mentor",
      timeframe: "Past",
      highlights: [
        "Supported a cohort of 20 students during training sessions by facilitating discussions and learning activities.",
      ],
    },
  ],
};

type AboutSelectedWork = {
  chip: string;
  title: string;
  summary: string;
  href: string;
  cta: string;
  external?: boolean;
};

type AboutEducationEntry = {
  institution: string;
  program: string;
  timeframe: string;
  note?: string;
};

type AboutLeadershipEntry = {
  organization: string;
  role: string;
  timeframe: string;
  highlights: string[];
};

type AboutSkillGroup = {
  label: string;
  items: string[];
};

type AboutV2 = {
  codeforcesUrl: string;
  introParagraphs: BioSegment[][];
  workPhilosophy: BioSegment[][];
  selectedWork: AboutSelectedWork[];
  education: AboutEducationEntry[];
  leadership: AboutLeadershipEntry[];
  skillGroups: AboutSkillGroup[];
  lookingFor: BioSegment[][];
  lastUpdated: string;
};

const aboutV2: AboutV2 = {
  codeforcesUrl: "https://codeforces.com/profile/the.ronak.gupta",
  introParagraphs: [
    [
      { text: "I'm a 3rd\u2011year " },
      { text: "B.\u2060Tech Computer Science Engineering", hi: true },
      { text: " student at " },
      { text: "VIPS\u2011TC, New Delhi", hi: true },
      { text: ", focused on " },
      { text: "systems, databases, AI\u2060/\u2060ML, and algorithms", hi: true },
      { text: " from first principles." },
    ],
    [
      { text: "I learn best by peeling back abstractions and implementing the layer underneath. Whether that means writing a relational storage engine with B+\u00a0Trees and write\u2011ahead logging, working in " },
      { text: "C, C\u2060+\u2060+, Python, and Java", hi: true },
      { text: ", or configuring PostgreSQL and TLS\u2011backed mail pipelines by hand, I want to know how the machinery behaves under real constraints." },
    ],
    [
      { text: "Alongside coursework, I practice algorithmic problem solving on " },
      { text: "Codeforces", hi: true },
      { text: " and build local\u2011first " },
      { text: "AI\u2060/\u2060ML developer tools", hi: true },
      { text: " that pair deterministic static analysis with structured LLM outputs." },
    ],
  ],
  workPhilosophy: [
    [
      { text: "When starting a project, I begin with the " },
      { text: "specification and invariants", hi: true },
      { text: " — page layouts, crash\u2011recovery guarantees, schema boundaries, or failure modes — before reaching for frameworks. Clear constraints make systems simpler to reason about and easier to debug." },
    ],
    [
      { text: "I care about " },
      { text: "measuring, testing, and shipping clean tools", hi: true },
      { text: ": benchmarking hash joins against nested loops, validating structured model responses with strict schemas, and leaving behind readable codebases that another engineer can run without guesswork." },
    ],
  ],
  selectedWork: [
    {
      chip: "python · llama-cpp · tree-sitter",
      title: "Litmus — Evidence-Grounded Local AI Interview Engine",
      summary:
        "Offline technical interviewer that inspects real Git history, AST symbols, and build logs before asking a single question. Pairs zero-VRAM deterministic code forensics with grammar-constrained local GGUF inference (Qwen2.5-Coder-7B) on a single T4 GPU — zero cloud APIs, exact file/line/commit citations, prompt-injection isolation, and bit-for-bit reproducible verdicts under 20s/turn.",
      href: "https://github.com/ronakgupta03/litmus",
      cta: "Source",
      external: true,
    },
    {
      chip: "Ops Agent · In progress",
      title: "Linux Incident Triage Agent",
      summary:
        "Incident triage and ops agent for parsing Linux error logs, diagnosing root causes, and inspecting structured LLM response envelopes.",
      href: "https://github.com/ronakgupta03/Linux-Incident-Triage-Agent",
      cta: "View on GitHub",
      external: true,
    },
    {
      chip: "Systems · Java",
      title: "MiniRelDB",
      summary:
        "Custom relational database engine built from scratch with page\u2011based storage, B+\u00a0Tree indexing, Volcano execution, hash joins, and WAL crash recovery.",
      href: "/work/minireldb",
      cta: "Read case study",
    },
    {
      chip: "Full\u2011Stack · PostgreSQL",
      title: "TuxPages",
      summary:
        "Technical research journal co\u2011developed with custom session authentication, RBAC publishing, PostgreSQL persistence, and TLS\u2011secured SMTP delivery.",
      href: "/work/tuxpages",
      cta: "Read case study",
    },
  ],
  education: [
    {
      institution: "Vivekananda Institute of Professional Studies (VIPS\u2011TC)",
      program: "B.\u2060Tech in Computer Science and Engineering",
      timeframe: "2024\u20132028",
      note: "CGPA: 8.804",
    },
    {
      institution: "NPTEL · IISc Bangalore",
      program: "Mathematical Foundations for ML",
      timeframe: "Monsoon 2025",
      note: "Elite Certificate",
    },
    {
      institution: "NPTEL · IIT Gandhinagar",
      program: "Getting Started with Competitive Programming",
      timeframe: "Spring 2025",
    },
    {
      institution: "IIT Roorkee",
      program: "Summer Training in Cyber Security and AI\u2060/\u2060ML",
      timeframe: "June\u2013July 2025",
    },
    {
      institution: "IOQM",
      program: "Indian Olympiad Qualifier in Mathematics",
      timeframe: "2023",
    },
  ],
  leadership: [
    {
      organization: "Srijan",
      role: "Corporate Affairs & Public Relations",
      timeframe: "Present",
      highlights: [
        "Managing external partnerships, speaker outreach, and corporate communications for campus events.",
      ],
    },
    {
      organization: "ADVAIT VSET",
      role: "Technical Lead",
      timeframe: "Past",
      highlights: [
        "Led technical direction, workshops, and peer engineering initiatives for the student tech community at VIPS\u2011TC.",
        "Mentored juniors on systems fundamentals, Git workflows, and shipping end\u2011to\u2011end projects.",
      ],
    },
    {
      organization: "Freedom Employability Academy",
      role: "Assistant to Facilitator and Mentor",
      timeframe: "Past",
      highlights: [
        "Supported a cohort of 20 students during training sessions by facilitating discussions and learning activities.",
      ],
    },
  ],
  skillGroups: [
    {
      label: "Programming",
      items: ["C", "C\u2060+\u2060+", "Python", "Java", "PHP", "JavaScript", "Assembly", "Bash"],
    },
    {
      label: "Data & Databases",
      items: ["PostgreSQL", "MySQL"],
    },
    {
      label: "AI\u2060/\u2060ML & Data",
      items: ["NumPy", "pandas", "matplotlib", "scikit\u2011learn", "OpenCV", "YOLO"],
    },
    {
      label: "Tools & Environments",
      items: ["Git", "Arch Linux", "Vim", "VS Code", "Jupyter Notebook", "LaTeX", "Arduino"],
    },
    {
      label: "Currently Learning",
      items: ["Deep Learning", "Algorithms", "Competitive Programming", "LLM Agents", "Systems"],
    },
  ],
  lookingFor: [
    [
      { text: "I'm actively looking for " },
      { text: "Software Engineering, Systems, and AI tooling internships", hi: true },
      { text: " for 2026\u20132027 where I can contribute to backend infrastructure, developer tools, or applied ML systems." },
    ],
    [
      { text: "I'm also always glad to connect on " },
      { text: "open\u2011source projects, technical writing, or engineering collaborations", hi: true },
      { text: ". If you're building something interesting under the hood, feel free to send a note." },
    ],
  ],
  lastUpdated: "December 2026",
};

export { person, social, newsletter, home, homeV2, about, aboutV2, blog, work, gallery };
