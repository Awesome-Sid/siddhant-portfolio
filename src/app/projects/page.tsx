import ProjectsList from "@/components/blocks/ProjectsList";
import ContactForm from "@/components/blocks/ContactForm";

export default function ProjectsPage() {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-16">
      <div className="col-span-12">
        <ProjectsList />
      </div>
      <div className="col-span-12">
        <ContactForm />
      </div>
    </div>
  );
}
