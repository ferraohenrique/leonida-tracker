import { Construction } from "lucide-react";

export function DevelopmentNotice() {
  return (
    <div className="panel mt-8 flex items-start gap-4 p-5">
      <Construction className="shrink-0 text-orange-300" aria-hidden="true" />
      <div>
        <h2 className="font-semibold">Em desenvolvimento</h2>
        <p className="mt-1 text-zinc-400">Esta funcionalidade será disponibilizada em uma etapa futura.</p>
      </div>
    </div>
  );
}
