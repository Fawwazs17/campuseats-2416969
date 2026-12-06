// Week 8: the checkout checks moved out of CheckoutForm.
// A pure function: same input, same output, no React. Easy to test.
export function validateCheckout(values) {
  const errors = {}
  if (values.name.trim().length < 3) {
    errors.name = 'Name must be at least 3 characters.'
  }
  if (!values.mahallah) {
    errors.mahallah = 'Choose your mahallah.'
  }
  if (!values.pickupTime) {
    errors.pickupTime = 'Choose a pickup time.'
  } else if (values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    // "HH:MM" strings compare correctly as text
    errors.pickupTime = 'Pickup time must be between 07:00 and 22:00.'
  }
  return errors
}
