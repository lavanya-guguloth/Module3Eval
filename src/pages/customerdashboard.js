import React, { useState, useEffect } from "react";
import { useData } from "../context/datacontext";

const CustomerDashboard = () => {
    const { restaurants } = useData();
    const [filteredRestaurants, setFilteredRestaurants] = useState(restaurants || []);

    useEffect(() => {
        setFilteredRestaurants(restaurants || []);
    }, [restaurants]);

    return (
        <div>
            <h2>Customer Dashboard</h2>
            {filteredRestaurants && filteredRestaurants.length > 0 ? (
                filteredRestaurants.map((restaurant) => (
                    <div key={restaurant.id} style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
                        <h3>{restaurant.name}</h3>
                        <p>type: {restaurant.type}</p>
                        <p>parking: {restaurant.parking}</p>
                    </div>
                ))
            ) : (
                <p>No restaurants available.</p>
            )}
        </div>
    );
};

export default CustomerDashboard;
