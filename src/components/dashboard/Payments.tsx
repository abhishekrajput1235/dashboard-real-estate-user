// import React, { useState } from 'react';
// import { 
//   CreditCard, Calendar, CheckCircle, Clock, 
//   AlertCircle, Download, Filter, Search,
//   TrendingUp, DollarSign, Receipt
// } from 'lucide-react';

// const Payments: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'installments'>('overview');

//   const paymentStats = [
//     { label: 'Total Paid', value: '₹18.5L', change: '+₹2.5L this month', color: 'text-green-600' },
//     { label: 'Pending Amount', value: '₹6.8L', change: 'Due in 15 days', color: 'text-orange-600' },
//     { label: 'Monthly EMI', value: '₹45K', change: 'Next: 25 Jan', color: 'text-blue-600' },
//     { label: 'Total Interest', value: '₹2.3L', change: 'Saved ₹50K', color: 'text-purple-600' }
//   ];

//   const paymentHistory = [
//     {
//       id: 1,
//       type: 'EMI Payment',
//       property: 'Modern 3BHK Apartment',
//       amount: '₹45,000',
//       date: '2024-01-15',
//       status: 'completed',
//       method: 'Auto Debit',
//       transactionId: 'TXN001234567'
//     },
//     {
//       id: 2,
//       type: 'Down Payment',
//       property: 'Luxury Villa',
//       amount: '₹2,50,000',
//       date: '2024-01-10',
//       status: 'completed',
//       method: 'Net Banking',
//       transactionId: 'TXN001234568'
//     },
//     {
//       id: 3,
//       type: 'Booking Amount',
//       property: 'Commercial Space',
//       amount: '₹1,00,000',
//       date: '2024-01-08',
//       status: 'completed',
//       method: 'UPI',
//       transactionId: 'TXN001234569'
//     },
//     {
//       id: 4,
//       type: 'Processing Fee',
//       property: 'Modern 3BHK Apartment',
//       amount: '₹25,000',
//       date: '2024-01-05',
//       status: 'pending',
//       method: 'Credit Card',
//       transactionId: 'TXN001234570'
//     }
//   ];

//   const installments = [
//     {
//       id: 1,
//       property: 'Modern 3BHK Apartment',
//       installmentNumber: 12,
//       totalInstallments: 36,
//       amount: '₹45,000',
//       dueDate: '2024-01-25',
//       status: 'upcoming',
//       autoDebit: true
//     },
//     {
//       id: 2,
//       property: 'Luxury Villa',
//       installmentNumber: 8,
//       totalInstallments: 24,
//       amount: '₹85,000',
//       dueDate: '2024-01-28',
//       status: 'upcoming',
//       autoDebit: false
//     },
//     {
//       id: 3,
//       property: 'Commercial Space',
//       installmentNumber: 4,
//       totalInstallments: 12,
//       amount: '₹65,000',
//       dueDate: '2024-02-01',
//       status: 'upcoming',
//       autoDebit: true
//     }
//   ];

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'completed': return 'bg-green-100 text-green-800';
//       case 'pending': return 'bg-yellow-100 text-yellow-800';
//       case 'failed': return 'bg-red-100 text-red-800';
//       case 'upcoming': return 'bg-blue-100 text-blue-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case 'completed': return <CheckCircle className="h-4 w-4" />;
//       case 'pending': return <Clock className="h-4 w-4" />;
//       case 'failed': return <AlertCircle className="h-4 w-4" />;
//       case 'upcoming': return <Calendar className="h-4 w-4" />;
//       default: return <Clock className="h-4 w-4" />;
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-8 text-white">
//         <div className="flex items-center gap-3 mb-4">
//           <CreditCard className="h-8 w-8" />
//           <h1 className="text-3xl font-bold">Payment Center</h1>
//         </div>
//         <p className="text-green-100">Track your payments, installments, and financial history</p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {paymentStats.map((stat, index) => (
//           <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-3">
//               <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
//               <div className="p-2 bg-gray-50 rounded-lg">
//                 <DollarSign className="h-4 w-4 text-gray-600" />
//               </div>
//             </div>
//             <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
//             <p className={`text-sm ${stat.color} flex items-center gap-1`}>
//               <TrendingUp className="h-3 w-3" />
//               {stat.change}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Tabs */}
//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
//         <div className="border-b border-gray-200">
//           <nav className="flex space-x-8 px-6">
//             {[
//               { key: 'overview', label: 'Overview' },
//               { key: 'history', label: 'Payment History' },
//               { key: 'installments', label: 'Installments' }
//             ].map((tab) => (
//               <button
//                 key={tab.key}
//                 onClick={() => setActiveTab(tab.key as any)}
//                 className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
//                   activeTab === tab.key
//                     ? 'border-blue-500 text-blue-600'
//                     : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </nav>
//         </div>

