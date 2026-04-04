import type { Metadata } from "next";
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeFooter from "@/components/home/HomeFooter";
import { Award, Target, Eye, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Vilasta Real Estate",
  description:
    "Learn about Vilasta's mission to redefine luxury real estate in India with transparency, expertise, and exceptional client service.",
};

const values = [
  {
    icon: Eye,
    title: "Transparency",
    desc: "Complete honesty in every transaction. No hidden fees, no surprises.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "15 years of delivering world-class real estate experiences.",
  },
  {
    icon: Target,
    title: "Precision",
    desc: "Every property is meticulously vetted to match your exact requirements.",
  },
  {
    icon: Heart,
    title: "Care",
    desc: "Your home is your sanctuary — we treat it with the reverence it deserves.",
  },
];

export default function AboutPage() {
  return (
    <main className="home-page">
      <HomeNavbar />

      {/* Hero */}
      <section
        className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden"
        style={{ background: "var(--home-bg)" }}
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,150,44,0.1) 0%, transparent 65%)",
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--home-gold)" }}
          >
            ✦ Our Story
          </p>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
          >
            Redefining
            <br />
            <span className="gold-text italic">Luxury Living</span>
            <br />
            in India
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--home-text-muted)" }}
          >
            Founded in 2010, Vilasta has spent 15 years connecting India's most
            discerning buyers with properties that transcend the ordinary. We
            don't just sell homes — we curate lifestyles.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-6 lg:px-10" style={{ background: "var(--home-bg-2)" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--home-gold)" }}
            >
              ✦ Our Mission
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
            >
              Building Trust,
              <br />
              One{" "}
              <span className="gold-text italic">Home at a Time</span>
            </h2>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--home-text-muted)" }}
            >
              We believe every client deserves a personal advisor, not just an
              agent. Our team of 200+ specialists across 48 cities ensures
              you always have a trusted expert in your corner — from first
              viewing to final handover.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--home-text-muted)" }}
            >
              Whether you're buying your first home, expanding an investment
              portfolio, or relocating from abroad, Vilasta's white-glove
              service is tailored to your unique journey.
            </p>
          </div>
          {/* Visual card */}
          <div
            className="rounded-3xl p-10 relative overflow-hidden"
            style={{
              background: "var(--home-surface)",
              border: "1px solid var(--home-border)",
            }}
          >
            <div
              aria-hidden
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(201,150,44,0.08) 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
            />
            <div className="relative z-10 grid grid-cols-2 gap-6">
              {[
                { val: "2010", label: "Founded" },
                { val: "48", label: "Cities" },
                { val: "200+", label: "Specialists" },
                { val: "₹2,400Cr+", label: "Transacted" },
              ].map(({ val, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span
                    className="text-3xl font-bold"
                    style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-gold)" }}
                  >
                    {val}
                  </span>
                  <span className="text-sm" style={{ color: "var(--home-text-muted)" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 lg:px-10" style={{ background: "var(--home-bg)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "var(--home-gold)" }}
            >
              ✦ What We Stand For
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
            >
              Our Core{" "}
              <span className="gold-text italic">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-8 rounded-2xl transition-all duration-300"
                style={{
                  background: "var(--home-surface)",
                  border: "1px solid var(--home-border)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.35)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,150,44,0.15)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: "rgba(201,150,44,0.1)",
                    border: "1px solid rgba(201,150,44,0.2)",
                  }}
                >
                  <Icon size={22} style={{ color: "var(--home-gold)" }} strokeWidth={1.5} />
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--home-text)" }}
                >
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--home-text-muted)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeFooter />
    </main>
  );
}
