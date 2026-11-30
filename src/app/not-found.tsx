import Link from "next/link";
import { btnSun, display } from "@/components/ui-bits";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="on-dark grid min-h-dvh place-content-center justify-items-center bg-teal-900 px-5 text-center text-white">
      <h1 className={cn(display, "text-6xl")}>Page not found</h1>
      <Link href="/" className={cn(btnSun, "mt-8")}>Back to home</Link>
    </section>
  );
}
