'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { capturePostHogEvent } from '@/lib/posthog-client';
import { site } from '@/lib/site';

interface TimelineItem {
  id: string;
  type: 'experience' | 'project';
  title: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate: string;
  description: string[];
  highlights?: string;
}

interface Education {
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  keyCoursework: string[];
}

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  verificationUrl: string;
  badgePath?: string;
  credentialId?: string;
}

const educationData: Education = {
  degree: 'Bachelor of Computer Science',
  institution: 'University of Victoria',
  location: 'Victoria, BC',
  startDate: '2019-09',
  endDate: '2024-05',
  description: [
    'Developed expertise in computer architecture, operating systems, algorithms and data structures, and programming techniques',
    'Expanded knowledge in artificial intelligence concepts, search algorithms, agent-based systems, and constraint satisfaction problems',
    'Introduced to supervised machine learning algorithms and model training/testing methodologies, including SVM classifiers and regression techniques',
    'Acquired proficiency in Git version control while utilizing Python and C programming languages'
  ],
  keyCoursework: [
    'Music Information Retrieval (CSC475)',
    'Data Mining (SENG474)',
    'Intro to Artificial Intelligence (CSC421)',
    'Computer Architecture (CSC350)',
    'Digital Logic (CSC355)',
    'Operating Systems (CSC360)',
    'Computer Communications and Networks (CSC361)'
  ]
};

const certificationsData: Certification[] = [
  {
    id: 'aws-saa',
    name: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services (AWS)',
    issueDate: '2026-02',
    verificationUrl: 'https://www.credly.com/badges/531e91de-9036-4d21-a258-7ca1e1daa68a',
    badgePath: '/aws-solutions-architect-associate.png',
  },
];

