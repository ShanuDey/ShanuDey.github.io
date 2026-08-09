export interface SkillCategory {
  name: string;
  color: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    name: 'AI & Agents',
    color: 'pink',
    skills: ['LangGraph', 'MCP', 'Agentic AI', 'RAG', 'MLflow', 'Claude API', 'Databricks'],
  },
  {
    name: 'Backend',
    color: 'blue',
    skills: ['Python', 'Django', 'FastAPI', 'Node.js', 'REST APIs', 'GraphQL'],
  },
  {
    name: 'Cloud & DevOps',
    color: 'purple',
    skills: ['AWS Lambda', 'ECS', 'S3', 'RDS', 'Terraform', 'Docker', 'CI/CD'],
  },
  {
    name: 'Frontend',
    color: 'green',
    skills: ['TypeScript', 'React', 'Astro', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
  },
  {
    name: 'Databases',
    color: 'orange',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'DynamoDB', 'MySQL'],
  },
  {
    name: 'Testing & QA',
    color: 'yellow',
    skills: ['Pytest', 'Selenium', 'Jest', 'WebdriverIO', 'Cucumber', 'Automation'],
  },
  {
    name: 'Other Technologies',
    color: 'indigo',
    skills: ['Git', 'Linux', 'LLM Integration', 'API Development', 'Microservices'],
  },
];
