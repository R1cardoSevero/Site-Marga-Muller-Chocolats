import { Container } from "@/components/ui/container";

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="border-b border-borda bg-cacau-50">
      <Container className="py-12 sm:py-16">
        <h1 className="animate-surgir font-display text-4xl text-cacau-950 sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl animate-surgir text-cacau-600 [animation-delay:80ms]">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}
