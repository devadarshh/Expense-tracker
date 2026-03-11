"use client";

import React, { useState, useEffect } from "react";
import api from "@/lib/api";
import {
  Search,
  Filter,
  ArrowLeft,
  Download,
  Edit2,
  Trash2,
  Plus,
} from "lucide-react";
import Link from "next/link";
import AddExpenseModal from "@/components/AddExpenseModal";
import EditExpenseModal from "@/components/EditExpenseModal";

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<any>(null);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this expense?")) return;
    try {
      await api.delete(`/expenses/${id}`);
      fetchExpenses();
    } catch (err) {
      console.error(err);
      alert("Failed to delete expense");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="space-y-6">
      {/* ... header and filters ... */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expense History</h1>
          <p className="text-muted-foreground text-sm">
            Review and manage all your past transactions.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-3 bg-secondary border border-border rounded-xl hover:bg-secondary/80 transition-all text-muted-foreground">
            <Download className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsExpenseOpen(true)}
            className="flex items-center space-x-2 bg-primary px-6 py-3 rounded-xl text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <select className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl text-foreground appearance-none focus:outline-none">
            <option>All Categories</option>
          </select>
        </div>
        <div className="relative">
          <select className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-foreground appearance-none focus:outline-none">
            <option>Newest First</option>
            <option>Oldest First</option>
            <option>Highest Amount</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-muted-foreground animate-pulse"
                >
                  Loading transactions...
                </td>
              </tr>
            ) : expenses.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-muted-foreground"
                >
                  No expenses found.
                </td>
              </tr>
            ) : (
              expenses.map((exp) => (
                <tr
                  key={exp.id}
                  className="hover:bg-muted/30 transition-colors group"
                >
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(exp.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 font-medium text-foreground">
                    {exp.description}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-secondary rounded-full text-xs text-muted-foreground border border-border">
                      {exp.category?.name || "Uncategorized"}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-foreground">
                    -${Number(exp.amount).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => {
                          setSelectedExpense(exp);
                          setIsEditOpen(true);
                        }}
                        className="p-2 hover:bg-primary/20 rounded-lg transition-colors text-neutral-500 hover:text-primary"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(exp.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-neutral-500 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AddExpenseModal
        isOpen={isExpenseOpen}
        onClose={() => setIsExpenseOpen(false)}
        onRefresh={fetchExpenses}
      />

      <EditExpenseModal
        isOpen={isEditOpen}
        expense={selectedExpense}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedExpense(null);
        }}
        onRefresh={fetchExpenses}
      />
    </div>
  );
}
