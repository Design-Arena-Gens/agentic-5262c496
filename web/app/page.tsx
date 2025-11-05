import Link from "next/link";

type Product = {
  id: string;
  title: string;
  price: string;
  category: string;
  colorFrom: string;
  colorTo: string;
};

const products: Product[] = [
  { id: "1", title: "Aurora UI Kit", price: "$48", category: "Design", colorFrom: "from-fuchsia-500", colorTo: "to-indigo-500" },
  { id: "2", title: "Neon Icon Set", price: "$24", category: "Icons", colorFrom: "from-cyan-400", colorTo: "to-emerald-400" },
  { id: "3", title: "Pulse Animations", price: "$36", category: "Motion", colorFrom: "from-violet-500", colorTo: "to-sky-400" },
  { id: "4", title: "Synthwave Presets", price: "$29", category: "Audio", colorFrom: "from-rose-500", colorTo: "to-orange-400" },
  { id: "5", title: "Data Viz Charts", price: "$59", category: "Code", colorFrom: "from-blue-500", colorTo: "to-emerald-500" },
  { id: "6", title: "Hologram Mockups", price: "$42", category: "3D", colorFrom: "from-purple-500", colorTo: "to-pink-500" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-8 md:py-12">
      {/* Nav */}
      <div className="glass neon-border glow sticky top-4 z-20 mx-auto flex items-center justify-between rounded-2xl px-5 py-3 backdrop-blur">
        <Link href="#" className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-indigo-400 to-fuchsia-400 shadow" />
          <span className="text-sm font-semibold tracking-wide">
            Nexus <span className="gradient-text">Market</span>
          </span>
        </Link>
        <div className="hidden gap-6 text-sm md:flex">
          <Link href="#features" className="opacity-90 hover:opacity-100 transition">Features</Link>
          <Link href="#market" className="opacity-90 hover:opacity-100 transition">Marketplace</Link>
          <Link href="#stories" className="opacity-90 hover:opacity-100 transition">Stories</Link>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10 transition">Sign in</button>
          <button className="rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-95 transition">Get started</button>
        </div>
      </div>

      {/* Hero */}
      <section className="relative mx-auto mt-14 grid max-w-5xl items-center gap-10 text-center md:mt-20">
        <div className="mx-auto w-full max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs opacity-90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Now live ? multi-vendor storefronts
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
            The digital marketplace for the next <span className="gradient-text">decade</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-base text-white/80 md:text-lg">
            Discover, trade, and showcase premium digital assets in a vivid, glassy interface built for creators, developers, and dreamers.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button className="glass glow rounded-xl px-5 py-3 text-sm font-semibold backdrop-blur transition hover:scale-[1.02]">
              Explore marketplace
            </button>
            <button className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10">
              Become a vendor
            </button>
          </div>
        </div>

        {/* Floating cards */}
        <div className="pointer-events-none relative mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {["Design", "Code", "3D", "Audio"].map((label, i) => (
            <div key={label} className="glass-card rounded-2xl p-4 text-center float-slow" style={{ animationDelay: `${i * 0.8}s` }}>
              <div className={`mx-auto h-16 w-full rounded-xl bg-gradient-to-br from-white/15 to-white/5`} />
              <p className="mt-3 text-xs uppercase tracking-wide text-white/75">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto mt-20 grid max-w-6xl gap-6 md:grid-cols-3">
        {[
          {
            title: "Built for creators",
            desc: "Showcase digital goods with immersive previews and rich metadata.",
          },
          {
            title: "Frictionless checkout",
            desc: "Optimized payments flow with instant delivery and licensing.",
          },
          {
            title: "Open & extensible",
            desc: "APIs, webhooks, and integrations for your stack and workflows.",
          },
        ].map((f) => (
          <div key={f.title} className="glass-card glow rounded-2xl p-6">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-400 to-fuchsia-400 opacity-90" />
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-white/75">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Marketplace */}
      <section id="market" className="mx-auto mt-16 max-w-6xl">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold md:text-3xl">Trending assets</h2>
          <Link href="#" className="text-sm text-white/80 hover:text-white">View all</Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {products.map((p) => (
            <div key={p.id} className="group glass-card neon-border glow rounded-2xl p-4 transition hover:translate-y-[-2px]">
              <div className={`h-40 w-full rounded-xl bg-gradient-to-br ${p.colorFrom} ${p.colorTo} opacity-80`} />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-xs text-white/65">{p.category}</p>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs">{p.price}</span>
              </div>
              <button className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm opacity-90 transition hover:bg-white/10">
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Stories / Testimonials */}
      <section id="stories" className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400" />
              <div>
                <p className="text-sm font-semibold">Alex Rivera</p>
                <p className="text-xs text-white/65">Founder, Nova Labs</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/80">
              ?We launched our entire digital catalog on Nexus Market and tripled revenue in two months. The UX feels magic.?
            </p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="mx-auto mt-16 max-w-6xl">
        <div className="glass neon-border glow relative overflow-hidden rounded-3xl px-6 py-10 md:px-10">
          <div className="absolute right-[-3rem] top-[-3rem] h-40 w-40 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400 blur-2xl opacity-40" />
          <h3 className="text-2xl font-bold md:text-3xl">Open your storefront today</h3>
          <p className="mt-2 max-w-2xl text-sm text-white/80">
            Join thousands of creators selling themes, templates, icons, animations, audio packs and more ? all in one place.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95">
              Create store
            </button>
            <button className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10">
              View docs
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-16 max-w-6xl border-t border-white/10 py-8 text-sm text-white/70">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <p>? {new Date().getFullYear()} Nexus Market. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