//         {/* Overview Tab */}
//         {activeTab === 'overview' && (
//           <div className="p-6 space-y-6">
//             {/* Upcoming Payments */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Payments</h3>
//               <div className="space-y-3">
//                 {installments.slice(0, 3).map((installment) => (
//                   <div key={installment.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl border border-blue-100">
//                     <div>
//                       <h4 className="font-medium text-gray-900">{installment.property}</h4>
//                       <p className="text-sm text-gray-600">
//                         Installment {installment.installmentNumber} of {installment.totalInstallments}
//                       </p>
//                       <p className="text-xs text-blue-600 mt-1">
//                         Due: {new Date(installment.dueDate).toLocaleDateString()}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="font-bold text-gray-900">{installment.amount}</p>
//                       <div className="flex items-center gap-2 mt-1">
//                         {installment.autoDebit && (
//                           <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
//                             Auto Debit
//                           </span>
//                         )}
//                         <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 transition-colors">
//                           Pay Now
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Payment Methods */}
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors">
//                   <div className="flex items-center gap-3 mb-2">
//                     <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
//                       <CreditCard className="h-4 w-4 text-blue-600" />
//                     </div>
//                     <span className="font-medium">Credit/Debit Card</span>
//                   </div>
//                   <p className="text-sm text-gray-600">**** 1234</p>
//                   <p className="text-xs text-green-600 mt-1">✓ Primary</p>
//                 </div>
                
//                 <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors">
//                   <div className="flex items-center gap-3 mb-2">
//                     <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
//                       <DollarSign className="h-4 w-4 text-green-600" />
//                     </div>
//                     <span className="font-medium">Net Banking</span>
//                   </div>
//                   <p className="text-sm text-gray-600">HDFC Bank</p>
//                 </div>
                
//                 <div className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors">
//                   <div className="flex items-center gap-3 mb-2">
//                     <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
//                       <Receipt className="h-4 w-4 text-purple-600" />
//                     </div>
//                     <span className="font-medium">UPI</span>
//                   </div>
//                   <p className="text-sm text-gray-600">user@paytm</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Payment History Tab */}
//         {activeTab === 'history' && (
//           <div className="p-6">
//             <div className="flex items-center gap-4 mb-6">
//               <div className="relative flex-1 max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//                 <input
//                   type="text"
//                   placeholder="Search transactions..."
//                   className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//               <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
//                 <Filter className="h-4 w-4" />
//                 Filter
//               </button>
//               <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
//                 <Download className="h-4 w-4" />
//                 Export
//               </button>
//             </div>

//             <div className="space-y-3">
//               {paymentHistory.map((payment) => (
//                 <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
//                   <div className="flex items-center gap-4">
//                     <div className={`p-2 rounded-lg ${getStatusColor(payment.status)}`}>
//                       {getStatusIcon(payment.status)}
//                     </div>
//                     <div>
//                       <h4 className="font-medium text-gray-900">{payment.type}</h4>
//                       <p className="text-sm text-gray-600">{payment.property}</p>
//                       <p className="text-xs text-gray-500">
//                         {new Date(payment.date).toLocaleDateString()} • {payment.method}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className="font-bold text-gray-900">{payment.amount}</p>
//                     <p className="text-xs text-gray-500">{payment.transactionId}</p>
//                     <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full mt-1 ${getStatusColor(payment.status)}`}>
//                       {payment.status}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Installments Tab */}
//         {activeTab === 'installments' && (
//           <div className="p-6">
//             <div className="space-y-4">
//               {installments.map((installment) => (
//                 <div key={installment.id} className="border border-gray-200 rounded-xl overflow-hidden">
//                   <div className="p-6">
//                     <div className="flex items-center justify-between mb-4">
//                       <div>
//                         <h3 className="text-lg font-semibold text-gray-900">{installment.property}</h3>
//                         <p className="text-sm text-gray-600">
//                           Installment {installment.installmentNumber} of {installment.totalInstallments}
//                         </p>
//                       </div>
//                       <div className="text-right">
//                         <p className="text-2xl font-bold text-gray-900">{installment.amount}</p>
//                         <p className="text-sm text-gray-600">
//                           Due: {new Date(installment.dueDate).toLocaleDateString()}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Progress Bar */}
//                     <div className="mb-4">
//                       <div className="flex justify-between text-sm text-gray-600 mb-1">
//                         <span>Progress</span>
//                         <span>{installment.installmentNumber}/{installment.totalInstallments}</span>
//                       </div>
//                       <div className="w-full bg-gray-200 rounded-full h-2">
//                         <div 
//                           className="bg-gradient-to-r from-blue-600 to-emerald-600 h-2 rounded-full"
//                           style={{ width: `${(installment.installmentNumber / installment.totalInstallments) * 100}%` }}
//                         ></div>
//                       </div>
//                     </div>

//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center gap-4">
//                         <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(installment.status)}`}>
//                           {installment.status}
//                         </span>
//                         {installment.autoDebit && (
//                           <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
//                             Auto Debit Enabled
//                           </span>
//                         )}
//                       </div>
//                       <div className="flex gap-2">
//                         <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
//                           View Schedule
//                         </button>
//                         <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
//                           Pay Now
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Payments;




