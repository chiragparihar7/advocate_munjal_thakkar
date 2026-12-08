import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { getPracticeCategory, type PracticeArea } from "@/data/practice-areas";

interface PracticeDetailHeroProps {
  area: PracticeArea;
}

export default function PracticeDetailHero({ area }: PracticeDetailHeroProps) {
  return (
    <PageHero
      eyebrow={getPracticeCategory(area.category).title}
      title={area.title}
      description={area.summary}
      breadcrumb={[{ label: "Practice Areas", href: "/practice-areas" }, { label: area.title }]}
      aside={
        <div aria-hidden="true" className="hidden justify-end lg:flex">
          <span className="relative flex h-40 w-40 items-center justify-center border border-white/15">
            <span className="absolute -left-px -top-px h-8 w-8 border-l-2 border-t-2 border-gold" />
            <Icon name={area.icon} size={56} className="text-gold-light" />
          </span>
        </div>
      }
    >
      <Button href="/contact" variant="light" size="lg">
        Discuss Your Matter
        <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </Button>
    </PageHero>
  );
}
