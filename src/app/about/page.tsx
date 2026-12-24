import { pageMetadata } from "@/lib/page-metadata";
import AboutPage from "../pages/AboutPage";

export const metadata = pageMetadata({
  title: "About",
  description: "CPSAR is a student-led association that has connected clinical psychology students across Rwanda since 2002. Read our mission, vision and values.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
