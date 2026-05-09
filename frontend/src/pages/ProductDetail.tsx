import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, Star, BadgeCheck, Scan, ShoppingBag, Heart, Truck,
  RotateCcw, Shield, Globe, Zap, Search, CreditCard, Package,
  ChevronRight, MapPin, Clock, Copy, Check, X, ChevronDown, ChevronUp,
  Share2, ThumbsUp, MessageCircle, Store, Award, Ruler, Info, Sparkles,
  AlertTriangle, Percent, Banknote, HelpCircle, ShieldCheck
} from "lucide-react";
import { useAR } from "@/contexts/ARContext";
import { useCart } from "@/contexts/CartContext";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { fetchProductById, fetchProducts } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

/* ─── helper: pincode mock ─── */
const mockDelivery = (pin: string) => {
  const n = parseInt(pin);
  if (!pin || pin.length !== 6 || isNaN(n)) return null;
  const days = (n % 5) + 2;
  const free = n % 3 !== 0;
  const d = new Date(); d.setDate(d.getDate() + days);
  return { days, free, date: d.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" }) };
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { openAR } = useAR();
  const { addToCart } = useCart();

  /* state */
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews" | "qa">("desc");
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryInfo, setDeliveryInfo] = useState<ReturnType<typeof mockDelivery>>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedOffers, setExpandedOffers] = useState(false);
  const [expandedEMI, setExpandedEMI] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, active: false });
  const [showAllReviews, setShowAllReviews] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(Number(id)),
    enabled: !!id,
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  /* scroll spy for sticky bar */
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting), { threshold: 0 });
    if (ctaRef.current) obs.observe(ctaRef.current);
    return () => obs.disconnect();
  }, [product]);

  /* reset on product change */
  useEffect(() => { setSelectedImage(0); setSelectedSize(null); setSelectedColor(0); setActiveTab("desc"); setPincode(""); setDeliveryInfo(null); setShowAllReviews(false); window.scrollTo(0, 0); }, [id]);

  const [specsRef, specsVisible] = useScrollReveal();
  const [reviewsRef, reviewsVisible] = useScrollReveal();

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (<Layout><div className="min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold mb-4">Product Not Found</h1><Button asChild><Link to="/products">Back to Products</Link></Button></div></div></Layout>);
  }

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  const lowStock = product.stockStatus.toLowerCase().includes("only");

  const copyCode = (code: string) => { navigator.clipboard.writeText(code); setCopiedCode(code); setTimeout(() => setCopiedCode(null), 2000); };

  const handleZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100, active: true });
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/products" className="hover:text-foreground transition-colors">Products</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to={`/products?cat=${product.category}`} className="hover:text-foreground transition-colors">{product.category}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground truncate max-w-[180px]">{product.name}</span>
          </div>
        </div>
      </div>

      {/* ═══════ MAIN PRODUCT SECTION ═══════ */}
      <section className="py-8 lg:py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* ── LEFT: Image Gallery ── */}
            <div className="space-y-4">
              <div
                className="relative aspect-square bg-secondary/20 rounded-3xl overflow-hidden group cursor-crosshair"
                onMouseMove={handleZoom}
                onMouseLeave={() => setZoomPos(p => ({ ...p, active: false }))}
              >
                <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700" style={zoomPos.active ? { transform: "scale(2)", transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}} />
                {product.tag && (<span className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-foreground text-background text-xs font-semibold z-10">{product.tag}</span>)}
                {product.hasAR && (<span className="absolute top-4 right-4 ar-badge text-sm px-3 py-1 z-10"><Scan className="w-4 h-4" /> AR Ready</span>)}
                <button onClick={() => setIsWishlisted(!isWishlisted)} className={`absolute bottom-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110 z-10 ${isWishlisted ? "bg-red-500 text-white" : "bg-white/80 text-muted-foreground hover:text-red-500"}`}>
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-white" : ""}`} />
                </button>
                <div className="absolute bottom-4 left-4 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm z-10">{selectedImage + 1} / {product.images.length}</div>
              </div>
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all hover:scale-105 ${selectedImage === i ? "border-primary shadow-glow" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Product Info ── */}
            <div className="space-y-5">
              {/* Brand + Title + Share */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">{product.brand}</p>
                  <button onClick={() => navigator.share?.({ title: product.name, url: window.location.href }).catch(() => {})} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"><Share2 className="w-3.5 h-3.5" /> Share</button>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">{product.name}</h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />))}
                  </div>
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                  <button onClick={() => setActiveTab("reviews")} className="text-sm text-primary hover:underline">{product.reviews} ratings</button>
                  <span className="text-xs text-muted-foreground">|</span>
                  <button onClick={() => setActiveTab("qa")} className="text-sm text-primary hover:underline">{product.questionAnswers.length} answered questions</button>
                </div>
              </div>

              {/* Price + Stock */}
              <div className="border-t border-b border-border py-4">
                <div className="flex items-baseline gap-3 flex-wrap">
                  {discount > 0 && <span className="text-sm font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded">-{discount}%</span>}
                  <span className="text-3xl font-bold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
                  {product.originalPrice && (<span className="text-base text-muted-foreground line-through">M.R.P.: ₹{product.originalPrice.toLocaleString("en-IN")}</span>)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Inclusive of all taxes</p>
                {product.emiOptions.length > 0 && (
                  <p className="text-sm text-primary mt-1 flex items-center gap-1">
                    <Banknote className="w-3.5 h-3.5" />
                    EMI from ₹{product.emiOptions[0].monthly.toLocaleString("en-IN")}/mo
                    {product.emiOptions[0].noCost && <span className="text-xs bg-green-50 text-green-700 px-1.5 rounded">No Cost</span>}
                  </p>
                )}
                <div className={`mt-2 inline-flex items-center gap-1.5 text-sm font-medium ${lowStock ? "text-red-600" : "text-green-600"}`}>
                  {lowStock ? <AlertTriangle className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
                  {product.stockStatus}
                </div>
              </div>

              {/* ── Offers ── */}
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-sm flex items-center gap-1.5"><Percent className="w-4 h-4 text-accent" /> Available Offers</h3>
                {product.offers.slice(0, expandedOffers ? undefined : 2).map((offer, i) => (
                  <div key={i} className="flex items-start gap-3 bg-secondary/30 rounded-xl p-3 text-sm">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${offer.type === "bank" ? "bg-blue-50" : offer.type === "coupon" ? "bg-green-50" : "bg-purple-50"}`}>
                      {offer.type === "bank" ? <CreditCard className="w-4 h-4 text-blue-600" /> : offer.type === "coupon" ? <Percent className="w-4 h-4 text-green-600" /> : <Sparkles className="w-4 h-4 text-purple-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground">{offer.title}</p>
                      <p className="text-xs text-muted-foreground">{offer.description}</p>
                    </div>
                    {offer.code && (
                      <button onClick={() => copyCode(offer.code!)} className="flex items-center gap-1 text-xs border border-dashed border-primary text-primary px-2 py-1 rounded-lg hover:bg-primary/5 transition-colors flex-shrink-0">
                        {copiedCode === offer.code ? <><Check className="w-3 h-3" /> Copied</> : <><Copy className="w-3 h-3" /> {offer.code}</>}
                      </button>
                    )}
                  </div>
                ))}
                {product.offers.length > 2 && (
                  <button onClick={() => setExpandedOffers(!expandedOffers)} className="text-xs text-primary hover:underline flex items-center gap-1">{expandedOffers ? <><ChevronUp className="w-3 h-3" /> Show less</> : <><ChevronDown className="w-3 h-3" /> {product.offers.length - 2} more offer(s)</>}</button>
                )}
              </div>

              {/* ── Color Variants ── */}
              <div>
                <h3 className="font-semibold text-foreground text-sm mb-2">Colour: <span className="font-normal text-muted-foreground">{product.colorVariants[selectedColor]?.name}</span></h3>
                <div className="flex gap-2">
                  {product.colorVariants.map((cv, i) => (
                    <button key={i} onClick={() => { setSelectedColor(i); setSelectedImage(0); }} className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all hover:scale-105 ${selectedColor === i ? "border-primary ring-2 ring-primary/30" : "border-border"}`}>
                      <img src={cv.image} alt={cv.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Size Selector ── */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground text-sm">Select Size (UK)</h3>
                  <button onClick={() => setShowSizeChart(true)} className="text-xs text-primary hover:underline flex items-center gap-1"><Ruler className="w-3 h-3" /> Size Chart</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} className={`w-12 h-12 rounded-xl border-2 font-medium text-sm transition-all hover:scale-105 ${selectedSize === size ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary/50"}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── CTA Buttons ── */}
              <div ref={ctaRef} className="flex gap-3">
                <Button variant="hero" size="lg" className="flex-1 h-14 text-base rounded-2xl hover:scale-[1.02] transition-transform" onClick={() => addToCart({ id: product.id, name: product.name, brand: product.brand, price: product.price, image: product.image })}>
                  <ShoppingBag className="w-5 h-5" /> Add to Cart
                </Button>
                {product.hasAR && (
                  <Button variant="outline" size="lg" className="h-14 px-6 rounded-2xl hover:scale-[1.02] transition-transform" onClick={() => openAR(product.id)}>
                    <Scan className="w-5 h-5" /> Try AR
                  </Button>
                )}
              </div>

              {/* ── EMI Options ── */}
              {product.emiOptions.length > 0 && (
                <div className="bg-secondary/30 rounded-2xl p-4">
                  <button onClick={() => setExpandedEMI(!expandedEMI)} className="flex items-center justify-between w-full text-sm font-semibold text-foreground">
                    <span className="flex items-center gap-2"><Banknote className="w-4 h-4 text-primary" /> EMI & Pay Later Options</span>
                    {expandedEMI ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {expandedEMI && (
                    <div className="mt-3 space-y-2">
                      {product.emiOptions.map((emi, i) => (
                        <div key={i} className="flex items-center justify-between text-sm bg-card rounded-lg p-3">
                          <div><p className="font-medium text-foreground">{emi.provider}</p><p className="text-xs text-muted-foreground">{emi.months} months</p></div>
                          <div className="text-right"><p className="font-bold text-foreground">₹{emi.monthly.toLocaleString("en-IN")}/mo</p>{emi.noCost && <span className="text-xs text-green-600 font-medium">No Cost EMI</span>}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ── Pincode Checker ── */}
              <div className="bg-secondary/30 rounded-2xl p-4">
                <h3 className="font-semibold text-foreground text-sm mb-3 flex items-center gap-2"><Truck className="w-4 h-4 text-blue-600" /> Delivery Options</h3>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="text" value={pincode} onChange={e => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter pincode" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <Button size="sm" className="rounded-xl px-4" onClick={() => setDeliveryInfo(mockDelivery(pincode))}>Check</Button>
                </div>
                {deliveryInfo && (
                  <div className="mt-3 space-y-2 animate-fade-in">
                    <div className="flex items-center gap-2 text-sm"><Truck className="w-4 h-4 text-green-600" /><span className="text-foreground">Delivery by <strong>{deliveryInfo.date}</strong></span></div>
                    <div className="flex items-center gap-2 text-sm">{deliveryInfo.free ? <><Check className="w-4 h-4 text-green-600" /><span className="text-green-600 font-medium">FREE Delivery</span></> : <><Package className="w-4 h-4 text-muted-foreground" /><span className="text-muted-foreground">₹49 delivery charge</span></>}</div>
                    <div className="flex items-center gap-2 text-sm"><RotateCcw className="w-4 h-4 text-primary" /><span className="text-muted-foreground">{product.returnDays}-day returns available</span></div>
                  </div>
                )}
                {!deliveryInfo && (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center"><RotateCcw className="w-4 h-4 text-green-600" /></div><div><p className="text-sm font-medium text-foreground">{product.returnDays}-Day Returns</p><p className="text-xs text-muted-foreground">{product.returnPolicy}</p></div></div>
                    <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center"><Truck className="w-4 h-4 text-blue-600" /></div><div><p className="text-sm font-medium text-foreground">Delivery in {product.deliveryDays}</p><p className="text-xs text-muted-foreground">Ships from {product.shipsFrom}</p></div></div>
                    <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center"><Shield className="w-4 h-4 text-purple-600" /></div><div><p className="text-sm font-medium text-foreground">Genuine Product</p><p className="text-xs text-muted-foreground">100% authentic · {product.warranty}</p></div></div>
                  </div>
                )}
              </div>

              {/* ── Seller Info ── */}
              <div className="bg-secondary/30 rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center text-white font-bold text-sm">{product.seller.name[0]}</div>
                    <div>
                      <p className="text-sm font-semibold text-foreground flex items-center gap-1">{product.seller.name} <BadgeCheck className="w-3.5 h-3.5 text-primary" /></p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-accent text-accent" />{product.seller.rating}</span>
                        <span>·</span><span>{product.seller.positiveFeedback}% positive</span>
                        <span>·</span><span>{product.seller.followers} followers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ TABBED INFO SECTION ═══════ */}
      <section className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 border-b border-border mb-8 overflow-x-auto">
            {([["desc", "Description"], ["specs", "Specifications"], ["reviews", "Reviews"], ["qa", "Q & A"]] as const).map(([key, label]) => (
              <button key={key} onClick={() => setActiveTab(key)} className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${activeTab === key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{label}{key === "reviews" && ` (${product.reviews})`}{key === "qa" && ` (${product.questionAnswers.length})`}</button>
            ))}
          </div>

          {/* Tab: Description */}
          {activeTab === "desc" && (
            <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
              <div className="lg:col-span-2 space-y-6">
                <div><h3 className="text-lg font-bold text-foreground mb-3">About this item</h3><p className="text-muted-foreground leading-relaxed">{product.longDescription}</p></div>
                <div><h3 className="text-lg font-bold text-foreground mb-3">Highlights</h3><ul className="space-y-2">{product.highlights.map((h, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />{h}</li>))}</ul></div>
                <div><h3 className="text-lg font-bold text-foreground mb-3">Care Instructions</h3><ul className="space-y-2">{product.careInstructions.map((c, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><Info className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />{c}</li>))}</ul></div>
              </div>
              <div className="space-y-4">
                <div className="bg-secondary/30 rounded-2xl p-5 space-y-3">
                  <h3 className="font-bold text-foreground text-sm">Product Information</h3>
                  {[["Brand", product.brand], ["Colour", product.color], ["Warranty", product.warranty], ["Country", product.manufacturerInfo.country]].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm"><span className="text-muted-foreground">{k}</span><span className="font-medium text-foreground text-right">{v}</span></div>
                  ))}
                </div>
                <div className="bg-secondary/30 rounded-2xl p-5 space-y-2">
                  <h3 className="font-bold text-foreground text-sm">Manufacturer</h3>
                  <p className="text-sm text-muted-foreground">{product.manufacturerInfo.name}</p>
                  <p className="text-xs text-muted-foreground">{product.manufacturerInfo.address}</p>
                  <p className="text-xs text-muted-foreground">Customer Care: {product.manufacturerInfo.customerCare}</p>
                </div>
              </div>
            </div>
          )}

          {/* Tab: Specifications */}
          {activeTab === "specs" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
              {product.specs.map((spec) => (
                <div key={spec.label} className="bg-card rounded-xl p-5 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{spec.label}</p>
                  <p className="font-semibold text-foreground">{spec.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Tab: Reviews */}
          {activeTab === "reviews" && (
            <div ref={reviewsRef} className="animate-fade-in">
              {/* Rating Breakdown */}
              <div className="grid md:grid-cols-[280px_1fr] gap-8 mb-8">
                <div className="bg-secondary/30 rounded-2xl p-6 text-center">
                  <p className="text-5xl font-bold text-foreground">{product.rating}</p>
                  <div className="flex items-center justify-center gap-1 my-2">{[...Array(5)].map((_, i) => (<Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`} />))}</div>
                  <p className="text-sm text-muted-foreground">{product.reviews} global ratings</p>
                </div>
                <div className="space-y-2 flex flex-col justify-center">
                  {[5, 4, 3, 2, 1].map(s => {
                    const pct = product.ratingBreakdown[`stars${s}` as keyof typeof product.ratingBreakdown];
                    return (
                      <div key={s} className="flex items-center gap-3">
                        <span className="text-sm text-primary hover:underline cursor-pointer w-12">{s} star</span>
                        <div className="flex-1 h-3 bg-secondary rounded-full overflow-hidden"><div className="h-full bg-accent rounded-full transition-all duration-700" style={{ width: `${pct}%` }} /></div>
                        <span className="text-sm text-muted-foreground w-10 text-right">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* Review Cards */}
              <div className="grid md:grid-cols-3 gap-6">
                {product.customerReviews.slice(0, showAllReviews ? undefined : 3).map((review, i) => (
                  <div key={review.name} className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1">
                    <div className="flex items-center gap-1 mb-3">{[...Array(review.rating)].map((_, j) => (<Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />))}</div>
                    <p className="text-sm text-foreground mb-4 leading-relaxed">"{review.comment}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-xs font-bold">{review.name.split(" ").map(n => n[0]).join("")}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5"><p className="text-sm font-semibold text-foreground">{review.name}</p>{review.verified && <BadgeCheck className="w-3.5 h-3.5 text-primary" />}</div>
                        <p className="text-xs text-muted-foreground">{review.city} · {review.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab: Q&A */}
          {activeTab === "qa" && (
            <div className="space-y-4 max-w-3xl animate-fade-in">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2"><HelpCircle className="w-5 h-5 text-primary" /> Customer Questions & Answers</h3>
              {product.questionAnswers.map((qa, i) => (
                <div key={i} className="bg-card rounded-2xl p-5 shadow-soft">
                  <div className="flex gap-3 mb-3"><span className="font-bold text-primary text-sm mt-0.5">Q:</span><div><p className="text-sm font-medium text-foreground">{qa.question}</p><p className="text-xs text-muted-foreground mt-0.5">Asked by {qa.askedBy} · {qa.date}</p></div></div>
                  <div className="flex gap-3 ml-0 pl-6 border-l-2 border-primary/20"><span className="font-bold text-green-600 text-sm mt-0.5">A:</span><div><p className="text-sm text-muted-foreground leading-relaxed">{qa.answer}</p><p className="text-xs text-muted-foreground mt-2 flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> {qa.helpful} people found this helpful</p></div></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══════ YOU MAY ALSO LIKE ═══════ */}
      <section className="py-16 bg-secondary/20 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">You May Also Like</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4).concat(allProducts.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, 4 - allProducts.filter((p) => p.id !== product.id && p.category === product.category).length)).slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1">
                <div className="aspect-square overflow-hidden bg-secondary/20"><img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{p.brand}</p>
                  <h3 className="font-semibold text-foreground text-sm line-clamp-1">{p.name}</h3>
                  <div className="flex items-center gap-2 mt-1"><span className="font-bold text-foreground">₹{p.price.toLocaleString("en-IN")}</span>{p.originalPrice && <span className="text-xs text-muted-foreground line-through">₹{p.originalPrice.toLocaleString("en-IN")}</span>}</div>
                  <div className="flex items-center gap-1 mt-1"><Star className="w-3 h-3 fill-accent text-accent" /><span className="text-xs text-muted-foreground">{p.rating} ({p.reviews})</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SIZE CHART MODAL ═══════ */}
      {showSizeChart && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setShowSizeChart(false)}>
          <div className="bg-card rounded-2xl p-6 max-w-md w-full shadow-elevated animate-scale-in" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2"><Ruler className="w-5 h-5 text-primary" /> Size Chart</h3>
              <button onClick={() => setShowSizeChart(false)} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80"><X className="w-4 h-4" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border">{["UK", "US", "EU", "CM"].map(h => (<th key={h} className="py-2 px-3 text-left font-semibold text-foreground">{h}</th>))}</tr></thead>
                <tbody>
                  {product.sizeChartCM.filter(s => product.sizes.includes(s.uk)).map(s => (
                    <tr key={s.uk} className={`border-b border-border/50 ${selectedSize === s.uk ? "bg-primary/5" : "hover:bg-secondary/30"}`}>
                      <td className={`py-2.5 px-3 font-medium ${selectedSize === s.uk ? "text-primary" : "text-foreground"}`}>{s.uk}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{s.us}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{s.eu}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{s.cm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Tip: If you're between sizes, we recommend going half a size up for a more comfortable fit.</p>
          </div>
        </div>
      )}

      {/* ═══════ STICKY BOTTOM BAR ═══════ */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border shadow-elevated transition-transform duration-300 ${showSticky ? "translate-y-0" : "translate-y-full"}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
          <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover hidden sm:block" />
          <div className="flex-1 min-w-0 hidden sm:block">
            <p className="text-sm font-semibold text-foreground truncate">{product.name}</p>
            <p className="text-lg font-bold text-foreground">₹{product.price.toLocaleString("en-IN")} {product.originalPrice && <span className="text-xs text-muted-foreground line-through ml-1">₹{product.originalPrice.toLocaleString("en-IN")}</span>}</p>
          </div>
          <div className="flex gap-2 flex-1 sm:flex-none">
            <Button variant="hero" className="flex-1 sm:flex-none sm:px-8 h-11 rounded-xl" onClick={() => addToCart({ id: product.id, name: product.name, brand: product.brand, price: product.price, image: product.image })}>
              <ShoppingBag className="w-4 h-4" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
