import { Container } from "@/components/ui/container";

export function PageHero({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-flow-cloud py-16">
      <Container>
        <p className="font-black uppercase text-flow-blue">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl font-display text-5xl font-black leading-tight text-flow-navy sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{description}</p>
      </Container>
    </section>
  );
}
