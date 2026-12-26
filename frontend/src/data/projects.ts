export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  tags: string[];
  shortDescription: string;
  metrics: ProjectMetric[];
  overview: string;
  challenge: string;
  solution: string;
  architecture: string[];
  results: ProjectMetric[];
  techStack: string[];
}

export const PROJECTS: Project[] = [
{
  slug: 'wealth-platform',
  title: 'Private Wealth Management Platform',
  tags: ['FinTech', 'Security', 'Scale'],
  shortDescription:
  'End-to-end wealth management platform with real-time portfolio analytics, encrypted client communications, and institutional-grade security.',
  metrics: [],

  overview:
  'A comprehensive private wealth management platform engineered for a family office managing assets across its operating regions. The system required absolute data sovereignty, real-time analytics, and a client-facing interface that communicated trust and precision.',
  challenge:
  'The client operated across multiple jurisdictions with conflicting regulatory requirements, legacy data in different formats, and a security posture that demanded zero-trust architecture from day one. Existing solutions were either too rigid for their bespoke needs or insufficiently secure for the sensitivity of the data involved.',
  solution:
  'Designed a modular, event-driven architecture with jurisdiction-aware data routing, end-to-end encryption at rest and in transit, and a real-time analytics engine built on a CQRS pattern. The client portal was engineered for responsive performance under demanding workloads.',
  architecture: [
  'Zero-trust network architecture with mTLS between all services',
  'Event-sourced data model with immutable audit trail',
  'Real-time portfolio valuation engine with WebSocket streaming',
  'Jurisdiction-aware data residency routing',
  'Encrypted client communication layer with key rotation',
  'Multi-region active-active deployment to improve availability and resilience'],

  results: [],

  techStack: [
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Redis',
  'Kubernetes',
  'AWS',
  'WebSockets',
  'Stripe']

},
{
  slug: 'payment-infrastructure',
  title: 'Global Payment Infrastructure',
  tags: ['Payments', 'Architecture', 'Compliance'],
  shortDescription:
  'Multi-currency payment orchestration layer handling complex routing, fraud detection, and regulatory compliance across jurisdictions.',
  metrics: [],

  overview:
  'A payment orchestration layer built for a fintech operating at global scale. The system routes transactions across multiple payment processors and currencies, with an emphasis on secure transaction handling and reliable authorization workflows.',
  challenge:
  'Processing payments across international markets requires navigating a labyrinth of local regulations, currency conversion risks, processor reliability variances, and fraud patterns that differ dramatically by region. The previous system had a single point of failure that caused a prolonged service outage and business disruption.',
  solution:
  'Engineered a multi-processor orchestration layer with intelligent routing based on real-time processor health, transaction cost optimization, and regional fraud pattern recognition. Implemented a circuit breaker pattern that automatically reroutes traffic when processor degradation is detected.',
  architecture: [
  'Multi-processor routing with real-time health scoring',
  'ML-based fraud detection with low-latency inference',
  'Circuit breaker pattern with automatic failover',
  'Secure payment data vault with controlled access',
  'Idempotent transaction processing with exactly-once semantics',
  'Real-time FX rate engine with hedging support'],

  results: [],

  techStack: [
  'Go',
  'PostgreSQL',
  'Kafka',
  'Redis',
  'Kubernetes',
  'GCP',
  'Stripe',
  'Adyen',
  'Braintree']

},
{
  slug: 'automation-suite',
  title: 'Enterprise Automation Suite',
  tags: ['AI', 'Automation', 'Efficiency'],
  shortDescription:
  'AI-powered workflow automation connecting disparate enterprise systems, eliminating operational bottlenecks and compounding efficiency gains.',
  metrics: [],

  overview:
  'A bespoke automation platform built for a private equity-backed holding company managing portfolio companies. The system unified data from disparate enterprise systems, automated manual workflows, and delivered a single operational intelligence dashboard to the executive team.',
  challenge:
  'The holding company was operating with an operations team manually reconciling data across Salesforce, SAP, custom ERPs, and other systems. Monthly reporting took extended periods. Critical decisions were being made on data that was out of date.',
  solution:
  'Designed an event-driven integration layer using a hub-and-spoke architecture, with AI-powered data normalization to handle schema inconsistencies across legacy systems. Built a natural language reporting interface that allows executives to query operational data in plain English.',
  architecture: [
  'Event-driven integration hub with system connectors',
  'AI-powered schema normalization and data reconciliation',
  'Natural language query interface over operational data',
  'Automated anomaly detection with executive alerting',
  'Real-time operational dashboard with drill-down capability',
  'Audit trail and change management for all automated actions'],

  results: [],

  techStack: [
  'Python',
  'TypeScript',
  'PostgreSQL',
  'Apache Kafka',
  'OpenAI',
  'Kubernetes',
  'AWS',
  'React']

}];
