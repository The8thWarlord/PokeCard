import { Link } from "react-router-dom";
import { Swords, Layers, Sparkles } from "lucide-react";

function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 h-full items-center gap-12 px-6 lg:px-16">
      {/* Left Column (Span 2): Hero Text & Actions */}
      <div className="lg:col-span-2 flex flex-col justify-center space-y-6">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-semibold tracking-wider uppercase w-fit">
          <Sparkles size={14} />
          Legendary Treasures Edition
        </div>

        {/* Main Title */}
        <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-white leading-none">
          POKÉMON <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500">
            TCG ARENA
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
          Collect 140 classic cards, assemble your custom 20-card battle deck,
          and challenge trainers in real-time turn-based combat.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/playGame"
            className="flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-      
  yellow-500/20 hover:scale-105 transition-all duration-200 active:scale-95"
          >
            <Swords size={20} />
            Play Battle
          </Link>

          <Link
            to="/buildDeck"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/10 hover:border-white/20 hover:scale-105 transition-all     
  duration-200 active:scale-95 backdrop-blur-sm"
          >
            <Layers size={20} />
            Deck Builder
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
          <div>
            <div className="text-2xl font-black text-white">140</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Cards Ready
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-white">20</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Deck Size
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-yellow-400">PVP</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              WebSockets
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (Span 1): Hero Artwork */}
      <div className="lg:col-span-1 flex items-center justify-center">
        <div className="relative group">
          {/* Subtle Glow Behind Image */}
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/30 to-indigo-500/30 rounded-3xl blur-2xl group-hover:blur-3xl transition duration-500 opacity-70"></div>

          {/* The Hero Image */}
          <img
            src="/poke-hero.jpg"
            alt="Pokemon Card Showcase"
            className="relative w-full max-w-sm rounded-2xl shadow-2xl border border-white/10 object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
