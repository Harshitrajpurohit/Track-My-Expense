// components/TransactionTable.jsx
import React, { useState, useMemo } from 'react';

const SORT_OPTIONS = {
  DATE_DESC: { key: 'date', direction: 'desc' },
  DATE_ASC: { key: 'date', direction: 'asc' },
  AMOUNT_DESC: { key: 'amount', direction: 'desc' },
  AMOUNT_ASC: { key: 'amount', direction: 'asc' },
  TITLE_ASC: { key: 'title', direction: 'asc' },
  TITLE_DESC: { key: 'title', direction: 'desc' },
};

export default function TransactionTable({
  data = [],
  type, // 'expense' or 'income'
  onDeleteSuccess, // optional callback to refresh parent data or totals
}) {
  const [sortBy, setSortBy] = useState('DATE_DESC');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const API_BASE = process.env.NEXT_PUBLIC_BACKEND_SERVER_API || 'http://localhost:8080';

  // Extract unique categories/sources
  const uniqueCategories = useMemo(() => {
    const set = new Set(data.map(item => item.category || item.source));
    return ['', ...Array.from(set).sort()];
  }, [data]);

  // Apply filters and sorting
  const filteredAndSortedData = useMemo(() => {
    let filtered = data;

    if (filterCategory) {
      filtered = filtered.filter(item =>
        (item.category || item.source) === filterCategory
      );
    }

    if (filterDateFrom) {
      const from = new Date(filterDateFrom);
      filtered = filtered.filter(item => new Date(item.date) >= from);
    }
    if (filterDateTo) {
      const to = new Date(filterDateTo);
      filtered = filtered.filter(item => new Date(item.date) <= to);
    }

    const { key, direction } = SORT_OPTIONS[sortBy] || SORT_OPTIONS.DATE_DESC;
    filtered = [...filtered].sort((a, b) => {
      let aVal = a[key];
      let bVal = b[key];

      if (key === 'date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      } else if (key === 'amount') {
        aVal = parseFloat(aVal);
        bVal = parseFloat(bVal);
      }

      if (direction === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });

    return filtered;
  }, [data, sortBy, filterCategory, filterDateFrom, filterDateTo]);

  const total = filteredAndSortedData.reduce((sum, item) => sum + parseFloat(item.amount || 0), 0);

  // Delete handler
  const handleDelete = async (item) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) {
      return;
    }
    setDeletingId(item.id);
    try {
      const endpoint = type === 'expense' ? '/expense' : '/income';
      const endId = type === 'expense' ? item.expenseId : item.incomeId;
      const response = await fetch(`${API_BASE}${endpoint}/${endId}`, {
        method: 'DELETE',
        credentials: 'include', // important if using sessions/cookies
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete');
      }

      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`);

      // Trigger parent refresh if provided
      if (onDeleteSuccess) {
        onDeleteSuccess(item.id, type);
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete. Please try again.');
    } finally {
      setDeletingId(null);
    }

  };

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
        >
          <option value="DATE_DESC">Date (Newest First)</option>
          <option value="DATE_ASC">Date (Oldest First)</option>
          <option value="AMOUNT_DESC">Amount (High → Low)</option>
          <option value="AMOUNT_ASC">Amount (Low → High)</option>
          <option value="TITLE_ASC">Title (A-Z)</option>
          <option value="TITLE_DESC">Title (Z-A)</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
        >
          <option value="">All {type === 'expense' ? 'Categories' : 'Sources'}</option>
          {uniqueCategories.filter(c => c).map(cat => (
            <option key={cat} value={cat}>
              {cat.replace('_', ' ')}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <input
            type="date"
            value={filterDateFrom}
            onChange={(e) => setFilterDateFrom(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex-1"
          />
          <input
            type="date"
            value={filterDateTo}
            onChange={(e) => setFilterDateTo(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex-1"
          />
        </div>
      </div>

      {/* Total */}
      <div className="mb-4 text-right">
        <p className={`text-lg font-bold ${type === 'expense' ? 'text-red-600' : 'text-green-600'}`}>
          Total {type === 'expense' ? 'Expenses' : 'Income'}: ${total.toFixed(2)}
        </p>
      </div>

      {/* Table */}
      {filteredAndSortedData.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No records found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {type === 'expense' ? 'Category' : 'Source'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAndSortedData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {new Date(item.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {(item.category || item.source)?.replace('_', ' ')}
                  </td>
                  <td className={`px-6 py-4 text-sm font-semibold ${type === 'expense' ? 'text-red-600' : 'text-green-600'}`}>
                    {type === 'expense' ? '-' : '+'}${parseFloat(item.amount).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                    {item.description || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleDelete(item)}
                      disabled={deletingId === item.id}
                      className="text-red-600 hover:text-red-800 font-medium text-sm disabled:opacity-50"
                    >
                      {deletingId === item.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}