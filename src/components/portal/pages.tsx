// Dashboard screens that put a title above one of the forms.
import { CONTACT } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BookingForm } from "../booking-form";
import { Accent, wrap } from "../ui-bits";
import { Messenger, PasswordForm, ProfileForm, ProjectForm } from "./forms";
import { PageTitle } from "./views";

export const Profile = () => (<><PageTitle eyebrow="Account verification" title={<>My <Accent>profile</Accent></>}>Complete every detail accurately so verification can move forward without delay.</PageTitle><ProfileForm /></>);
export const Apply = () => (<><PageTitle eyebrow="Project registration" title={<>Register a <Accent>project</Accent></>}>Tell FINVERRA about your project, then submit it for review.</PageTitle><ProjectForm /></>);
export const Password = () => (<><PageTitle eyebrow="Account security" title={<>Change <Accent>password</Accent></>}>Use a password you do not use anywhere else.</PageTitle><PasswordForm /></>);
const Chat = ({ eyebrow }: { eyebrow: string }) => (<><PageTitle eyebrow={eyebrow} title={<>Talk to <Accent>our team</Accent></>} /><Messenger /></>);
export const Messages = () => <Chat eyebrow="Entrepreneur workspace" />;
export const InvestorMessages = () => <Chat eyebrow="Investor workspace" />;

export const Appointments = () => <Booking eyebrow="Entrepreneur workspace" />;
export const InvestorAppointments = () => <Booking eyebrow="Investor workspace" />;

const Booking = ({ eyebrow }: { eyebrow: string }) => (
  <>
    <PageTitle eyebrow={eyebrow} title={<>Book an <Accent>appointment</Accent></>}>Reserve a meeting with the FINVERRA team. Requests are reviewed and confirmed by email.</PageTitle>
    <div className={cn(wrap, "grid items-start gap-12 lg:grid-cols-[1fr_16rem]")}>
      <BookingForm />
      <aside>
        <p className="text-[0.8125rem] font-semibold text-muted-foreground">Office hours, Kigali time</p>
        <p className="mt-1 font-serif text-[2rem] italic leading-tight text-brand">{CONTACT.hours}</p>
        <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="mt-5 block text-[1.25rem] font-semibold tracking-tight text-brand hover:text-leaf">{CONTACT.phone}</a>
        {CONTACT.emails.map((e) => <a key={e} href={`mailto:${e}`} className="mt-1 block text-[0.875rem] text-muted-foreground hover:text-leaf">{e}</a>)}
      </aside>
    </div>
  </>
);
