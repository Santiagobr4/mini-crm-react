function StatCard({ label, value}) {
    return (
        <div className="rounded-2xl border bg-white p-4">
            <div className="text-sm text-gray-500">{label}</div>
            <div className="mt-1 text-2xl font-semibold">{value}</div>
        </div>
    )
}

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <p className="text-gray-600">General View</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard label="Clients" value="0" />
                <StatCard label="Pending Tasks" value="0" />
                <StatCard label="Tasks Completed" value="0" />
            </div>

            <div className="rounded-2xl border bg-white p-4">
                <div className="font-semibold">Activity</div>
                <p className="text-gray-600 text-sm mt-1">
                    No recent activity
                </p>
            </div>
        </div>
    )
}