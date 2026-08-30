import { Construction } from "lucide-react";

export function EmDesenvolvimento({ titulo }: { titulo: string }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="card-surface w-full max-w-md p-6 text-center">
        <div className="bg-elevated text-muted-foreground mx-auto flex size-10 items-center justify-center rounded-full">
          <Construction className="size-4" />
        </div>
        <h1 className="text-foreground mt-4 text-[15px] font-semibold">{titulo}</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Esta seção será construída na próxima etapa do protótipo.
        </p>
      </div>
    </div>
  );
}
