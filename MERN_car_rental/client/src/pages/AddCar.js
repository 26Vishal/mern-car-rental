import { Button, Form, Input, Card, InputNumber } from 'antd';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import DefaultLayout from '../components/DefaultLayout';
import Spinner from '../components/Spinner';
import { addCar } from '../redux/actions/carsActions';
import { CarOutlined, PictureOutlined, DollarOutlined, UserOutlined, ThunderboltOutlined } from '@ant-design/icons';

function AddCar() {
    const dispatch = useDispatch();
    const { loading } = useSelector(state => state.alertsReducer);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        values.bookedTimeSlots = [];
        dispatch(addCar(values));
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
                        <h1 style={{ marginBottom: '0.5rem' }}>Add New Car</h1>
                        <p style={{ color: 'var(--gray)', margin: 0 }}>
                            Add a new car to your rental fleet
                        </p>
                    </div>
                    <Link to="/admin">
                        <Button type="default" size="large">
                            Back to Dashboard
                        </Button>
                    </Link>
                </div>

                <Card
                    bordered={false}
                    style={{
                        borderRadius: 'var(--border-radius-lg)',
                        boxShadow: 'var(--shadow-lg)'
                    }}
                >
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
                                Add Car
                            </Button>
                        </div>
                    </Form>
                </Card>
            </div>
        </DefaultLayout>
    );
}

export default AddCar;
