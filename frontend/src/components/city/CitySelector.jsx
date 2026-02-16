import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectCity, fetchPlaces } from '../../features/trip/tripSlice';

function CitySelector() {
    const dispatch = useDispatch();
    const { cities, selectedCity } = useSelector(state => state.trip);

    const handleCityChange = (e) => {
        const cityId = parseInt(e.target.value);
        dispatch(selectCity(cityId));
        dispatch(fetchPlaces(cityId));
    };

    return (
        <div className="mb-4">
            <label htmlFor="citySelect" className="form-label fw-bold fs-5">Select City in India</label>
            <select
                id="citySelect"
                value={selectedCity || ''}
                onChange={handleCityChange}
                className="form-select form-select-lg shadow-sm"
            >
                <h2>Select a city</h2>
                {cities.map(city => (
                    <option key={city.id} value={city.id}>{city.name}</option>
                ))}
            </select>
        </div>
    );
}

export default CitySelector;