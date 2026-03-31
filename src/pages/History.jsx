import { 
  ArrowUpRight, ArrowDownLeft, Search, 
  Filter, MoreHorizontal, Download
} from 'lucide-react';

const historyItems = [
  { id: 1, title: 'Flight Ticket (Japan)', type: 'Travel', amount: '-12,000', color: 'text-red-500', date: 'Mar 28, 2026', status: 'Completed' },
  { id: 2, title: 'Dinner at Nobu', type: 'Food', amount: '-350', color: 'text-red-500', date: 'Mar 26, 2026', status: 'Completed' },
  { id: 3, title: 'Received from Lukmon', type: 'Transfer', amount: '+3,500', color: 'text-[#10B981]', date: 'Mar 25, 2026', status: 'Success' },
  { id: 4, title: 'Subscription (Mydas Pro)', type: 'Utilities', amount: '-20', color: 'text-red-500', date: 'Mar 20, 2026', status: 'Completed' },
  { id: 5, title: 'Gas Fees Refund', type: 'System', amount: '+2.4', color: 'text-[#10B981]', date: 'Mar 15, 2026', status: 'Success' },
];

export default function History() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#111111]">Transaction History</h1>
          <p className="text-[#6B7280] font-medium mt-1">Review your on-chain settlement logs.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-[#E5E5E5] px-6 py-3 rounded-2xl font-bold text-sm text-[#111111] hover:bg-gray-50 transition-all shadow-sm">
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-[28px] border border-[#E5E5E5] flex flex-wrap items-center gap-4 shadow-sm">
        <div className="flex-1 min-w-[200px] bg-gray-50 rounded-2xl px-4 py-2 flex items-center group">
          <Search size={18} className="text-[#9CA3AF] mr-2 group-focus-within:text-[#6C8CFF] transition-colors" />
          <input type="text" placeholder="Search transactions..." className="bg-transparent border-none outline-none text-sm w-full" />
        </div>
        <div className="flex gap-2">
          {['All', 'Income', 'Expense'].map((f) => (
            <button 
              key={f} 
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${f === 'All' ? 'bg-[#111111] text-white' : 'bg-gray-50 text-[#6B7280] hover:bg-gray-100'}`}
            >
              {f}
            </button>
          ))}
          <button className="p-2 bg-gray-50 rounded-xl text-[#6B7280] hover:scale-105 transition-transform">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="bg-white rounded-[40px] border border-[#E5E5E5] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#F3F3F3]">
                <th className="px-8 py-5 text-[10px] uppercase font-bold text-[#9CA3AF] tracking-widest">Transaction</th>
                <th className="px-8 py-5 text-[10px] uppercase font-bold text-[#9CA3AF] tracking-widest">Category</th>
                <th className="px-8 py-5 text-[10px] uppercase font-bold text-[#9CA3AF] tracking-widest">Date</th>
                <th className="px-8 py-5 text-[10px] uppercase font-bold text-[#9CA3AF] tracking-widest text-right">Amount</th>
                <th className="px-8 py-5 text-[10px] uppercase font-bold text-[#9CA3AF] tracking-widest text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F3F3]">
              {historyItems.map((item) => (
                <tr key={item.id} className="group hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.amount.startsWith('+') ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>
                        {item.amount.startsWith('+') ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                      </div>
                      <span className="font-bold text-sm text-[#111111]">{item.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-medium text-[#6B7280]">{item.type}</td>
                  <td className="px-8 py-6 text-sm font-medium text-[#6B7280]">{item.date}</td>
                  <td className={`px-8 py-6 text-sm font-bold text-right ${item.color}`}>{item.amount} ALGO</td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-[10px] font-bold px-3 py-1 bg-gray-100 rounded-lg uppercase tracking-widest text-[#111111]">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
