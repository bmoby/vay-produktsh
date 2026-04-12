import PageCard from "@/components/page-card";

export default function AboutPage() {
  return (
    <PageCard
      label="Second Page"
      title="The second page now follows the same colorful system."
      description="Shared layout pieces keep the visual language consistent, while the new palette and display typography make the whole site feel more intentional from page to page."
      buttonHref="/"
      buttonText="Back to home"
      tags={["Shared header", "Bold typography", "Reusable panels"]}
      panelLabel="Visual System"
      panelTitle="One palette, one rhythm, no more flat gray sections."
      panelDescription="This page reuses the same components and still feels distinct because the color, spacing, and contrast rules are working together."
      buttonVariant="secondary"
    />
  );
}
