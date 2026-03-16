import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import PageHero from "../components/PageHero";
import { useSubmitContactInquiry } from "../hooks/useQueries";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  const mutation = useSubmitContactInquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message || !projectType) return;
    mutation.mutate({
      name,
      email,
      phone,
      message: `Budget: ${budget}\n\n${message}`,
      projectType,
    });
  };

  const inputClass =
    "bg-[oklch(0.12_0_0)] border-[oklch(0.25_0_0)] text-foreground font-[Jost] placeholder:text-[oklch(0.40_0_0)] focus:border-[var(--gold)] focus:ring-0 rounded-none h-12 px-4 w-full transition-colors duration-400";
  const labelClass = "label-caps text-[oklch(0.55_0.005_80)] mb-2 block";

  return (
    <div>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Create Together"
        subtitle="Schedule a Consultation"
      />

      <section className="py-24 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <p className="label-caps mb-8">Contact Information</p>
              <div className="space-y-10">
                <div>
                  <p
                    className="text-xs text-[oklch(0.45_0_0)] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Studio Address
                  </p>
                  <p
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-xl font-light text-foreground"
                  >
                    Gurgaon, Haryana
                    <br />
                    India — 122 001
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs text-[oklch(0.45_0_0)] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+919876543210"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-xl font-light text-foreground hover:text-[var(--gold)] transition-colors duration-400"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div>
                  <p
                    className="text-xs text-[oklch(0.45_0_0)] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:hello@madscreations.in"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-xl font-light text-foreground hover:text-[var(--gold)] transition-colors duration-400"
                  >
                    hello@madscreations.in
                  </a>
                </div>
                <div>
                  <p
                    className="text-xs text-[oklch(0.45_0_0)] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Studio Hours
                  </p>
                  <p
                    style={{ fontFamily: "'Jost', sans-serif" }}
                    className="text-sm text-[oklch(0.60_0.004_80)] leading-relaxed"
                  >
                    Monday – Saturday
                    <br />
                    10:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
              <div
                className="mt-16 p-8 border border-[oklch(0.22_0_0)]"
                style={{ borderLeft: "2px solid var(--gold)" }}
              >
                <p
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-lg font-light italic text-[oklch(0.65_0.004_80)] leading-relaxed"
                >
                  &ldquo;Every home we create begins not with blueprints, but
                  with a conversation. Tell us your story.”
                </p>
              </div>
            </div>

            <div>
              <p className="label-caps mb-8">Consultation Request</p>
              {mutation.isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  data-ocid="contact.success_state"
                  className="p-12 border text-center"
                  style={{ borderColor: "var(--gold)" }}
                >
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "var(--gold)",
                    }}
                    className="text-5xl mb-6"
                  >
                    ✦
                  </div>
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-3xl font-light text-foreground mb-4"
                  >
                    Thank You
                  </h3>
                  <p
                    className="text-sm text-[oklch(0.60_0.004_80)]"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    Your consultation request has been received. We will be in
                    touch within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {mutation.isError && (
                    <div
                      data-ocid="contact.error_state"
                      className="p-4 border border-red-800/50 bg-red-900/10 text-sm text-red-400"
                      style={{ fontFamily: "'Jost', sans-serif" }}
                    >
                      There was an error submitting your request. Please try
                      again.
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className={labelClass}>Full Name *</Label>
                      <Input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className={inputClass}
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <Label className={labelClass}>Email Address *</Label>
                      <Input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className={inputClass}
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className={labelClass}>Phone Number</Label>
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 00000 00000"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className={labelClass}>Project Type *</Label>
                      <Select
                        value={projectType}
                        onValueChange={setProjectType}
                      >
                        <SelectTrigger
                          className="bg-[oklch(0.12_0_0)] border-[oklch(0.25_0_0)] text-foreground rounded-none h-12 focus:border-[var(--gold)] focus:ring-0"
                          data-ocid="contact.select"
                        >
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent className="bg-[oklch(0.12_0_0)] border-[oklch(0.25_0_0)] rounded-none">
                          <SelectItem value="new_home">New Home</SelectItem>
                          <SelectItem value="renovation">Renovation</SelectItem>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="custom_furniture">
                            Custom Furniture
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className={labelClass}>Budget Range</Label>
                      <Select value={budget} onValueChange={setBudget}>
                        <SelectTrigger className="bg-[oklch(0.12_0_0)] border-[oklch(0.25_0_0)] text-foreground rounded-none h-12 focus:border-[var(--gold)] focus:ring-0">
                          <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent className="bg-[oklch(0.12_0_0)] border-[oklch(0.25_0_0)] rounded-none">
                          <SelectItem value="10-25L">₹10 – 25 Lakhs</SelectItem>
                          <SelectItem value="25-50L">₹25 – 50 Lakhs</SelectItem>
                          <SelectItem value="50L-1Cr">
                            ₹50 Lakhs – 1 Crore
                          </SelectItem>
                          <SelectItem value="1Cr+">Above ₹1 Crore</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label className={labelClass}>
                      Tell Us About Your Project *
                    </Label>
                    <Textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your space, vision, and any specific requirements..."
                      rows={6}
                      className="bg-[oklch(0.12_0_0)] border-[oklch(0.25_0_0)] text-foreground font-[Jost] placeholder:text-[oklch(0.40_0_0)] focus:border-[var(--gold)] focus:ring-0 rounded-none px-4 py-3 resize-none transition-colors duration-400"
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="gold-btn-filled w-full flex items-center justify-center gap-3 disabled:opacity-60"
                    data-ocid="contact.submit_button"
                  >
                    {mutation.isPending && (
                      <Loader2 size={14} className="animate-spin" />
                    )}
                    {mutation.isPending
                      ? "Sending Request..."
                      : "Submit Consultation Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
