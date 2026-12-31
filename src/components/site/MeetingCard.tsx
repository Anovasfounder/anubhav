import { useState, type FormEvent } from "react";
import { CalendarClock, Mail } from "lucide-react";
import { meeting, owner } from "@/content/site";

export function MeetingCard() {
  const [open, setOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);
  function propose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("start");
    const date = new Date(String(value));
    if (!(date.getTime() > Date.now())) {
      setInvalid(true);
      return;
    }
    const format = (timeZone?: string) =>
      date.toLocaleString("en-GB", {
        dateStyle: "full",
        timeStyle: "long",
        ...(timeZone ? { timeZone } : {}),
      });
    const body = meeting.message(format(), format(owner.timeZone));
    window.location.href = `mailto:${owner.email}?subject=${encodeURIComponent(meeting.subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <div className="clear-lens mx-auto mt-8 max-w-md rounded-3xl p-4 text-left sm:p-5">
      <div className="flex items-center gap-3">
        <span className="gloss-white grid size-10 shrink-0 place-items-center rounded-xl">
          <CalendarClock size={21} />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold">{meeting.title}</h3>
          <p className="mt-1 text-[13px]">{meeting.note}</p>
        </div>
      </div>
      <button
        type="button"
        className="gloss-white mt-4 w-full cursor-pointer rounded-full px-3 py-2.5 text-sm font-medium"
        aria-expanded={open}
        aria-controls="meeting-form"
        onClick={() => setOpen(!open)}
      >
        {meeting.choose}
      </button>
      <form id="meeting-form" hidden={!open} onSubmit={propose} className="mt-4 text-sm">
        <label className="block">
          {meeting.date}
          <input
            type="datetime-local"
            name="start"
            required
            onChange={() => setInvalid(false)}
            aria-invalid={invalid}
            className="mt-2 block w-full min-w-0 rounded-xl bg-background px-2 py-2 text-base text-foreground"
          />
        </label>
        {invalid && (
          <p role="alert" className="mt-2">
            {meeting.invalid}
          </p>
        )}
        <button
          className="gloss-blue mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2.5 font-medium"
          type="submit"
        >
          <Mail size={16} />
          {meeting.submit}
        </button>
      </form>
    </div>
  );
}
