import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/app/legal/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What information CPSAR receives through this website, how it is used, and your choices about cookies and your data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage updated="24 December 2026" title="Privacy Policy" lead="How CPSAR handles information when you visit this website, contact us, subscribe, or use a self-check questionnaire.">
    <LegalSection title="Information you choose to share">
      <p><strong>Contact messages:</strong> If you use the contact form, we receive your name, email address, subject, and message so we can respond.</p>
      <p><strong>Newsletter:</strong> If you subscribe, we receive your email address to send CPSAR updates. You can ask us to remove it using the contact page.</p>
      <p><strong>Self-check questionnaires:</strong> Answers to the GAD-7, PHQ-9, and AUDIT tools are calculated in your browser. The questionnaire answers and score are not sent to CPSAR or saved by this website. If you choose to share a result in a message, that information becomes part of the message you submit.</p>
    </LegalSection>
    <LegalSection title="How information is used">
      <p>We use contact details to reply to enquiries and manage newsletter subscriptions. We do not sell personal information. Contact and subscription records are available only to authorized CPSAR administrators and service providers needed to operate the website.</p>
    </LegalSection>
    <LegalSection title="Storage and service providers">
      <p>Contact messages and newsletter subscriptions are stored using the website’s database provider. Website hosting and security providers may process technical information necessary to deliver and protect the site. Those providers handle information under their own terms and privacy notices.</p>
      <p>We retain submitted information for as long as it is needed to respond, administer subscriptions, maintain records, or meet applicable obligations. We apply access controls intended to limit access to authorized administrators.</p>
    </LegalSection>
    <LegalSection title="Your choices and requests">
      <p>You may ask CPSAR to access, correct, or delete information you submitted, or to stop newsletter emails. Use the <Link href="/contact" className="font-semibold text-[#1c6795] underline underline-offset-4">contact page</Link> and tell us how to reach you. We may need to verify a request before acting on it.</p>
    </LegalSection>
    <LegalSection id="cookies" title="Cookies and external links">
      <p><strong>Essential:</strong> We store your cookie choice for six months, and remember event announcements you have closed. Signed-in CPSAR administrators also need secure session cookies. We do not use advertising or tracking cookies.</p>
      <p><strong>With your permission:</strong> The map on our contact page comes from Google Maps, which may set its own cookies. It loads only if you choose “Accept all” or “Show the map”.</p>
      <p><strong>Videos:</strong> Some programme videos may be hosted by YouTube or Vimeo. The player loads only when you press play, and that service may then store information in your browser. A preview picture may come from the same service.</p>
      <p>You can change your choice at any time with “Cookie settings” at the bottom of every page. Cookies that Google has already set can be removed in your browser’s settings.</p>
      <p>Links to external websites are governed by those websites’ own privacy practices. Do not include sensitive health details in a message unless you are comfortable sharing them with CPSAR.</p>
    </LegalSection>
    <LegalSection title="Updates and contact">
      <p>We may update this notice when website features or information practices change. The date above shows when this page was last updated. For privacy questions or requests, contact CPSAR through the <Link href="/contact" className="font-semibold text-[#1c6795] underline underline-offset-4">contact page</Link>.</p>
    </LegalSection>
  </LegalPage>;
}
