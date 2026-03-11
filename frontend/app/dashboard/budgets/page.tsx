"use client";

import React, { useState, useEffect } from "react";
import api from "@/lib/api";
import { ArrowUpRight, TrendingUp, History, Target, Plus } from "lucide-react";
import AddBudgetModal from "@/components/AddBudgetModal";

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  const fetchBudgets = async () => {
    try {
      const res = await api.get("/budgets");
      setBudgets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Budget Planner
          </h1>
          <p className="text-neutral-500 text-sm">
            Set and track your monthly spending goals.
          </p>
        </div>
        <button
          onClick={() => setIsBudgetOpen(true)}
          className="flex items-center space-x-2 bg-primary px-6 py-3 rounded-xl text-white font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>New Monthly Budget</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Active Budget Card */}
        <div className="bg-gradient-to-br from-primary to-blue-700 p-8 rounded-3xl shadow-2xl shadow-primary/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform">
            <Target className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <h3 className="text-primary-foreground/80 font-semibold mb-1">
              Current Month Target
            </h3>
            <p className="text-4xl font-black text-white mb-6">
              $
              {budgets.length > 0
                ? Number(budgets[0].amount).toLocaleString()
                : "0.00"}
            </p>
            <div className="flex items-center space-x-4">
              <div className="px-4 py-2 bg-white/20 rounded-full backdrop-blur-md text-xs font-bold text-white">
                {months[new Date().getMonth()]} {new Date().getFullYear()}
              </div>
              <div className="text-white/60 text-xs italic">
                Active until month end
              </div>
            </div>
          </div>
        </div>

        {/* Stats Block */}
        <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl flex flex-col justify-center">
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 bg-green-500/20 rounded-2xl">
              <TrendingUp className="text-green-500 w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold">Historical Accuracy</h4>
              <p className="text-neutral-500 text-sm">
                You stay within 92% of your targets on average.
              </p>
            </div>
          </div>
          <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-[92%]" />
          </div>
        </div>
      </div>

      {/* Budget History */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 text-neutral-400">
          <History className="w-5 h-5" />
          <h3 className="font-bold uppercase tracking-widest text-xs">
            Past Budgets
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full py-12 text-center text-neutral-500 animate-pulse">
              Scanning history...
            </div>
          ) : budgets.length === 0 ? (
            <div className="col-span-full py-12 text-center text-neutral-500">
              No budget logs found.
            </div>
          ) : (
            budgets.map((b) => (
              <div
                key={b.id}
                className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl hover:border-primary/40 transition-all cursor-default group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="font-bold text-white">
                    {months[b.month - 1]} {b.year}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-primary transition-colors" />
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-black text-white">
                    ${Number(b.amount).toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500">
                    Alert limit set at ${Number(b.limit).toLocaleString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <AddBudgetModal
        isOpen={isBudgetOpen}
        onClose={() => setIsBudgetOpen(false)}
        onRefresh={fetchBudgets}
      />
    </div>
  );
}
