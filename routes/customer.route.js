const express = require('express');
const router = express.Router();
const {
  validateCustomer,
  showCustomers,
  createCustomer,
  editCustomer,
  updateCustomer,
  deleteCustomer,
} = require('../controllers/customer.controller');

router.get('/', showCustomers);

router.get('/create', (req, res) => {
  res.render('pages/customers', {
    title: 'Create Customer',
    formAction: '/dashboard/customers/create',
    type: 'form',
    customer: req.flash('data')[0],
    errors: req.flash('errors'),
  });
});

router.post('/create', validateCustomer, createCustomer);

router.get('/:id/edit', editCustomer);
router.post('/:id/edit', validateCustomer, updateCustomer);

router.post('/:id/delete', deleteCustomer);

module.exports = router;