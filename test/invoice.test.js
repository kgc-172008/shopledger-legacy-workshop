var assert = require('node:assert/strict');
var test = require('node:test');

var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

var order1001 = {
  id: 1001,
  coupon: '',
  items: [
    { id: 8, name: 'Assam CTC Masala Chai 250g', hsn: '0902', price: 140, qty: 2 },
    { id: 2, name: 'Unpolished Toor Dal 1kg', hsn: '0713', price: 165, qty: 2 }
  ]
};

test('invoice applies HSN GST rates consistently with checkout for order 1001', function () {
  var checkout = pricing.computeTotals(order1001.items, order1001.coupon);
  var figures = invoice.computeInvoiceFigures(order1001);

  assert.equal(checkout.total, 676.90);
  assert.equal(figures.rows[0].gstPercent, 18);
  assert.equal(figures.rows[1].gstPercent, 5);
  assert.equal(figures.tax, checkout.tax);
  assert.equal(figures.total, checkout.total);
});
