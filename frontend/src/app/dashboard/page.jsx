"use client"
import React, { useEffect, useState } from 'react';
import Card from '@/components/Card';
import AllExpenses from '@/components/AllExpenses';
import AllIncome from '@/components/AllIncome';
import { useAuth } from '../_context/AuthProvider';
import { useRouter } from 'next/navigation';
// Close Icon
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function ExpenseIncomeDashboard() {

  const { authenticated, authloading} = useAuth();
  
  const [expensePopupOpen, setExpensePopupOpen] = useState(false);
  const [incomePopupOpen, setIncomePopupOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [totalExpense, setTotalExpense] = useState(0)
  const [totalIncome, setTotalIncome] = useState(0)
  // const [netBalance, setNetBalance] = useState(totalIncome - totalExpense)

    const router = useRouter()

  useEffect(() => {
    if (!authloading && !authenticated) {
      router.replace('/auth')
    }
  }, [authenticated, authloading, router])

  if (authloading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-gray-500 text-sm">Validating session…</span>
      </div>
    )
  }

  if (!authenticated) {
    return null
  }


  const netBalance = totalIncome - totalExpense;

  const API_BASE = process.env.NEXT_PUBLIC_BACKEND_SERVER_API;

  const handleExpenseSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const payload = {
      title: formData.get('title'),
      description: formData.get('description') || null,
      category: formData.get('category'),
      amount: parseFloat(formData.get('amount')),
      date: formData.get('date'),
    };

    try {
      const response = await fetch(`http://localhost:8080/expense/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Add Authorization header if your backend requires auth (e.g., JWT)
          // 'Authorization': `Bearer ${yourToken}`,
        },
        credentials:'include',
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to add expense');
      }

      alert('Expense added successfully!');
      setExpensePopupOpen(false);
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Error adding expense. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleIncomeSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const payload = {
      title: formData.get('title'),
      description: formData.get('description') || null,
      source: formData.get('source'),
      amount: parseFloat(formData.get('amount')),
      date: formData.get('date'),
    };

    try {
      const response = await fetch(`http://localhost:8080/income/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 'Authorization': `Bearer ${yourToken}`,
        },
        credentials:'include',
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to add income');
      }

      alert('Income added successfully!');
      setIncomePopupOpen(false);
    } catch (error) {
      console.error('Error adding income:', error);
      alert('Error adding income. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Main Content */}
      <div className="bg-gray-50 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-10">Finance Tracker</h1>

        <section className="flex flex-wrap justify-center gap-6 lg:gap-8 p-6">
          <Card title="Total Expenses" type="expense" value={totalExpense} />
          <Card title="Net Savings" type="netBalance"value={netBalance} />
          <Card title="Total Income" type="income" value={totalIncome} />
          {/* Add more cards as needed */}
        </section>

        {/* Buttons Section */}
        <section className="flex justify-center gap-4 pb-10">
          <button
            onClick={() => setExpensePopupOpen(true)}
            className="px-6 py-3 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition-all duration-200 shadow-sm"
          >
            + Add Expense
          </button>
          <button
            onClick={() => setIncomePopupOpen(true)}
            className="px-6 py-3 rounded-lg bg-green-500 text-white font-medium hover:bg-green-600 transition-all duration-200 shadow-sm"
          >
            + Add Income
          </button>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-5">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Expenses</h2>
          <AllExpenses setTotalExpense={setTotalExpense} />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Income</h2>
          <AllIncome setTotalIncome={setTotalIncome} />
        </div>
      </div>

      {/* Expense Popup */}
      {expensePopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
            <button
              onClick={() => setExpensePopupOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition"
              disabled={loading}
            >
              <CloseIcon />
            </button>

            <div className="bg-red-500 text-white px-8 py-6">
              <h2 className="text-2xl font-bold">Add New Expense</h2>
            </div>

            <div className="p-8">
              <form onSubmit={handleExpenseSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input name="title" type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" placeholder="e.g., Grocery Shopping" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                  <textarea name="description" rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none" placeholder="Details..." />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select name="category" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent">
                    <option value="">Select category</option>
                    <option value="PERSONAL">Personal</option>
                    <option value="SURVIVAL_LIVELIHOOD">Survival / Livelihood</option>
                    <option value="INVESTMENT">Investment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                  <input name="amount" type="number" step="0.01" min="0" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" placeholder="0.00" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input name="date" type="date" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <button type="button" onClick={() => setExpensePopupOpen(false)} disabled={loading} className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading} className="px-8 py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition disabled:opacity-70">
                    {loading ? 'Adding...' : 'Add Expense'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Income Popup - Similar structure with handleIncomeSubmit */}
      {incomePopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
            <button
              onClick={() => setIncomePopupOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition"
              disabled={loading}
            >
              <CloseIcon />
            </button>

            <div className="bg-green-500 text-white px-8 py-6">
              <h2 className="text-2xl font-bold">Add New Income</h2>
            </div>

            <div className="p-8">
              <form onSubmit={handleIncomeSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input name="title" type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="e.g., Monthly Salary" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                  <textarea name="description" rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" placeholder="Details..." />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <select name="source" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option value="">Select source</option>
                    <option value="SALARY">Salary</option>
                    <option value="INVESTMENT">Investment</option>
                    <option value="TRADING">Trading</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                  <input name="amount" type="number" step="0.01" min="0" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="0.00" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input name="date" type="date" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <button type="button" onClick={() => setIncomePopupOpen(false)} disabled={loading} className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading} className="px-8 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition disabled:opacity-70">
                    {loading ? 'Adding...' : 'Add Income'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}


      

    </>
  );
}