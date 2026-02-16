import React from 'react';
import { useSelector } from 'react-redux';

function TripPlan() {
    const { tripPlan } = useSelector(state => state.trip);

    if (!tripPlan) return null;

    return (
        <div className="mt-4">
            <h2 className="fs-3 fw-bold mb-3">Your Trip Plan</h2>
            <div className="card shadow-sm">
                <div className="card-body">
                    <pre className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>{tripPlan}</pre>
                </div>
            </div>
        </div>
    );
}

export default TripPlan;