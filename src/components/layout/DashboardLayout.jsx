import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Settings } from 'lucide-react';

const DashboardLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/dashboard/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
        { icon: Users, label: 'Leads', path: '/dashboard/leads' },
        // { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
    ];

    return (
        <div className="min-h-screen bg-bg text-text-primary flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-surface border-r border-white/5 flex flex-col fixed h-full z-20">
                <div className="p-6 border-b border-white/5">
                    <h1 className="text-2xl font-display font-bold text-primary-500 tracking-wider">FINESSE</h1>
                    <p className="text-xs text-text-muted uppercase tracking-[0.2em] mt-1">Admin Panel</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-sm transition-all duration-300 group ${isActive
                                        ? 'bg-primary-500/10 text-primary-400 border-l-2 border-primary-500'
                                        : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
                                    }`}
                            >
                                <Icon size={20} className={isActive ? 'text-primary-500' : 'text-text-muted group-hover:text-text-primary'} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-left text-text-secondary hover:bg-red-500/10 hover:text-red-400 rounded-sm transition-all"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 bg-bg-light min-h-screen relative">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.02] pointer-events-none fixed" />

                {/* Top Header */}
                <header className="h-16 bg-surface/50 backdrop-blur-md border-b border-white/5 sticky top-0 z-10 px-8 flex items-center justify-between">
                    <h2 className="text-lg font-medium text-text-primary">
                        {navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-bg-dark font-bold text-sm">
                            A
                        </div>
                        <span className="text-sm text-text-secondary">Admin</span>
                    </div>
                </header>

                <div className="p-8 relative z-0">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
