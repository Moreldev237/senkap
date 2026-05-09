function SidebarItem({ active, onClick, icon, title }) {
  return (
    <button
      type="button"
      className={`bb-sidebar-item ${active ? "bb-sidebar-item--active" : ""}`}
      onClick={onClick}
    >
      <span className="bb-sidebar-item__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="bb-sidebar-item__title">{title}</span>
    </button>
  )
}

export default SidebarItem

