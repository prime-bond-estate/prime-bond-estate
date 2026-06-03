"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FieldLabel,
  NativeSelect,
  TextArea,
  TextInput,
} from "@/components/ui/native";
import { addProperty } from "@/lib/actions";

const CATEGORIES = [
  "Land",
  "Apartment",
  "Duplex",
  "Commercial",
  "Short-let",
  "Estate",
  "Office Space",
];

export function AddPropertyDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await addProperty(formData);
      toast[res.ok ? "success" : "error"](res.message);
      if (res.ok) {
        form.reset();
        setOpen(false);
        router.refresh();
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="h-10 px-5 text-xs uppercase tracking-wider">
            <Plus className="size-4" /> Add Property
          </Button>
        }
      />
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Add New Property</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <FieldLabel>Property Name</FieldLabel>
            <TextInput name="name" required placeholder="e.g. Golden Mile Estate" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel>Category</FieldLabel>
              <NativeSelect name="category" defaultValue="Land">
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </NativeSelect>
            </div>
            <div>
              <FieldLabel>Status</FieldLabel>
              <NativeSelect name="status" defaultValue="Available">
                <option>Available</option>
                <option>Sold</option>
                <option>Pending</option>
              </NativeSelect>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel>Price (₦)</FieldLabel>
              <TextInput name="price" placeholder="5,000,000" />
            </div>
            <div>
              <FieldLabel>Size (SQM)</FieldLabel>
              <TextInput name="size" placeholder="500" />
            </div>
          </div>
          <div>
            <FieldLabel>Location</FieldLabel>
            <TextInput name="location" placeholder="Omu-Eleni, Ogun State" />
          </div>
          <div>
            <FieldLabel>Description</FieldLabel>
            <TextArea name="description" rows={3} placeholder="Brief description…" />
          </div>
          <div className="flex gap-3 pt-1">
            <Button type="submit" disabled={pending} className="h-11 flex-1">
              {pending ? "Adding…" : "Add Property"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
