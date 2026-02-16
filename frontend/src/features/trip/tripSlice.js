import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'


export const fetchCities = createAsyncThunk('trip/fetchCities',async ()=>{
    const response = await fetch('http://localhost:5000/api/cities')
    return await response.json()
})

export const fetchPlaces = createAsyncThunk('trip/fetchPlaces',async (cityId)=>{
    const response = await fetch(`http://localhost:5000/api/places/${cityId}`)
    return await response.json()
})


const tripSlice = createSlice({

    name:'trip',
    initialState:{
        cities:[],
        places:[],
        selectedCity:null,
        selectedPlaces:[],
        tripPlan:null,
        status:'idle',
        error:null
    },
    reducers:{
        selectCity(state,action){
            state.selectedCity = action.payload
            state.selectedPlaces = []
            state.tripPlan = null
        },
        togglePlace(state, action) {
            const placeId = action.payload;
            if (state.selectedPlaces.includes(placeId)) {
                state.selectedPlaces = state.selectedPlaces.filter(id => id !== placeId);
            } else {
                state.selectedPlaces.push(placeId);
            }
        },
        generateTripPlan(state) {
            const selectedPlaces = state.places.filter(place => state.selectedPlaces.includes(place.id));
            let currentTime = 8; // Start at 8:00 AM
            const plan = selectedPlaces.map((place, index) => {
                const startTime = `${currentTime}:00`;
                currentTime = (currentTime + place.visit_duration) % 24;
                const endTime = `${currentTime}:00`;
                const transport = place.transport_description || 'Walk';
                return `Day ${Math.floor(index / 3) + 1}\n${startTime} - ${place.name} (${transport})`;
            });
            state.tripPlan = plan.join('\n\n');
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCities.fulfilled, (state, action) => {
                state.cities = action.payload;
                state.status = 'succeeded';
            })
            .addCase(fetchCities.rejected, (state, action) => {
                state.error = action.error.message;
                state.status = 'failed';
            })
            .addCase(fetchPlaces.fulfilled, (state, action) => {
                state.places = action.payload;
                state.status = 'succeeded';
            })
            .addCase(fetchPlaces.rejected, (state, action) => {
                state.error = action.error.message;
                state.status = 'failed';
            });
    }
})

export const { selectCity, togglePlace, generateTripPlan } = tripSlice.actions;
export default tripSlice.reducer;