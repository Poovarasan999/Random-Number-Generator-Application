const HowItWorks = () => (
  <aside className="howitworks">
    <h2 className="howitworks__title">How it works</h2>
    <p className="howitworks__intro">
      Click <strong>Generate Random Number</strong> to pick a value between 1 and
      100; before the first click, a placeholder message is shown.
    </p>
    <ul className="howitworks__list">
      <li>
        <code className="howitworks__code">useState</code> stores the generated
        number and the click count
      </li>
      <li>
        Conditional rendering: placeholder until a number exists, then the value
      </li>
      <li>
        Components and handlers use <code className="howitworks__code">=&gt;</code>{' '}
        arrow functions
      </li>
      <li>
        Button <code className="howitworks__code">onClick</code> runs{' '}
        <code className="howitworks__code">Math.random</code> +{' '}
        <code className="howitworks__code">Math.floor</code> for the range
      </li>
      <li>
        <strong>Reset</strong> clears the number and click count back to the
        start
      </li>
      <li>
        <strong>Workspace</strong> in the header opens a popup with tips and
        shortcuts.
      </li>
    </ul>
  </aside>
)

export default HowItWorks
