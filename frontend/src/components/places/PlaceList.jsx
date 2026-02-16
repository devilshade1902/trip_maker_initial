import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { togglePlace, generateTripPlan } from '../../features/trip/tripSlice';

function PlacesList() {
    const dispatch = useDispatch();
    const { places, selectedPlaces } = useSelector(state => state.trip);

    const handleGeneratePlan = () => {
        dispatch(generateTripPlan());
    };

    return (
        <div className="mb-4">
            <h2 className="fs-3 fw-bold mb-3">Tourist Places</h2>
            <div className="row row-cols-1 row-cols-md-2 g-4">
                {places.map(place => (
                    <div key={place.id} className="col">
                        <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <div className="form-check mb-2">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id={`place-${place.id}`}
                                        checked={selectedPlaces.includes(place.id)}
                                        onChange={() => dispatch(togglePlace(place.id))}
                                    />
                                    <label className="form-check-label" htmlFor={`place-${place.id}`}>
                                        <h3 className="card-title fs-5 fw-semibold">{place.name}</h3>
                                    </label>
                                </div>
                                <p className="card-text">{place.description}</p>
                                <p className="card-text"><small className="text-muted">Duration: {place.visit_duration} hour(s)</small></p>
                                <p className="card-text"><small className="text-muted">Transport: {place.transport_description || 'Walk'}</small></p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <button
                onClick={handleGeneratePlan}
                className="btn btn-primary mt-4 fw-semibold"
                disabled={selectedPlaces.length === 0}
            >
                Generate Trip Plan
            </button>
        </div>
    );
}

export default PlacesList;