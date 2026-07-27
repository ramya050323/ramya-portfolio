import { useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import Button from "../ui/Button";

const initialForm = { name: "", email: "", message: "" };

/**
 * Posts to /api/contact (a Vercel serverless function using Resend — see
 * api/contact.js and .env.example). Shows a real success/error state instead
 * of pretending to send when nothing is wired up.
 */
export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  const inputClasses =
    "w-full bg-transparent border border-line focus:border-aqua outline-none px-4 py-3 font-body text-sm text-textHi placeholder:text-textLo transition-colors";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="name" className="font-mono text-[11px] tracking-wide text-textLo block mb-1.5">
          NAME
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={onChange}
          className={inputClasses}
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="font-mono text-[11px] tracking-wide text-textLo block mb-1.5">
          EMAIL
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={onChange}
          className={inputClasses}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="font-mono text-[11px] tracking-wide text-textLo block mb-1.5">
          MESSAGE
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={onChange}
          className={inputClasses}
          placeholder="What would you like to talk about?"
        />
      </div>

      <Button type="submit" disabled={status === "sending"} className="self-start">
        {status === "sending" ? (
          <>
            <Loader2 size={14} className="animate-spin" /> Sending…
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      {status === "success" && (
        <p role="status" className="flex items-center gap-2 font-mono text-xs text-aqua">
          <CheckCircle2 size={14} /> Message sent — thanks for reaching out!
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="flex items-center gap-2 font-mono text-xs text-ember">
          <AlertCircle size={14} /> {errorMsg}
        </p>
      )}
    </form>
  );
}
