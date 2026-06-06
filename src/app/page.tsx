import HeroSection from "@/components/blocks/HeroSection";
import ProjectsList from "@/components/blocks/ProjectsList";
import ExperienceTimeline from "@/components/blocks/ExperienceTimeline";
import ToolsGrid from "@/components/blocks/ToolsGrid";
import BlogPosts from "@/components/blocks/BlogPosts";
import ContactForm from "@/components/blocks/ContactForm";
import ProfileCard from "@/components/blocks/ProfileCard";
import SectionDivider from "@/components/blocks/SectionDivider";

export default function HomePage() {
  return (
    <div className="flex flex-col lg:flex-row gap-x-6 gap-y-16">
      {/* Left column: sticky profile card */}
      <div className="w-full lg:w-1/3 shrink-0">
        <div className="lg:sticky lg:top-24">
          <ProfileCard />
        </div>
      </div>

      {/* Right column: all content sections stacked vertically */}
      <div className="flex-1 min-w-0 space-y-16">
        <HeroSection />

        <SectionDivider />

        <ProjectsList limit={3} />

        <SectionDivider />

        <ExperienceTimeline limit={3} />

        <SectionDivider />

        <ToolsGrid />

        <SectionDivider />

        <BlogPosts limit={3} />

        <SectionDivider />

        <ContactForm />
      </div>
    </div>
  );
}
