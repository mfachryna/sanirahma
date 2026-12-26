// Profile data - Edit this file to update portfolio content
// All content is in English; translations are handled by i18n system

export interface Experience {
  company: string;
  location: string;
  role: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  gpa?: string;
  highlights: string[];
}

export interface Profile {
  personal: {
    name: string;
    title: string;
    titleId: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    portfolio: string;
  };
  about: {
    summary: string;
    summaryId: string;
    highlights: string[];
    highlightsId: string[];
  };
  experience: Experience[];
  education: Education[];
  skills: {
    hr: string[];
    psychological: string[];
    data: string[];
  };
}

export const profile: Profile = {
  personal: {
    name: 'Sani Rahma Azzahra',
    title: 'Master of Psychology Student',
    titleId: 'Mahasiswa Magister Psikologi',
    location: 'Yogyakarta, Indonesia',
    email: 'saniazzahra4@gmail.com',
    phone: '081225438007',
    linkedin: 'https://www.linkedin.com/in/sanirahmaa',
    portfolio: 'https://bit.ly/PortofolioSaniRahma'
  },
  about: {
    summary: `Master of Psychology student at Universitas Gadjah Mada with professional experience in Human Resources and psychological services. Skilled in end-to-end recruitment, competency mapping, and administering a variety of psychological assessments. Experienced in developing psychoeducational content and coordinating mental health programs. Focused on integrating practical work experience with advanced psychological research.`,
    summaryId: `Mahasiswa Magister Psikologi di Universitas Gadjah Mada dengan pengalaman profesional di bidang Sumber Daya Manusia dan layanan psikologis. Terampil dalam rekrutmen end-to-end, pemetaan kompetensi, dan mengadministrasikan berbagai asesmen psikologis. Berpengalaman dalam mengembangkan konten psikoedukasi dan mengkoordinasikan program kesehatan mental. Fokus pada pengintegrasian pengalaman kerja praktis dengan penelitian psikologi tingkat lanjut.`,
    highlights: [
      'Clinical Psychology & Well-Being',
      'Human Resources & Recruitment',
      'Psychological Assessment',
      'Mental Health Advocacy'
    ],
    highlightsId: [
      'Psikologi Klinis & Kesejahteraan',
      'Sumber Daya Manusia & Rekrutmen',
      'Asesmen Psikologis',
      'Advokasi Kesehatan Mental'
    ]
  },
  experience: [
    {
      company: 'Fakultas Psikologi UGM',
      location: 'Yogyakarta',
      role: 'Academic Program Assistant (Professional Psychology)',
      type: 'Part-time',
      period: 'Nov 2026 - Present',
      description: 'Professional Psychology Program',
      highlights: [
        'Supported academic administration and day-to-day coordination for the Professional Psychology Program',
        'Assisted with scheduling, academic documentation, and correspondence between faculty and students',
        'Coordinated logistics and administrative preparation for lectures, workshops, and program activities',
        'Maintained organized student records and academic reporting to ensure smooth program operations'
      ]
    },
    {
      company: 'Fakultas Psikologi UGM',
      location: 'Yogyakarta',
      role: 'Class Assistant (Master of Psychology Program)',
      type: 'Part-time',
      period: 'Feb 2026 - Dec 2026',
      description: 'Master of Psychology Program',
      highlights: [
        'Assisted course instructors with class coordination and administration for graduate-level courses',
        'Supported course delivery for Global Mental Health and Clinical Psychology Research Methods',
        'Coordinated class schedules, learning materials, and student communication throughout the semester'
      ]
    },
    {
      company: 'Biro Psikologi Detection',
      location: 'Yogyakarta',
      role: 'Psychological Test Administrator',
      type: 'Freelance',
      period: 'Jun 2025 - Present',
      description: 'Psychological services bureau',
      highlights: [
        'Managed large-scale testing for 200+ clients in group assessment settings',
        'Administered TIKI, Papi-Kostick, Holland, RMIB, and Graphic Tests (Wartegg, DAP)',
        'Conducted DTC Test for elementary, middle, and high school students',
        'Facilitated personality character building and training programs'
      ]
    },
    {
      company: 'PT. Suitmedia Kreasi Indonesia',
      location: 'Yogyakarta',
      role: 'Human Resources Generalist',
      type: 'Intern & Freelance',
      period: 'Feb 2024 - Jan 2025',
      description: 'IT & Digital Agency',
      highlights: [
        'Managed end-to-end recruitment for IT roles, screening 1,000+ candidates',
        'Developed Competency Dictionary for 13 key departments',
        'Supported HR administration, SOP documentation, and employee lifecycle',
        'Coordinated "Goes to Campus" employer branding program'
      ]
    },
    {
      company: 'Psylution Indonesia',
      location: 'Remote',
      role: 'Psychological Content Writer & Moderator',
      type: 'Freelance',
      period: 'May 2023 - Dec 2024',
      description: 'Psychological services platform',
      highlights: [
        'Created evidence-based mental health content for social media',
        'Moderated online webinars with licensed psychologists',
        'Promoted psychological awareness and audience engagement'
      ]
    },
    {
      company: 'Radian Mind & Body Development Center',
      location: 'Yogyakarta',
      role: 'Marketing, Event Team & Copywriter',
      type: 'Part-time',
      period: 'Jul 2023 - Dec 2024',
      description: 'Psychological Services',
      highlights: [
        'Managed Instagram, Facebook, and TikTok Ads campaigns',
        'Organized charity events, counseling, and mindfulness workshops',
        'Created psychoeducational video scripts achieving 15,000+ views'
      ]
    },
    {
      company: 'Trans Retail',
      location: 'Yogyakarta',
      role: 'HR Training Officer',
      type: 'Intern MSIB',
      period: 'Aug 2023 - Dec 2023',
      description: 'Retail Company',
      highlights: [
        'Delivered training sessions to ±150 participants',
        'Developed 18 interactive online courses via LMS',
        'Redesigned LMS UI/UX for improved navigation',
        'Utilized Excel Pivot Tables for training evaluation'
      ]
    },
    {
      company: 'Indonesian Air Force Academy (AAU)',
      location: 'Yogyakarta',
      role: 'Psychologist Assistant',
      type: 'Internship',
      period: 'Feb 2023 - Jul 2023',
      description: 'Military Academy',
      highlights: [
        'Administered psychological tests for ±30 prospective cadets and ±320 cadets',
        'Utilized IST, CFIT, EPPS, Kraepelin, Pauli, and Wartegg assessments',
        'Developed training modules for 146 cadets and ±400 students',
        'Conducted psychological case studies on cadet learning motivation'
      ]
    },
    {
      company: 'Biro Psikologi Coconut Management Team',
      location: 'Yogyakarta',
      role: 'Psychologist Assistant',
      type: 'Freelance',
      period: 'Dec 2022',
      description: 'Psychological Services',
      highlights: [
        'Administered psychological tests including IST, Binet, VMI, VSMS, Kraepelin, Papi-Kostick, EPPS, SSCT',
        'Worked with children, adolescent, and adult populations (±15 clients)',
        'Assisted licensed psychologists in counseling sessions and clinical documentation',
        'Facilitated psychology-based team-building program for ±150 participants'
      ]
    },
    {
      company: 'Rumah Rangkul',
      location: 'Yogyakarta',
      role: 'Marketing and Talent',
      type: 'Part-time',
      period: 'Aug 2022 - Oct 2022',
      description: 'Psychological Platform',
      highlights: [
        'Collaborated with ±10 social media influencers for branding campaigns',
        'Grew audience to ±4,400 followers through digital strategy',
        'Produced parenting educational videos',
        'Served as Guest Speaker on RRI PRO 2 Yogyakarta'
      ]
    },
    {
      company: 'Himpunan Mahasiswa Psikologi UNY',
      location: 'Yogyakarta',
      role: 'Head of Social and Community Division',
      type: 'Organization',
      period: 'Jan 2021 - Jan 2023',
      description: 'Student Organization',
      highlights: [
        'Led SOSMAS division and managed recruitment and selection of organizational staff',
        'Founded "We Hear You" Counseling Support Group',
        'Produced "NGEKOS" psychoeducation podcast on Spotify',
        'Organized disaster relief fundraising and mental health education programs'
      ]
    }
  ],
  education: [
    {
      institution: 'Universitas Gadjah Mada',
      location: 'Yogyakarta',
      degree: 'Master of Psychology (Clinical Psychology & Well-Being)',
      period: 'Feb 2025 - Present',
      highlights: [
        'Conducted literature reviews and data analysis for mental health research',
        'Internship at Center for Public Mental Health (CPMH UGM)',
        'Key Coursework: Psychological Assessment, Research Methods, Clinical Interventions'
      ]
    },
    {
      institution: 'Universitas Negeri Yogyakarta',
      location: 'Yogyakarta',
      degree: 'Bachelor of Psychology',
      period: 'Sep 2020 - Jul 2024',
      gpa: '3.82/4.00',
      highlights: [
        'Recipient of national funding by Kemendikbudristek (PPK Ormawa 2022)',
        'Community-based research and psychoeducational interventions',
        'Leadership & Event Experience as MC, moderator, and coordinator'
      ]
    }
  ],
  skills: {
    hr: [
      'Recruitment (Sourcing & Screening)',
      'LMS Management',
      'Competency Dictionary',
      'Google Workspace',
      'Meta Ads',
      'Figma (UI/UX)',
      'Canva',
      'CapCut'
    ],
    psychological: [
      'IST', 'Binet', 'TIKI', 'CFIT',
      'EPPS', 'Papi-Kostick', 'Wartegg', 'DAP', 'SSCT',
      'Kraepelin', 'Pauli', 'Army-Alpha', 'E-Mechanic'
    ],
    data: [
      'JASP',
      'Jamovi',
      'SPSS',
      'Excel',
      'Multivariate Statistics',
      'Rayyan'
    ]
  }
};
