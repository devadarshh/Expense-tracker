import Link from "next/link";
import { ArrowRight, BarChart3, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 h-16 flex items-center border-b border-neutral-800 glass fixed w-full z-50">
        <Link className="flex items-center justify-center space-x-2" href="/">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            FinanceTracker
          </span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-sm font-medium hover:text-primary transition-colors pt-2"
            href="/login"
          >
            Login
          </Link>
          <Link
            className="text-sm font-medium bg-primary px-4 py-2 rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            href="/login"
          >
            Get Started
          </Link>
        </nav>
      </header>
      <main className="flex-1 pt-24 px-6 md:px-12">
        <section className="py-24 md:py-32 flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
            Real-time Finance Monitoring
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter max-w-4xl bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            Take Control of Your Spending with Visual Insights
          </h1>
          <p className="max-w-[700px] text-neutral-400 md:text-xl/relaxed">
            Monitor your expenses, set monthly budgets, and receive real-time
            alerts when you exceed your limits. All in one beautiful dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/login"
              className="h-12 inline-flex items-center justify-center rounded-xl bg-primary px-8 text-sm font-semibold text-white shadow transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 space-x-2"
            >
              <span>Start Tracking for Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-8 py-24 border-t border-neutral-800">
          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-primary/50 transition-colors group">
            <Zap className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Real-time Updates</h3>
            <p className="text-neutral-400">
              See your budget adjust instantly as you record new expenses. No
              refreshing required.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-primary/50 transition-colors group">
            <BarChart3 className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Visual Summaries</h3>
            <p className="text-neutral-400">
              Interactive charts help you understand where your money is going
              each month.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-neutral-800 hover:border-primary/50 transition-colors group">
            <Shield className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2">Active Alerts</h3>
            <p className="text-neutral-400">
              Receive instant notifications when you cross predefined spending
              thresholds.
            </p>
          </div>
        </section>
      </main>
      <footer className="py-12 border-t border-neutral-800 text-center text-neutral-500 text-sm">
        <p>© 2026 FinanceTracker. Built for clarity and control.</p>
      </footer>
    </div>
  );
}
