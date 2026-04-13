import { ABOUT_PARAGRAPHS } from "@/components/about/about-data";

export function AboutProfile() {
  return (
    <div className="space-y-5">
      {ABOUT_PARAGRAPHS.map((paragraph) => (
        <p
          key={paragraph}
          className="text-[1.14rem] leading-[1.58] text-slate-400 sm:text-[1.2rem]"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}
