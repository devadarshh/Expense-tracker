"use client";

import React, { useState } from "react";
import api from "@/lib/api";
import { X, Loader2 } from "lucide-react";

export default function AddBudgetModal({
  isOpen,
  onClose,
  onRefresh,
}: {
  isOpen: boolean;
  onClose: () => void;
  onRefresh: () => void;
}) {
  const [amount, setAmount] = useState("");
  const [limit, setLimit] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const now = new Date();
      await api.post("/budgets", {
        amount: parseFloat(amount),
        limit: limit ? parseFloat(limit) : parseFloat(amount),
        month: now.getMonth() + 1,
        year: now.getFullYear(),
      });
      onRefresh();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-foreground">
      <div className="bg-card border border-border w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-border flex justify-between items-center bg-muted/30">
          <h3 className="text-2xl font-black tracking-tight">
            Set Monthly Budget
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form className="p-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2 ml-1">
              Budget Amount ($)
            </label>
            <input
              type="number"
              required
              className="w-full px-6 py-4 bg-secondary border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono text-xl font-bold placeholder:text-muted-foreground/30"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="2000.00"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2 ml-1">
              Alert Limit ($)
            </label>
            <input
              type="number"
              className="w-full px-6 py-4 bg-secondary border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono text-xl font-bold placeholder:text-muted-foreground/30"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="1800.00 (Optional)"
            />
            <p className="text-xs text-muted-foreground mt-3 ml-1 font-medium italic">
              We'll alert you once your spending reaches this amount.
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg rounded-2xl transition-all shadow-xl shadow-primary/20 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "Set Budget"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
