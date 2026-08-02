import { useEffect, useState, useMemo } from 'react';
import { products, Product, journal } from './data/products';

type CartItem = Product & { quantity: number };

const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const v = localStorage.getItem('welt-cart');
      return v ? JSON.parse(v) : [];
    } catch { return []; }
  });
  const [activeCategory, setActiveCategory] = useState<Product["category"] | "All">("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<"idle" | "success" | "error">("idle");
  const [checkoutState, setCheckoutState] = useState<"idle" | "processing" | "done">("idle");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    localStorage.setItem('welt-cart', JSON.stringify(cart));
  }, [cart]);

  // lock body scroll when modal open
  useEffect(() => {
    if (selected || cartOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [selected, cartOpen]);

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (activeCategory !== "All" && p.category !== activeCategory) return false;
      if (search && !`${p.title} ${p.subtitle} ${p.material}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [activeCategory, search]);

  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);
  const cartTotal = cart.reduce((a, b) => a + b.price * b.quantity, 0);

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(x => x.id === p.id);
      if (existing) return prev.map(x => x.id === p.id ? { ...x, quantity: x.quantity + 1 } : x);
      return [...prev, { ...p, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.flatMap(item => {
      if (item.id !== id) return [item];
      const q = item.quantity + delta;
      if (q <= 0) return [];
      return [{ ...item, quantity: q }];
    }));
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterState("error");
      return;
    }
    setNewsletterState("success");
    setEmail("");
    setTimeout(() => setNewsletterState("idle"), 4000);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutState("processing");
    setTimeout(() => {
      setCheckoutState("done");
      setTimeout(() => {
        setCart([]);
        setCartOpen(false);
        setCheckoutState("idle");
      }, 2000);
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#0F0F0E] selection:bg-[#0F0F0E] selection:text-[#F8F5F0]">
      {/* Top bar */}
      <div className="w-full border-b border-[#E6DFD1] bg-[#F8F5F0] text-[11px] tracking-[0.18em] uppercase font-sans font-medium">
        <div className="mx-auto max-w-[1680px] px-6 lg:px-10 h-[32px] flex items-center justify-between">
          <div className="flex gap-6">
            <span className="opacity-70">Edited in Berlin — Est. 1968 Archive</span>
            <span className="hidden md:inline opacity-40">—</span>
            <span className="hidden md:inline">Open Edition Requests: atelier@welt-infinity.com</span>
          </div>
          <div className="hidden md:flex gap-8 opacity-70">
            <span>Shipping: EU & Worldwide</span>
            <span>Account</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#F8F5F0]/90 backdrop-blur-[12px] border-b border-[#E6DFD1]">
        <div className="mx-auto max-w-[1680px] px-6 lg:px-10 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden w-8 h-8 flex flex-col justify-center gap-[5px]">
              <span className="h-[1px] w-6 bg-[#0F0F0E] block"></span>
              <span className="h-[1px] w-6 bg-[#0F0F0E] block"></span>
            </button>
            <div className="flex items-baseline gap-3">
              <h1 className="font-serif text-[24px] lg:text-[26px] tracking-[0.14em] font-normal leading-none">WELT —</h1>
              <span className="font-display italic text-[22px] lg:text-[24px] font-light tracking-[-0.02em] -ml-1">INFINITY</span>
              <span className="ml-3 hidden lg:inline text-[9px] tracking-[0.22em] uppercase opacity-50 translate-y-[-2px]">Archive № 01 / Berlin</span>
            </div>
            <nav className="hidden md:flex gap-8 text-[11px] tracking-[0.18em] uppercase">
              {["Archive", "Objects", "Journal", "Atelier"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="relative group py-1">
                  <span className="opacity-80 group-hover:opacity-100 transition-opacity">{l}</span>
                  <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#0F0F0E] group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center border border-[#E6DFD1] rounded-full px-3 h-8 focus-within:border-[#0F0F0E] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="11" cy="11" r="6"/><path d="M20 20l-3.5-3.5"/></svg>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="SEARCH ARCHIVE" className="bg-transparent outline-none text-[10px] tracking-[0.18em] uppercase ml-2 w-[140px] placeholder:opacity-40" />
            </div>
            <button onClick={()=>setCartOpen(true)} className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase">
              <span className="hidden sm:inline opacity-70">Cart</span>
              <span className="w-[26px] h-[26px] rounded-full border border-[#0F0F0E] flex items-center justify-center text-[11px]">{cartCount}</span>
            </button>
          </div>
        </div>
        {/* mobile nav */}
        {mobileMenu && (
          <div className="md:hidden border-t border-[#E6DFD1] px-6 py-6 flex flex-col gap-4 text-[12px] tracking-[0.18em] uppercase bg-[#F8F5F0]">
            <a onClick={()=>setMobileMenu(false)} href="#archive">Archive</a>
            <a onClick={()=>setMobileMenu(false)} href="#objects">Objects</a>
            <a onClick={()=>setMobileMenu(false)} href="#journal">Journal</a>
            <a onClick={()=>setMobileMenu(false)} href="#atelier">Atelier</a>
            <div className="mt-4 flex border border-[#E6DFD1] rounded-full px-4 h-10 items-center">
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="SEARCH" className="bg-transparent outline-none text-[11px] tracking-widest w-full" />
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-[1680px] px-6 lg:px-10 pt-8 lg:pt-14">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-start">
          {/* Left large image */}
          <div className="relative">
            <div className="aspect-[4/3] lg:aspect-[5/3.8] overflow-hidden bg-[#E9E2D6]">
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop" alt="Interior" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 bg-[#F8F5F0] px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border border-[#E6DFD1]">
              Archive Image — Apartment 03, Berlin-Mitte. 1972 / 2024 — No retouching
            </div>
          </div>
          {/* Right text */}
          <div className="lg:pl-8 xl:pl-16 pt-2 lg:pt-12">
            <div className="inline-flex items-center gap-2 border border-[#E6DFD1] rounded-full px-3 py-1 text-[10px] tracking-[0.2em] uppercase">
              <span className="w-1 h-1 rounded-full bg-[#0F0F0E]"></span> New Acquisition — Spring 2025
            </div>
            <h2 className="mt-8 font-display text-[52px] sm:text-[64px] lg:text-[74px] xl:text-[86px] leading-[0.85] tracking-[-0.04em] font-light">
              Objects made to<br/>
              <span className="italic font-serif font-normal pl-1">outlive trends.</span>
            </h2>
            <p className="mt-8 font-body text-[18px] lg:text-[20px] leading-[1.5] font-light text-[#2B2B28] max-w-[42ch]">
              WELT INFINITY is an archive, not a shop. We collect, restore and reissue furniture, lighting and objects whose form has proven itself for decades. Edited in Berlin, crafted in Europe, built for the next century.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#objects" className="inline-flex h-[44px] items-center px-7 bg-[#0F0F0E] text-[#F8F5F0] text-[11px] tracking-[0.18em] uppercase rounded-full hover:bg-[#2B2B28] transition-colors">Enter Archive</a>
              <a href="#atelier" className="inline-flex h-[44px] items-center px-7 border border-[#0F0F0E] text-[11px] tracking-[0.18em] uppercase rounded-full hover:bg-[#0F0F0E] hover:text-[#F8F5F0] transition-colors">Our Ateliers</a>
            </div>
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-[#E6DFD1] pt-8">
              <div>
                <div className="font-display text-[32px] leading-none">85</div>
                <div className="mt-2 text-[10px] tracking-[0.18em] uppercase opacity-60 leading-[1.4]">Objects<br/>in current archive</div>
              </div>
              <div>
                <div className="font-display text-[32px] leading-none">12</div>
                <div className="mt-2 text-[10px] tracking-[0.18em] uppercase opacity-60 leading-[1.4]">Ateliers<br/>across Europe & Japan</div>
              </div>
              <div>
                <div className="font-display text-[32px] leading-none">1968</div>
                <div className="mt-2 text-[10px] tracking-[0.18em] uppercase opacity-60 leading-[1.4]">First drawing<br/>acquired</div>
              </div>
            </div>
          </div>
        </div>

        {/* Manifesto strip */}
        <div className="mt-16 lg:mt-24 border-y border-[#0F0F0E] py-3 overflow-hidden">
          <div className="flex gap-10 animate-[marquee_40s_linear_infinite] whitespace-nowrap text-[11px] tracking-[0.22em] uppercase">
            {Array.from({length: 6}).map((_,i)=>(
              <div key={i} className="flex gap-10 items-center">
                <span>No seasonal collections</span><span className="opacity-30">•</span>
                <span>Repairable by design</span><span className="opacity-30">•</span>
                <span>Materials that patina</span><span className="opacity-30">•</span>
                <span>Built for 100 years</span><span className="opacity-30">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Archive / Collection */}
      <section id="objects" className="mx-auto max-w-[1680px] px-6 lg:px-10 pt-20 lg:pt-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#E6DFD1] pb-8">
          <div>
            <div className="text-[10px] tracking-[0.22em] uppercase opacity-50 mb-4">Collection — Archive / 2025</div>
            <h3 className="font-display text-[44px] lg:text-[56px] leading-[0.95] tracking-[-0.03em]">Current holdings</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {["All", "Seating", "Lighting", "Tables", "Objects"].map(cat => (
              <button key={cat} onClick={()=>setActiveCategory(cat as any)} className={`h-8 px-4 rounded-full border text-[11px] tracking-[0.14em] uppercase transition-all ${activeCategory===cat ? "bg-[#0F0F0E] text-[#F8F5F0] border-[#0F0F0E]" : "border-[#E6DFD1] hover:border-[#0F0F0E] bg-transparent"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[#E6DFD1] border border-[#E6DFD1]">
          {filtered.map(product => (
            <article key={product.id} className="group bg-[#F8F5F0] p-6 lg:p-8 flex flex-col">
              <div className="flex justify-between items-start text-[10px] tracking-[0.18em] uppercase opacity-60">
                <span>{product.number}</span>
                <span className={`px-2 py-0.5 rounded-full border ${product.inStock ? "border-[#0F0F0E] opacity-100" : "border-[#E6DFD1]"} `}>{product.inStock ? "In Stock" : "Archive Only"}</span>
              </div>
              <button onClick={()=>setSelected(product)} className="mt-5 aspect-[4/3] overflow-hidden bg-[#EFE8DB] relative">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]" />
                <div className="absolute inset-0 bg-[#0F0F0E]/0 group-hover:bg-[#0F0F0E]/5 transition-colors"></div>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-[#F8F5F0] text-[10px] tracking-[0.18em] uppercase px-3 py-1.5 rounded-full">View Details</span>
                  <span className="bg-[#0F0F0E] text-[#F8F5F0] w-8 h-8 rounded-full flex items-center justify-center">↗</span>
                </div>
              </button>
              <div className="mt-6">
                <h4 className="font-display text-[24px] leading-[1.1] tracking-[-0.02em]">{product.title}</h4>
                <p className="mt-1 text-[12px] opacity-60 font-body italic">{product.subtitle}</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 text-[11px] leading-[1.4] border-t border-dotted border-[#D6CEBE] pt-4">
                <div><span className="opacity-40 uppercase tracking-widest text-[9px] block">Material</span>{product.material}</div>
                <div><span className="opacity-40 uppercase tracking-widest text-[9px] block">Origin</span>{product.origin}</div>
                <div><span className="opacity-40 uppercase tracking-widest text-[9px] block">Edition</span>{product.edition}</div>
                <div><span className="opacity-40 uppercase tracking-widest text-[9px] block">Dimensions</span>{product.dimensions}</div>
              </div>
              <div className="mt-auto pt-6 flex items-center justify-between">
                <span className="font-display text-[20px]">{formatPrice(product.price)}</span>
                <button disabled={!product.inStock} onClick={()=>addToCart(product)} className="h-8 px-4 rounded-full border border-[#0F0F0E] text-[11px] tracking-[0.12em] uppercase disabled:opacity-30 disabled:border-[#E6DFD1] hover:bg-[#0F0F0E] hover:text-[#F8F5F0] transition-colors">
                  {product.inStock ? "Add to Archive" : "Unavailable"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length===0 && (
          <div className="py-20 text-center border border-dashed border-[#E6DFD1] mt-10 text-[13px] tracking-widest uppercase opacity-50">No results in archive — Try another search</div>
        )}
      </section>

      {/* Atelier */}
      <section id="atelier" className="mx-auto max-w-[1680px] px-6 lg:px-10 pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-[100px]">
            <div className="text-[10px] tracking-[0.22em] uppercase opacity-50 mb-6">Atelier — Craft as continuity</div>
            <h3 className="font-display text-[48px] lg:text-[62px] leading-[0.92] tracking-[-0.03em]">We don’t<br/> manufacture.<br/><span className="italic font-serif">We steward.</span></h3>
            <p className="mt-8 font-body text-[18px] leading-[1.6] font-light max-w-[42ch] text-[#2B2B28]">
              Each object in the archive lives in a workshop that existed long before us. No briefs, no seasonal colors. We adapt our drawings to their hand, not the other way around. That’s why nothing matches perfectly — and everything lasts.
            </p>
            <div className="mt-10 border border-[#E6DFD1] p-6">
              <div className="text-[10px] tracking-[0.2em] uppercase opacity-50 mb-3">Process — For each reissue</div>
              <ol className="space-y-3 text-[13px] leading-[1.5]">
                <li><span className="font-display text-[18px] mr-2">01.</span> Original workshop drawings studied — flaws preserved.</li>
                <li><span className="font-display text-[18px] mr-2">02.</span> Material sourced within 400km of atelier.</li>
                <li><span className="font-display text-[18px] mr-2">03.</span> Prototype lived with for 6 months before approval.</li>
                <li><span className="font-display text-[18px] mr-2">04.</span> Repair manual included. Forever.</li>
              </ol>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[1px] bg-[#E6DFD1] border border-[#E6DFD1]">
            <div className="bg-[#F8F5F0] aspect-[4/5] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="atelier" />
            </div>
            <div className="bg-[#F8F5F0] p-8 flex flex-col justify-between">
              <div className="text-[10px] tracking-[0.22em] uppercase opacity-50">Atelier Profile — Arita</div>
              <div>
                <div className="font-display text-[28px] leading-[1] mt-4">T. Nakamura<br/>— 2nd generation</div>
                <p className="mt-4 text-[13px] leading-[1.6] opacity-70">“My father never wrote down the glaze. He said if you can’t remember, you didn’t watch long enough.”</p>
              </div>
              <div className="text-[11px] tracking-[0.14em] uppercase border-t border-[#E6DFD1] pt-4 mt-6 flex justify-between">
                <span>Kiln: 40 years old</span><span>Est. 1964</span>
              </div>
            </div>
            <div className="bg-[#0F0F0E] text-[#F8F5F0] p-8 flex flex-col justify-between aspect-[4/3] col-span-2">
              <div className="flex justify-between text-[10px] tracking-[0.22em] uppercase opacity-60">
                <span>Repair Ledger — Last 12 months</span><span>Public Record</span>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-10">
                <div><div className="font-display text-[38px] leading-none">47</div><div className="text-[10px] tracking-widest uppercase opacity-60 mt-2">Objects repaired<br/>free of charge</div></div>
                <div><div className="font-display text-[38px] leading-none">12</div><div className="text-[10px] tracking-widest uppercase opacity-60 mt-2">Objects refused<br/>for replacement</div></div>
                <div><div className="font-display text-[38px] leading-none">0</div><div className="text-[10px] tracking-widest uppercase opacity-60 mt-2">Objects sent<br/>to landfill</div></div>
              </div>
              <div className="mt-8 text-[12px] opacity-60 font-body italic leading-[1.5] max-w-[60ch]">We publish this because longevity without repair is just marketing. Every WELT object can be returned. We fix it. If we can’t, we melt, recast, re-oil, or replace the part. No questions.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal */}
      <section id="journal" className="mx-auto max-w-[1680px] px-6 lg:px-10 pt-24 lg:pt-32">
        <div className="flex justify-between items-end border-b border-[#0F0F0E] pb-6">
          <h3 className="font-display text-[44px] lg:text-[56px] leading-[0.9] tracking-[-0.03em]">Journal</h3>
          <span className="text-[11px] tracking-[0.18em] uppercase opacity-60 hidden md:block">Edited essays — Not content — Printed quarterly on paper</span>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-[1px] bg-[#E6DFD1] border border-[#E6DFD1]">
          {journal.map(j => (
            <article key={j.id} className="bg-[#F8F5F0] group">
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE8DB]">
                <img src={j.image} alt={j.title} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
              </div>
              <div className="p-7">
                <div className="flex justify-between text-[10px] tracking-[0.18em] uppercase opacity-50">
                  <span>{j.category}</span><span>{j.readTime} • {j.date}</span>
                </div>
                <h4 className="mt-4 font-display text-[24px] leading-[1.15] tracking-[-0.02em] group-hover:underline underline-offset-4 decoration-[0.5px]">{j.title}</h4>
                <p className="mt-3 font-body text-[15px] leading-[1.5] opacity-70">{j.excerpt}</p>
                <button className="mt-6 text-[11px] tracking-[0.18em] uppercase border-b border-[#0F0F0E] pb-1">Read Essay</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-[1680px] px-6 lg:px-10 pt-24 lg:pt-32 pb-12">
        <div className="border border-[#0F0F0E] grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-10 lg:p-14">
            <div className="text-[10px] tracking-[0.22em] uppercase opacity-50 mb-6">Correspondence — No algorithm</div>
            <h3 className="font-display text-[40px] lg:text-[52px] leading-[0.95] tracking-[-0.02em]">We write twice a year.<br/><span className="italic font-serif">Paper only, if you ask.</span></h3>
            <p className="mt-6 font-body text-[16px] leading-[1.6] opacity-70 max-w-[50ch]">Two letters per year. What we acquired, what we refused, what we repaired. No discounts, no urgency. If you prefer paper, we will print and post it from Berlin.</p>
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-[#0F0F0E] p-10 lg:p-14 flex flex-col justify-center bg-[#EFE8DB]/40">
            <form onSubmit={handleNewsletter} className="flex flex-col gap-4">
              <label className="text-[10px] tracking-[0.2em] uppercase opacity-60">Email address</label>
              <div className="flex gap-2">
                <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@archive.com" className="flex-1 h-[48px] px-5 bg-[#F8F5F0] border border-[#0F0F0E] outline-none text-[14px] rounded-full placeholder:opacity-40" />
                <button type="submit" className="h-[48px] px-7 bg-[#0F0F0E] text-[#F8F5F0] rounded-full text-[11px] tracking-[0.18em] uppercase hover:bg-[#2B2B28] transition-colors">Join</button>
              </div>
              <div className="flex items-center gap-2 text-[11px] mt-1">
                <input id="paper" type="checkbox" className="accent-[#0F0F0E]" />
                <label htmlFor="paper" className="opacity-60 font-body italic">Send me the printed edition (EU only, €4 to cover postage)</label>
              </div>
              {newsletterState==="success" && <div className="text-[12px] mt-2 p-3 bg-[#0F0F0E] text-[#F8F5F0] rounded-full px-4">You are on the ledger. Expect a letter in winter.</div>}
              {newsletterState==="error" && <div className="text-[12px] mt-2 text-red-600">Please enter a valid email.</div>}
              <div className="text-[10px] tracking-[0.18em] uppercase opacity-40 mt-6">No marketing. Archive letters only. Unsubscribe anytime — by reply.</div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F0F0E] text-[#F8F5F0] mt-12">
        <div className="mx-auto max-w-[1680px] px-6 lg:px-10 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row justify-between gap-12">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-serif tracking-[0.14em] text-[22px]">WELT —</span><span className="font-display italic text-[20px]">INFINITY</span>
              </div>
              <p className="mt-6 font-body text-[15px] leading-[1.6] opacity-60 max-w-[34ch]">An archive of enduring objects. Edited in Berlin, built in ateliers across Europe and Japan. All objects are repairable forever.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-[11px] tracking-[0.16em] uppercase">
              <div className="flex flex-col gap-3 opacity-80">
                <span className="opacity-40 text-[10px]">Archive</span>
                <a href="#objects" className="hover:underline">All Objects</a>
                <a href="#" className="hover:underline">Seating</a>
                <a href="#" className="hover:underline">Lighting</a>
                <a href="#" className="hover:underline">Past Editions</a>
              </div>
              <div className="flex flex-col gap-3 opacity-80">
                <span className="opacity-40 text-[10px]">Atelier</span>
                <span>Berlin Office</span>
                <span>Arita, JP</span>
                <span>Vicenza, IT</span>
                <span>Lyon, FR</span>
              </div>
              <div className="flex flex-col gap-3 opacity-80">
                <span className="opacity-40 text-[10px]">Information</span>
                <span>Repairs</span>
                <span>Shipping & Returns</span>
                <span>Provenance</span>
                <span>Impressum</span>
              </div>
              <div className="flex flex-col gap-3 opacity-80">
                <span className="opacity-40 text-[10px]">Contact</span>
                <span>atelier@welt-infinity.com</span>
                <span>+49 (0)30  275  962  0</span>
                <span className="mt-2 normal-case tracking-normal opacity-50 text-[12px] font-body italic leading-[1.4]">M–F 10:00–18:00<br/>Torstrasse 138, 10119 Berlin</span>
              </div>
            </div>
          </div>
          <div className="mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between gap-4 text-[10px] tracking-[0.18em] uppercase opacity-40">
            <span>© 2025 Welt Infinity Archive GmbH — All drawings property of archive — No AI generated objects</span>
            <span>Set in Cormorant Garamond & Instrument Serif — Paper: #F8F5F0 — Ink: #0F0F0E</span>
          </div>
        </div>
      </footer>

      {/* Product Modal */}
      {selected && (
        <div className="fixed inset-0 z-[60] flex">
          <div className="absolute inset-0 bg-[#0F0F0E]/40 backdrop-blur-[2px]" onClick={()=>setSelected(null)}></div>
          <div className="relative ml-auto w-full max-w-[980px] bg-[#F8F5F0] h-full overflow-auto border-l border-[#E6DFD1] flex flex-col">
            <div className="sticky top-0 z-10 bg-[#F8F5F0] border-b border-[#E6DFD1] h-[56px] px-6 lg:px-8 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase">
                <span className="opacity-50">{selected.number}</span><span className="opacity-20">/</span><span>{selected.category}</span>
              </div>
              <button onClick={()=>setSelected(null)} className="w-8 h-8 rounded-full border border-[#0F0F0E] flex items-center justify-center">✕</button>
            </div>
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] flex-1">
              <div className="bg-[#EFE8DB] aspect-[4/5] lg:aspect-auto lg:h-full overflow-hidden">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 lg:p-10 flex flex-col">
                <div className="text-[10px] tracking-[0.22em] uppercase opacity-50">{selected.origin} — {selected.year}</div>
                <h2 className="mt-4 font-display text-[42px] leading-[0.95] tracking-[-0.02em]">{selected.title}</h2>
                <p className="mt-2 font-body italic opacity-60">{selected.subtitle}</p>
                <div className="mt-8 font-body text-[16px] leading-[1.6] opacity-80">{selected.description}</div>
                <div className="mt-10 grid grid-cols-2 gap-6 text-[11px] border-y border-[#E6DFD1] py-6">
                  <div><span className="block text-[9px] tracking-[0.2em] uppercase opacity-40 mb-1">Material</span>{selected.material}</div>
                  <div><span className="block text-[9px] tracking-[0.2em] uppercase opacity-40 mb-1">Dimensions</span>{selected.dimensions}</div>
                  <div><span className="block text-[9px] tracking-[0.2em] uppercase opacity-40 mb-1">Edition</span>{selected.edition}</div>
                  <div><span className="block text-[9px] tracking-[0.2em] uppercase opacity-40 mb-1">Price — Excl. shipping</span><span className="font-display text-[18px]">{formatPrice(selected.price)}</span></div>
                </div>
                <div className="mt-auto pt-8 flex flex-col gap-3">
                  <button onClick={()=>{addToCart(selected); setSelected(null);}} disabled={!selected.inStock} className="h-[48px] rounded-full bg-[#0F0F0E] text-[#F8F5F0] text-[11px] tracking-[0.18em] uppercase disabled:opacity-30">
                    {selected.inStock ? "Add to Archive — " + formatPrice(selected.price) : "Currently in Private Archive"}
                  </button>
                  <div className="text-[10px] tracking-[0.16em] uppercase opacity-50 text-center">Repairable forever — Ships in 3-5 weeks — Returns within 30 days</div>
                </div>
                <div className="mt-10 text-[11px] leading-[1.6] opacity-60 border border-dashed border-[#E6DFD1] p-4">
                  <strong className="uppercase tracking-widest text-[10px] opacity-80 block mb-2">Provenance Note</strong>
                  Each piece is numbered and logged in our Berlin archive. A printed provenance card and repair manual are included. If you ever wish to part with it, we will acquire it back at 70% within 5 years.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <div className="absolute inset-0 bg-[#0F0F0E]/30 backdrop-blur-[2px]" onClick={()=>setCartOpen(false)}></div>
          <div className="relative w-full max-w-[460px] bg-[#F8F5F0] h-full flex flex-col border-l border-[#0F0F0E] shadow-2xl">
            <div className="h-[64px] px-6 flex items-center justify-between border-b border-[#0F0F0E]">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[22px]">Archive Cart</span>
                <span className="text-[10px] tracking-[0.18em] uppercase opacity-50">{cartCount} {cartCount===1?'object':'objects'}</span>
              </div>
              <button onClick={()=>setCartOpen(false)} className="w-8 h-8 rounded-full border border-[#0F0F0E] flex items-center justify-center">✕</button>
            </div>
            <div className="flex-1 overflow-auto">
              {cart.length===0 ? (
                <div className="p-10 text-center">
                  <div className="font-display text-[32px] leading-[1] opacity-20">Archive empty</div>
                  <p className="mt-4 text-[13px] opacity-50 font-body">Objects you add will appear here. We keep them for 30 days.</p>
                  <a href="#objects" onClick={()=>setCartOpen(false)} className="mt-8 inline-flex h-10 px-6 border border-[#0F0F0E] rounded-full text-[11px] tracking-widest uppercase items-center">Browse Archive</a>
                </div>
              ) : (
                <div className="divide-y divide-[#E6DFD1]">
                  {cart.map(item => (
                    <div key={item.id} className="p-6 flex gap-4">
                      <div className="w-20 h-20 bg-[#EFE8DB] overflow-hidden shrink-0"><img src={item.image} className="w-full h-full object-cover" alt="" /></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <div>
                            <div className="font-display text-[16px] leading-[1.1] truncate">{item.title}</div>
                            <div className="text-[10px] tracking-[0.16em] uppercase opacity-50 mt-1">{item.number}</div>
                          </div>
                          <button onClick={()=>updateQty(item.id, -item.quantity)} className="text-[11px] opacity-40 hover:opacity-100">Remove</button>
                        </div>
                        <div className="mt-3 flex justify-between items-center">
                          <div className="flex items-center gap-2 border border-[#E6DFD1] rounded-full px-2 h-7">
                            <button onClick={()=>updateQty(item.id, -1)} className="w-5 h-5">−</button>
                            <span className="text-[12px] w-4 text-center">{item.quantity}</span>
                            <button onClick={()=>updateQty(item.id, 1)} className="w-5 h-5">+</button>
                          </div>
                          <span className="font-display text-[16px]">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length>0 && (
              <div className="border-t border-[#0F0F0E] p-6 bg-[#EFE8DB]/50">
                <div className="flex justify-between text-[11px] tracking-[0.18em] uppercase opacity-60">
                  <span>Subtotal</span><span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-[11px] tracking-[0.18em] uppercase opacity-40 mt-2">
                  <span>Shipping</span><span>Calculated at next step</span>
                </div>
                <div className="mt-6">
                  <button onClick={handleCheckout} disabled={checkoutState!=="idle"} className="w-full h-[48px] rounded-full bg-[#0F0F0E] text-[#F8F5F0] text-[11px] tracking-[0.18em] uppercase hover:bg-[#2B2B28] transition-colors disabled:opacity-60">
                    {checkoutState==="idle" && "Proceed to Procuring"}
                    {checkoutState==="processing" && "Reserving objects..."}
                    {checkoutState==="done" && "✓ Reserved — Thank you"}
                  </button>
                  <div className="mt-3 text-[10px] tracking-[0.16em] uppercase opacity-40 text-center leading-[1.4]">Secure checkout — Invoice & repair manual included<br/>We reply within 24h to confirm atelier schedule</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0) }
          100% { transform: translateX(-50%) }
        }
      `}</style>
    </div>
  );
}
