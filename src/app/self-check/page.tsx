import { pageMetadata } from "@/lib/page-metadata";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { CrisisSupport } from "@/app/components/CrisisSupport";
import ScreeningAssessments from "./ScreeningAssessments";

export const metadata = pageMetadata({
  title: "Self-check tools",
  description: "Private questionnaires on anxiety, mood and alcohol use. Each takes a few minutes, and your answers never leave your browser.",
  path: "/self-check",
});

export default function SelfCheckPage() {
  return (
    <main className="bg-white text-[#14365F]">
      <PublicPageHeader
        title="Self-check tools"
        description="Three short questionnaires on anxiety, mood and alcohol use. Each takes about 2–4 minutes. Your answers stay in this browser and are never sent to CPSAR."
      />
      <div className="cpsar-container cpsar-section-space">
        <ScreeningAssessments />
        <div className="mt-10"><CrisisSupport /></div>
      </div>
    </main>
  );
}
