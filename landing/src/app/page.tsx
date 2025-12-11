const features = [
  {
    title: "AI-Assisted Flow Control",
    description:
      "Predictive algorithms adjust pressure and flow in real time for irrigation, HVAC, and municipal systems.",
    metric: "Up to 32% energy reduction",
  },
  {
    title: "Remote Diagnostics",
    description:
      "Always-on telemetry with automated alerts, trend analysis, and OTA firmware updates.",
    metric: "500+ data points per second",
  },
  {
    title: "Industrial-Grade Durability",
    description:
      "Marine-grade alloy housing with IP68 sealing resists corrosion, dust, and flooding.",
    metric: "10-year corrosion warranty",
  },
];

const specs = [
  { label: "Peak Flow Rate", value: "1,200 L/min" },
  { label: "Max Head", value: "85 meters" },
  { label: "Power Output", value: "4.5 kW" },
  { label: "Efficiency", value: "92% rated" },
  { label: "Operating Temp", value: "-20°C to 60°C" },
  { label: "Ingress Protection", value: "IP68 + NEMA 6P" },
];

const testimonials = [
  {
    name: "Jordan Ellis",
    role: "Facilities Director, BlueWave Resorts",
    quote:
      "HydroPulse Pro stabilized our rooftop cooling towers within days. Energy consumption dropped 27% instantly.",
  },
  {
    name: "Priya Shah",
    role: "Agritech Operations Lead",
    quote:
      "Predictive maintenance alerts prevented two irrigation shutdowns this season. The dashboard is refreshingly intuitive.",
  },
  {
    name: "Samir Owens",
    role: "Municipal Water Engineer",
    quote:
      "Installation was plug-and-play with our SCADA stack. Remote diagnostics paid for itself in the first quarter.",
  },
];

