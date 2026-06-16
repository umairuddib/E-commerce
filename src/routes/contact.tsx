import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Nebula" }, { name: "description", content: "Get in touch with the Nebula team." }] }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => { e.preventDefault(); toast.success("Message sent — we'll get back to you soon!"); setForm({ name: "", email: "", message: "" }); };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl font-display font-black">Get in <span className="text-gradient">touch</span></h1>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Questions, orders, partnerships — we'd love to hear from you.</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <form onSubmit={submit} className="glass rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="glass rounded-xl px-4 py-3 outline-none focus:ring-2 ring-primary bg-transparent" />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="glass rounded-xl px-4 py-3 outline-none focus:ring-2 ring-primary bg-transparent" />
          </div>
          <textarea required rows={6} placeholder="Message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 ring-primary bg-transparent resize-none" />
          <button className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"><Send className="h-4 w-4" /> Send message</button>
        </form>
        <aside className="space-y-3">
          {[
            { I: Mail, t: "Email", v: "hello@nebula.shop" },
            { I: Phone, t: "Phone", v: "+1 (555) 010-0199" },
            { I: MapPin, t: "Address", v: "742 Lumen Ave, San Francisco, CA" },
          ].map(({ I, t, v }) => (
            <div key={t} className="glass rounded-2xl p-4 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10"><I className="h-5 w-5 text-primary" /></div>
              <div><div className="text-xs text-muted-foreground">{t}</div><div className="font-medium">{v}</div></div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
