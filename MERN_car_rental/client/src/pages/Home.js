import React, { useEffect, useState } from 'react';
import DefaultLayout from '../components/DefaultLayout';
import {useDispatch, useSelector} from 'react-redux'
import { getAllCars } from '../redux/actions/carsActions';
import { DatePicker, Button, Input, Empty } from 'antd';
import { SearchOutlined, CarOutlined } from '@ant-design/icons';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';

const { RangePicker } = DatePicker;

function Home(){
    const {cars} = useSelector(state=>state.carsReducer)
    const {loading} = useSelector(state=>state.alertsReducer)
    const [totalCars, setTotalCars] = useState([])
    const [searchText, setSearchText] = useState('');
    const [dateRange, setDateRange] = useState([]);
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(getAllCars())
    },[dispatch])

    useEffect(()=>{
        setTotalCars(cars)
    },[cars])

    function handleFilter() {
        let filteredCars = cars;

        // Filter by search text
        if (searchText) {
            filteredCars = filteredCars.filter(car => 
                car.name.toLowerCase().includes(searchText.toLowerCase())
            );
        }

        setTotalCars(filteredCars);
    }

    function handleDateChange(values) {
        setDateRange(values);
    }

    function resetFilters() {
        setSearchText('');
        setDateRange([]);
        setTotalCars(cars);
    }

    return(
        
        <DefaultLayout>
            {loading && <Spinner />}

            {/* Filter Section */}
            <div className="filter-section fade-in">
                <h2 className="filter-title">Find Your Perfect Ride</h2>
                <div className="filter-controls">
                    <Input
                        placeholder="Search by car name..."
                        prefix={<SearchOutlined />}
                        size="large"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ flex: 1, minWidth: '250px' }}
                    />
                    <RangePicker
                        size="large"
                        format="MMM DD, YYYY"
                        onChange={handleDateChange}
                        value={dateRange}
                        style={{ flex: 1, minWidth: '250px' }}
                    />
                    <Button
                        type="primary"
                        size="large"
                        icon={<SearchOutlined />}
                        onClick={handleFilter}
                    >
                        Search
                    </Button>
                    <Button
                        size="large"
                        onClick={resetFilters}
                    >
                        Reset
                    </Button>
                </div>
            </div>

            {/* Results Count */}
            {totalCars.length > 0 && (
                <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                    <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>
                        Showing <strong>{totalCars.length}</strong> {totalCars.length === 1 ? 'car' : 'cars'}
                    </p>
                </div>
            )}

            {/* Cars Grid */}
            {totalCars.length > 0 ? (
                <div className="cars-grid">
                    {totalCars.map((car, index) => (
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
                                    ${car.rentPerHour}/hr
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
                                            <span className="car-card-price-label">/hour</span>
                                        </div>
                                    </div>
                                    <Link to={`/booking/${car._id}`}>
                                        <Button type="primary" size="large">
                                            Book Now
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <Empty
                        description={
                            <div>
                                <h3>No Cars Found</h3>
                                <p style={{ color: 'var(--gray)' }}>
                                    {searchText 
                                        ? 'Try adjusting your search criteria'
                                        : 'No cars available at the moment'}
                                </p>
                            </div>
                        }
                    />
                </div>
            )}
        </DefaultLayout>
       
    )
}

export default Home;
