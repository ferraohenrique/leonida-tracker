export function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-xl leading-relaxed text-zinc-300">{description}</p>
    </div>
  );
}
