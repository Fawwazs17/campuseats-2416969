const STEPS = ['Received', 'Preparing', 'Ready', 'Collected']

// A little tracker: every step up to the current status is coloured in.
function OrderStatus({ status }) {
  const index = STEPS.indexOf(status)
  return (
    <ol className="status-steps" aria-label={`Status: ${status}`}>
      {STEPS.map((step, i) => (
        <li key={step} className={i <= index ? 'done' : ''}>
          {step}
        </li>
      ))}
    </ol>
  )
}

export default OrderStatus
