"use client";

import { Command } from "cmdk";
import {
  Boxes,
  Home,
  Mail,
  Monitor,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Platform-aware shortcut hint; server renders ⌘K, client corrects post-hydration. */
function useShortcutHint(): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => (navigator.platform?.toLowerCase().includes("mac") ? "⌘K" : "Ctrl K"),
    () => "⌘K"
  );
}

const ITEM_CLASS =
  "flex cursor-pointer items-center gap-2 px-2 py-2 text-sm data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground";

export function CommandPalette() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const shortcut = useShortcutHint();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function run(action: () => void) {
    setOpen(false);
    action();
  }

  const go = (href: string) => () => run(() => router.push(href));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border-border text-muted-foreground hover:text-foreground flex items-center gap-2 border px-2.5 py-1.5 text-sm transition-colors"
        aria-label="Search and commands"
      >
        <Search className="size-3.5" aria-hidden />
        <kbd className="bg-muted hidden px-1.5 py-0.5 font-mono text-xs sm:inline">
          {shortcut}
        </kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Search and commands"
        overlayClassName="fixed inset-0 z-50 bg-black/50"
        contentClassName="fixed left-1/2 top-24 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 overflow-hidden border border-border bg-popover text-popover-foreground shadow-lg"
      >
        <Command.Input
          placeholder="Type a command or search…"
          className="border-border placeholder:text-muted-foreground w-full border-b bg-transparent px-4 py-3 text-sm outline-none"
        />
        <Command.List className="max-h-72 overflow-y-auto p-2">
          <Command.Empty className="text-muted-foreground px-4 py-6 text-center text-sm">
            No results.
          </Command.Empty>

          <Command.Group
            heading="Navigation"
            className="[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase"
          >
            <Command.Item className={ITEM_CLASS} onSelect={go("/")}>
              <Home className="size-4" aria-hidden /> Home
            </Command.Item>
            <Command.Item className={ITEM_CLASS} onSelect={go("/products")}>
              <Boxes className="size-4" aria-hidden /> Products
            </Command.Item>
            <Command.Item className={ITEM_CLASS} onSelect={go("/about")}>
              <Search className="size-4" aria-hidden /> About
            </Command.Item>
            <Command.Item className={ITEM_CLASS} onSelect={go("/contact")}>
              <Mail className="size-4" aria-hidden /> Contact
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading="Theme"
            className="[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:uppercase"
          >
            <Command.Item
              className={ITEM_CLASS}
              onSelect={() => run(() => setTheme("light"))}
            >
              <Sun className="size-4" aria-hidden /> Light
            </Command.Item>
            <Command.Item
              className={ITEM_CLASS}
              onSelect={() => run(() => setTheme("dark"))}
            >
              <Moon className="size-4" aria-hidden /> Dark
            </Command.Item>
            <Command.Item
              className={ITEM_CLASS}
              onSelect={() => run(() => setTheme("system"))}
            >
              <Monitor className="size-4" aria-hidden /> System
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}
