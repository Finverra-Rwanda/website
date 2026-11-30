import type { Metadata } from "next";
import { Doors } from "@/components/doors";
import { Journey } from "@/components/journey";
import { Heading, wrap } from "@/components/ui-bits";

export const metadata: Metadata = { title: "Join Now" };

export default function Join() {
  return (
    <>
      <h1 className="sr-only">Join Now: choose an Entrepreneur or Investor account</h1>
      <Doors />
      <section className="paper py-28">
        <div className={wrap}>
          <Heading eyebrow="How it works" title="The climb from idea to investment" center>Seven steps, each one checked by FINVERRA.</Heading>
          <div className="mt-14"><Journey /></div>
        </div>
      </section>
    </>
  );
}
