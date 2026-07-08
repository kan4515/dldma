import { reviews } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function ReviewSection() {
  return (
    <section id="후기" className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="REVIEW"
          title="참여 후기"
          description="프로그램에 참여한 청년들의 짧은 후기를 모았습니다."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={`${review.name}-${review.program}`}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-soft backdrop-blur"
            >
              <p className="text-sm font-black text-citrus">{review.program}</p>
              <p className="mt-4 leading-7 text-white/70">“{review.comment}”</p>
              <p className="mt-5 font-black text-white">{review.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
