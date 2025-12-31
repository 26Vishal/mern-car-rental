import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../redux/actions/userActions';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

function Login() {
    const dispatch = useDispatch();
    const { loading } = useSelector(state => state.alertsReducer);
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        try {
            dispatch(userLogin(values));
            // After successful login, user will be redirected in the action
        } catch (error) {
            message.error('Login failed. Please try again.');
        }
    };

    return (
        <div className="auth-page">
            {loading && <Spinner />}
            <div className="auth-container">
                <div className="auth-card fade-in">
                    <div className="form-header">
                        <h1>Welcome Back!</h1>
                        <p className="subtitle">Please login to your account</p>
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
                                { required: true, message: 'Please enter your username' },
                                { min: 3, message: 'Username must be at least 3 characters' }
                            ]}
                        >
                            <Input
                                prefix={<UserOutlined style={{ color: '#9ca3af' }} />}
                                placeholder="Enter your username"
                                size="large"
                            />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            label="Password"
                            rules={[
                                { required: true, message: 'Please enter your password' },
                                { min: 6, message: 'Password must be at least 6 characters' }
                            ]}
                        >
                            <Input.Password
                                prefix={<LockOutlined style={{ color: '#9ca3af' }} />}
                                placeholder="Enter your password"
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
                                Login
                            </Button>
                        </Form.Item>
                    </Form>

                    <div className="auth-link">
                        <p style={{ margin: 0 }}>
                            Don't have an account?{' '}
                            <Link to="/register">Create one now</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;