import type { Metadata } from 'next';
import ProjectsExplorer from '@/components/ProjectsExplorer';
import Cta from '@/components/Cta';
import { projects } from '@/content/projects';
import { siteImages } from '@/content/images';

export const metadata: Metadata = {
  title: 'Our Projects — AVN Interiors, Mumbai',
  description:
    'Selected residential and workplace interiors by AVN Interiors, Mumbai — homes in Juhu, Khar, Bandra, Santacruz, Andheri, Malabar Hill, Worli, Lower Parel and Thane, plus the L S Office.',
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="page-hero" data-header="dark">
        <img src={siteImages.pageHeroes.projects} alt="Interior by AVN Interiors" />
        <div className="page-hero__body">
          <h1 className="display">Our Projects</h1>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">Spaces that feel like the people in them.</h2>
            <p className="rv rv-d1">
              Our work runs from city apartments and family houses to penthouses and a workplace — the same studio and
              the same standard of design. Every project below was designed by AVN Interiors across Mumbai, Pune and
              Kutch.
            </p>
          </div>
        </div>
      </section>

      <section className="work" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>

      <Cta />
    </main>
  );
}
