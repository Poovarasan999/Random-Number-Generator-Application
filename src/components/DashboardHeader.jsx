import { GridLogoIcon } from './icons.jsx'

const DashboardHeader = ({ workspaceOpen, onWorkspaceOpen }) => (
  <header className="dashboard__header">
    <div className="dashboard__header-row">
      <div className="dashboard__brand">
        <span className="dashboard__logo" aria-hidden="true">
          <GridLogoIcon />
        </span>
        <div className="dashboard__header-inner">
          <h1 className="dashboard__title">Random Number Dashboard</h1>
        </div>
      </div>
      <button
        type="button"
        className="dashboard__workspace-btn"
        onClick={onWorkspaceOpen}
        aria-expanded={workspaceOpen}
        aria-controls="workspace-modal"
      >
        Workspace
      </button>
    </div>
  </header>
)

export default DashboardHeader
