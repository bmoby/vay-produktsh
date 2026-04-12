import PageCard from "@/components/page-card";

export default function Home() {
  return (
    <PageCard
      label="Home Page"
      title="A brighter homepage with warm, lively color."
      description="The landing screen now feels less like a template and more like a real storefront: layered gradients, softer glass panels, and clear calls to action that still stay easy to read."
      buttonHref="/about"
      buttonText="Open second page"
      secondaryButtonHref="/form"
      secondaryButtonText="Open form"
      thirdButtonHref="#"
      thirdButtonText="Third button"
      tags={["Warm gradients", "Clear contrast", "Responsive layout"]}
      panelLabel="Color Story"
      panelTitle="Saffron, coral, and lagoon tones give the site more personality."
      panelDescription="Instead of grayscale blocks, the design now uses a small but consistent palette that carries through the header, hero, buttons, and cards."
    />
  );
}
