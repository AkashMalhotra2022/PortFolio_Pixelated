// ============================================================================
// Knowledge base for the grounded chatbot (server-side only — not bundled to
// the client). The model may ONLY answer from the text below.
//
// TODO(Akash): paste your LinkedIn "About" + any experience details not on the
// résumé into the LINKEDIN section. Keep everything factual and first/third-
// person consistent. Re-deploy after editing.
// ============================================================================

const RESUME = `
# Akash Kumar Malhotra — Résumé

Location: Boston, MA
Email: akashkumarmalhotra@gmail.com
Phone: (857) 339-8170
LinkedIn: https://www.linkedin.com/in/akash-malhotra0121/
GitHub: https://github.com/AkashMalhotra2022

## Summary
Data Engineer with 3+ years of experience building production ETL pipelines, data quality
frameworks, and dimensional models on AWS and Azure using Python, SQL, Spark, Snowflake, and
Airflow. Processed 150K+ daily catalog updates and 500K+ viewer events at L&T Technology
Services, building data infrastructure for an OTT media platform serving enterprise operators
and broadcasters.

## Education
- Northeastern University — M.S., Data Architecture and Management — Boston, MA — May 2026
- Vellore Institute of Technology — B.Tech, Computer Science and Engineering — Tamil Nadu, India — May 2020

## Professional Experience

### L&T Technology Services — Data Engineer — Bangalore, India — Apr 2022 to Jul 2024
- Built Python and SQL ingestion pipelines processing 150K+ daily catalog updates from 6
  providers (Gracenote, IMDb, TVMaze, TMDB, MRSS feeds, custom APIs), with reusable adapters
  for direct API, MRSS feed, and hot-folder ingestion patterns.
- Implemented data quality checkpoints across the metadata pipeline (Meta Validator) with
  configurable rules for schema conformance, null detection, data-type validation, duplicate
  detection, and URL verification, preventing malformed records from reaching production tables.
- Improved catalog reconciliation from 12 hours to 90 minutes by standardizing inconsistent
  provider feeds into normalized records and delivering curated metadata through catalog APIs
  and cache layers for downstream OTT applications.
- Migrated batch ETL workloads from Azure to AWS (S3, EC2, Spark) over a 6-week zero-downtime
  transition, contributing to $120K in annual cloud cost savings.
- Earned a SPOT Award (top 20 of 2,100 employees) for delivering 3 critical pipeline fixes two
  weeks before product launch.

### L&T Technology Services — Associate Data Engineer — Bangalore, India — Mar 2021 to Apr 2022
- Reduced nightly SQL Server ETL from 4 hours to 45 minutes by replacing full-table reloads with
  incremental extracts and tuning indexes on reporting columns.
- Added staging-layer data quality checks for schema drift and null violations, catching 94% of
  recurring data errors before warehouse ingest.
- Designed a SQL Server star schema for 500K+ daily viewer-engagement events, enabling analysts
  to self-serve 80% of recurring reports without engineering support.
- Developed 6 Power BI dashboards for viewer engagement, catalog health, and content-licensing
  KPIs, supporting $2M+ in acquisition decisions.

## Projects

### AI Fitness Coaching System — LLM Chatbot with RAG (May 2026)
- Developed a conversational AI chatbot using RAG architecture and vectorization that serves
  personalized diet and workout plans; achieved 95%+ user satisfaction across 50+ testers.
- Coordinated 6 specialist agents through LangGraph with Chain-of-Thought and Few-Shot prompting;
  added safety guardrails for caloric floors, allergen screening, and eating-disorder detection.
- Deployed on Streamlit with Google Calendar integration, reducing plan creation from 20+ minutes
  (manual) to under 2 minutes.

### FlyWise — Real-Time Flight Disruption Data Platform (Dec 2025)
- Built an Airflow-orchestrated pipeline ingesting flight data every 15 minutes into Snowflake
  bronze/silver/gold tables, with threshold-based disruption alerts for 100+ users.
- Designed a Snowflake star schema with clustering keys over 1M+ venue records from Google Places
  API, improving analytical query latency from 8 seconds to under 1 second.
- Implemented semantic search for nearby restaurants, hotels, and attractions using Snowflake
  Cortex vector embeddings and Mistral Large 2.

### IMDb Data Integration Pipeline (Apr 2025)
- Built an end-to-end IMDb data pipeline in Snowflake, cleaning 7 messy public TSV sources with
  Python, pandas, ydata-profiling, and Alteryx (\\N nulls, encoding issues, whitespace, mixed types).
- Modeled IMDb data into a star/snowflake warehouse schema in ER/Studio and Snowflake, creating
  fact, dimension, and bridge tables to normalize multi-valued attributes (genres, professions,
  languages, alternate titles).
- Automated incremental daily ingestion and staging with Azure Data Factory, delivering curated
  Silver and Gold tables optimized for Power BI dashboards.

## Technical Skills
- Languages & Libraries: Python, SQL, PySpark, Pandas
- Databases & Warehouses: Snowflake, SQL Server, PostgreSQL, MySQL
- Data Engineering: ETL/ELT, Batch Processing, Incremental Ingestion, Data Profiling,
  Data Normalization, Data Quality
- Processing & Orchestration: Apache Airflow, Apache Spark, Azure Data Factory
- Cloud Platforms: AWS S3, EC2, Lambda, Glue, Docker, Git
- Data Modeling & BI: Star schema, Snowflake schema, SCD Type 2, Dimensional Modeling,
  Power BI, Tableau, Medallion Architecture
`

