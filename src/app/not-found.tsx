import { RollLink } from "@/components/ui-bits";

export default function NotFound() {
  return (
    <section className="flutes grid min-h-[70dvh] place-content-center justify-items-center px-5 pt-28 text-center">
      <h1 className="text-[2rem] font-medium tracking-tight">Page not found</h1>
      <div className="mt-6"><RollLink href="/">Back to home</RollLink></div>
    </section>
  );
}
