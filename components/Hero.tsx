import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DOCS_URL } from "@/lib/site";

export default function Hero() {
  return (
    <section className="coastal-hero">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <h1>
          Agent runtime{" "}
          <br />
          <em className="sky-emphasis">security.</em>
        </h1>
        <p>
          Kernel-enforced boundaries for AI agents, with zero setup and zero latency.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-6 text-sm font-medium sm:text-base">
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 rounded-lg sm:gap-3 bg-[#ffb283] px-4 py-3 sm:px-5 text-[#10152e] transition-colors hover:bg-[#ffcca7]"
          >
            Get started <ArrowDown size={17} aria-hidden />
          </a>
          <a
            href={DOCS_URL}
            className="inline-flex items-center gap-2 py-3 hover:underline underline-offset-4"
          >
            Read the docs <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
