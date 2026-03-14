import { groceries } from './data/groceries.js'
//import { orderGroceries } from './bot/zeptobot.js'
import { orderGroceries } from './bot/newbot_bedrock.js'

import { createOrder } from '../src/payment/create_order.js'

async function main() {
  console.log('Starting grocery agent')

  const { cartPayload, context } = await orderGroceries(groceries)
  console.log('car payload', cartPayload)
  const orderData = {
    customer: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      mobileNumber: '9876543210',
      countryCode: '+91',
    },
    summary: {
      subtotal: cartPayload.billing.grandTotal,
      tax: 0,
      discount: 0,
      shippingCost: 0,
      totalAmount: cartPayload.billing.grandTotal,
    },
    payment: {
      allowedMethods: ['CARD', 'UPI', 'NETBANKING', 'WALLET'],
      description: 'Payment for online purchase',
    },
    shippingAddress: {
      address1: '123 Main Street',
      address2: 'Apt 101',
      city: 'Bangalore',
      state: 'Karnataka',
      postalCode: '560001',
      country: 'India',
    },
    billingAddress: {
      address1: '123 Main Street',
      address2: 'Apt 101',
      city: 'Bangalore',
      state: 'Karnataka',
      postalCode: '560001',
      country: 'India',
    },
  }

  const payment = await createOrder(orderData)

  const page = await context.newPage()
  console.log('Agent finished', payment.payment.paymentLink.payment_link)
  // ── Navigate to Zepto ──
  await page.goto(payment.payment.paymentLink.payment_link)
}

main()