const monitorHighlights = [
  "Live vibration and cavitation scoring",
  "Inline leak detection with thermal signatures",
  "Automated compliance-ready reporting export",
  "Secure API hooks for Modbus, BACnet, and OPC UA",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-900 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute left-[-18rem] top-24 h-[28rem] w-[28rem] rounded-full bg-sky-600/25 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="mx-auto w-full max-w-6xl px-6 pt-10">
          <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/20">
                <span className="text-lg font-bold text-cyan-300">HP</span>
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-300">
                  HydroPulse
                </p>
                <p className="text-xs text-slate-400">
                  Intelligent Water Motion
                </p>
              </div>
            </div>
            <div className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
              <a href="#features" className="hover:text-cyan-300">
                Features
              </a>
              <a href="#specs" className="hover:text-cyan-300">
                Specifications
              </a>
              <a href="#monitoring" className="hover:text-cyan-300">
                Monitoring Suite
              </a>
              <a href="#testimonials" className="hover:text-cyan-300">
                Stories
              </a>
              <a href="#contact" className="hover:text-cyan-300">
                Contact
              </a>
            </div>
            <a
              href="#contact"
              className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Request a Quote
            </a>
          </nav>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-24 px-6 py-16">
          <section className="relative flex flex-col-reverse items-center gap-16 lg:flex-row lg:items-end">
            <div className="flex-1">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-cyan-200">
                HydroPulse Pro
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-slate-50 md:text-6xl">
                The intelligent pump built to keep critical water systems alive.
              </h1>
              <p className="mt-6 max-w-lg text-lg text-slate-300">
                HydroPulse Pro unifies hardware, AI telemetry, and service into a
                single resilient platform. Deliver steady pressure, zero
                downtime, and actionable insight for every drop you move.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Schedule Engineering Consult
                </a>
                <a
                  href="#monitoring"
                  className="flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  Explore Monitoring Suite
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-6 text-sm text-slate-300 sm:grid-cols-4">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Installations
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-50">
                    2,100+
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Mean Time Between Service
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-50">
                    46 months
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Remote Resolution Rate
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-50">
                    93%
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-slate-500">
                    Warranty Coverage
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-50">
                    7 years
                  </dd>
                </div>
              </dl>
            </div>
            <div className="relative flex max-w-lg flex-1 items-center justify-center">
              <div className="glass-panel noise-overlay relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2.5rem] p-8">
                <div className="absolute -inset-2 rounded-[3rem] border border-cyan-300/10" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                    <span>Pressure</span>
                    <span>Flow</span>
                    <span>Diagnostics</span>
                  </div>
                  <svg
                    viewBox="0 0 360 360"
                    className="mx-auto h-64 w-64 text-cyan-300/80"
                  >
                    <defs>
                      <linearGradient
                        id="pumpCore"
                        x1="0%"
                        x2="100%"
                        y1="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#3dd8ff" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#1a7cff" stopOpacity="0.6" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="180"
                      cy="180"
                      r="160"
                      stroke="url(#pumpCore)"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray="18 24"
                      opacity={0.45}
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="120"
                      fill="url(#pumpCore)"
                      opacity={0.25}
                    />
                    <path
                      d="M180 60C140 60 108 92 108 132c0 33 22 81 72 126 50-45 72-93 72-126 0-40-32-72-72-72Z"
                      fill="url(#pumpCore)"
                    />
                    <circle cx="180" cy="180" r="42" fill="#05112b" />
                    <circle cx="180" cy="180" r="12" fill="#7dfffb" />
                    <path
                      d="M180 180l72-30"
                      stroke="#7dfffb"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M180 180l-48 88"
                      stroke="#7dfffb"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="grid grid-cols-2 gap-4 text-sm text-slate-200">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Active Mode
                      </p>
                      <p className="mt-1 text-lg font-semibold text-cyan-300">
                        Cavitation Shield
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Energy Draw
                      </p>
                      <p className="mt-1 text-lg font-semibold text-slate-50">
                        3.2 kW
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Remote Channel
                      </p>
                      <p className="mt-1 font-semibold text-slate-50">
                        AES-256 Tunnel
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Status
                      </p>
                      <p className="mt-1 font-semibold text-emerald-300">
                        Nominal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="features" className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                Engineered Advantage
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-50 md:text-4xl">
                Precision pumping with adaptive intelligence at the core.
              </h2>
              <p className="mt-4 text-base text-slate-300 md:text-lg">
                HydroPulse Pro continuously learns from live operational data,
                balancing throughput and efficiency while protecting against
                cavitation, surges, or dry runs before they occur.
              </p>
            </div>
            <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/10 p-6">
              <div className="pointer-events-none absolute -top-10 right-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />
              <h3 className="text-sm uppercase tracking-[0.35em] text-cyan-200">
                Deployment Timeline
              </h3>
              <ol className="mt-6 space-y-5 text-sm text-slate-200">
                <li className="flex gap-4">
                  <span className="mt-1 h-8 w-8 rounded-full border border-cyan-300/50 text-center text-sm font-semibold leading-8 text-cyan-200">
                    01
                  </span>
                  <div>
                    <p className="text-base font-semibold text-slate-50">
                      System Modeling
                    </p>
                    <p className="text-slate-300">
                      Flow analysis, sensor mapping, and failure mode simulation
                      collaborate with your engineering team.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="mt-1 h-8 w-8 rounded-full border border-cyan-300/50 text-center text-sm font-semibold leading-8 text-cyan-200">
                    02
                  </span>
                  <div>
                    <p className="text-base font-semibold text-slate-50">
                      Precision Installation
                    </p>
                    <p className="text-slate-300">
                      Certified technicians handle mechanical, electrical, and
                      network integration in under 8 hours.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="mt-1 h-8 w-8 rounded-full border border-cyan-300/50 text-center text-sm font-semibold leading-8 text-cyan-200">
                    03
                  </span>
                  <div>
                    <p className="text-base font-semibold text-slate-50">
                      Continuous Optimization
                    </p>
                    <p className="text-slate-300">
                      Live tuning, remote diagnostics, and service insights tuned
                      to your performance benchmarks.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass-panel flex flex-col gap-4 rounded-3xl p-6"
              >
                <div className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                  {feature.metric}
                </div>
                <h3 className="text-xl font-semibold text-slate-50">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-300">{feature.description}</p>
              </div>
            ))}
          </section>

          <section
            id="specs"
            className="glass-panel grid gap-8 rounded-[3rem] border border-white/15 p-10 md:grid-cols-[1.2fr_0.8fr]"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                Performance DNA
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-50">
                Technical specifications engineered for critical infrastructure.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                From agriculture to mission-critical data centers, HydroPulse
                Pro maintains resilient flow and pressure under the harshest
                conditions, while running quieter and cooler than legacy pumps.
              </p>
              <div className="mt-6 grid gap-4 text-sm text-slate-300 md:grid-cols-2">
                {specs.map((spec) => (
                  <div key={spec.label} className="rounded-2xl border border-white/10 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      {spec.label}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-50">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6">
              <div>
                <h3 className="text-sm uppercase tracking-[0.35em] text-cyan-200">
                  Compatibility Matrix
                </h3>
                <ul className="mt-4 space-y-4 text-sm text-slate-300">
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Closed-loop HVAC, geothermal, and chilled water networks
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    High-lift municipal, desalination, and flood control
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Precision irrigation with soil moisture feedback loops
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-cyan-300/30 bg-cyan-500/10 p-5 text-sm text-slate-50">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-100">
                  Sustainability
                </p>
                <p className="mt-2 text-base">
                  Every unit ships with a verified lifecycle assessment, a
                  closed-loop refurbishment program, and recyclable packaging.
                </p>
              </div>
            </div>
          </section>

          <section
            id="monitoring"
            className="grid gap-12 rounded-[3rem] border border-white/10 bg-white/5 p-10 lg:grid-cols-[1fr_1fr]"
          >
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                Sentinel Monitoring Suite
              </p>
              <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">
                Command every pump from a single, encrypted dashboard.
              </h2>
              <p className="text-base text-slate-200">
                Detailed telemetry streams, anomaly scoring, and remote actuation
                let you orchestrate multi-site pump networks without rolling a
                single truck.
              </p>
              <ul className="grid gap-4 text-sm text-slate-200">
                {monitorHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4 pt-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                <span className="rounded-full border border-white/10 px-4 py-2">
                  iOS & Android
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  Web 3D Twin
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2">
                  Offline Snapshot
                </span>
              </div>
            </div>
            <div className="glass-panel relative overflow-hidden rounded-[2.5rem] p-6">
              <div className="pointer-events-none absolute -left-8 top-20 h-40 w-40 rounded-full bg-cyan-400/30 blur-2xl" />
              <div className="pointer-events-none absolute bottom-10 right-0 h-40 w-40 rounded-full bg-purple-500/20 blur-2xl" />
              <div className="relative flex h-full flex-col justify-between gap-6 text-sm text-slate-200">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                    Real-Time Status
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-4 text-slate-100">
                    <div>
                      <p className="text-2xl font-semibold">72 psi</p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Delivery Pressure
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">1,140 L/min</p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Flow Rate
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-emerald-300">
                        Stable
                      </p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Vibration Score
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-amber-300">
                        Monitoring
                      </p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Leak Watch
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                    Automation Rules
                  </p>
                  <ul className="mt-3 space-y-3">
                    <li className="flex items-center justify-between">
                      <span>Auto backflush cycle</span>
                      <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs text-emerald-300">
                        Active
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Demand surge suppression</span>
                      <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs text-emerald-300">
                        Active
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Cold weather protect</span>
                      <span className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-200">
                        Standby
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                      Service Window
                    </p>
                    <p className="mt-1 text-base text-slate-100">
                      Predictive maintenance in 19 days
                    </p>
                  </div>
                  <button className="rounded-full border border-cyan-300/50 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-200 hover:text-cyan-50">
                    View Playbook
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section
            id="testimonials"
            className="grid gap-6 md:grid-cols-3 md:gap-8"
          >
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6"
              >
                <blockquote className="text-sm text-slate-200">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-400">
                  <span className="block text-sm font-semibold text-slate-50">
                    {testimonial.name}
                  </span>
                  {testimonial.role}
                </figcaption>
              </figure>
            ))}
          </section>

          <section
            id="contact"
            className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-10"
          >
            <div className="pointer-events-none absolute -right-24 top-10 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-10 h-24 w-24 rounded-full bg-cyan-300/30 blur-xl" />
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-200">
                  Work With Us
                </p>
                <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">
                  Deploy HydroPulse Pro and give your water infrastructure a
                  future-proof heartbeat.
                </h2>
                <p className="text-base text-slate-200">
                  Book a 30-minute engineering session to review your existing
                  system, model the ROI, and receive a tailored deployment plan.
                </p>
              </div>
              <form className="glass-panel grid w-full max-w-md gap-4 rounded-3xl p-6 text-sm text-slate-200">
                <label className="space-y-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Full Name
                  </span>
                  <input
                    type="text"
                    placeholder="Jordan Reynolds"
                    className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Work Email
                  </span>
                  <input
                    type="email"
                    placeholder="engineering@company.com"
                    className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Application
                  </span>
                  <select
                    className="w-full appearance-none rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3 text-slate-100 focus:border-cyan-300 focus:outline-none"
                    defaultValue="Infrastructure"
                  >
                    <option>Municipal Infrastructure</option>
                    <option>Agriculture & Irrigation</option>
                    <option>Commercial HVAC</option>
                    <option>Industrial Processing</option>
                  </select>
                </label>
                <label className="space-y-2">
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    Notes
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Share project requirements, existing pump models, or timeline."
                    className="rounded-xl border border-white/10 bg-slate-900/60 px-3 py-3 text-slate-100 placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 rounded-full bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Reserve Engineering Call
                </button>
              </form>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-slate-950/60">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} HydroPulse Systems. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#features" className="hover:text-cyan-300">
                Product
              </a>
              <a href="#specs" className="hover:text-cyan-300">
                Specs
              </a>
              <a href="#monitoring" className="hover:text-cyan-300">
                Monitoring
              </a>
              <a href="#contact" className="hover:text-cyan-300">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
