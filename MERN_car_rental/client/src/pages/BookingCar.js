import { Divider, DatePicker, Checkbox, Button, Modal, Card, Row, Col, Tag, message } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import DefaultLayout from '../components/DefaultLayout';
import Spinner from '../components/Spinner';
import { getAllCars } from '../redux/actions/carsActions';
import { CarOutlined, UserOutlined, DollarOutlined, CalendarOutlined } from '@ant-design/icons';
import moment from 'moment';
import { bookCar } from '../redux/actions/bookingActions';

function BookingCar() {
    const { carid } = useParams();
    const { cars } = useSelector(state => state.carsReducer);
    const { loading } = useSelector(state => state.alertsReducer);
    const [car, setcar] = useState({});
    const dispatch = useDispatch();
    const { RangePicker } = DatePicker;
    const [from, setFrom] = useState();
    const [to, setTo] = useState();
    const [totalHours, setTotalHours] = useState(0);
    const [driver, setDriver] = useState(false);
    const [totalAmount, setTotalAmount] = useState(0);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (cars.length === 0) {
            dispatch(getAllCars());
        } else {
            setcar(cars.find(o => o._id === carid));
        }
    }, [cars, carid, dispatch]);

    useEffect(() => {
        let amount = totalHours * (car.rentPerHour || 0);
        if (driver) {
            amount += 30 * totalHours;
        }
        setTotalAmount(amount);
    }, [driver, totalHours, car.rentPerHour]);

    function selectedTimeSlots(values) {
        setFrom(moment(values[0]).format('YYYY-MM-DD'));
        setTo(moment(values[1]).format('YYYY-MM-DD'));
        setTotalHours(values[1].diff(values[0], 'days'));
    }

    function bookNow() {
        if (!from || !to) {
            message.error('Please select booking dates');
            return;
        }

        const reqObj = {
            user: JSON.parse(localStorage.getItem('user'))._id,
            car: car._id,
            totalHours,
            totalAmount,
            driverRequired: driver,
            bookedTimeSlots: {
                from,
                to
            }
        };
        dispatch(bookCar(reqObj));
    }

    return (
        <DefaultLayout>
            {loading && (<Spinner />)}
            <div className="fade-in">
                <Row gutter={[32, 32]} style={{ padding: '2rem 0' }}>
                    {/* Car Image */}
                    <Col xs={24} lg={12}>
                        <Card
                            bordered={false}
                            style={{
                                borderRadius: 'var(--border-radius-lg)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-lg)'
                            }}
                        >
                            <img
                                src={car.image}
                                alt={car.name}
                                style={{
                                    width: '100%',
                                    height: '450px',
                                    objectFit: 'cover',
                                    borderRadius: 'var(--border-radius)'
                                }}
                            />
                        </Card>
                    </Col>

                    {/* Booking Details */}
                    <Col xs={24} lg={12}>
                        <Card
                            bordered={false}
                            style={{
                                borderRadius: 'var(--border-radius-lg)',
                                boxShadow: 'var(--shadow-lg)',
                                height: '100%'
                            }}
                        >
                            <div>
                                <h1 style={{
                                    fontSize: '2rem',
                                    fontWeight: '700',
                                    marginBottom: '1rem',
                                    color: 'var(--dark)'
                                }}>
                                    {car.name}
                                </h1>

                                <div style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    marginBottom: '2rem',
                                    flexWrap: 'wrap'
                                }}>
                                    <Tag icon={<CarOutlined />} color="blue" style={{ fontSize: '0.95rem', padding: '0.5rem 1rem' }}>
                                        {car.fuelType || 'Gasoline'}
                                    </Tag>
                                    <Tag icon={<UserOutlined />} color="green" style={{ fontSize: '0.95rem', padding: '0.5rem 1rem' }}>
                                        {car.capacity || '5'} Seats
                                    </Tag>
                                    <Tag icon={<DollarOutlined />} color="gold" style={{ fontSize: '0.95rem', padding: '0.5rem 1rem' }}>
                                        ${car.rentPerHour}/day
                                    </Tag>
                                </div>

                                <Divider />

                                <div style={{ marginBottom: '2rem' }}>
                                    <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <CalendarOutlined /> Select Booking Dates
                                    </h3>
                                    <RangePicker
                                        size="large"
                                        format='MMM DD, YYYY'
                                        onChange={selectedTimeSlots}
                                        style={{ width: '100%' }}
                                        disabledDate={(current) => {
                                            return current && current < moment().startOf('day');
                                        }}
                                    />
                                </div>

                                <Button
                                    type="default"
                                    size="large"
                                    onClick={() => setShowModal(true)}
                                    style={{ marginBottom: '1.5rem' }}
                                >
                                    View Booked Slots
                                </Button>

                                <div style={{ marginBottom: '2rem' }}>
                                    <Checkbox
                                        onChange={(e) => setDriver(e.target.checked)}
                                        style={{ fontSize: '1rem' }}
                                    >
                                        <span style={{ fontWeight: '500' }}>
                                            Driver Required (+$30/day)
                                        </span>
                                    </Checkbox>
                                </div>

                                {from && to && (
                                    <Card
                                        style={{
                                            background: 'var(--lighter)',
                                            border: 'none',
                                            marginBottom: '2rem'
                                        }}
                                    >
                                        <h3 style={{ marginBottom: '1rem' }}>Booking Summary</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span style={{ color: 'var(--gray)' }}>Total Days:</span>
                                                <strong>{totalHours} days</strong>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <span style={{ color: 'var(--gray)' }}>Rent per Day:</span>
                                                <strong>${car.rentPerHour}</strong>
                                            </div>
                                            {driver && (
                                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                    <span style={{ color: 'var(--gray)' }}>Driver Charges:</span>
                                                    <strong>${30 * totalHours}</strong>
                                                </div>
                                            )}
                                            <Divider style={{ margin: '0.5rem 0' }} />
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem' }}>
                                                <span style={{ fontWeight: '600' }}>Total Amount:</span>
                                                <strong style={{ color: 'var(--primary-color)' }}>${totalAmount}</strong>
                                            </div>
                                        </div>
                                    </Card>
                                )}

                                <Button
                                    type="primary"
                                    size="large"
                                    block
                                    onClick={bookNow}
                                    disabled={!from || !to}
                                    style={{ height: '50px', fontSize: '1.1rem', fontWeight: '600' }}
                                >
                                    Confirm Booking
                                </Button>
                            </div>
                        </Card>
                    </Col>
                </Row>

                {/* Booked Slots Modal */}
                {car.name && (
                    <Modal
                        title={<span style={{ fontSize: '1.25rem', fontWeight: '600' }}>Booked Time Slots</span>}
                        open={showModal}
                        onCancel={() => setShowModal(false)}
                        footer={[
                            <Button key="close" type="primary" onClick={() => setShowModal(false)}>
                                Close
                            </Button>
                        ]}
                    >
                        {car.bookedTimeSlots && car.bookedTimeSlots.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {car.bookedTimeSlots.map((slot, index) => (
                                    <Tag
                                        key={index}
                                        color="red"
                                        style={{
                                            fontSize: '0.95rem',
                                            padding: '0.75rem 1rem',
                                            borderRadius: 'var(--border-radius)'
                                        }}
                                    >
                                        {slot.from} → {slot.to}
                                    </Tag>
                                ))}
                            </div>
                        ) : (
                            <p style={{ textAlign: 'center', color: 'var(--gray)', margin: '2rem 0' }}>
                                No booked slots yet. This car is available!
                            </p>
                        )}
                    </Modal>
                )}
            </div>
        </DefaultLayout>
    );
}

export default BookingCar;
