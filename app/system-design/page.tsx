import { Library } from "@/components/system-design/Library";
import { Architecture } from "@/components/system-design/Architecture";
import { Navigation } from "@/components/system-design/Navigation";

export default function SystemDesignPage() {
  return (
    <>
      <Navigation home />
      <Library illustration={<Architecture />} />
    </>
  );
}
