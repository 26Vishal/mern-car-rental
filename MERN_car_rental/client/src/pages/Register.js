import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { userRegister } from '../redux/actions/userActions';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

function Register() {
    const dispatch = useDispatch();
    const { loading } = useSelector(state => state.alertsReducer);
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        if (values.password !== values.cpassword) {
            message.error('Passwords do not match!');
            return;
        }

        try {
            dispatch(userRegister(values));
            // After successful registration, user will be redirected in the action
        } catch (error) {
            message.error('Registration failed. Please try again.');
        }
    };

    return (
        <div className="auth-page">
            {loading && <Spinner />}
            <div className="auth-container">
                <div className="auth-card fade-in">
                    <div className="form-header">
                        <h1>Create Account</h1>
                        <p className="subtitle">Join us and start renting cars today!</p>
                    </div>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        autoComplete="off"
                    >
                        <Form.Item
                            name="username"
                            label="Username"
                            rules={[
                                { required: true, message: 'Please enter a username' },
                                { min: 3, message: 'Username must be at least 3 characters' },
                                { max: 20, message: 'Username cannot exceed 20 characters' },
                                { 
                                    pattern: /^[a-zA-Z0-9_]+$/, 
                                    message: 'Username can only contain letters, numbers, and underscores' 
                                }
                            ]}
                        >
                            <Input
                                prefix={<UserOutlined style={{ color: '#9ca3af' }} />}
                                placeholder="Choose a username"
                                size="large"
                            />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            label="Password"
                            rules={[
                                { required: true, message: 'Please enter a password' },
                                { min: 6, message: 'Password must be at least 6 characters' },
                                { 
                                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, 
                                    message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number' 
                                }
                            ]}
                            hasFeedback
                        >
                            <Input.Password
                                prefix={<LockOutlined style={{ color: '#9ca3af' }} />}
                                placeholder="Create a strong password"
                                size="large"
                            />
                        </Form.Item>

                        <Form.Item
                            name="cpassword"
                            label="Confirm Password"
                            dependencies={['password']}
                            rules={[
                                { required: true, message: 'Please confirm your password' },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('Passwords do not match!'));
                                    },
                                }),
                            ]}
                            hasFeedback
                        >
                            <Input.Password
                                prefix={<LockOutlined style={{ color: '#9ca3af' }} />}
                                placeholder="Confirm your password"
                                size="large"
                            />
                        </Form.Item>

                        <Form.Item style={{ marginBottom: '0.5rem' }}>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                size="large"
                                loading={loading}
                            >
                                Create Account
                            </Button>
                        </Form.Item>
                    </Form>

                    <div className="auth-link">
                        <p style={{ margin: 0 }}>
                            Already have an account?{' '}
                            <Link to="/login">Login here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;