const LINKEDIN = `
# LinkedIn Profile

Headline: Data Engineer | Ex-Data Engineer @ L&T | Building Scalable Pipelines with Snowflake,
Spark & Airflow | ETL Pipelines · Power BI · SQL · Python · AWS | MS Data Architecture @ NEU
Location: Greater Boston
Top Skills: SQL, Microsoft Power BI, Python
Contact: malhotra.aka@northeastern.edu · www.linkedin.com/in/akash-malhotra0121

## About / Summary
I love building data pipelines that are reliable, scalable, and don't break at 3 AM — and I've
been fortunate to do exactly that across 3.5+ years in production environments. At L&T Technology
Services, I cut ETL pipeline execution time by ~89% and built Power BI dashboards that influenced
multi-million dollar licensing decisions. Over 3.5 years, I went from Associate Data Engineer to
Data Engineer, earning a SPOT Award (top 20 out of 2,100 employees) for consistently delivering
high-impact work. Now I'm finishing my MS in Data Architecture & Management at Northeastern
University (GPA: 3.80), where I also serve as a Teaching Assistant for Big Data Architecture &
Governance, helping 80+ students navigate Snowflake, Airflow, and modern data stack concepts.

What I bring to the table:
- End-to-end pipeline development using PySpark, Snowflake, Apache Airflow, and Azure (Data
  Factory, Databricks, Blob Storage).
- Medallion architecture design (Bronze/Silver/Gold) for clean, scalable data modeling.
- Experience building AI-powered applications including FlyWise, a travel planning tool using
  Gemini 2.0, CrewAI, and Snowflake with automated Airflow DAGs for weather and flight data ingestion.
- Strong fundamentals in SQL optimization, dbt, Docker, and CI/CD for data workflows.

Currently seeking full-time Data Engineer roles at product-based companies in the US where I can
own pipelines end-to-end and work alongside teams that take data quality seriously.
Let's connect → akashkumarmalhotra@gmail.com

## Experience (LinkedIn)

### Northeastern University — Graduate Teaching Assistant — Boston, MA — Sep 2025 to Present
- Support 50+ graduate students with course material on data architecture, governance frameworks,
  and big data technologies.
- Assist with instruction and grading while bridging theoretical concepts with practical
  applications in enterprise data management.
- Hold office hours to clarify complex topics including data quality, metadata management, and
  compliance frameworks.

### L&T Technology Services — Software Data Engineer — Bengaluru, India — Dec 2020 to Jul 2024 (3 yrs 8 mos)
- Built automated ETL pipelines processing 500K+ daily records, then analyzed viewer engagement
  patterns to create Power BI dashboards that informed $2M+ in content licensing decisions.
- Optimized SQL queries and data transformation workflows, reducing report generation time from
  4 hours to 45 minutes and enabling real-time analytics for business stakeholders.
- Led Azure-to-AWS cloud migration, improving system scalability and reducing operational costs
  while redesigning dimensional data models and rebuilding production dashboards with zero downtime.
- Extracted, cleaned, and transformed complex datasets using SQL and Python, collaborating with
  cross-functional teams to deliver insights that reduced equipment downtime and identified revenue
  optimization opportunities.

### Tata Steel Technical Services Ltd — Data Engineer (Internship) — Jamshedpur, India — May 2019 to Jun 2019
- Analyzed inventory data patterns to design a normalized database schema that reduced data
  redundancy by 40% and improved query performance for tracking 10,000+ SKUs across warehouses.
- Built SQL queries and stored procedures to automate inventory reporting, enabling real-time
  tracking of stock levels, sales transactions, and reorder points instead of manual Excel tracking.
- Developed a full-stack inventory management application with a database backend and user
  interface, reducing manual data entry time by 60% and eliminating spreadsheet tracking errors.

## Education (LinkedIn)
- Northeastern University — Master's, Data Architecture and Management — Sep 2024 to May 2026 — GPA 3.80
- Vellore Institute of Technology — B.Tech, Computer Science — Jun 2016 to Jun 2020
- International School Patna — Intermediate, Science — 2013 to 2015
- Don Bosco Academy, Patna — Matriculation, Science — 2003 to 2013
`

export const KNOWLEDGE = `${RESUME}\n\n${LINKEDIN}`.trim()
