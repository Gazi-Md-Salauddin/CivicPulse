
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Eye,
  HeartHandshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Target,
  Users,
  Zap,
  Globe2,
  MessageSquareText,
  Wrench,
  ChartNoAxesCombined,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "Every reported issue has a clear status, allowing citizens to stay informed throughout the resolution process.",
  },
  {
    icon: Zap,
    title: "Efficiency",
    description:
      "We simplify issue reporting and task management to help city departments respond faster.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We believe citizens should have an active voice in building cleaner, safer, and better communities.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We use modern technology and data-driven insights to improve urban infrastructure management.",
  },
];

const workflow = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Report an Issue",
    description:
      "Citizens report infrastructure problems with descriptions, photos, and precise locations.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Review & Assign",
    description:
      "Department managers review reports, prioritize issues, and assign maintenance teams.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Take Action",
    description:
      "Maintenance teams complete assigned tasks and submit progress updates with photos.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Resolve & Track",
    description:
      "Citizens can follow progress and see when reported infrastructure issues are resolved.",
  },
];

const features = [
  {
    icon: MapPin,
    title: "Location-Based Reporting",
    description: "Identify infrastructure problems with accurate location information.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Smart Analytics",
    description: "Turn issue data into meaningful insights for better city management.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Updates",
    description: "Keep citizens informed about the progress of their reports.",
  },
  {
    icon: HeartHandshake,
    title: "Connected Departments",
    description: "Bring citizens, managers, and maintenance teams together.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900 dark:bg-[#071B1A] dark:text-white">

      {/* HERO SECTION */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(15,118,110,0.13),transparent_55%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50 px-4 py-2 text-sm font-semibold text-[#0F766E] dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300">
              <Globe2 size={16} />
              About CivicPulse
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Building Smarter Cities,
              <span className="block text-[#0F766E]">
                Together.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
              CivicPulse is a smart city infrastructure management platform
              designed to connect citizens, government departments, and
              maintenance teams. We make reporting problems easier,
              managing operations smarter, and building better communities
              possible.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/auth/login"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3.5 font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-1 hover:bg-teal-800"
              >
                Get Started
                <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3.5 font-semibold transition hover:border-[#0F766E] hover:text-[#0F766E] dark:border-white/15 dark:hover:text-teal-300"
              >
                Explore Platform
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-teal-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-teal-700/10 bg-gradient-to-br from-[#0F766E] to-[#083F3B] p-7 shadow-2xl sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-teal-100/70">
                      CIVICPULSE
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-white">
                      City Overview
                    </h2>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3 text-white">
                    <Building2 size={25} />
                  </div>
                </div>

                <div className="mt-9 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white/15 p-3">
                      <MapPin size={22} className="text-teal-100" />
                    </div>
                    <div>
                      <p className="text-sm text-teal-100/70">
                        Smart Infrastructure
                      </p>
                      <p className="font-semibold text-white">
                        Connected City Management
                      </p>
                    </div>
                  </div>

                  <div className="my-6 border-t border-white/15" />

                  <div className="space-y-5">
                    {[
                      { label: "Citizen Reporting", width: "w-full" },
                      { label: "Department Coordination", width: "w-4/5" },
                      { label: "Maintenance Operations", width: "w-3/4" },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex justify-between text-sm text-white">
                          <span>{item.label}</span>
                          <CheckCircle2 size={16} className="text-teal-200" />
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/15">
                          <div className={`h-full rounded-full bg-teal-200 ${item.width}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <Users className="mb-3 text-teal-200" size={22} />
                    <p className="font-semibold text-white">Citizens</p>
                    <p className="mt-1 text-xs text-teal-100/70">
                      Report and track
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <Wrench className="mb-3 text-teal-200" size={22} />
                    <p className="font-semibold text-white">City Teams</p>
                    <p className="mt-1 text-xs text-teal-100/70">
                      Manage and resolve
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="border-y border-slate-100 bg-slate-50/80 dark:border-white/5 dark:bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0F766E]">
              Who We Are
            </p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              A Better Way to Manage
              <span className="text-[#0F766E]"> Urban Infrastructure</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600 dark:text-slate-400">
            <p>
              Managing a city involves countless responsibilities, from
              repairing damaged roads and maintaining streetlights to
              improving drainage systems and public spaces.
            </p>
            <p>
              Traditional reporting and coordination processes can make
              these responsibilities difficult to manage. CivicPulse
              introduces a centralized digital solution that makes
              communication and collaboration more organized.
            </p>
            <p>
              Our goal is to make every report visible, every responsibility
              clear, and every improvement easier to track.
            </p>
          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#0F766E]">
            Our Purpose
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Driven by a Clear Purpose
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            Everything we build is guided by our commitment to smarter
            infrastructure and stronger communities.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="group rounded-3xl border border-teal-700/10 bg-teal-50/70 p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/5 dark:bg-teal-500/[0.07]">
            <div className="mb-7 inline-flex rounded-2xl bg-[#0F766E] p-4 text-white">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
              To simplify urban infrastructure management through
              technology, transparency, and collaboration — empowering
              citizens and city departments to solve public infrastructure
              problems more effectively.
            </p>
          </div>

          <div className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-7 inline-flex rounded-2xl bg-[#0F766E] p-4 text-white">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold">Our Vision</h3>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
              To contribute to a future where every city is more connected,
              responsive, sustainable, and citizen-focused through
              accessible digital infrastructure solutions.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-slate-50 py-24 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#0F766E]">
              What We Believe
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              The Values Behind CivicPulse
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Our principles shape every feature, decision, and experience
              we create.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-teal-600/30 hover:shadow-xl hover:shadow-teal-900/5 dark:border-white/10 dark:bg-[#0A2523]"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-teal-50 p-3 text-[#0F766E] transition group-hover:bg-[#0F766E] group-hover:text-white dark:bg-teal-500/10 dark:text-teal-300">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#0F766E]">
            Our Process
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            From Reporting to Resolution
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
            A connected workflow that brings every stakeholder together
            to make city management more effective.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-lg shadow-teal-900/15">
                    <Icon size={25} />
                  </div>
                  <span className="text-4xl font-black text-teal-700/10 dark:text-teal-300/15">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PLATFORM CAPABILITIES */}
      <section className="border-y border-slate-100 bg-slate-50 py-24 dark:border-white/5 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#0F766E]">
              What We Offer
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              One Platform, Multiple Solutions
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#0F766E]/40 hover:shadow-lg dark:border-white/10 dark:bg-[#0A2523]"
                >
                  <Icon size={27} className="text-[#0F766E]" />
                  <h3 className="mt-5 font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0F766E] to-[#084A45] px-7 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Building2 size={28} />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-bold text-white sm:text-5xl">
              Better Cities Start with Better Connections.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-teal-50/80">
              Join a smarter approach to infrastructure management.
              Together, we can make our communities better places to live.
            </p>

            <Link
              href="/auth/login"
              className="group mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-[#0F766E] transition hover:-translate-y-1 hover:bg-teal-50"
            >
              Get Started with CivicPulse
              <ArrowUpRight size={19} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
