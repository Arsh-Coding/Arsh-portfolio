import ProjectsIntro from './Projects';
import { GithubRow, ProjectList } from '../components/Project';
import Contact from '../components/Contact';

export const metadata = {
  title: 'Projects',
  description:
    'Live projects by Arshpreet Singh: a ride-hailing white-label platform, the Women in Workforce job portal and a real-time Socket.io chat app.',
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsIntro />
      <section aria-label="Project list" className="border-t border-line pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="shell">
          <ProjectList detailed />
          <div className="mt-24 md:mt-28">
            <GithubRow />
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
