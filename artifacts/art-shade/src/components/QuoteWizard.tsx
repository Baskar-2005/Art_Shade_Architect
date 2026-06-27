import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, Check, Home, Building2, Sofa, Castle, TreePine, Hammer, Compass, HelpCircle, Phone, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const TOTAL_STEPS = 5;

const PROJECT_TYPES = [
  { id: "Residential", label: "Residential Home", icon: Home, desc: "New home construction" },
  { id: "Commercial", label: "Commercial Space", icon: Building2, desc: "Offices, shops, showrooms" },
  { id: "Interior", label: "Interior Design", icon: Sofa, desc: "Interior fit-out & decor" },
  { id: "Villa", label: "Luxury Villa", icon: Castle, desc: "Premium villa design" },
  { id: "Resort", label: "Resort & Hospitality", icon: TreePine, desc: "Hotels, resorts, retreats" },
  { id: "Renovation", label: "Renovation", icon: Hammer, desc: "Remodel existing space" },
  { id: "Landscape", label: "Landscape Design", icon: Compass, desc: "Outdoor & landscape" },
  { id: "Other", label: "Other / Not Sure", icon: HelpCircle, desc: "Tell us your vision" },
];

const BUDGETS = [
  { id: "below-20", label: "Below ₹20 Lakhs", sub: "Compact & efficient" },
  { id: "20-50", label: "₹20 – ₹50 Lakhs", sub: "Mid-range projects" },
  { id: "50-100", label: "₹50 – ₹1 Crore", sub: "Premium quality" },
  { id: "100-200", label: "₹1 – ₹2 Crore", sub: "Luxury segment" },
  { id: "above-200", label: "Above ₹2 Crore", sub: "Ultra premium" },
  { id: "discuss", label: "Prefer to Discuss", sub: "Let's talk first" },
];

const TIMELINES = [
  { id: "asap", label: "As Soon as Possible", sub: "Ready to start" },
  { id: "1-3", label: "1 – 3 Months", sub: "Planning stage" },
  { id: "3-6", label: "3 – 6 Months", sub: "Early exploration" },
  { id: "6-12", label: "6 – 12 Months", sub: "Long-term planning" },
  { id: "just-exploring", label: "Just Exploring", sub: "No pressure" },
];

