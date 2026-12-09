import type { SkillArea } from '@/types'

export const skillAreas: SkillArea[] = [
  {
    name: 'Linux',
    icon: 'linux',
    tools: ['Ubuntu', 'Debian', 'Bash', 'systemd', 'SSH'],
    summary:
      'Setting up and maintaining servers from the command line: users and permissions, services, packages, logs and SSH access.',
  },
  {
    name: 'Networking',
    icon: 'network',
    tools: ['TCP/IP', 'DNS', 'HTTP/TLS', 'CIDR', 'firewalls'],
    summary:
      'Subnetting, routing and name resolution, and enough tcpdump and curl to work out why two machines are not talking.',
  },
  {
    name: 'Cloud computing',
    icon: 'cloud',
    tools: ['IaaS', 'PaaS', 'SaaS', 'regions', 'high availability'],
    summary:
      'Service models, the shared responsibility model, and designing for cost, availability and least privilege.',
  },
  {
    name: 'AWS',
    icon: 'aws',
    tools: ['EC2', 'S3', 'IAM', 'VPC', 'RDS', 'Lambda', 'CloudWatch'],
    summary:
      'Networks, compute and storage built from scratch, with IAM policies scoped to what each service needs.',
  },
  {
    name: 'Azure',
    icon: 'azure',
    tools: ['Virtual Machines', 'VNet', 'Storage', 'Entra ID', 'App Service'],
    summary:
      'The same building blocks on Microsoft’s cloud, and how its resource groups and identity model differ from AWS.',
  },
  {
    name: 'Terraform',
    icon: 'terraform',
    tools: ['HCL', 'modules', 'remote state', 'plan/apply'],
    summary:
      'Describing infrastructure as code so an environment can be reviewed, recreated and destroyed on purpose.',
  },
  {
    name: 'Docker',
    icon: 'docker',
    tools: ['Dockerfile', 'Docker Compose', 'registries'],
    summary:
      'Small, reproducible images and multi-container setups for local development and deployment.',
  },
  {
    name: 'CI/CD',
    icon: 'githubactions',
    tools: ['GitHub Actions', 'Git', 'pipelines'],
    summary:
      'Pipelines that lint, test, build images and deploy on merge, with secrets kept out of the repository.',
  },
  {
    name: 'Python',
    icon: 'python',
    tools: ['Python 3', 'boto3', 'requests'],
    summary:
      'Automation scripts and small tools for the repetitive parts of operating infrastructure.',
  },
]
