type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-3 text-sm font-black tracking-[0.18em] text-citrus">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-cocoa sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-cocoa/70">{description}</p>
      ) : null}
    </div>
  );
}
