import { Link } from "react-router-dom";

const Pricing = () => (
  <main className="min-h-screen bg-[#0f1115] text-white"><div className="mx-auto w-full max-w-5xl px-6 py-20">
    <p className="text-sm font-black uppercase tracking-[0.18em] text-[#f9a825]">RankVelt pricing</p>
    <h1 className="mt-4 text-4xl font-black md:text-6xl">SEO services from $525 per month</h1>
    <p className="mt-6 max-w-3xl text-lg text-white/70">One clear monthly price for founder led SEO. Minimum term is 3 months so the work has time to show results.</p>
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      <section className="rounded-2xl border border-white/10 p-6"><h2 className="text-xl font-black">Local SEO</h2><p className="mt-3 text-white/70">Google Business Profile, local pages, reviews and service area visibility for local businesses.</p><p className="mt-5 text-3xl font-black">$525<span className="text-base text-white/60">/month</span></p></section>
      <section className="rounded-2xl border border-white/10 p-6"><h2 className="text-xl font-black">eCommerce and Shopify SEO</h2><p className="mt-3 text-white/70">Collection and product page SEO, technical fixes and internal linking for online stores.</p><p className="mt-5 text-3xl font-black">$525<span className="text-base text-white/60">/month</span></p></section>
      <section className="rounded-2xl border border-white/10 p-6"><h2 className="text-xl font-black">AI Search Visibility</h2><p className="mt-3 text-white/70">AEO and GEO work so your business can be found and cited in AI answers.</p><p className="mt-5 text-3xl font-black">$525<span className="text-base text-white/60">/month</span></p></section>
    </div>
    <h2 className="mt-14 text-2xl font-black">What is included</h2>
    <ul className="mt-4 list-disc space-y-2 pl-6 text-white/70"><li>Technical SEO fixes in priority order</li><li>Content and internal linking work each month</li><li>Clear monthly reporting on what was done and what changed</li><li>Direct access to the founder, not a sales rep</li></ul>
    <p className="mt-8 text-white/70">We do not guarantee rankings. Anyone who does is selling you a promise search engines do not allow them to keep.</p>
    <Link to="/strategy-call" className="mt-10 inline-block rounded-lg bg-[#f9a825] px-6 py-3 font-black text-black">Request a strategy call</Link>
    </div>
  </main>
);

export default Pricing;
