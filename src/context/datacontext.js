import React, { createContext, useState, useEffect, useContext } from 'react';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    const STORAGE_KEY = 'evaldata';
    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
            try {
                setRestaurants(JSON.parse(storedData));
            } catch (e) {
                setRestaurants([]);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurants));
    }, [restaurants]);

    const addRestaurant = (newRest) => {
        const restaurantWithID = { ...newRest, id: Date.now() };
        setRestaurants((prev) => [...prev, restaurantWithID]);
        alert('Restaurant added successfully!');
    };

    const deleteRestaurant = (id) => {
        if (window.confirm('Are you sure you want to delete this restaurant?')) {
            setRestaurants((prev) => prev.filter((rest) => rest.id !== id));
            alert('Restaurant deleted successfully!');
        }
    };

    return (
        <DataContext.Provider value={{ restaurants, addRestaurant, deleteRestaurant }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);