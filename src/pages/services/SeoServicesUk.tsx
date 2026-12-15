import { Link } from "react-router-dom";

const SeoServicesUk = () => (
  <main className="mx-auto w-full max-w-5xl px-6 py-20 text-white">
    <p className="text-sm font-black uppercase tracking-[0.18em] text-[#f9a825]">SEO services for the United Kingdom small businesses</p>
    <h1 className="mt-4 text-4xl font-black md:text-6xl">Founder led SEO for the United Kingdom businesses, delivered remotely</h1>
    <p className="mt-6 max-w-3xl text-lg text-white/70">RankVelt works with small businesses in the United Kingdom from our base in Pakistan. We do not claim a local office we do not have. You work directly with the founder, Nawaz Ahmad, on local SEO, eCommerce SEO and AI search visibility, with clear monthly reporting. We write in British English for UK clients, enquiries and optimisation included.</p>
    <h2 className="mt-12 text-2xl font-black">What we help with</h2>
    <ul className="mt-4 list-disc space-y-2 pl-6 text-white/70">
      <li>Google Business Profile and local search visibility for service businesses</li>
      <li>Technical SEO fixes, content and internal linking in priority order</li>
      <li>Shopify and eCommerce SEO for online stores</li>
      <li>AI search visibility so your business can be cited in AI answers</li>
    </ul>
    <h2 className="mt-12 text-2xl font-black">Businesses we focus on</h2>
    <p className="mt-4 text-white/70">Trades, dentists, solicitors, accountants, clinics and local service businesses that depend on enquiries from Google and Google Maps.</p>
    <h2 className="mt-12 text-2xl font-black">Pricing</h2>
    <p className="mt-4 text-white/70">SEO services start at $525 USD per month with a 3 month minimum term. That is roughly £415 per month at recent exchange rates, billed in USD. The price is published openly because most agencies serving the United Kingdom small businesses do not publish theirs.</p>
    <h2 className="mt-12 text-2xl font-black">How remote delivery works</h2>
    <p className="mt-4 text-white/70">We start with a free opportunity check of your website, agree priorities on a strategy call, then work month by month with a clear report of what was done and what changed. We do not guarantee rankings.</p>
    <div className="mt-10 flex flex-wrap gap-4">
      <Link to="/strategy-call" className="rounded-lg bg-[#f9a825] px-6 py-3 font-black text-black">Request a strategy call</Link>
      <Link to="/pricing" className="rounded-lg border border-white/20 px-6 py-3 font-black text-white">See pricing</Link>
      <Link to="/local-seo" className="rounded-lg border border-white/20 px-6 py-3 font-black text-white">Local SEO services</Link>
    </div>
  </main>
);

export default SeoServicesUk;
