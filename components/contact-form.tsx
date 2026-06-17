"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SITE } from "@/lib/site";

const schema = z.object({
  name: z.string().min(1, "Required").max(120),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "A little more detail, please").max(4000),
});

type ContactValues = z.infer<typeof schema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: ContactValues) {
    const subject = `Website enquiry from ${values.name}`;
    const body = `${values.message}\n\n— ${values.name} <${values.email}>`;
    const mailto = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.assign(mailto);
    toast.success("Opening your email client…");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="name" className="eyebrow">
          Name
        </Label>
        <Input id="name" {...register("name")} aria-invalid={!!errors.name} />
        {errors.name && (
          <p className="text-destructive text-xs">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="eyebrow">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          {...register("email")}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="text-destructive text-xs">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="eyebrow">
          Message
        </Label>
        <textarea
          id="message"
          rows={6}
          {...register("message")}
          aria-invalid={!!errors.message}
          className="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive flex w-full border bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px]"
        />
        {errors.message && (
          <p className="text-destructive text-xs">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" size="lg">
        Send message
      </Button>
    </form>
  );
}
