import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import { useLanguage } from "@/lib/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { useSeoMeta } from "@/lib/useSeoMeta";

const COLOR_MAP: Record<string, string> = {
  green: "bg-[#25D366] hover:bg-[#1da851] text-white",
  blue: "bg-blue-600 hover:bg-blue-700 text-white",
  primary: "bg-primary hover:bg-primary/90 text-primary-foreground",
};

const METHOD_ICONS = [
  <MessageCircle className="w-7 h-7" />,
  <Mail className="w-7 h-7" />,
  <Phone className="w-7 h-7" />,
];

export default function ContactPage() {
  const { pt } = useLanguage();
  const { contact } = pt;
  const { toast } = useToast();
  useSeoMeta(contact.pageTitle, contact.metaDescription);

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast({
        title: contact.form.successTitle,
        description: contact.form.successMessage,
      });
    }, 900);
  };

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative min-h-[50vh] flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}valletta.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="relative text-center px-4 max-w-3xl mx-auto pt-24">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5"
          >
            {contact.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/85 text-lg"
          >
            {contact.hero.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-14 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">{contact.methodsTitle}</h2>
            <div className="w-16 h-1 bg-accent mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contact.methods.map((method, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4 text-primary">
                  {METHOD_ICONS[i]}
                </div>
                <h3 className="font-bold text-lg mb-2">{method.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{method.description}</p>
                <a
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-colors ${COLOR_MAP[method.color] ?? COLOR_MAP.primary}`}
                >
                  {method.buttonText}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-14 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">{contact.formTitle}</h2>
            <p className="text-muted-foreground text-sm">{contact.formSubtitle}</p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl p-8 space-y-5 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">{contact.form.name}</label>
                <input
                  type="text"
                  required
                  placeholder={contact.form.namePlaceholder}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">{contact.form.email}</label>
                <input
                  type="email"
                  required
                  placeholder={contact.form.emailPlaceholder}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{contact.form.subject}</label>
              <select
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
              >
                <option value="">---</option>
                {contact.form.subjectOptions.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{contact.form.message}</label>
              <textarea
                required
                rows={5}
                placeholder={contact.form.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {submitting ? "..." : contact.form.submit}
            </button>
          </motion.form>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center text-sm text-muted-foreground mt-8"
          >
            <Link href="/tours#faq" className="text-primary hover:underline">FAQ →</Link>
          </motion.p>
        </div>
      </section>
    </Layout>
  );
}
