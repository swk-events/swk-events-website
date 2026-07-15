import Gallery from '@/components/Gallery';

export const metadata = {
  title: "Visual Narratives Gallery | SwK Event Planner Dubai",
  description: "View our portfolio of luxury event productions, table settings, staging designs, and premium floral installations across Dubai.",
};

export default function GalleryPage() {
  return (
    <div className="pt-20 bg-[#C5BBB3]">
      <Gallery />
    </div>
  );
}
