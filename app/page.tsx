import YouTubeBackground from "@/components/YouTubeBackground";

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <YouTubeBackground
        videoUrl="https://youtu.be/PUGdsDAsBGM?si=3lv5NXTgQFN3Ir29"
      />

      {/* overlay content */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.10),transparent_45%)]" />
      </div>

      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur" />
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">Autonomous-PCC</div>
            <div className="text-xs text-white/70">Perception • Control • Cloud</div>
          </div>
        </div>

        <nav className="hidden gap-7 text-sm text-white/80 md:flex">
          <a className="hover:text-white" href="#solutions">Solutions</a>
          <a className="hover:text-white" href="#technology">Technology</a>
          <a className="hover:text-white" href="#ir">IR</a>
          <a className="hover:text-white" href="#contact">Contact</a>
        </nav>

        <a
          className="rounded-2xl bg-white/10 px-4 py-2 text-sm font-medium text-white/90 ring-1 ring-white/15 backdrop-blur hover:bg-white/15"
          href="#contact"
        >
          Get in touch
        </a>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-16 md:px-10 md:pt-24">
        <div className="max-w-3xl">
          <h1 className="text-balance text-4xl font-semibold leading-[1.1] md:text-6xl">
            Autonomy that scales from <span className="text-white/80">parking</span> to{" "}
            <span className="text-white/80">industrial robotics</span>.
          </h1>
          <p className="mt-6 text-pretty text-base leading-relaxed text-white/75 md:text-lg">
            Real-time perception, robust localization, and control pipelines — packaged for rapid deployment.
            Built to demo fast, then iterate into production.
          </p>

          <div className="pointer-events-auto mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#solutions"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
            >
              Explore solutions
            </a>
            <a
              href="#technology"
              className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur hover:bg-white/15"
            >
              See technology
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            { title: "Perception", desc: "YOLO-based detection + tracking with distance estimation and BEV fusion." },
            { title: "Localization", desc: "Robust camera calibration, homography, and BEV mapping for indoor/outdoor." },
            { title: "Control", desc: "Low-latency command loop with safe limits and clean telemetry." },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur"
            >
              <div className="text-sm font-semibold">{c.title}</div>
              <div className="mt-2 text-sm leading-relaxed text-white/70">{c.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="solutions" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-10">
        <h2 className="text-2xl font-semibold md:text-3xl">Solutions</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Modules designed for demos, labs, and pilot deployments — with a clean path to scaling.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Autonomous Parking",
              desc: "Bird’s-eye-view perception + precise motion control for constrained environments.",
            },
            {
              title: "Smart Factory Safety",
              desc: "Zone monitoring and near-miss detection for forklifts, AGVs, and workers.",
            },
            {
              title: "Mobile Manipulation",
              desc: "Vision-guided navigation + arm control for pick-and-place workflows.",
            },
            {
              title: "Rapid Prototyping Kit",
              desc: "Reference implementations for Jetson/RPi/MCU stacks and Bluetooth control apps.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
              <div className="text-base font-semibold">{card.title}</div>
              <div className="mt-2 text-sm leading-relaxed text-white/70">{card.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="technology" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-10">
        <h2 className="text-2xl font-semibold md:text-3xl">Technology</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { title: "BEV Fusion", desc: "Warped multi-camera stitching for stable bird’s-eye context." },
            { title: "Calibration", desc: "Chessboard-based intrinsics, distortion correction, and reprojection metrics." },
            { title: "Telemetry", desc: "Structured logs + debug overlays for faster iteration and demos." },
          ].map((card) => (
            <div key={card.title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
              <div className="text-base font-semibold">{card.title}</div>
              <div className="mt-2 text-sm leading-relaxed text-white/70">{card.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="ir" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-10">
        <h2 className="text-2xl font-semibold md:text-3xl">IR</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          A clean landing page scaffold. Replace this section with your pitch deck highlights, KPIs, and milestones.
        </p>
      </section>

      <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">Contact</h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Connect your real email/social links here. This template avoids any non-existent packages so Vercel deploy is stable.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90"
              href="mailto:hello@autonomous-pcc.example"
            >
              Email
            </a>
            <a
              className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur hover:bg-white/15"
              href="https://www.youtube.com/watch?v=PUGdsDAsBGM"
              target="_blank"
              rel="noreferrer"
            >
              Watch full video
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-xs text-white/60 md:px-10">
        © {new Date().getFullYear()} Autonomous-PCC. All rights reserved.
      </footer>
    </main>
  );
}
