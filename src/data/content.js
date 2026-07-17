// ============================================================================
// SINGLE SOURCE OF TRUTH — edit this file to update the portfolio.
// Content sourced from Akash Kumar Malhotra's résumé.
// NOTE: update `github` and `linkedin` URLs below with your real handles.
// ============================================================================

export const profile = {
  name: 'Akash Kumar Malhotra',
  displayName: 'AKASH MALHOTRA',
  handle: 'akash',
  role: 'Data + AI Engineer',
  level: '3+ yrs',
  location: 'Boston, MA',
  email: 'akashkumarmalhotra@gmail.com',
  phone: '(857) 339-8170',
  github: 'https://github.com/AkashMalhotra2022',
  linkedin: 'https://www.linkedin.com/in/akash-malhotra0121/',
  resumeUrl: '/resume.pdf', // drop your résumé PDF in /public as resume.pdf

  // Terminal "cat about.txt"
  about: ['Akash Kumar Malhotra', 'Data + AI Engineer', 'Boston, MA'],

  // Terminal "cat identity.txt"
  identity: [
    'I build pipelines that survive prod.',
    'I ship data quality you can trust.',
    'I turn messy feeds into clean models.',
  ],

  // Terminal "cat vibe.txt"
  vibe: ['☕ Coffee', '🎬 OTT / Media', '📊 Data viz'],

  // Longer summary shown in the about window
  summary:
    'Data Engineer with 3+ years of experience building production ETL pipelines, data quality frameworks, and dimensional models on AWS and Azure using Python, SQL, Spark, Snowflake, and Airflow. Processed 150K+ daily catalog updates and 500K+ viewer events at L&T Technology Services, building data infrastructure for an OTT media platform serving enterprise operators and broadcasters.',
}

export const socials = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'email' },
  { label: 'Résumé', href: profile.resumeUrl, icon: 'resume' },
]

export const skills = [
  { group: 'Languages & Libraries', items: ['Python', 'SQL', 'PySpark', 'Pandas'] },
  { group: 'Databases & Warehouses', items: ['Snowflake', 'SQL Server', 'PostgreSQL', 'MySQL'] },
  {
    group: 'Data Engineering',
    items: [
      'ETL / ELT',
      'Batch Processing',
      'Incremental Ingestion',
      'Data Profiling',
      'Data Normalization',
      'Data Quality',
    ],
  },
  {
    group: 'Processing & Orchestration',
    items: ['Apache Airflow', 'Apache Spark', 'Azure Data Factory'],
  },
  { group: 'Cloud Platforms', items: ['AWS S3', 'EC2', 'Lambda', 'Glue', 'Docker', 'Git'] },
  {
    group: 'Data Modeling & BI',
    items: [
      'Star schema',
      'Snowflake schema',
      'SCD Type 2',
      'Dimensional Modeling',
      'Power BI',
      'Tableau',
      'Medallion Architecture',
    ],
  },
]

export const experience = [
  {
    company: 'L&T Technology Services',
    title: 'Data Engineer',
    period: 'Apr 2022 — Jul 2024',
    location: 'Bangalore, India',
    points: [
      'Built Python and SQL ingestion pipelines processing 150K+ daily catalog updates from 6 providers (Gracenote, IMDb, TVMaze, TMDB, MRSS feeds, custom APIs), with reusable adapters for direct API, MRSS feed, and hot-folder ingestion patterns.',
      'Implemented data quality checkpoints across the metadata pipeline (Meta Validator) with configurable rules for schema conformance, null detection, data-type validation, duplicate detection, and URL verification.',
      'Improved catalog reconciliation from 12 hours to 90 minutes by standardizing inconsistent provider feeds into normalized records and delivering curated metadata through catalog APIs and cache layers.',
      'Migrated batch ETL workloads from Azure to AWS (S3, EC2, Spark) over a 6-week zero-downtime transition, contributing to $120K in annual cloud cost savings.',
      'Earned a SPOT Award (top 20 of 2,100 employees) for delivering 3 critical pipeline fixes two weeks before product launch.',
    ],
    tags: ['Python', 'Spark', 'AWS', 'Airflow'],
  },
  {
    company: 'L&T Technology Services',
    title: 'Associate Data Engineer',
    period: 'Mar 2021 — Apr 2022',
    location: 'Bangalore, India',
    points: [
      'Reduced nightly SQL Server ETL from 4 hours to 45 minutes by replacing full-table reloads with incremental extracts and tuning indexes on reporting columns.',
      'Added staging-layer data quality checks for schema drift and null violations, catching 94% of recurring data errors before warehouse ingest.',
      'Designed a SQL Server star schema for 500K+ daily viewer-engagement events, enabling analysts to self-serve 80% of recurring reports.',
      'Developed 6 Power BI dashboards for viewer engagement, catalog health, and content-licensing KPIs, supporting $2M+ in acquisition decisions.',
    ],
    tags: ['SQL Server', 'Power BI', 'Star Schema'],
  },
]

