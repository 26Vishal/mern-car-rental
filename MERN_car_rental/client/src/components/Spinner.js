import React from 'react';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';

function Spinner() {
    return (
        <>
            <div className='spinner-overlay' />
            <div className='spinner'>
                <Spin 
                    size='large' 
                    indicator={<LoadingOutlined style={{ fontSize: 48, color: 'var(--primary-color)' }} spin />}
                />
            </div>
        </>
    );
}

export default Spinner;