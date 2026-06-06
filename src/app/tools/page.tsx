import ToolsGrid from "@/components/blocks/ToolsGrid";
import ContactForm from "@/components/blocks/ContactForm";

export default function ToolsPage() {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-16">
      <div className="col-span-12">
        <ToolsGrid />
      </div>
      <div className="col-span-12">
        <ContactForm />
      </div>
    </div>
  );
}
