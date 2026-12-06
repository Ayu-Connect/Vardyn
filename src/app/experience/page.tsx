import { SpatialExperience } from "@/components/spatial/spatial-experience";
export const metadata = {
  title: "Spatial Experience",
  description:
    "Explore the connected Vardyn ecosystem with mouse, touch, keyboard or optional on-device hand tracking.",
  alternates: { canonical: "/experience" },
};
export default function Experience() {
  return (
    <>
      <div className="container experience-heading">
        <span className="eyebrow">VARDYN LABS / SPATIAL EXPERIENCE</span>
        <h1>
          A connected ecosystem.
          <br />A different perspective.
        </h1>
        <p>
          Explore six capabilities using your mouse, keyboard or touch. Hand
          tracking is optional and experimental; camera access starts only with
          your explicit permission.
        </p>
      </div>
      <SpatialExperience />
    </>
  );
}
