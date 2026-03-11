"use client";

import React, { useState, useEffect } from "react";
import api from "@/lib/api";
import { X, Loader2 } from "lucide-react";

export default function EditExpenseModal({
  isOpen,
  onClose,
  onRefresh,
  expense,
}: {
  isOpen: boolean;
  onClose: () => void;
  onRefresh: () => void;
  expense: any;
}) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (expense) {
      setAmount(expense.amount.toString());
      setDescription(expense.description);
      setCategoryId(expense.categoryId);
      setIsNewCategory(false);
      setNewCategoryName("");
    }
  }, [expense]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    if (isOpen) fetchCategories();
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId && !newCategoryName) return;

    setLoading(true);
    try {
      let finalCategoryId = categoryId;

      if (isNewCategory && newCategoryName) {
        const catRes = await api.post("/categories", { name: newCategoryName });
        finalCategoryId = catRes.data.id;
      }

      await api.put(`/expenses/${expense.id}`, {
        amount: parseFloat(amount),
        description,
        categoryId: finalCategoryId,
      });
      onRefresh();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !expense) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-foreground">
      <div className="bg-card border border-border w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-border flex justify-between items-center bg-muted/30">
          <h3 className="text-2xl font-black tracking-tight">Edit Expense</h3>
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
              Amount
            </label>
            <div className="relative group">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground font-black text-xl">
                $
              </span>
              <input
                type="number"
                step="0.01"
                required
                className="w-full pl-10 pr-6 py-4 bg-secondary border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono text-xl font-bold placeholder:text-muted-foreground/30"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-muted-foreground mb-2 ml-1">
              Description
            </label>
            <input
              type="text"
              required
              className="w-full px-6 py-4 bg-secondary border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:text-muted-foreground/30"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Grocery shopping"
            />
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-muted-foreground mb-2 ml-1">
                Category
              </label>
              <select
                className="w-full px-6 py-4 bg-secondary border border-border rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none font-medium"
                value={isNewCategory ? "new" : categoryId}
                onChange={(e) => {
                  if (e.target.value === "new") {
                    setIsNewCategory(true);
                    setCategoryId("");
                  } else {
                    setIsNewCategory(false);
                    setCategoryId(e.target.value);
                  }
                }}
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
                <option value="new" className="text-primary font-bold">
                  + Add New Category
                </option>
              </select>
            </div>

            {isNewCategory && (
              <div className="animate-in slide-in-from-top-2 duration-200">
                <label className="block text-sm font-bold text-muted-foreground mb-2 ml-1">
                  New Category Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-6 py-4 bg-secondary border border-primary/30 rounded-2xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Enter category name"
                />
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg rounded-2xl transition-all shadow-xl shadow-primary/20 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "Update Expense"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
