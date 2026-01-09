// components/AllExpenses.jsx
import React, { useState, useEffect } from 'react';
import TransactionTable from './TransactionTable';

export default function AllExpenses({ setTotalExpense }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/expense/`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error('Failed to fetch expenses');

      const data = await response.json();
      setExpenses(data);

      // Update total in parent (Dashboard)
      const total = data.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
      setTotalExpense(total);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [setTotalExpense]);

  const handleDeleteSuccess = () => {
    fetchExpenses();
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-600">Loading expenses...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>;
  }

  return (
    <TransactionTable
      data={expenses}
      type="expense"
      onDeleteSuccess={handleDeleteSuccess}
    />
  );
}