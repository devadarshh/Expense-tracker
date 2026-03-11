"use client";

import React, { useState, useEffect } from "react";
import { useSocket } from "@/hooks/useSocket";
import api from "@/lib/api";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Plus,
  AlertCircle,
  Clock,
  ArrowUpRight,
  Target,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AddExpenseModal from "@/components/AddExpenseModal";
import AddBudgetModal from "@/components/AddBudgetModal";

export default function DashboardPage() {
  const { alert } = useSocket();
  const [stats, setStats] = useState({ budget: 0, spent: 0, remaining: 0 });
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  const fetchData = async () => {
    try {
      const now = new Date();
      const res = await api.get("/budgets");
      const budgets = res.data;
      const currentBudget = budgets.find(
        (b: any) =>
          b.month === now.getMonth() + 1 && b.year === now.getFullYear(),
      );

      const expRes = await api.get("/expenses");
      const allExpenses = expRes.data;
      const currentMonthExpenses = allExpenses.filter((e: any) => {
        const d = new Date(e.date);
        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear()
        );
      });

      const totalSpent = currentMonthExpenses.reduce(
        (sum: number, e: any) => sum + Number(e.amount),
        0,
      );
      const budgetAmount = currentBudget ? Number(currentBudget.amount) : 0;

      setStats({
        budget: budgetAmount,
        spent: totalSpent,
        remaining: Math.max(0, budgetAmount - totalSpent),
      });
      setExpenses(allExpenses.slice(0, 5)); // Show last 5
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="space-y-8 relative">
      <AnimatePresence>
        {alert && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-20 right-8 z-50 max-w-sm w-full"
          >
            <div className="bg-red-900/90 border border-red-500/50 backdrop-blur-xl p-4 rounded-2xl shadow-2xl flex items-start space-x-4">
              <div className="p-2 bg-red-500 rounded-lg">
                <AlertCircle className="text-white w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white">Alert Triggered!</h4>
                <p className="text-red-100 text-sm">{alert.message}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Budget"
          value={`$${stats.budget.toLocaleString()}`}
          icon={<Wallet className="text-blue-500" />}
          change="+12.5%"
          color="blue"
        />
        <StatCard
          title="Total Spent"
          value={`$${stats.spent.toLocaleString()}`}
          icon={<TrendingDown className="text-red-500" />}
          change="-4.2%"
          color="red"
        />
        <StatCard
          title="Available Balance"
          value={`$${stats.remaining.toLocaleString()}`}
          icon={<TrendingUp className="text-green-500" />}
          change="+10.1%"
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card border border-border p-8 rounded-[2rem] shadow-sm space-y-8 flex flex-col hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Target className="text-primary w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">
                Budget Performance
              </h3>
            </div>
            <button
              onClick={() => setIsBudgetOpen(true)}
              className="text-sm text-primary hover:text-primary/80 font-bold flex items-center space-x-1 transition-colors"
            >
              <span>Adjust</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">
                Monthly Utilization
              </span>
              <span className="font-bold">
                {stats.budget
                  ? ((stats.spent / stats.budget) * 100).toFixed(1)
                  : 0}
                %
              </span>
            </div>
            <div className="h-4 bg-secondary rounded-full overflow-hidden p-0.5 border border-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(100, (stats.spent / (stats.budget || 1)) * 100)}%`,
                }}
                className={`h-full rounded-full ${stats.spent > stats.budget ? "bg-red-500" : "bg-primary"} shadow-[0_0_10px_rgba(var(--primary),0.3)]`}
              />
            </div>
            <p className="text-muted-foreground text-sm text-center">
              Target spending:{" "}
              <span className="text-foreground font-bold">
                ${stats.budget.toLocaleString()}
              </span>{" "}
              / month
            </p>
          </div>
        </div>

        <div className="bg-card border border-border p-8 rounded-[2rem] shadow-sm space-y-6 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Clock className="text-primary w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">
                Recent Activity
              </h3>
            </div>
            <button
              onClick={() => setIsExpenseOpen(true)}
              className="p-2.5 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {expenses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="p-4 bg-secondary rounded-full mb-4">
                  <Clock className="text-muted-foreground w-8 h-8 opacity-20" />
                </div>
                <p className="text-muted-foreground text-sm">
                  No expenses recorded yet.
                </p>
              </div>
            ) : (
              expenses.map((exp: any) => (
                <div
                  key={exp.id}
                  className="flex items-center justify-between p-4 bg-secondary/40 border border-border/50 rounded-2xl hover:border-primary/30 hover:bg-secondary/60 transition-all group cursor-default"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center text-[10px] font-black uppercase text-muted-foreground leading-none text-center p-1">
                      {new Date(exp.date).toLocaleDateString([], {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {exp.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {exp.category?.name || "Uncategorized"}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-black text-foreground">
                    -${exp.amount.toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <AddExpenseModal
        isOpen={isExpenseOpen}
        onClose={() => setIsExpenseOpen(false)}
        onRefresh={fetchData}
      />
      <AddBudgetModal
        isOpen={isBudgetOpen}
        onClose={() => setIsBudgetOpen(false)}
        onRefresh={fetchData}
      />
    </div>
  );
}

function StatCard({ title, value, icon, change, color }: any) {
  const colorClasses: any = {
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-500",
    red: "bg-red-500/10 border-red-500/20 text-red-500",
    green: "bg-green-500/10 border-green-500/20 text-green-500",
  };

  return (
    <div className="bg-card border border-border p-8 rounded-[2rem] shadow-sm hover:shadow-md hover:border-primary/20 transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors" />

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div
          className={`p-4 rounded-2xl border ${colorClasses[color] || ""} shadow-sm group-hover:scale-110 transition-transform`}
        >
          {icon}
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">
            Status
          </span>
          <div className="flex items-center space-x-1 px-2 py-1 bg-secondary rounded-full border border-border shadow-sm">
            <span className="text-[10px] font-black text-foreground">
              {change}
            </span>
            <ChevronRight className="w-3 h-3 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <p className="text-muted-foreground text-sm font-bold mb-1 tracking-tight">
          {title}
        </p>
        <p className="text-4xl font-black text-foreground tracking-tighter">
          {value}
        </p>
      </div>
    </div>
  );
}
