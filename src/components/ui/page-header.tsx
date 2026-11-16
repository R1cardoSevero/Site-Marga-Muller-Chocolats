import { Container } from "@/components/ui/container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-borda bg-cacau-50">
      <Container className="py-12 sm:py-16">
        {eyebrow && (
          <p className="animate-surgir text-xs font-medium uppercase tracking-[0.3em] text-dourado">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 animate-surgir font-display text-4xl text-cacau-950 [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl animate-surgir text-cacau-600 [animation-delay:160ms]">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}
