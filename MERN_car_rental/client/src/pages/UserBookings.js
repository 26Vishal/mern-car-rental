import React, { useEffect } from 'react';
import DefaultLayout from '../components/DefaultLayout';
import { useDispatch, useSelector } from 'react-redux';
import { getAllBookings } from '../redux/actions/bookingActions';
import { Card, Tag, Empty, Divider } from 'antd';
import { CalendarOutlined, DollarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import moment from 'moment';

function UserBookings() {
    const dispatch = useDispatch();
    const { bookings } = useSelector(state => state.bookingsReducer);

    useEffect(() => {
        dispatch(getAllBookings());
    }, [dispatch]);

    return (
        <DefaultLayout>
            <div className="fade-in">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem'
                }}>
                    <div>
                        <h1 style={{ marginBottom: '0.5rem' }}>My Bookings</h1>
                        <p style={{ color: 'var(--gray)', margin: 0 }}>
                            View and manage your car rental bookings
                        </p>
                    </div>
                    {bookings.length > 0 && (
                        <Tag color="blue" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                            {bookings.length} {bookings.length === 1 ? 'Booking' : 'Bookings'}
                        </Tag>
                    )}
                </div>

                {bookings.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {bookings.map((booking, index) => (
                            <Card
                                key={booking._id}
                                className="slide-in-left"
                                style={{
                                    animationDelay: `${index * 0.1}s`,
                                    borderRadius: 'var(--border-radius-lg)',
                                    boxShadow: 'var(--shadow-md)',
                                    overflow: 'hidden'
                                }}
                                bordered={false}
                            >
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'auto 1fr auto',
                                    gap: '2rem',
                                    alignItems: 'center'
                                }}>
                                    {/* Car Image */}
                                    <div style={{
                                        width: '200px',
                                        height: '150px',
                                        borderRadius: 'var(--border-radius)',
                                        overflow: 'hidden',
                                        boxShadow: 'var(--shadow)'
                                    }}>
                                        <img
                                            src={booking.car.image}
                                            alt={booking.car.name}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>

                                    {/* Booking Details */}
                                    <div style={{ flex: 1 }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'start',
                                            marginBottom: '1rem'
                                        }}>
                                            <div>
                                                <h3 style={{
                                                    fontSize: '1.5rem',
                                                    marginBottom: '0.5rem',
                                                    color: 'var(--dark)'
                                                }}>
                                                    {booking.car.name}
                                                </h3>
                                                <p style={{
                                                    color: 'var(--gray)',
                                                    fontSize: '0.9rem',
                                                    margin: 0
                                                }}>
                                                    Transaction ID: {booking.transactionId}
                                                </p>
                                            </div>
                                            <Tag
                                                color="success"
                                                style={{
                                                    fontSize: '0.9rem',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: 'var(--border-radius)'
                                                }}
                                            >
                                                Confirmed
                                            </Tag>
                                        </div>

                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                            gap: '1rem'
                                        }}>
                                            <div className="car-card-detail" style={{ fontSize: '0.95rem' }}>
                                                <CalendarOutlined style={{ color: 'var(--primary-color)' }} />
                                                <div>
                                                    <div style={{ fontWeight: '500', color: 'var(--dark)' }}>
                                                        {booking.bookedTimeSlots.from}
                                                    </div>
                                                    <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                                                        Check-in
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="car-card-detail" style={{ fontSize: '0.95rem' }}>
                                                <CalendarOutlined style={{ color: 'var(--danger-color)' }} />
                                                <div>
                                                    <div style={{ fontWeight: '500', color: 'var(--dark)' }}>
                                                        {booking.bookedTimeSlots.to}
                                                    </div>
                                                    <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                                                        Check-out
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="car-card-detail" style={{ fontSize: '0.95rem' }}>
                                                <ClockCircleOutlined style={{ color: 'var(--secondary-color)' }} />
                                                <div>
                                                    <div style={{ fontWeight: '500', color: 'var(--dark)' }}>
                                                        {booking.totalHours} Days
                                                    </div>
                                                    <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                                                        Duration
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="car-card-detail" style={{ fontSize: '0.95rem' }}>
                                                <DollarOutlined style={{ color: 'var(--warning-color)' }} />
                                                <div>
                                                    <div style={{ fontWeight: '500', color: 'var(--dark)' }}>
                                                        ${booking.car.rentPerHour}/day
                                                    </div>
                                                    <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                                                        Rate
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider style={{ margin: '1rem 0' }} />

                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--gray)' }}>
                                                Booked on {moment(booking.createdAt).format('MMM DD, YYYY')}
                                            </div>
                                            <div style={{
                                                fontSize: '1.5rem',
                                                fontWeight: '700',
                                                color: 'var(--primary-color)'
                                            }}>
                                                ${booking.totalAmount}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card
                        style={{
                            borderRadius: 'var(--border-radius-lg)',
                            boxShadow: 'var(--shadow-md)',
                            padding: '3rem'
                        }}
                    >
                        <Empty
                            description={
                                <div>
                                    <h3>No Bookings Yet</h3>
                                    <p style={{ color: 'var(--gray)' }}>
                                        You haven't made any bookings yet. Browse our cars and make your first booking!
                                    </p>
                                </div>
                            }
                        />
                    </Card>
                )}
            </div>
        </DefaultLayout>
    );
}

export default UserBookings;
