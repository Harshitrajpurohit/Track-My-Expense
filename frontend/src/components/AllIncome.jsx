// components/AllIncome.jsx
import React, { useState, useEffect } from 'react';
import TransactionTable from './TransactionTable';

export default function AllIncome({ setTotalIncome }) {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define fetch function outside useEffect so we can reuse it
  const fetchIncomes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/income/`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch income');
      }

      const data = await response.json();
      setIncomes(data);

      // Calculate and update total in parent (Dashboard)
      const total = data.reduce((sum, inc) => sum + parseFloat(inc.amount || 0), 0);
      setTotalIncome(total);
    } catch (err) {
      setError(err.message);
      console.error('Fetch income error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch on mount
  useEffect(() => {
    fetchIncomes();
  }, [setTotalIncome]);

  // This will be called by TransactionTable after successful delete
  const handleDeleteSuccess = () => {
    fetchIncomes(); // Re-fetch data → updates list + recalculates total
  };

  // Loading & Error States
  if (loading) {
    return <div className="text-center py-8 text-gray-600">Loading income...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>;
  }

  // Render the table with delete support
  return (
    <TransactionTable
      data={incomes}
      type="income"
      onDeleteSuccess={handleDeleteSuccess}
    />
  );
}