const timelineData: TimelineItem[] = [
  {
    id: '11',
    type: 'project' as const,
    title: 'KOM Radar',
    organization: 'Personal Project',
    startDate: '2026-03',
    endDate: 'present',
    description: [
      'Full-stack web app analyzing nearby Strava segments and predicting which KOM records are within reach based on real power output',
      'Built with Next.js 15, React 19, and TypeScript with Strava OAuth 2.0 and encrypted HTTP-only sessions',
      'Implemented physics-based power model calculating watts required for each segment using aerodynamic drag, rolling resistance, and real-time weather',
      'Deployed on Vercel with pure domain functions for all power curve and analysis logic, no database for v1, and on-demand Strava API data'
    ],
    highlights: 'Rebuilt production Python analysis script into a stateless MVP with real OAuth, live weather integration, and sliding window algorithms for power curve computation'
  },
  {
    id: '10',
    type: 'experience' as const,
    title: 'Full Stack Developer',
    organization: 'Buildwithdave.com',
    location: 'Victoria, BC',
    startDate: '2025-12',
    endDate: 'present',
    description: [
      'Currently working as part of a 3-person early-stage startup team, contributing across the stack to bring a new product to market and support user growth and fundraising efforts',
      'Owning and shipping production features across a React/TypeScript frontend and Go backend',
      'Optimizing the marketing website, implementing SEO best practices to improve discoverability and conversion'
    ],
  },
  {
    id: '9',
    type: 'experience' as const,
    title: 'Web Developer',
    organization: 'DontBonk.ca',
    location: undefined,
    startDate: '2026-01',
    endDate: 'present',
    description: [
      'Designed and deployed a production marketing website for an endurance sports nutrition startup',
      'Managed end-to-end deployment, domain configuration, and hosting',
      'Continuing to iterate on product launch functionality and feature updates'
    ],
  },
  {
    id: '8',
    type: 'experience' as const,
    title: 'Software Developer',
    organization: '8Twelve Mortgage Corp.',
    location: 'Toronto, ON',
    startDate: '2023-05',
    endDate: '2025-11',
    description: [
      'Promoted from Intern to Full-Time',
      'Designed and maintained ETL pipelines using AWS Glue to clean, normalize, and transform large PostgreSQL datasets used for analytics, dashboards, and regulatory reporting',
      'Developed new partner lead ingestion integrations and migrated legacy ingestion pipelines, improving throughput and strengthening the INFIN8 CRM\'s data accuracy',
      'Led the migration of the company\'s reporting platform from Power BI to AWS QuickSight, cutting infrastructure costs by $2,500 per month',
      'Built an automated mortgage renewal notification system for deal agents, contributing to a 50% increase in renewal leads year-over-year',
      'Collaborated with cross-functional teams to document requirements, validate data quality, and conduct code reviews during our platform migration'
    ],
  },
  {
    id: '6',
    type: 'project' as const,
    title: 'MIR Automated DJ Software',
    organization: 'Music Information Retrieval (CSC475)',
    startDate: '2024-01',
    endDate: '2024-04',
    description: [
      'Designed and developed an MIR program that renders a crossfade between songs by analyzing two songs and finding optimal transition points',
      'Utilized MIR Python libraries such as Librosa and Pydub for beat tracking, beat matching, and tempo matching',
    ],
    highlights: 'Received a final grade of 99% over 2 progress reports, final report, and final presentation'
  },
  {
    id: '5',
    type: 'experience' as const,
    title: 'Software Developer (Intern)',
    organization: 'Trellis Corp.',
    location: 'Kanata, ON',
    startDate: '2022-05',
    endDate: '2022-11',
    description: [
      'Developed a comprehensive Python unit test suite for seamless integration of a new e-commerce channel',
      'Utilized a Django REST framework to design and implement a sophisticated data collection and analysis tool, allowing for a new stream of revenue'
    ],
  },
  {
    id: '4',
    type: 'project' as const,
    title: 'Building an OS',
    organization: 'Operating Systems (CSC360)',
    startDate: '2022-01',
    endDate: '2022-04',
    description: [
      'Developed a \'train\' scheduler that represents a CPU scheduler that allocates \'loading\' and \'travel\' times between trains using shared tracks and stations by utilizing priority queues',
      'Designed a file system with basic repository traversal and execution',
      'Implemented asynchronous processing functionality'
    ],
  },
  {
    id: '3',
    type: 'experience' as const,
    title: 'Software Developer (Intern)',
    organization: 'Napoleon',
    location: 'Barrie, ON',
    startDate: '2021-05',
    endDate: '2021-08',
    description: [
      'Collaborated with the IT team in a large-scale ERP/data migration project, providing critical assistance throughout the implementation process',
      'Applied SQL skills to create mapping tables, load data, and generate barcodes for products, ensuring seamless data integration and streamlined operations'
    ],
  },
  {
    id: '2',
    type: 'project' as const,
    title: 'Blackjack Application',
    organization: 'Personal Project',
    startDate: '2020-05',
    endDate: '2020-05',
    description: [
      'Created an engaging blackjack application using Java in IntelliJ IDEA',
      'Utilized software engineering best practices to ensure optimal functionality and user experience'
    ],
  },
  {
    id: '1',
    type: 'project' as const,
    title: 'Computer Store Application',
    organization: 'Personal Project',
    startDate: '2020-02',
    endDate: '2020-02',
    description: [
      'Built a comprehensive user interface and backend system for a computer parts store using Java in IntelliJ IDEA',
      'Implemented inventory management and shopping cart functionality'
    ],
  },
].sort((a, b) => Number(b.id) - Number(a.id));

