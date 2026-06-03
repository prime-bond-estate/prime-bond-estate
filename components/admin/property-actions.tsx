"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { deleteProperty } from "@/lib/actions";

export function DeletePropertyButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onDelete() {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const fd = new FormData();
    fd.set("id", id);
    startTransition(async () => {
      const res = await deleteProperty(fd);
      toast[res.ok ? "success" : "error"](res.message);
      if (res.ok) router.refresh();
    });
  }

  return (
    <Button
      size="xs"
      variant="destructive"
      disabled={pending}
      onClick={onDelete}
    >
      Delete
    </Button>
  );
}
