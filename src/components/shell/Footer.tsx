import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: '#03122A' }}>
      {/* Top divider line */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #2563EB, #1D4ED8, #2563EB)' }} />

      {/* Main footer body */}
      <div className="mx-auto max-w-7xl px-8 py-20 grid gap-14 md:grid-cols-4">

        {/* Brand column */}
        <div className="md:col-span-1 space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-black tracking-widest" style={{ fontFamily: 'Oswald, sans-serif', letterSpacing: '0.15em' }}>CRUCHEEZE</span>
          </div>
          <p className="text-base text-white/80 leading-relaxed max-w-xs">
            Fire-forward fast food. Cooked with intent, delivered hot. Lahore's most loved stop for pizzas, shawarmas & more.
          </p>
          <div className="flex gap-3 pt-2">
            {["fb", "ig", "tw"].map((s) => (
              <div key={s} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-xs font-bold hover:bg-white/10 cursor-pointer transition-colors text-white/70 hover:text-white uppercase">
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Explore column */}
        <div className="space-y-5">
          <h4 className="text-base font-black uppercase tracking-[0.2em] text-white border-b border-white/20 pb-3">Explore</h4>
          <ul className="space-y-3 text-base">
            {[
              { label: "Full Menu", to: "/menu" as const },
              { label: "Tonight's Deals", to: "/menu" as const },
              { label: "Midnight Deals", to: "/menu" as const },
              { label: "My Orders", to: "/orders" as const },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="text-white/75 hover:text-white transition-colors font-medium hover:pl-1 transition-all duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours column */}
        <div className="space-y-5">
          <h4 className="text-base font-black uppercase tracking-[0.2em] text-white border-b border-white/20 pb-3">Hours</h4>
          <ul className="space-y-4 text-base">
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Daily Hours</p>
                <p className="text-white/70 mt-0.5">11:00 AM — 4:00 AM</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Midnight Menu</p>
                <p className="text-white/70 mt-0.5">11:00 PM onwards</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="space-y-5">
          <h4 className="text-base font-black uppercase tracking-[0.2em] text-white border-b border-white/20 pb-3">Contact</h4>
          <ul className="space-y-4 text-base">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Call Us</p>
                <p className="text-white/70 mt-0.5">0315460390</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Email</p>
                <p className="text-white/70 mt-0.5">hello@crucheeze.co</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Location</p>
                <p className="text-white/70 mt-0.5">Lahore, Pakistan</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 px-8">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p>© {new Date().getFullYear()} <span className="text-white font-semibold">Crucheeze</span>. All flames reserved.</p>
          <p className="text-xs">Cooked with intent. Delivered hot. 🔥</p>
        </div>
      </div>
    </footer>
  );
}
