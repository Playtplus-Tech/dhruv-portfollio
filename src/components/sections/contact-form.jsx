"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { CONTACT_IDENTITY, CONTACT_TOPICS } from "@/data/contact";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export default function ContactForm() {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({
    type: "idle",
    text: "Your details are used only to reply to you.",
    mailtoHref: null,
  });

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedOrg = organisation.trim();
    const trimmedMessage = message.trim();

    const form = event.currentTarget;
    const emailField = form.elements.namedItem("email");
    const invalidField = !trimmedName
      ? "name"
      : !trimmedEmail || !emailField.validity.valid
        ? "email"
        : !trimmedMessage
          ? "message"
          : null;

    if (invalidField) {
      setStatus({
        type: "error",
        field: invalidField,
        text:
          invalidField === "email"
            ? "Enter a valid email address."
            : "Please fill in your name, email, and message.",
        mailtoHref: null,
      });
      form.elements.namedItem(invalidField)?.focus();
      return;
    }

    const subject = encodeURIComponent(
      `[${topic}] Message from ${trimmedName}`,
    );
    const bodyLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      trimmedOrg ? `Organisation: ${trimmedOrg}` : null,
      `Topic: ${topic}`,
      "",
      trimmedMessage,
    ].filter((line) => line !== null);
    const body = encodeURIComponent(bodyLines.join("\n"));
    const mailtoHref = `mailto:${CONTACT_IDENTITY.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: "prepared",
      text: `Email draft prepared for ${CONTACT_IDENTITY.email}. Open it in your mail app to send it.`,
      mailtoHref,
    });
  }

  return (
    <form
      id="contact-form"
      method="post"
      onSubmit={handleSubmit}
      onChange={() => {
        if (status.type !== "idle") {
          setStatus({
            type: "idle",
            text: "Your details are used only to reply to you.",
            mailtoHref: null,
          });
        }
      }}
      noValidate
    >
      <noscript>
        <p className="mb-5 text-body-sm text-secondary">
          Email me directly at{" "}
          <a className="underline" href={`mailto:${CONTACT_IDENTITY.email}`}>
            {CONTACT_IDENTITY.email}
          </a>
          .
        </p>
      </noscript>
      <fieldset disabled={!ready} className="flex min-w-0 flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-name"
              className="font-body text-body-sm text-secondary"
            >
              Name
            </label>
            <input
              id="contact-name"
              aria-invalid={status.field === "name" || undefined}
              aria-describedby={
                status.field === "name" ? "form-status" : undefined
              }
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="min-h-12 min-w-0 w-full rounded-md bg-surface-container-low border border-control-outline px-3.5 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary transition-colors duration-state-change"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="font-body text-body-sm text-secondary"
            >
              Email
            </label>
            <input
              id="contact-email"
              aria-invalid={status.field === "email" || undefined}
              aria-describedby={
                status.field === "email" ? "form-status" : undefined
              }
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="min-h-12 min-w-0 w-full rounded-md bg-surface-container-low border border-control-outline px-3.5 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary transition-colors duration-state-change"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-org"
              className="font-body text-body-sm text-secondary"
            >
              Organisation <span className="text-outline">(optional)</span>
            </label>
            <input
              id="contact-org"
              name="organisation"
              type="text"
              autoComplete="organization"
              value={organisation}
              onChange={(event) => setOrganisation(event.target.value)}
              className="min-h-12 min-w-0 w-full rounded-md bg-surface-container-low border border-control-outline px-3.5 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary transition-colors duration-state-change"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-topic"
              className="font-body text-body-sm text-secondary"
            >
              What&apos;s it about?
            </label>
            <select
              id="contact-topic"
              name="topic"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              className="min-h-12 min-w-0 w-full rounded-md bg-surface-container-low border border-control-outline px-3.5 py-2.5 font-body text-body-sm text-on-surface focus:border-primary transition-colors duration-state-change"
            >
              {CONTACT_TOPICS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-message"
            className="font-body text-body-sm text-secondary"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            aria-invalid={status.field === "message" || undefined}
            aria-describedby={
              status.field === "message" ? "form-status" : undefined
            }
            name="message"
            rows={6}
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="min-h-12 min-w-0 w-full rounded-md bg-surface-container-low border border-control-outline px-3.5 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary transition-colors duration-state-change"
          />
        </div>

        <div className="pt-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div aria-live="polite" className="flex flex-col gap-1">
            <p
              id="form-status"
              className={cn(
                "font-body text-label-xs",
                status.type === "error"
                  ? "text-error"
                  : status.type === "prepared"
                    ? "text-primary"
                    : "text-outline",
              )}
            >
              {status.text}
            </p>
            {status.mailtoHref && (
              <a
                href={status.mailtoHref}
                className="font-body text-label-xs text-on-surface underline underline-offset-4 hover:text-primary transition-colors duration-state-change self-start"
              >
                Open email draft in mail app
              </a>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2 font-body text-label-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-opacity duration-state-change shrink-0 cursor-pointer"
          >
            <span>Prepare email draft</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </fieldset>
    </form>
  );
}
