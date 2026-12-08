import Icon from "@/components/ui/Icon";
import { homeValues } from "@/data/home";

/** Four professional values in a divided editorial row. */
export default function ProfessionalValues() {
  return (
    <section aria-labelledby="values-heading" className="section-padding relative isolate overflow-hidden bg-ivory">
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-full w-1/3 bg-sand/60" />

      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">{homeValues.eyebrow}</p>
            <h2 id="values-heading" className="heading-section mt-6">
              {homeValues.heading}
            </h2>
          </div>
        </div>

        <ul className="mt-16 grid border-y border-line bg-white sm:grid-cols-2 lg:grid-cols-4">
          {homeValues.values.map((value, index) => (
            <li
              key={value.title}
              className={[
                "reveal group relative p-8 transition-colors duration-500 hover:bg-navy md:p-10",
                index > 0 ? "border-t border-line sm:border-t-0" : "",
                index % 2 === 1 ? "sm:border-l sm:border-line" : "",
                index === 2 ? "sm:border-t sm:border-line lg:border-l lg:border-t-0" : "",
                index === 3 ? "sm:border-t sm:border-line lg:border-t-0" : "",
              ].join(" ")}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold-deep transition-colors duration-500 group-hover:border-gold-light/60 group-hover:text-gold-light">
                <Icon name={value.icon} size={22} />
              </span>
              <h3 className="mt-8 font-heading text-[1.75rem] leading-none text-navy transition-colors duration-500 group-hover:text-white">
                {value.title}
              </h3>
              <span aria-hidden="true" className="mt-5 block h-px w-10 bg-gold" />
              <p className="mt-5 text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/75">
                {value.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
