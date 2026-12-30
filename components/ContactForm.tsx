"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { contact, site } from "@/content/portfolio";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-ink";

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1 block text-sm font-medium">
            Name
          </label>
          <input id="cf-name" className={field} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input id="cf-email" type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <textarea id="cf-message" rows={5} className={field} value={message} onChange={(e) => setMessage(e.target.value)} required />
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send message
      </button>
      <p className="text-xs text-faint">{contact.formNote}</p>
    </form>
  );
}