import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'

export default function Layout({ current, onNavigate, children}) {
    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <div className='flex'>
                <Sidebar current={current} onNavigate={onNavigate} />
                <main className='flex-1 p-6'>{children}</main>
            </div>
        </div>
    )
}