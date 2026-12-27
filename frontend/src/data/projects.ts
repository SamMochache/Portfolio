export interface Project {
  slug: string;
  title: string;
  category: string;
  externalUrl?: string;
  tags: string[];
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  architecture: string[];
  techStack: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'key-school-platform',
    title: 'KEY — School Operations Platform',
    category: 'Education technology',
    externalUrl: 'https://github.com/SamMochache/key',
    tags: ['EdTech', 'Django', 'Education', 'Platform'],
    shortDescription: 'A modular school platform bringing academics, assessments, attendance, enrollment, timetables and student records into one connected system.',
    overview: 'KEY is an ongoing school-management platform designed around the day-to-day workflows of schools. Its domain areas include academics, assessments, attendance, enrollment, lessons, parent and teacher workflows, student portfolios, school administration and timetabling.',
    challenge: 'School operations span many connected activities. When student records, attendance, assessment, classroom planning and communication are handled in disconnected workflows, staff have to move between systems and information becomes harder to maintain consistently.',
    solution: 'The project is structured as a Django application with separate domain-focused apps, backed by PostgreSQL. The implementation is being developed iteratively, with attention to role-aware workflows, clear data boundaries and a foundation that can support real school operations.',
    architecture: [
      'Django application organised into distinct domain apps',
      'Academic, assessment, attendance and enrollment workflows',
      'Separate areas for students, teachers, parents and school administration',
      'Timetabling, lessons and student portfolio functionality',
      'PostgreSQL database hosted on Neon',
      'Deployment workflow using Vercel'
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Neon', 'Vercel']
  },
  {
    slug: 'spare-business-platform',
    title: 'SPARE — POS & Inventory Platform',
    category: 'Business systems',
    externalUrl: 'https://github.com/SamMochache/SPARE',
    tags: ['POS', 'Inventory', 'Django', 'Business systems'],
    shortDescription: 'A business operations system bringing point-of-sale workflows, inventory, suppliers, branches and customer account records together.',
    overview: 'SPARE is an independent business software project focused on the operational workflows of a parts and retail business. The system is being developed around sales, stock, supplier records, branch operations and customer account activity.',
    challenge: 'Small and growing businesses need a dependable view of what they sell, what stock they hold, who supplies it and how customer balances change. These workflows become difficult to reconcile when sales and inventory records are fragmented.',
    solution: 'The project uses a Django backend and PostgreSQL database to bring core business records and transactions into a structured application. Current work includes point-of-sale flows, inventory and supplier records, branch context, customer account entries and manual M-Pesa transaction-code capture.',
    architecture: [
      'Django backend with domain-focused application modules',
      'Point-of-sale and sales transaction workflows',
      'Inventory records with branch context',
      'Supplier and product catalogue management',
      'Customer account and ledger functionality',
      'Manual M-Pesa transaction reference capture',
      'PostgreSQL database hosted on Neon'
    ],
    techStack: ['Python 3.13', 'Django 5.2', 'PostgreSQL', 'Neon']
  },
  {
    slug: 'agentforge-ai',
    title: 'AgentForge AI — Business Knowledge Assistant',
    category: 'Applied AI',
    externalUrl: 'https://github.com/SamMochache',
    tags: ['AI', 'RAG', 'Knowledge retrieval', 'Python'],
    shortDescription: 'A retrieval-augmented chatbot project exploring how businesses can make their own information easier to search and use.',
    overview: 'AgentForge AI is a project exploring retrieval-augmented generation for business knowledge. It is intended to let users ask questions against a defined body of business information instead of relying only on a general-purpose model.',
    challenge: 'Useful business knowledge is often spread across documents and internal resources. Finding the right information can take time, and generic AI answers are not sufficient when responses need to be grounded in an organisation’s own material.',
    solution: 'The project explores a retrieval-first approach: retrieve relevant source material and use it as context for generated responses. The emphasis is on making answers more relevant to the business knowledge provided to the system.',
    architecture: [
      'Retrieval-augmented generation workflow',
      'Business knowledge as the grounding source for responses',
      'Context retrieval before answer generation',
      'Conversational interface for asking questions',
      'A project focused on practical business use cases'
    ],
    techStack: ['Python', 'Retrieval-augmented generation', 'Large language models']
  },
  {
    slug: 'stemforge',
    title: 'STEMForge — Technology Education Initiative',
    category: 'Education & entrepreneurship',
    externalUrl: 'https://www.stemforge.co.ke',
    tags: ['AI literacy', 'Robotics', 'Coding', 'Entrepreneurship'],
    shortDescription: 'A school-focused initiative helping young people move from consuming technology to building, questioning and improving it.',
    overview: 'STEMForge is a Kenyan education initiative focused on practical technology learning for young people. Its pillars include coding, robotics, artificial intelligence and entrepreneurship, with an emphasis on learning through building and experimentation.',
    challenge: 'Many learners encounter technology mainly as consumers. They need accessible opportunities to experiment with complex ideas, build practical projects, learn from mistakes and develop confidence in their ability to create technology.',
    solution: 'STEMForge is being developed around hands-on, school-oriented learning experiences. The approach breaks down complex technologies into accessible activities and gives learners opportunities to experiment, solve problems and develop their own ideas.',
    architecture: [
      'School-focused education and partnership model',
      'Coding, robotics, AI and entrepreneurship learning pillars',
      'Practical, project-based learning approach',
      'AI literacy and responsible technology themes',
      'Programme communication and information at stemforge.co.ke'
    ],
    techStack: ['Technology education', 'AI literacy', 'Robotics', 'Project-based learning']
  }
];
