const Customer = require('../libs/models/customer.model');
const { body, validationResult } = require('express-validator');
const Invoice = require('../libs/models/invoice.model');

const validateCustomer = [
  body('name', 'Name must not be empty').notEmpty(),
  body('email', 'Email must not be empty').notEmpty(),
  body('email', 'Please enter a valid email address').isEmail(),
  body('phone', 'Phone must not be empty').notEmpty(),
  body('address', 'Address must not be empty').notEmpty(),
];

const showCustomers = async (req, res) => {
  const query = { owner: req.session.userId };
  const { search } = req.query;

  if (search) {
    query['$or'] = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
      { address: { $regex: search, $options: 'i' } },
    ];
  }

  const customers = await Customer.find(query);

  return res.render('pages/customers', {
    title: 'Customers',
    type: 'data',
    customers,
    info: req.flash('info')[0],
  });
};

const createCustomer = async (req, res) => {
  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    req.flash('errors', validationErrors.array());
    req.flash('data', req.body);
    return res.redirect('/dashboard/customers/create');
  }

  const newCustomer = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
    owner: req.session.userId,
  };

  await Customer.create(newCustomer);

  req.flash('info', {
    message: 'Customer Created',
    type: 'success',
  });

  return res.redirect('/dashboard/customers');
};

const editCustomer = async (req, res) => {
  const customerId = req.params.id;
  const customer = await Customer.findOne({
    _id: customerId,
    owner: req.session.userId,
  });

  if (!customer) {
    req.flash('info', {
      message: 'Customer not found',
      type: 'error',
    });
    return res.redirect('/dashboard/customers');
  }

  return res.render('pages/customers', {
    title: 'Edit Customer',
    type: 'form',
    formAction: `/dashboard/customers/${customerId}/edit`,
    customer: req.flash('data')[0] || customer,
    errors: req.flash('errors'),
  });
};

const updateCustomer = async (req, res) => {
  const customerId = req.params.id;
  const validationErrors = validationResult(req);

  if (!validationErrors.isEmpty()) {
    req.flash('errors', validationErrors.array());
    req.flash('data', req.body);
    return res.redirect(`/dashboard/customers/${customerId}/edit`);
  }

  const customerData = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
  };

  await Customer.findOneAndUpdate(
    { _id: customerId, owner: req.session.userId },
    customerData
  );

  req.flash('info', {
    message: 'Customer Updated',
    type: 'success',
  });

  return res.redirect('/dashboard/customers');
};

const deleteCustomer = async (req, res) => {
  const customerId = req.params.id;

  await Invoice.deleteMany({ customer: customerId });
  await Customer.findOneAndDelete({
    _id: customerId,
    owner: req.session.userId,
  });

  req.flash('info', {
    message: 'Customer Deleted',
    type: 'success',
  });

  return res.redirect('/dashboard/customers');
};

module.exports = {
  validateCustomer,
  showCustomers,
  createCustomer,
  editCustomer,
  updateCustomer,
  deleteCustomer,
};