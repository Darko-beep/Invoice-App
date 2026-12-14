const Customer = require('../libs/models/customer.model');
const Invoice = require('../libs/models/invoice.model');
const { USDollar } = require('../libs/formatter');

const showDashboard = async (req, res) => {
  const query = { owner: req.session.userId };

  const invoiceCount = await Invoice.countDocuments(query);
  const customerCount = await Customer.countDocuments(query);

  const allInvoices = await Invoice.find(query).populate({
    path: 'customer',
    model: Customer,
    select: '_id name',
  });

  const totalPaid = allInvoices.reduce(
    (sum, invoice) => (invoice.status === 'paid' ? sum + invoice.amount : sum),
    0
  );

  const totalPending = allInvoices.reduce(
    (sum, invoice) => (invoice.status === 'pending' ? sum + invoice.amount : sum),
    0
  );

  const revenueData = [];
  const now = new Date();

  for (let i = 0; i < 6; i++) {
    const targetMonth = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const firstDay = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), 1);
    const lastDay = new Date(
      targetMonth.getFullYear(),
      targetMonth.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );
    const month = targetMonth.toLocaleString('default', { month: 'short' });

    const revenueForMonth = allInvoices
      .filter((invoice) => {
        const invoiceDate = new Date(invoice.date);
        return invoiceDate >= firstDay && invoiceDate <= lastDay;
      })
      .reduce((total, invoice) => total + invoice.amount, 0);

    revenueData.unshift({ month, revenue: revenueForMonth });
  }

  const latestInvoices = [...allInvoices]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return res.render('pages/dashboard', {
    title: 'Dashboard',
    invoiceCount,
    customerCount,
    totalPaid,
    totalPending,
    revenueData: JSON.stringify(revenueData),
    latestInvoices,
    USDollar,
    info: req.flash('info')[0],
  });
};

module.exports = {
  showDashboard,
};