import { Button, Form, Input, Card, InputNumber } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import DefaultLayout from '../components/DefaultLayout';
import Spinner from '../components/Spinner';
import { editCar, getAllCars } from '../redux/actions/carsActions';
import { CarOutlined, PictureOutlined, DollarOutlined, UserOutlined, ThunderboltOutlined } from '@ant-design/icons';

function EditCar() {
    const { cars } = useSelector(state => state.carsReducer);
    const dispatch = useDispatch();
    const { loading } = useSelector(state => state.alertsReducer);
    const [car, setcar] = useState();
    const [totalcars, settotalcars] = useState([]);
    const { carid } = useParams();
    const [form] = Form.useForm();

    useEffect(() => {
        if (cars.length === 0) {
            dispatch(getAllCars());
        } else {
            settotalcars(cars);
            const foundCar = cars.find((o) => o._id === carid);
            setcar(foundCar);
            if (foundCar) {
                form.setFieldsValue(foundCar);
            }
        }
    }, [cars, carid, dispatch, form]);

    const onFinish = (values) => {
        values._id = car._id;
        dispatch(editCar(values));
    };

    return (
        <DefaultLayout>
            {loading && (<Spinner />)}
            <div className="fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem'
                }}>
                    <div>
                        <h1 style={{ marginBottom: '0.5rem' }}>Edit Car</h1>
                        <p style={{ color: 'var(--gray)', margin: 0 }}>
                            Update car information
                        </p>
                    </div>
                    <Link to="/admin">
                        <Button type="default" size="large">
                            Back to Dashboard
                        </Button>
                    </Link>
                </div>

                {totalcars.length > 0 && car && (
                    <Card
                        bordered={false}
                        style={{
                            borderRadius: 'var(--border-radius-lg)',
                            boxShadow: 'var(--shadow-lg)'
                        }}
                    >
                        <div style={{
                            marginBottom: '2rem',
                            padding: '1rem',
                            background: 'var(--lighter)',
                            borderRadius: 'var(--border-radius)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '60px',
                                borderRadius: 'var(--border-radius)',
                                overflow: 'hidden'
                            }}>
                                <img
                                    src={car.image}
                                    alt={car.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>
                            <div>
                                <h3 style={{ margin: 0, color: 'var(--dark)' }}>{car.name}</h3>
                                <p style={{ margin: 0, color: 'var(--gray)', fontSize: '0.9rem' }}>
                                    ID: {car._id}
                                </p>
                            </div>
                        </div>

                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            autoComplete="off"
                        >
                            <Form.Item
                                label={<span style={{ fontWeight: '600' }}>Car Name</span>}
                                name="name"
                                rules={[
                                    { required: true, message: 'Please enter the car name' },
                                    { min: 3, message: 'Car name must be at least 3 characters' }
                                ]}
                            >
                                <Input
                                    prefix={<CarOutlined style={{ color: 'var(--gray-light)' }} />}
                                    placeholder="e.g., Toyota Camry 2024"
                                    size="large"
                                />
                            </Form.Item>

                            <Form.Item
                                label={<span style={{ fontWeight: '600' }}>Image URL</span>}
                                name="image"
                                rules={[
                                    { required: true, message: 'Please enter the image URL' },
                                    { type: 'url', message: 'Please enter a valid URL' }
                                ]}
                            >
                                <Input
                                    prefix={<PictureOutlined style={{ color: 'var(--gray-light)' }} />}
                                    placeholder="https://example.com/car-image.jpg"
                                    size="large"
                                />
                            </Form.Item>

                            <Form.Item
                                label={<span style={{ fontWeight: '600' }}>Rent Per Day ($)</span>}
                                name="rentPerHour"
                                rules={[
                                    { required: true, message: 'Please enter the daily rate' },
                                ]}
                            >
                                <InputNumber
                                    prefix={<DollarOutlined style={{ color: 'var(--gray-light)' }} />}
                                    placeholder="50"
                                    size="large"
                                    style={{ width: '100%' }}
                                    min={1}
                                />
                            </Form.Item>

                            <Form.Item
                                label={<span style={{ fontWeight: '600' }}>Capacity (Seats)</span>}
                                name="capacity"
                                rules={[
                                    { required: true, message: 'Please enter the seating capacity' },
                                ]}
                            >
                                <InputNumber
                                    prefix={<UserOutlined style={{ color: 'var(--gray-light)' }} />}
                                    placeholder="5"
                                    size="large"
                                    style={{ width: '100%' }}
                                    min={1}
                                    max={12}
                                />
                            </Form.Item>

                            <Form.Item
                                label={<span style={{ fontWeight: '600' }}>Fuel Type</span>}
                                name="fuelType"
                                rules={[
                                    { required: true, message: 'Please enter the fuel type' }
                                ]}
                            >
                                <Input
                                    prefix={<ThunderboltOutlined style={{ color: 'var(--gray-light)' }} />}
                                    placeholder="e.g., Gasoline, Diesel, Electric, Hybrid"
                                    size="large"
                                />
                            </Form.Item>

                            <div style={{
                                display: 'flex',
                                gap: '1rem',
                                marginTop: '2rem'
                            }}>
                                <Link to="/admin" style={{ flex: 1 }}>
                                    <Button
                                        size="large"
                                        block
                                        style={{ height: '48px' }}
                                    >
                                        Cancel
                                    </Button>
                                </Link>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    size="large"
                                    loading={loading}
                                    style={{ flex: 2, height: '48px', fontWeight: '600' }}
                                >
                                    Update Car
                                </Button>
                            </div>
                        </Form>
                    </Card>
                )}
            </div>
        </DefaultLayout>
    );
}

export default EditCar;
