import React from 'react';
import { Dropdown, Avatar, Button } from 'antd';
import { UserOutlined, CarOutlined, LogoutOutlined, DashboardOutlined, CalendarOutlined, LoginOutlined } from '@ant-design/icons';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function DefaultLayout(props) {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const menuItems = user ? [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: (
                <div style={{ padding: '8px 0' }}>
                    <div style={{ fontWeight: 600 }}>Profile</div>
                    <div style={{ fontSize: '0.85rem', color: '#9ca3af' }}>{user.username}</div>
                </div>
            ),
        },
        {
            type: 'divider',
        },
        {
            key: 'bookings',
            icon: <CalendarOutlined />,
            label: <Link to="/userbookings">My Bookings</Link>,
        },
        ...(user.role === 'admin' ? [{
            key: 'admin',
            icon: <DashboardOutlined />,
            label: <Link to="/admin">Admin Dashboard</Link>,
        }] : []),
        {
            type: 'divider',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            danger: true,
            onClick: handleLogout,
        },
    ] : [];

    return (
        <div>
            <header className="main-header">
                <div className="header-content">
                    <div className="logo-section">
                        <CarOutlined className="logo-icon" style={{ color: 'var(--primary-color)' }} />
                        <Link to="/">
                            <span className="logo-text">CarRental</span>
                        </Link>
                    </div>

                    <nav className="nav-section">
                        <div className="nav-links">
                            <Link 
                                to="/" 
                                className={`nav-link ${isActive('/') ? 'active' : ''}`}
                            >
                                Browse Cars
                            </Link>
                            {user && (
                                <>
                                    <Link 
                                        to="/userbookings" 
                                        className={`nav-link ${isActive('/userbookings') ? 'active' : ''}`}
                                    >
                                        My Bookings
                                    </Link>
                                    {user.role === 'admin' && (
                                        <Link 
                                            to="/admin" 
                                            className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
                                        >
                                            Admin
                                        </Link>
                                    )}
                                </>
                            )}
                        </div>

                        <div className="user-menu">
                            {user ? (
                                <Dropdown
                                    menu={{ items: menuItems }}
                                    placement="bottomRight"
                                    trigger={['click']}
                                >
                                    <div className="ant-dropdown-trigger">
                                        <Avatar 
                                            icon={<UserOutlined />} 
                                            style={{ 
                                                backgroundColor: 'var(--primary-color)',
                                                cursor: 'pointer'
                                            }} 
                                        />
                                        <span style={{ 
                                            marginLeft: '0.5rem',
                                            fontWeight: 500,
                                            color: 'var(--dark)'
                                        }}>
                                            {user.username}
                                        </span>
                                    </div>
                                </Dropdown>
                            ) : (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <Link to="/login">
                                        <Button size="large">Login</Button>
                                    </Link>
                                    <Link to="/register">
                                        <Button type="primary" size="large">Register</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </nav>
                </div>
            </header>

            <main className="main-content">
                <div className="page-container">
                    {props.children}
                </div>
            </main>
        </div>
    );

    function isActive(path) {
        return location.pathname === path;
    }
}

export default DefaultLayout;