import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <div className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="eyebrow">Error 404</p>
        <h1 className="heading-display mt-6 text-navy">Page not found</h1>
        <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
          The page you are looking for may have been moved or no longer exists.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Return Home
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
          <Button href="/practice-areas" variant="secondary" size="lg">
            View Practice Areas
          </Button>
        </div>
      </div>
    </section>
  );
}
