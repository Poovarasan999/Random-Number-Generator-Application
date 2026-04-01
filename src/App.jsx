import { useState, useEffect } from 'react'
import DashboardHeader from './components/DashboardHeader.jsx'
import RandomNumberGenerator from './components/RandomNumberGenerator.jsx'
import HowItWorks from './components/HowItWorks.jsx'

const App = () => {
  const [workspaceOpen, setWorkspaceOpen] = useState(false)

  useEffect(() => {
    if (!workspaceOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setWorkspaceOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [workspaceOpen])

  return (
    <div className="dashboard">
      <DashboardHeader
        workspaceOpen={workspaceOpen}
        onWorkspaceOpen={() => setWorkspaceOpen(true)}
      />

      <main className="dashboard__body">
        <div className="dashboard__stack">
          <RandomNumberGenerator />
          <HowItWorks />
        </div>
      </main>

      <footer className="dashboard__footer">
        <div className="dashboard__footer-inner">
          <span className="dashboard__footer-note">Random number demo</span>
        </div>
      </footer>

      {workspaceOpen && (
        <div
          className="workspace-overlay"
          onClick={() => setWorkspaceOpen(false)}
          role="presentation"
        >
          <div
            id="workspace-modal"
            className="workspace-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="workspace-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="workspace-modal__head">
              <h2 id="workspace-title" className="workspace-modal__title">
                Workspace
              </h2>
              <button
                type="button"
                className="workspace-modal__close"
                onClick={() => setWorkspaceOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="workspace-modal__body workspace-modal__body--simple">
              <p className="workspace-modal__text">
                Random number from <strong>1</strong> to <strong>100</strong>.{' '}
                <strong>Generate</strong> for a new value;{' '}
                <strong>Reset</strong> clears the session.
              </p>
              <ul className="workspace-modal__bullets">
                <li>
                  Each <strong>Generate</strong> picks a new number; results are
                  independent.
                </li>
                <li>
                  Close: <kbd className="workspace-modal__kbd">Esc</kbd> or click
                  outside
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