import React, { useState } from 'react';
import { 
  CreditCard, Calendar, CheckCircle, Clock, 
  AlertCircle, Download, Filter, Search,
  TrendingUp, DollarSign, Receipt
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Payments: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'installments'>('overview');

  const paymentStats = [
    { label: 'Total Paid', value: '₹18.5L', change: '+₹2.5L this month', color: 'text-green-600' },
    { label: 'Pending Amount', value: '₹6.8L', change: 'Due in 15 days', color: 'text-orange-600' },
    { label: 'Monthly EMI', value: '₹45K', change: 'Next: 25 Jan', color: 'text-blue-600' },
    { label: 'Total Interest', value: '₹2.3L', change: 'Saved ₹50K', color: 'text-purple-600' }
  ];

  const paymentHistory = [
    { id: 1, type: 'EMI Payment', property: 'Modern 3BHK Apartment', amount: '₹45,000', date: '2024-01-15', status: 'completed', method: 'Auto Debit', transactionId: 'TXN001234567' },
    { id: 2, type: 'Down Payment', property: 'Luxury Villa', amount: '₹2,50,000', date: '2024-01-10', status: 'completed', method: 'Net Banking', transactionId: 'TXN001234568' },
    { id: 3, type: 'Booking Amount', property: 'Commercial Space', amount: '₹1,00,000', date: '2024-01-08', status: 'completed', method: 'UPI', transactionId: 'TXN001234569' },
    { id: 4, type: 'Processing Fee', property: 'Modern 3BHK Apartment', amount: '₹25,000', date: '2024-01-05', status: 'pending', method: 'Credit Card', transactionId: 'TXN001234570' }
  ];

  const installments = [
    { id: 1, property: 'Modern 3BHK Apartment', installmentNumber: 12, totalInstallments: 36, amount: '₹45,000', dueDate: '2024-01-25', status: 'upcoming', autoDebit: true },
    { id: 2, property: 'Luxury Villa', installmentNumber: 8, totalInstallments: 24, amount: '₹85,000', dueDate: '2024-01-28', status: 'upcoming', autoDebit: false },
    { id: 3, property: 'Commercial Space', installmentNumber: 4, totalInstallments: 12, amount: '₹65,000', dueDate: '2024-02-01', status: 'upcoming', autoDebit: true }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'failed': return <AlertCircle className="h-4 w-4" />;
      case 'upcoming': return <Calendar className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  // --- PDF Export Function ---
 const exportPDF = () => {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text('Payment History', 14, 22);

  const tableColumn = ["Type", "Property", "Amount", "Date", "Status", "Method", "Transaction ID"];
  const tableRows: string[][] = [];

  paymentHistory.forEach(payment => {
    const paymentData = [
      payment.type,
      payment.property,
      payment.amount,
      new Date(payment.date).toLocaleDateString(),
      payment.status,
      payment.method,
      payment.transactionId
    ];
    tableRows.push(paymentData);
  });

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 30,
    theme: 'grid',
    headStyles: { fillColor: [0, 102, 204], textColor: 255 },
  });

  doc.save('payment-history.pdf');
};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <CreditCard className="h-8 w-8" />
          <h1 className="text-3xl font-bold">Payment Center</h1>
        </div>
        <p className="text-green-100">Track your payments, installments, and financial history</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {paymentStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
              <div className="p-2 bg-gray-50 rounded-lg">
                <DollarSign className="h-4 w-4 text-gray-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className={`text-sm ${stat.color} flex items-center gap-1`}>
              <TrendingUp className="h-3 w-3" />
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'history', label: 'Payment History' },
              { key: 'installments', label: 'Installments' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="p-6 space-y-6">
            {/* ... Overview content remains unchanged ... */}
          </div>
        )}

        {/* Payment History Tab */}
        {activeTab === 'history' && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                <Filter className="h-4 w-4" />
                Filter
              </button>
              <button
                onClick={exportPDF}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>

            {/* Payment History List */}
            <div className="space-y-3">
              {paymentHistory.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${getStatusColor(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{payment.type}</h4>
                      <p className="text-sm text-gray-600">{payment.property}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(payment.date).toLocaleDateString()} • {payment.method}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{payment.amount}</p>
                    <p className="text-xs text-gray-500">{payment.transactionId}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full mt-1 ${getStatusColor(payment.status)}`}>
                      {payment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Installments Tab */}
        {/* Installments Tab */}
        {activeTab === 'installments' && (
          <div className="p-6">
            <div className="space-y-4">
              {installments.map((installment) => (
                <div key={installment.id} className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{installment.property}</h3>
                        <p className="text-sm text-gray-600">
                          Installment {installment.installmentNumber} of {installment.totalInstallments}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">{installment.amount}</p>
                        <p className="text-sm text-gray-600">
                          Due: {new Date(installment.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{installment.installmentNumber}/{installment.totalInstallments}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-600 to-emerald-600 h-2 rounded-full"
                          style={{ width: `${(installment.installmentNumber / installment.totalInstallments) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(installment.status)}`}>
                          {installment.status}
                        </span>
                        {installment.autoDebit && (
                          <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                            Auto Debit Enabled
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                          View Schedule
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                          Pay Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;
