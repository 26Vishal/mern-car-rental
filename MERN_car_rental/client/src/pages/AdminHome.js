import React, { useEffect } from 'react';
import DefaultLayout from '../components/DefaultLayout';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCars, deleteCar } from '../redux/actions/carsActions';
import { Button, Popconfirm, message, Tag } from 'antd';
import Spinner from '../components/Spinner';
import { DeleteOutlined, EditOutlined, PlusOutlined, QuestionCircleOutlined, CarOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

function AdminHome() {
    const { cars } = useSelector(state => state.carsReducer);
    const { loading } = useSelector(state => state.alertsReducer);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getAllCars());
    }, [dispatch]);

    const handleDelete = (carid) => {
        dispatch(deleteCar({ carid }));
        message.success('Car deleted successfully');
    };

    return (
        <DefaultLayout>
            {loading && <Spinner />}

            <div className="fade-in">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem'
                }}>
                    <div>
                        <h1 style={{ marginBottom: '0.5rem' }}>Admin Dashboard</h1>
                        <p style={{ color: 'var(--gray)', margin: 0 }}>
                            Manage your car rental fleet
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {cars.length > 0 && (
                            <Tag color="blue" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                                {cars.length} {cars.length === 1 ? 'Car' : 'Cars'}
                            </Tag>
                        )}
                        <Link to="/addcar">
                            <Button
                                type="primary"
                                size="large"
                                icon={<PlusOutlined />}
                            >
                                Add New Car
                            </Button>
                        </Link>
                    </div>
                </div>

                {cars.length > 0 ? (
                    <div className="cars-grid">
                        {cars.map((car, index) => (
                            <div
                                key={car._id}
                                className="car-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="car-card-image-wrapper">
                                    <img
                                        src={car.image}
                                        alt={car.name}
                                        className="car-card-image"
                                    />
                                    <div className="car-card-badge">
                                        ${car.rentPerHour}/day
                                    </div>
                                </div>

                                <div className="car-card-content">
                                    <h3 className="car-card-title">{car.name}</h3>

                                    <div className="car-card-details">
                                        <div className="car-card-detail">
                                            <CarOutlined />
                                            <span>{car.fuelType || 'Gasoline'}</span>
                                        </div>
                                        <div className="car-card-detail">
                                            <span>🚗</span>
                                            <span>{car.capacity || '5'} Seats</span>
                                        </div>
                                    </div>

                                    <div className="car-card-footer">
                                        <div>
                                            <div className="car-card-price">
                                                ${car.rentPerHour}
                                                <span className="car-card-price-label">/day</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'flex',
                                        gap: '0.5rem',
                                        marginTop: '1rem',
                                        paddingTop: '1rem',
                                        borderTop: '1px solid var(--light)'
                                    }}>
                                        <Link to={`/editcar/${car._id}`} style={{ flex: 1 }}>
                                            <Button
                                                type="primary"
                                                icon={<EditOutlined />}
                                                block
                                                size="large"
                                            >
                                                Edit
                                            </Button>
                                        </Link>
                                        <Popconfirm
                                            title="Delete Car"
                                            description="Are you sure you want to delete this car? This action cannot be undone."
                                            onConfirm={() => handleDelete(car._id)}
                                            okText="Yes, Delete"
                                            cancelText="Cancel"
                                            okButtonProps={{ danger: true }}
                                            icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                                        >
                                            <Button
                                                danger
                                                icon={<DeleteOutlined />}
                                                size="large"
                                                style={{ flex: 1 }}
                                                block
                                            >
                                                Delete
                                            </Button>
                                        </Popconfirm>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <CarOutlined />
                        </div>
                        <h3 className="empty-state-title">No Cars Yet</h3>
                        <p className="empty-state-description">
                            Get started by adding your first car to the fleet
                        </p>
                        <Link to="/addcar">
                            <Button
                                type="primary"
                                size="large"
                                icon={<PlusOutlined />}
                                style={{ marginTop: '1rem' }}
                            >
                                Add Your First Car
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </DefaultLayout>
    );
}

export default AdminHome;
