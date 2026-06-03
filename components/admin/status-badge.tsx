import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  active: "bg-[#2ecc71]/15 text-[#2ecc71]",
  available: "bg-[#2ecc71]/15 text-[#2ecc71]",
  published: "bg-[#2ecc71]/15 text-[#2ecc71]",
  responded: "bg-[#2ecc71]/15 text-[#2ecc71]",
  completed: "bg-[#e74c3c]/15 text-[#e74c3c]",
  sold: "bg-[#e74c3c]/15 text-[#e74c3c]",
  pending: "bg-[#f39c12]/15 text-[#f39c12]",
};

export function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  return (
    <span
      className={cn(
        "inline-block rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
        styles[key] ?? "bg-white/10 text-foreground/80",
      )}
    >
      {status}
    </span>
  );
}

export function AdminHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-9 flex items-center justify-between gap-4">
      <h1 className="font-heading text-3xl font-semibold">{title}</h1>
      {children}
    </div>
  );
}

