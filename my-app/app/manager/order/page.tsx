"use client";

import { useState, Fragment } from "react";
import {
  Search,
  Filter,
  Download,
  Calendar,
  Eye,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Transaction {
  id: string;
  date: string;
  time: string;
  type: string;
  amount: number;
  status: string;
  recipient: string;
  details: string;
}

const TransactionHistoryPage = () => {
  const [dateRange, setDateRange] = useState("last30");
  const [sortColumn, setSortColumn] = useState("date");
  const [sortDirection, setSortDirection] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const transactions: Transaction[] = [
    {
      id: "TRX-1234567",
      date: "2025-04-28",
      time: "14:32:45",
      type: "Payment",
      amount: 1250000,
      status: "Completed",
      recipient: "PT. Supplier Jaya",
      details: "Payment for inventory restock",
    },
    {
      id: "TRX-1234566",
      date: "2025-04-25",
      time: "09:15:22",
      type: "Refund",
      amount: 350000,
      status: "Completed",
      recipient: "Customer A",
      details: "Refund for returned product",
    },
    {
      id: "TRX-1234565",
      date: "2025-04-20",
      time: "16:45:11",
      type: "Payment",
      amount: 785000,
      status: "Pending",
      recipient: "Vendor B",
      details: "Payment for services",
    },
    {
      id: "TRX-1234564",
      date: "2025-04-15",
      time: "11:22:37",
      type: "Withdrawal",
      amount: 5000000,
      status: "Completed",
      recipient: "Main Account",
      details: "Monthly withdrawal",
    },
    {
      id: "TRX-1234563",
      date: "2025-04-10",
      time: "08:11:59",
      type: "Deposit",
      amount: 10000000,
      status: "Completed",
      recipient: "Business Account",
      details: "Monthly deposit",
    },
  ];

  const handleSort = (column: string) => {
    setSortColumn(column);
    setSortDirection((prev) =>
      sortColumn === column && prev === "asc" ? "desc" : "asc"
    );
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);

  const getStatusClass = (status: string) => {
    return {
      Completed: "bg-green-100 text-green-800",
      Pending: "bg-yellow-100 text-yellow-800",
      Failed: "bg-red-100 text-red-800",
    }[status] || "bg-gray-100 text-gray-800";
  };

  const toggleDetails = (id: string) =>
    setShowDetails((prev) => (prev === id ? null : id));

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-8">Dashboard</h2>
        <ul className="space-y-4">
          <li className="p-2">Home</li>
          <li className="p-2 bg-gray-800 rounded">Transaction History</li>
          <li className="p-2">Orders</li>
          <li className="p-2">Products</li>
          <li className="p-2">Analytics</li>
          <li className="p-2">Settings</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-0">
              Transaction History
            </h1>
            <button className="flex items-center px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
              <Download size={16} className="mr-2" />
              Export
            </button>
          </div>

          {/* Filters */}
          <section className="bg-white p-4 rounded-lg shadow-sm mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="relative w-full md:w-64">
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-1 focus:ring-black"
                />
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="relative">
                  <select
                    className="pl-10 pr-8 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black"
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                  >
                    <option value="today">Today</option>
                    <option value="yesterday">Yesterday</option>
                    <option value="last7">Last 7 days</option>
                    <option value="last30">Last 30 days</option>
                    <option value="custom">Custom range</option>
                  </select>
                  <Calendar size={18} className="absolute left-3 top-2.5 text-gray-400" />
                </div>

                <div className="relative">
                  <select className="pl-10 pr-8 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black">
                    <option value="all">All Types</option>
                    <option value="payment">Payment</option>
                    <option value="refund">Refund</option>
                    <option value="deposit">Deposit</option>
                    <option value="withdrawal">Withdrawal</option>
                  </select>
                  <Filter size={18} className="absolute left-3 top-2.5 text-gray-400" />
                </div>

                <div className="relative">
                  <select className="pl-10 pr-8 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-black">
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                  <Filter size={18} className="absolute left-3 top-2.5 text-gray-400" />
                </div>
              </div>
            </div>
          </section>

          {/* Transaction Table */}
          <section className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    {["id", "date", "type", "amount", "status"].map((col) => (
                      <th
                        key={col}
                        className="px-6 py-4 text-left text-sm font-medium text-gray-500 cursor-pointer"
                        onClick={() => handleSort(col)}
                      >
                        <div className="flex items-center capitalize">
                          {col.replace("id", "Transaction ID").replace("date", "Date & Time")}
                          {sortColumn === col &&
                            (sortDirection === "asc" ? (
                              <ArrowUp size={14} className="ml-1" />
                            ) : (
                              <ArrowDown size={14} className="ml-1" />
                            ))}
                        </div>
                      </th>
                    ))}
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {transactions.map((transaction) => (
                    <Fragment key={transaction.id}>
                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{transaction.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {formatDate(transaction.date)}
                          <div className="text-xs text-gray-400">{transaction.time}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">{transaction.type}</td>
                        <td className="px-6 py-4 text-sm font-medium">
                          {["Payment", "Refund"].includes(transaction.type) ? (
                            <span className="text-red-600">- {formatCurrency(transaction.amount)}</span>
                          ) : (
                            <span className="text-green-600">+ {formatCurrency(transaction.amount)}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(transaction.status)}`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            className="flex items-center text-blue-600 hover:text-blue-900"
                            onClick={() => toggleDetails(transaction.id)}
                          >
                            <Eye size={16} className="mr-1" />
                            {showDetails === transaction.id ? "Hide" : "View"}
                          </button>
                        </td>
                      </tr>
                      {showDetails === transaction.id && (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 bg-gray-50">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium text-gray-500">Recipient</p>
                                <p className="text-sm text-gray-900">{transaction.recipient}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-500">Details</p>
                                <p className="text-sm text-gray-900">{transaction.details}</p>
                              </div>
                              <div className="md:col-span-2 mt-2">
                                <button className="px-4 py-1 text-sm border border-black text-black rounded hover:bg-black hover:text-white transition-colors">
                                  Download Receipt
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination (Dummy) */}
            <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50 text-sm text-gray-600">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 disabled:opacity-50"
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <span>Page {currentPage}</span>
              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="flex items-center gap-1"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default TransactionHistoryPage;
