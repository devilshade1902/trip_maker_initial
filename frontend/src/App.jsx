import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCities, selectCity } from './features/trip/tripSlice';
import CitySelector from './components/city/CitySelector';
import PlacesList from './components/places/PlaceList';
import TripPlan from './components/TripPlan';

function App() {
    const dispatch = useDispatch();
    const { selectedCity } = useSelector(state => state.trip);

    useEffect(() => {
        dispatch(fetchCities());
    }, [dispatch]);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Tripmaker</h1>
            <CitySelector />
            {selectedCity && (
                <>
                    <PlacesList />
                    <TripPlan />
                </>
            )}
        </div>
    );
}

export default App;