const AREAS = [
  "Below 1,000 sqft",
  "1,000 – 2,000 sqft",
  "2,000 – 3,500 sqft",
  "3,500 – 5,000 sqft",
  "5,000 – 10,000 sqft",
  "Above 10,000 sqft",
  "Not sure yet",
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

interface FormData {
  projectType: string;
  city: string;
  state: string;
  area: string;
  budget: string;
  timeline: string;
  name: string;
  phone: string;
  email: string;
  message: string;
}

export default function QuoteWizard() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState<FormData>({
    projectType: "", city: "", state: "", area: "",
    budget: "", timeline: "", name: "", phone: "", email: "", message: "",
  });

  useEffect(() => {
    const handler = () => { setOpen(true); setStep(1); setDone(false); };
    window.addEventListener("openQuoteWizard", handler);
    return () => window.removeEventListener("openQuoteWizard", handler);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (n: number) => { setDir(n); setStep((s) => s + n); };

  const canNext = () => {
    if (step === 1) return !!form.projectType;
    if (step === 2) return !!form.city.trim();
    if (step === 3) return !!form.budget;
    if (step === 4) return !!form.timeline;
    if (step === 5) return !!form.name.trim() && !!form.phone.trim();
    return true;
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!canNext()) return;
    setSubmitting(true);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "wizard",
          name: form.name,
          phone: form.phone,
          email: form.email || undefined,
          location: form.city,
          state: form.state || undefined,
          area: form.area || undefined,
          budget: form.budget || undefined,
          timeline: form.timeline || undefined,
          message: form.message || undefined,
          projectType: form.projectType,
        }),
      });
    } catch {
    } finally {
      setSubmitting(false);
      setDone(true);
    }
  };

  const close = () => { setOpen(false); setTimeout(() => { setStep(1); setDone(false); }, 400); };

  const whatsappMsg = encodeURIComponent(
    `Hello Art Shade Architects!\n\nI'd like to request a quote:\n• Project: ${form.projectType}\n• Location: ${form.city}${form.state ? ", " + form.state : ""}\n• Area: ${form.area || "Not specified"}\n• Budget: ${BUDGETS.find(b => b.id === form.budget)?.label || ""}\n• Timeline: ${TIMELINES.find(t => t.id === form.timeline)?.label || ""}\n• Name: ${form.name}\n• Phone: ${form.phone}\n\n${form.message}`
  );

  return (
    <>
      {/* Floating trigger */}
      <motion.button
        data-testid="button-quote-fab"
        onClick={() => { setOpen(true); setStep(1); setDone(false); }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-24 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-xl text-white text-sm font-medium tracking-wide"
        style={{ background: "#B38B59" }}
        aria-label="Request a Quote"
      >
        <MessageSquare size={16} />
        Get a Quote
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            style={{ background: "rgba(46,44,41,0.6)", backdropFilter: "blur(4px)" }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              key="modal"
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "#FAF9F7" }}
              data-testid="modal-quote-wizard"
            >
              {/* Top bar */}
              <div className="px-7 pt-7 pb-5" style={{ borderBottom: "1px solid rgba(210,205,200,0.35)" }}>
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#B38B59" }}>
                      {done ? "Thank You" : `Step ${step} of ${TOTAL_STEPS}`}
                    </p>
                    <h2 className="text-xl font-light" style={{ color: "#34302D" }}>
                      {done ? "We'll be in touch soon." : [
                        "What are you building?",
                        "Where is your project?",
                        "What is your budget range?",
                        "When would you like to start?",
                        "Tell us about yourself.",
                      ][step - 1]}
                    </h2>
                  </div>
                  <button
                    data-testid="button-wizard-close"
                    onClick={close}
                    className="rounded-full p-1.5 transition-colors hover:bg-stone-200 mt-0.5"
                    style={{ color: "#A9A29A" }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Progress bar */}
                {!done && (
                  <div className="h-0.5 rounded-full w-full" style={{ background: "rgba(210,205,200,0.5)" }}>
                    <motion.div
                      className="h-0.5 rounded-full"
                      style={{ background: "#B38B59" }}
                      animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />
                  </div>
                )}
              </div>

              {/* Step content */}
              <div className="overflow-hidden" style={{ minHeight: 300 }}>
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={done ? "done" : step}
                    custom={dir}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="px-7 py-6"
                  >
                    {/* DONE */}
                    {done && (
                      <div className="flex flex-col items-center text-center py-6 gap-5">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          className="w-16 h-16 rounded-full flex items-center justify-center"
                          style={{ background: "#B38B59" }}
                        >
                          <Check size={32} className="text-white" />
                        </motion.div>
                        <div>
                          <p className="text-lg font-light mb-2" style={{ color: "#34302D" }}>
                            Your enquiry has been received.
                          </p>
                          <p className="text-sm leading-relaxed" style={{ color: "#A9A29A" }}>
                            Our team will review your project details and reach out within 24 hours. For faster response, reach us directly.
                          </p>
                        </div>
                        <div className="flex gap-3 w-full pt-2">
                          <a
                            href={`https://wa.me/919944020004?text=${whatsappMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="link-wizard-whatsapp"
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm font-medium"
                            style={{ background: "#25D366" }}
                          >
                            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp Us
                          </a>
                          <a
                            href="tel:+919944020004"
                            data-testid="link-wizard-call"
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border"
                            style={{ borderColor: "rgba(210,205,200,0.6)", color: "#34302D" }}
                          >
                            <Phone size={15} />
                            Call Us
                          </a>
                        </div>
                        <button
                          data-testid="button-wizard-done-close"
                          onClick={close}
                          className="text-xs underline-offset-2 underline"
                          style={{ color: "#A9A29A" }}
                        >
                          Close
                        </button>
                      </div>
                    )}

                    {/* STEP 1: Project Type */}
                    {!done && step === 1 && (
                      <div className="grid grid-cols-2 gap-2.5">
                        {PROJECT_TYPES.map(({ id, label, icon: Icon, desc }) => {
                          const selected = form.projectType === id;
                          return (
                            <button
                              key={id}
                              data-testid={`button-project-type-${id.toLowerCase()}`}
                              onClick={() => setForm((f) => ({ ...f, projectType: id }))}
                              className="text-left p-4 rounded-xl border transition-all duration-200"
                              style={{
                                borderColor: selected ? "#B38B59" : "rgba(210,205,200,0.5)",
                                background: selected ? "rgba(179,139,89,0.08)" : "rgba(255,255,255,0.6)",
                              }}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <Icon size={16} style={{ color: selected ? "#B38B59" : "#A9A29A" }} />
                                <span className="text-xs font-medium" style={{ color: selected ? "#B38B59" : "#34302D" }}>{label}</span>
                              </div>
                              <p className="text-xs" style={{ color: "#A9A29A" }}>{desc}</p>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* STEP 2: Location & Area */}
                    {!done && step === 2 && (
                      <div className="flex flex-col gap-4">
                        <div>
                          <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>City *</label>
                          <Input
                            data-testid="input-city"
                            placeholder="e.g. Cuddalore"
                            value={form.city}
                            onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                            className="rounded-xl border-stone-200 bg-white/70 focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>State</label>
                          <Input
                            data-testid="input-state"
                            placeholder="e.g. Tamil Nadu"
                            value={form.state}
                            onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
                            className="rounded-xl border-stone-200 bg-white/70 focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>Approximate Area</label>
                          <div className="grid grid-cols-2 gap-2">
                            {AREAS.map((a) => {
                              const selected = form.area === a;
                              return (
                                <button
                                  key={a}
                                  data-testid={`button-area-${a.replace(/\s+/g, "-").toLowerCase()}`}
                                  onClick={() => setForm((f) => ({ ...f, area: a }))}
                                  className="text-xs py-2.5 px-3 rounded-lg border text-left transition-all"
                                  style={{
                                    borderColor: selected ? "#B38B59" : "rgba(210,205,200,0.5)",
                                    background: selected ? "rgba(179,139,89,0.08)" : "rgba(255,255,255,0.6)",
                                    color: selected ? "#B38B59" : "#34302D",
                                  }}
                                >
                                  {a}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Budget */}
                    {!done && step === 3 && (
                      <div className="grid grid-cols-1 gap-2.5">
                        {BUDGETS.map(({ id, label, sub }) => {
                          const selected = form.budget === id;
                          return (
                            <button
                              key={id}
                              data-testid={`button-budget-${id}`}
                              onClick={() => setForm((f) => ({ ...f, budget: id }))}
                              className="flex items-center justify-between px-4 py-3 rounded-xl border transition-all"
                              style={{
                                borderColor: selected ? "#B38B59" : "rgba(210,205,200,0.5)",
                                background: selected ? "rgba(179,139,89,0.08)" : "rgba(255,255,255,0.6)",
                              }}
                            >
                              <div className="text-left">
                                <p className="text-sm font-medium" style={{ color: selected ? "#B38B59" : "#34302D" }}>{label}</p>
                                <p className="text-xs" style={{ color: "#A9A29A" }}>{sub}</p>
                              </div>
                              {selected && (
                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#B38B59" }}>
                                  <Check size={12} className="text-white" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* STEP 4: Timeline */}
                    {!done && step === 4 && (
                      <div className="grid grid-cols-1 gap-2.5">
                        {TIMELINES.map(({ id, label, sub }) => {
                          const selected = form.timeline === id;
                          return (
                            <button
                              key={id}
                              data-testid={`button-timeline-${id}`}
                              onClick={() => setForm((f) => ({ ...f, timeline: id }))}
                              className="flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all"
                              style={{
                                borderColor: selected ? "#B38B59" : "rgba(210,205,200,0.5)",
                                background: selected ? "rgba(179,139,89,0.08)" : "rgba(255,255,255,0.6)",
                              }}
                            >
                              <div className="text-left">
                                <p className="text-sm font-medium" style={{ color: selected ? "#B38B59" : "#34302D" }}>{label}</p>
                                <p className="text-xs" style={{ color: "#A9A29A" }}>{sub}</p>
                              </div>
                              {selected && (
                                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#B38B59" }}>
                                  <Check size={12} className="text-white" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* STEP 5: Contact Info */}
                    {!done && step === 5 && (
                      <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>Full Name *</label>
                            <Input
                              data-testid="input-wizard-name"
                              placeholder="Your name"
                              value={form.name}
                              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                              className="rounded-xl border-stone-200 bg-white/70"
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>Phone *</label>
                            <Input
                              data-testid="input-wizard-phone"
                              placeholder="+91 XXXXX XXXXX"
                              value={form.phone}
                              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                              className="rounded-xl border-stone-200 bg-white/70"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>Email</label>
                          <Input
                            data-testid="input-wizard-email"
                            placeholder="your@email.com"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                            className="rounded-xl border-stone-200 bg-white/70"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: "#A9A29A" }}>Tell us about your vision</label>
                          <Textarea
                            data-testid="input-wizard-message"
                            placeholder="Briefly describe your project, style preferences, or any special requirements..."
                            value={form.message}
                            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                            rows={3}
                            className="rounded-xl border-stone-200 bg-white/70 resize-none"
                          />
                        </div>

                        {/* Summary pill */}
                        <div className="rounded-xl px-4 py-3 flex flex-wrap gap-2" style={{ background: "rgba(210,205,200,0.2)" }}>
                          {[
                            form.projectType,
                            form.city,
                            form.area,
                            BUDGETS.find(b => b.id === form.budget)?.label,
                            TIMELINES.find(t => t.id === form.timeline)?.label,
                          ].filter(Boolean).map((val, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-md" style={{ background: "rgba(179,139,89,0.12)", color: "#B38B59" }}>
                              {val}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer nav */}
              {!done && (
                <div
                  className="px-7 py-5 flex items-center justify-between"
                  style={{ borderTop: "1px solid rgba(210,205,200,0.35)" }}
                >
                  <button
                    data-testid="button-wizard-back"
                    onClick={() => go(-1)}
                    disabled={step === 1}
                    className="flex items-center gap-1.5 text-sm transition-opacity disabled:opacity-0"
                    style={{ color: "#A9A29A" }}
                  >
                    <ChevronLeft size={16} />
                    Back
                  </button>

                  <span className="flex gap-1.5">
                    {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                      <span
                        key={i}
                        className="rounded-full transition-all duration-300"
                        style={{
                          width: i + 1 === step ? 20 : 6,
                          height: 6,
                          background: i + 1 <= step ? "#B38B59" : "rgba(210,205,200,0.6)",
                        }}
                      />
                    ))}
                  </span>

                  {step < TOTAL_STEPS ? (
                    <button
                      data-testid="button-wizard-next"
                      onClick={() => go(1)}
                      disabled={!canNext()}
                      className="flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-xl transition-all disabled:opacity-40"
                      style={{ background: "#B38B59", color: "#fff" }}
                    >
                      Next
                      <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button
                      data-testid="button-wizard-submit"
                      onClick={handleSubmit}
                      disabled={!canNext() || submitting}
                      className="flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-xl transition-all disabled:opacity-40"
                      style={{ background: "#B38B59", color: "#fff" }}
                    >
                      {submitting ? "Sending…" : "Submit"}
                      <Check size={16} />
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