const formatDate = (dateString: string) => {
  if (dateString.toLowerCase() === 'present') {
    return 'Present';
  }
  const [year, month] = dateString.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const formatMonthYear = (dateString: string) => {
  const [year, month] = dateString.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

const domainPattern = /(?:^https?:\/\/|\.(?:com|org|net|io|ca|dev|ai|co|edu|gov|us|uk)\b)/i;

const getOrganizationUrl = (organization: string) => {
  if (!domainPattern.test(organization)) {
    return null;
  }

  return /^https?:\/\//i.test(organization)
    ? organization
    : `https://${organization.toLowerCase()}`;
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'experience':
      return 'bg-blue-500 dark:bg-blue-600';
    case 'project':
      return 'bg-purple-500 dark:bg-purple-600';
    default:
      return 'bg-gray-500';
  }
};

const getTypeBadgeColor = (type: string) => {
  switch (type) {
    case 'experience':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    case 'project':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

export default function PortfolioHome() {
  const [filter, setFilter] = useState<'all' | 'experience' | 'project'>('all');
  const timelineRef = useRef<HTMLDivElement>(null);
  const certificationsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHidden, setHeaderHidden] = useState(false);
  const headerHeightRef = useRef(0);
  const headerHiddenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!certificationsRef.current || !headerRef.current) return;

      // Only hide header on mobile (< 640px)
      const isMobile = window.innerWidth < 640;
      if (!isMobile) {
        if (headerHiddenRef.current) {
          headerHiddenRef.current = false;
          setHeaderHidden(false);
        }
        return;
      }

      const timelineRect = certificationsRef.current.getBoundingClientRect();
      const headerRect = headerRef.current.getBoundingClientRect();
      
      // Store header height when visible
      if (headerRect.height > 0) {
        headerHeightRef.current = headerRect.height;
      }
      
      // Hide when section reaches header bottom, show when 30px above (hysteresis)
      const threshold = headerHiddenRef.current ? headerHeightRef.current - 30 : headerHeightRef.current;
      const shouldHide = timelineRect.top <= threshold;
      
      if (shouldHide !== headerHiddenRef.current) {
        headerHiddenRef.current = shouldHide;
        setHeaderHidden(shouldHide);
      }
    };

    window.addEventListener('resize', handleScroll);

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const filteredData = filter === 'all' 
    ? timelineData 
    : timelineData.filter(item => item.type === filter);
  const primaryCertification = certificationsData[0];

  const handleFilterChange = (newFilter: 'all' | 'experience' | 'project') => {
    capturePostHogEvent('timeline_filter_changed', { filter: newFilter, previous_filter: filter });
    setFilter(newFilter);
    // Scroll to timeline section with smooth behavior
    setTimeout(() => {
      timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div 
      className="min-h-screen font-sans bg-cover bg-center bg-fixed bg-no-repeat"
      style={{
        backgroundImage: 'url(https://coolbackgrounds.imgix.net/4lBzkVBmJ0qvFJ90SJHEdV/7645fc49f7f1fb4a8c31a94fc4c97f4d/black-particles-background.png?w=3840&q=60&auto=format,compress)',
        backgroundColor: '#000'
      }}
    >
      {/* Header */}
      <header 
        ref={headerRef}
        className={`bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-10 transition-transform duration-300 ease-in-out ${
          headerHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                Lukas Stinson
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                Software Developer
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                Full-stack development, cloud infrastructure, data engineering, and AWS
              </p>
              <div className="flex gap-4 mt-2 text-sm">
                <a 
                  href={`mailto:${site.email}`}
                  onClick={() => capturePostHogEvent('contact_link_clicked', { link_type: 'email' })}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {site.email}
                </a>
                <a 
                  href={site.linkedIn}
                  onClick={() => capturePostHogEvent('contact_link_clicked', { link_type: 'linkedin' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  LinkedIn
                </a>
                <a 
                  href={site.gitHub}
                  onClick={() => capturePostHogEvent('contact_link_clicked', { link_type: 'github' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  GitHub
                </a>
              </div>
            </div>
            
            {/* Timeline filter */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-left sm:text-right uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                My Timeline
              </span>
              <div className="flex gap-2 rounded-xl bg-zinc-100/80 dark:bg-zinc-800/80 p-1.5 border border-zinc-200/80 dark:border-zinc-700/80">
                <button
                  onClick={() => handleFilterChange('all')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                    filter === 'all'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900 shadow-sm'
                      : 'text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-700/80 dark:hover:text-zinc-100'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => handleFilterChange('experience')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                    filter === 'experience'
                      ? 'bg-blue-600 text-white dark:bg-blue-600 shadow-sm'
                      : 'text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900/50'
                  }`}
                >
                  Experience
                </button>
                <button
                  onClick={() => handleFilterChange('project')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                    filter === 'project'
                      ? 'bg-purple-600 text-white dark:bg-purple-600 shadow-sm'
                      : 'text-purple-600 hover:bg-purple-100 dark:text-purple-400 dark:hover:bg-purple-900/50'
                  }`}
                >
                  Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Floating filter bar visible when header is hidden */}
      <div className={`fixed top-0 left-0 right-0 z-10 transition-transform duration-300 ease-in-out ${headerHidden ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-left sm:text-right uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                My Timeline
              </span>
              <div className="flex gap-2 rounded-xl bg-zinc-100/80 dark:bg-zinc-800/80 p-1.5 border border-zinc-200/80 dark:border-zinc-700/80">
                <button
                  onClick={() => handleFilterChange('all')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                    filter === 'all'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900 shadow-sm'
                      : 'text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-700/80 dark:hover:text-zinc-100'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => handleFilterChange('experience')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                    filter === 'experience'
                      ? 'bg-blue-600 text-white dark:bg-blue-600 shadow-sm'
                      : 'text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900/50'
                  }`}
                >
                  Experience
                </button>
                <button
                  onClick={() => handleFilterChange('project')}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center ${
                    filter === 'project'
                      ? 'bg-purple-600 text-white dark:bg-purple-600 shadow-sm'
                      : 'text-purple-600 hover:bg-purple-100 dark:text-purple-400 dark:hover:bg-purple-900/50'
                  }`}
                >
                  Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-zinc-900/75">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Sidebar - About Section (sticky on large screens, top on mobile) */}
          <aside className="lg:col-span-4 mb-8 lg:mb-0">
            <div className={`lg:sticky ${headerHidden ? 'lg:top-4' : 'lg:top-40'} space-y-6 transition-all duration-300`}>
              <div className="bg-transparent lg:bg-zinc-900/75 rounded-lg shadow-sm border border-transparent lg:border-zinc-800 p-6">
                <h2 className="text-xl font-semibold text-zinc-50 mb-3">
                  About me
                </h2>
                <div className="space-y-3 text-zinc-300 leading-relaxed text-sm">
                  <p>
                    I build full-stack applications and data systems with TypeScript, Python, SQL, and AWS.
                  </p>
                  <p>
                    I&apos;ve helped small teams migrate platforms, build ETL pipelines, launch production integrations, and ship customer-facing features.
                  </p>
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-zinc-50 mb-2">Technical Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      JavaScript/TypeScript
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      React.js
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      Python
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      SQL
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      PostgreSQL
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      MS SQL Server
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      AWS S3
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      AWS Glue
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      AWS Lambda
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      AWS CDK
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      C
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      Java
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      MongoDB
                    </span>
                    <span className="px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">
                      Django
                    </span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-800">
                  {primaryCertification.badgePath && (
                    <a
                      href={primaryCertification.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                      onClick={() => capturePostHogEvent('certification_verification_clicked', { certification_id: primaryCertification.id, certification_name: primaryCertification.name, source: 'badge' })}
                      aria-label={`View ${primaryCertification.name} credential`}
                    >
                      <Image
                        src={primaryCertification.badgePath}
                        alt={`${primaryCertification.name} badge`}
                        width={160}
                        height={160}
                        className="mx-auto h-32 w-32 object-contain"
                        priority
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-8">
            {/* Certifications Section */}
            <div ref={certificationsRef} className="bg-transparent lg:bg-zinc-900/75 rounded-lg shadow-sm border border-transparent lg:border-zinc-800 p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-orange-500 dark:bg-orange-600"></div>
                <h2 className="text-2xl font-bold text-zinc-50">
                  Certifications
                </h2>
              </div>

              <div className="space-y-4">
                {certificationsData.map((cert) => (
                  <article key={cert.id} className="border-l-4 border-orange-500 dark:border-orange-600 pl-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-zinc-50">
                          {cert.name}
                        </h3>
                        <p className="text-orange-400 font-medium">
                          {cert.issuer}
                        </p>
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-sm text-blue-400 hover:underline"
                        onClick={() => capturePostHogEvent('certification_verification_clicked', { certification_id: cert.id, certification_name: cert.name, source: 'verify_link' })}
                      >
                        Verify credential
                      </a>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="text-sm text-zinc-400 whitespace-nowrap">
                          <time dateTime={`${cert.issueDate}-01`}>Issued {formatMonthYear(cert.issueDate)}</time>
                        </div>
                        {cert.badgePath && (
                          <Image
                            src={cert.badgePath}
                            alt={`${cert.name} badge`}
                            width={84}
                            height={84}
                            className="h-16 w-16 sm:h-20 sm:w-20 rounded-sm object-contain"
                          />
                        )}
                    </div>
                  </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="bg-transparent lg:bg-zinc-900/75 rounded-lg shadow-sm border border-transparent lg:border-zinc-800 p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-green-500 dark:bg-green-600"></div>
            <h2 className="text-2xl font-bold text-zinc-50">
              Education
            </h2>
          </div>
          
          <div className="border-l-4 border-green-500 dark:border-green-600 pl-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xl font-semibold text-zinc-50">
                  {educationData.degree}
                </h3>
                <p className="text-green-600 dark:text-green-400 font-medium">
                  {educationData.institution}
                </p>
                <p className="text-sm text-zinc-400">
                  {educationData.location}
                </p>
              </div>
              <div className="text-sm text-zinc-400 whitespace-nowrap">
                <time dateTime={educationData.startDate}>{formatDate(educationData.startDate)}</time>
                {' - '}
                <time dateTime={educationData.endDate}>{formatDate(educationData.endDate)}</time>
              </div>
            </div>

            <ul className="space-y-2 text-zinc-300 mb-4">
              {educationData.description.map((desc, idx) => (
                <li key={idx} className="flex gap-2 items-start">
                  <span className="text-zinc-600 leading-[1.75rem]">•</span>
                  <span className="flex-1">{desc}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-zinc-800">
              <h4 className="text-sm font-semibold text-zinc-50 mb-2">
                Key Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {educationData.keyCoursework.map((course, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-green-900 text-green-200 rounded text-xs"
                  >
                    {course}
                  </span>
                ))}
              </div>
              </div>
            </div>
          </div>

            {/* Timeline */}
            <div ref={timelineRef} className="mb-6 scroll-mt-38 lg:scroll-mt-40">
              <h2 className="text-2xl font-bold text-zinc-50 mb-6">
                Experience & Projects
              </h2>
            </div>
            
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-zinc-700"></div>

              {/* Timeline items */}
              <div className="space-y-8">
                {filteredData.map((item) => (
                  <article key={item.id} className="relative pl-20 group">
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-6 top-2 w-5 h-5 rounded-full border-4 border-black ${getTypeColor(
                        item.type
                      )} group-hover:scale-125 transition-transform`}
                    ></div>

                    {/* Card */}
                    <div className="bg-transparent lg:bg-zinc-900/75 rounded-lg shadow-sm border border-transparent lg:border-zinc-800 p-6 hover:shadow-md transition-shadow">
                      {(() => {
                        const organizationUrl = getOrganizationUrl(item.organization);

                        return (
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium uppercase ${getTypeBadgeColor(
                                item.type
                              )}`}
                            >
                              {item.type}
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold text-zinc-50">
                            {item.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">
                            {organizationUrl ? (
                              <a 
                                href={organizationUrl}
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="hover:underline"
                                onClick={() => capturePostHogEvent('organization_link_clicked', { organization: item.organization, item_id: item.id, item_type: item.type })}
                              >
                                {item.organization}
                              </a>
                            ) : (
                              item.organization
                            )}
                          </p>
                          {item.location && (
                            <p className="text-sm text-zinc-400">
                              {item.location}
                            </p>
                          )}
                        </div>
                        <div className="text-sm text-zinc-400 whitespace-nowrap">
                          <time dateTime={item.startDate}>{formatDate(item.startDate)}</time>
                          {' - '}
                          <time dateTime={item.endDate}>{formatDate(item.endDate)}</time>
                        </div>
                      </div>
                        );
                      })()}

                      <ul className="space-y-2 text-zinc-300">
                        {item.description.map((desc, idx) => (
                          <li key={idx} className="flex gap-2 items-start">
                            <span className="text-zinc-600 leading-[1.5rem]">•</span>
                            <span className="flex-1">{desc}</span>
                          </li>
                        ))}
                      </ul>

                      {item.highlights && (
                        <div className="mt-3 pt-3 border-t border-zinc-800">
                          <p className="text-sm font-medium text-zinc-50">
                            {item.highlights}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-zinc-600 dark:text-zinc-400">
          <p>© 2026 Lukas Stinson. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
