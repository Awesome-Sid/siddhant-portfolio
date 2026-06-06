import ExperienceTimeline from "@/components/blocks/ExperienceTimeline";
import ContactForm from "@/components/blocks/ContactForm";

export default function ExperiencePage() {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-16">
      <div className="col-span-12">
        <ExperienceTimeline />
      </div>
      <div className="col-span-12">
        <ContactForm />
      </div>
    </div>
  );
}
