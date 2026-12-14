const Customer = require('../libs/models/customer.model');
const Invoice = require('../libs/models/invoice.model');
const { body, validationResult } = require('express-validator');
const { USDollar } = require('../libs/formatter');

const validateInvoice = [
  body('customer', 'Select the Customer').notEmpty(),
  body('amount', 'Amount must not be empty').notEmpty(),
  body('date', 'Due Date must not be empty').notEmpty(),
  body('status', 'Select the Status').notEmpty(),
];

const populateInvoices = (query, search) => {
  const populateOptions = {
    path: 'customer',
    model: Customer,
    select: '_id name',
  };

  if (search) {
    populateOptions['match'] = { name: { $regex: search, $options: 'i' } };
  }

  return query
    .populate(populateOptions)
    .then((invoices) =>
      invoices.filter((invoice) => invoice.customer != null)
  );
};

const getCustomers = async (req, res, next) => {
  const customersQuery = { owner: req.session.userId };
  const customers = await Customer.find(customersQuery);
  req.customers = customers;
  return next();
};

const showInvoices = async (req, res) => {
  const query = { owner: req.session.userId };
  const { search } = req.query;
  const invoices = await populateInvoices(Invoice.find(query));

  return res.render('pages/invoices', {
    title: 'Invoices',
    type: 'data',
    invoices,
    USDollar,
    info: req.flash('info')[0],
  });
};

const createInvoice = async (req, res) => {
  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    req.flash('errors', validationErrors.array());
    req.flash('data', req.body);
    return res.redirect('/dashboard/invoices/create');
  }

  const newInvoice = {
    customer: req.body.customer,
    amount: req.body.amount,
    date: req.body.date,
    status: req.body.status,
    owner: req.session.userId,
  };

  await Invoice.create(newInvoice);

  req.flash('info', {
    message: 'New Invoice Created',
    type: 'success',
  });

  return res.redirect('/dashboard/invoices');
};

const editInvoice = async (req, res) => {
  const invoiceId = req.params.id;
  const invoice = await populateInvoices(
    Invoice.findOne({ _id: invoiceId, owner: req.session.userId })
  );
  const { customers } = req;

  if (!invoice) {
    req.flash('info', {
      message: 'Invoice not found',
      type: 'error',
    });
    return res.redirect('/dashboard/invoices');
  }

  return res.render('pages/invoices', {
    title: 'Edit Invoice',
    type: 'form',
    formAction: `/dashboard/invoices/${invoiceId}/edit`,
    customers,
    invoice: req.flash('data')[0] || invoice,
    errors: req.flash('errors'),
  });
};

const updateInvoice = async (req, res) => {
  const invoiceId = req.params.id;
  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    req.flash('errors', validationErrors.array());
    req.flash('data', req.body);
    return res.redirect(`/dashboard/invoices/${invoiceId}/edit`);
  }

  const data = {
    customer: req.body.customer,
    amount: req.body.amount,
    date: req.body.date,
    status: req.body.status,
  };

  await Invoice.findOneAndUpdate(
    { _id: invoiceId, owner: req.session.userId },
    data
  );

  req.flash('info', {
    message: 'Invoice Updated',
    type: 'success',
  });

  return res.redirect('/dashboard/invoices');
};

const deleteInvoice = async (req, res) => {
  const invoiceId = req.params.id;

  await Invoice.findOneAndDelete({
    _id: invoiceId,
    owner: req.session.userId,
  });

  req.flash('info', {
    message: 'Invoice Deleted',
    type: 'success',
  });

  return res.redirect('/dashboard/invoices');
};

module.exports = {
  validateInvoice,
  getCustomers,
  showInvoices,
  createInvoice,
  editInvoice,
  updateInvoice,
  deleteInvoice,
};