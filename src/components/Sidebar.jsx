export default function Sidebar({ current, onNavigate }) {
    const items = [
        { id: "dashboard", label: "Dashboard" },
        { id: "clients", label: "Clients" },
    ]

    return (
        <aside className="w-60 border-r bg-white p-3">
            <div className="text-xs font-semibold text-gray-500 mb-3">Menu</div>
            <nav className="space-y-1">
                {items.map((item) => {
                    const isActive = current === item.id
                    return (
                        <button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            className={[
                                "w-full text-left px-3 py-2 rounded-lg text-sm",
                                isActive ? "bg-gray-900 text-white" : "hover:bg-gray-100"
                            ].join(" ")}
                        >
                            {item.label}
                        </button>
                    )
                })}
            </nav>
        </aside>
    )
}