export const projects = [
  {
    name: 'ecommerce-lakehouse',
    title: 'Real-Time E-Commerce Lakehouse — Medallion Architecture on Delta Lake',
    date: 'Jun 2026',
    points: [
      'End-to-end lakehouse for Brazilian e-commerce (Olist, ~100K orders) built on the medallion architecture with Databricks, Spark, and Delta Lake.',
      'Dual ingestion pairs batch CSV loads with a synthetic real-time event stream through AWS Kinesis → Firehose → S3, all provisioned with Terraform.',
      'First-class quarantine pattern routes failing rows to a dedicated schema with machine-readable reasons — quarantining 72 invalid records at a 2.88% streaming rate — instead of silently dropping them.',
      'Modeled a conformed star schema (4 dimensions, 2 facts) served through dbt marts with not_null/unique/relationship tests, hitting 0 referential-integrity orphans across R$16.01M revenue over 99.4K orders.',
    ],
    tags: ['Databricks', 'Delta Lake', 'dbt', 'AWS Kinesis'],
    links: { repo: 'https://github.com/AkashMalhotra2022/real-time-ecommerce-lakehouse', live: '' },
  },
  {
    name: 'ai-fitness-coach',
    title: 'AI Fitness Coaching System — LLM Chatbot with RAG',
    date: 'May 2026',
    points: [
      'Conversational AI chatbot using RAG and vectorization that serves personalized diet and workout plans — 95%+ user satisfaction across 50+ testers.',
      'Coordinated 6 specialist agents via LangGraph with Chain-of-Thought and Few-Shot prompting, plus safety guardrails for caloric floors, allergen screening, and eating-disorder detection.',
      'Deployed on Streamlit with Google Calendar integration, cutting plan creation from 20+ minutes to under 2.',
    ],
    tags: ['RAG', 'LangGraph', 'Streamlit', 'LLM'],
    links: { repo: 'https://github.com/AkashMalhotra2022/FITGEN.AI', live: '' },
  },
  {
    name: 'flywise',
    title: 'FlyWise — Real-Time Flight Disruption Data Platform',
    date: 'Dec 2025',
    points: [
      'Airflow-orchestrated pipeline ingesting flight data every 15 minutes into Snowflake bronze/silver/gold tables, with threshold-based disruption alerts for 100+ users.',
      'Designed a Snowflake star schema with clustering keys over 1M+ venue records from Google Places API, cutting query latency from 8s to under 1s.',
      'Added semantic search using Snowflake Cortex vector embeddings and Mistral Large 2.',
    ],
    tags: ['Airflow', 'Snowflake', 'Cortex', 'Mistral'],
    links: { repo: 'https://github.com/AkashMalhotra2022/Team9_FlyWiseAI', live: '' },
  },
  {
    name: 'imdb-pipeline',
    title: 'IMDb Data Integration Pipeline',
    date: 'Apr 2025',
    points: [
      'End-to-end IMDb data pipeline in Snowflake, cleaning 7 messy public TSV sources with Python, pandas, ydata-profiling, and Alteryx (\\N nulls, encoding issues, mixed types).',
      'Modeled a star/snowflake warehouse schema in ER/Studio with fact, dimension, and bridge tables.',
      'Automated incremental daily ingestion via Azure Data Factory, delivering curated Silver/Gold tables for Power BI.',
    ],
    tags: ['Snowflake', 'Azure Data Factory', 'pandas', 'Power BI'],
    links: { repo: 'https://github.com/AkashMalhotra2022/IMDB_GROUP_PROJ', live: '' },
  },
]

export const education = [
  {
    school: 'Northeastern University',
    degree: 'M.S., Data Architecture and Management',
    period: 'May 2026',
    location: 'Boston, MA',
  },
  {
    school: 'Vellore Institute of Technology',
    degree: 'B.Tech, Computer Science and Engineering',
    period: 'May 2020',
    location: 'Tamil Nadu, India',
  },
]

// File-card dock on the right of the scene. `id` maps to a window renderer.
export const files = [
  { id: 'chat', label: 'ask', ext: '.ai', tab: '#9be64f', title: 'ask.ai — résumé + LinkedIn Q&A' },
  { id: 'timeline', label: 'workexp', ext: '.sh', tab: '#7ee787', title: 'workexp.sh — experience' },
  { id: 'projects', label: 'projects', ext: '.list', tab: '#56d4dd', title: 'projects.list' },
  { id: 'skills', label: 'skills', ext: '.md', tab: '#d2a8ff', title: 'skills.md' },
  { id: 'edu', label: 'edu', ext: '.log', tab: '#e3b341', title: 'edu.log — education' },
  { id: 'hire', label: 'hire', ext: '.me', tab: '#ff7b9c', title: 'hire.me — contact' },
]
