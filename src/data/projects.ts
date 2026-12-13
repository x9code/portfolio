import resume from './resume.json';
import { httpsUrl } from './resume-model';

export const orangeHrmSource = 'https://github.com/x9code/HybridAutomationFramework';
const csharpSource = 'https://github.com/x9code/CShrapSeleniumPrograms';
const orangeHrmPath = '/work/orangehrm/';

const projects = resume.projects.filter(({ title }) => title.trim()).map((project) => {
  const tools = project.detail.split(' · ').map((tool) => tool.trim()).filter(Boolean);
  const source = httpsUrl(project.url);

  if (source === orangeHrmSource) {
    return {
      ...project,
      type: 'Test automation framework',
      description: 'Browser checks for HR workflows, organized with Page Objects and built to capture evidence when a test fails.',
      href: orangeHrmPath,
      action: 'Read case study',
      tools,
    };
  }

  if (source === csharpSource) {
    return { ...project, type: 'Practice repository', href: source, action: 'Browse exercises', tools };
  }

  const type = tools[0] === 'Team capstone' ? 'Team capstone' : 'Project';
  return { ...project, type, href: source, action: 'Browse repository', tools: type === 'Team capstone' ? tools.slice(1) : tools };
});

export const selectedProjects = [
  ...projects.filter(({ href }) => href === orangeHrmPath),
  ...projects.filter(({ href }) => href !== orangeHrmPath),
];
