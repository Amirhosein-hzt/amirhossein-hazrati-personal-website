export const person = {
  name: 'Amirhossein Hazrati',
  role: 'Full-Stack Software Engineer',
  employer: 'Tadvin Farayand Co.',
  period: 'Aug 2022 – Present',
  location: 'Tehran, Iran',
  email: 'amirhosein.hzti@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amirhosein-hazrati',
  site: 'https://amirhoseinhazrati.ir/',
  cv: '/Amirhossein-Hazrati-CV.pdf',
  description: 'Full-stack software engineer focused on .NET, Angular, SQL Server, enterprise financial systems, architecture and integration.',
} as const;

export const chapters = ['Profile', 'Experience', 'Engineering', 'Expertise', 'Contact'] as const;

export const principles = [
  ['Understand the system.', 'Connect software behavior to the business processes it supports.'],
  ['Make complexity manageable.', 'Design boundaries and data flows that make changes easier to reason about.'],
  ['Choose tools with purpose.', 'Balance performance, maintainability and operational constraints instead of following a single pattern by default.'],
] as const;

export const milestones = [
  ['2019', 'Started learning software development'],
  ['2019–2020', 'Software development internship, Tadvin Farayand Co.'],
  [person.period, person.role],
] as const;

export const contributions = [
  ['Financial & operational systems', 'Designed workflows for cost allocation, production costing, inventory valuation and accounting integration.'],
  ['Enterprise delivery', 'Developed business-critical APIs, worked with customers to clarify operational requirements and delivered integration solutions.'],
  ['Modernization & reliability', 'Refactored legacy Office Automation, HR and Call Center products, addressed transactional and concurrency challenges, and optimized SQL queries.'],
  ['Engineering practices', 'Reviewed code, mentored three junior developers, established a Jira-based project management framework and created the Tadvin Knowledge Center to improve technical documentation.'],
] as const;

export const workloads = [
  ['Lightweight reads', 'SQLKata + Dapper'],
  ['Lightweight writes', 'EF Core'],
  ['Heavy data operations', 'Domain-focused stored procedures'],
  ['Dependent operations', 'Orchestrated execution pipeline'],
] as const;

export const projects = [
  {
    name: 'Electronic tax invoicing',
    context: 'Financial compliance · System integration',
    heading: 'Turning regulatory requirements into software.',
    copy: 'I independently designed and developed an electronic tax invoice issuance system, from requirements analysis through production deployment. The work involved translating government requirements into application behavior and integrating the solution with enterprise financial workflows.',
    focus: 'Requirements analysis / API integration / Financial systems',
  },
  {
    name: 'Enterprise modernization & integration',
    context: 'ERP · Legacy modernization',
    heading: 'Evolving systems without losing business context.',
    copy: 'I modernized legacy enterprise applications and developed APIs connecting ERP modules with external systems. The work required understanding existing operational processes, preserving data integrity and making implementation decisions that support long-term maintenance.',
    focus: 'API design / SQL Server / Transactional integrity',
  },
  {
    name: 'Offline AI infrastructure',
    context: 'Local inference · Infrastructure experimentation',
    heading: 'Making AI useful under resource constraints.',
    copy: 'I configured and evaluated a CPU-only local AI environment intended to remain operational without internet access. I tested local inference, model trade-offs and concurrent requests, balancing response quality, latency and available infrastructure.',
    focus: 'Linux / Docker / Local LLM inference',
  },
] as const;

export const expertise = [
  ['Backend & architecture', 'C#, ASP.NET Core, ASP.NET MVC, REST APIs, EF Core, Dapper, SQLKata, LINQ. Domain-driven design, clean and layered architecture, modular monoliths, microservices, OOP, SOLID, dependency injection.'],
  ['Database engineering', 'SQL Server, T-SQL, database design, query optimization, concurrency handling.'],
  ['AI-assisted engineering', 'Codex, OpenCode, Cline, OpenClaw. Task decomposition and orchestration, AI-assisted debugging, review and optimization. Python fundamentals.'],
  ['Frontend', 'Angular, TypeScript, JavaScript, HTML, CSS, Angular Material.'],
  ['Engineering practices', 'Git, code review, technical documentation, Jira, Agile workflows.'],
  ['Infrastructure & systems (foundations)', 'Docker, Kubernetes, Linux, Windows Server, networking fundamentals.'],
] as const;
