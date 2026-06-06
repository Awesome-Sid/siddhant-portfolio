import BlogPosts from "@/components/blocks/BlogPosts";
import ContactForm from "@/components/blocks/ContactForm";

export default function BlogPage() {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-16">
      <div className="col-span-12">
        <BlogPosts />
      </div>
      <div className="col-span-12">
        <ContactForm />
      </div>
    </div>
  );
}
