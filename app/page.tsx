"use client";

import Hero from "@/components/sections/Hero";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsMatrix from "@/components/sections/SkillsMatrix";
import EducationSection from "@/components/sections/EducationSection";
import { siteData } from "@/lib/data";

export default function Home() {
  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 py-10 sm:px-6 md:py-16">
      <Hero contacts={siteData.contacts} />
      <ProjectsSection projects={siteData.projects} />
      <ExperienceSection experience={siteData.experience} />
      <SkillsMatrix skills={siteData.skills} />
      <EducationSection
        education={siteData.education}
        certifications={siteData.certificationsKeys}
      />
    </main>
  );
}
