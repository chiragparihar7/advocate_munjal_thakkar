import AboutHero from "@/components/about/AboutHero";
import AdvocateProfile from "@/components/about/AdvocateProfile";
import ProfessionalBiography from "@/components/about/ProfessionalBiography";
import ProfessionalExperience from "@/components/about/ProfessionalExperience";
import ProfessionalValues from "@/components/about/ProfessionalValues";
import Qualifications from "@/components/about/Qualifications";
import ContactCTA from "@/components/shared/ContactCTA";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Professional profile, qualifications, experience and values of Advocate Munjal Thakkar.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AdvocateProfile />
      <ProfessionalBiography />
      <Qualifications />
      <ProfessionalExperience />
      <ProfessionalValues />
      <ContactCTA />
    </>
  );
}
