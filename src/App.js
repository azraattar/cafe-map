import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './App.css';

// Fetch restaurants from Geoapify
const fetchGeoapifyCafes = async (lat, lng) => {
  const API_KEY = process.env.REACT_APP_GEOAPIFY_API_KEY;   // ← read from .env
   if (!API_KEY) {
     console.error("Missing REACT_APP_GEOAPIFY_API_KEY");
     return [];
   }
  
  const requestOptions = {
    method: 'GET',
  };
  
  const url = `https://api.geoapify.com/v2/places?categories=catering&filter=circle:${lng},${lat},2000&limit=40&apiKey=${API_KEY}`;
  
  try {
    const response = await fetch(url, requestOptions);
    const data = await response.json();
    
    console.log('Number of restaurants found:', data.features?.length || 0);
    
    if (!data.features || data.features.length === 0) {
      const widerUrl = `https://api.geoapify.com/v2/places?categories=catering&filter=circle:${lng},${lat},5000&limit=40&apiKey=${API_KEY}`;
      const widerResponse = await fetch(widerUrl, requestOptions);
      const widerData = await widerResponse.json();
      
      return widerData.features?.map(place => ({
        id: place.properties.place_id,
        name: place.properties.name || 'Unnamed Restaurant',
        lat: parseFloat(place.geometry.coordinates[1]),
        lng: parseFloat(place.geometry.coordinates),
        address: place.properties.formatted || 'Address not available',
        distance: place.properties.distance 
          ? (place.properties.distance / 1000).toFixed(2) + ' km'
          : 'Unknown distance',
        category: 'restaurant'
      })).filter(place => !isNaN(place.lat) && !isNaN(place.lng)) || [];
    }
    
    return data.features.map(place => ({
      id: place.properties.place_id,
      name: place.properties.name || 'Unnamed Restaurant',
      lat: parseFloat(place.geometry.coordinates[1]),
      lng: parseFloat(place.geometry.coordinates),
      address: place.properties.formatted || 'Address not available',
      distance: place.properties.distance 
        ? (place.properties.distance / 1000).toFixed(2) + ' km'
        : 'Unknown distance',
      category: 'restaurant'
    })).filter(place => !isNaN(place.lat) && !isNaN(place.lng));
    
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return [];
  }
};

// Custom flower marker
const flowerIcon = new L.DivIcon({
  html: '🌸',
  iconSize: [30, 30],
  className: 'flower-marker'
});

// Selected flower marker (bigger and glowing)
const selectedFlowerIcon = new L.DivIcon({
  html: '🌸',
  iconSize: [30, 30],
  className: 'flower-marker flower-marker-active'
});

// Pulsating pink dot for user location
const pulsatingIcon = new L.DivIcon({
  html: '',
  iconSize: [20, 20],
  className: 'pulsating-dot'
});

// Component to handle map zooming
function MapController({ zoomTo }) {
  const map = useMap();
  
  useEffect(() => {
    if (zoomTo) {
      map.setView([zoomTo.lat, zoomTo.lng], 16, {
        animate: true,
        duration: 1
      });
    }
  }, [zoomTo, map]);
  
  return null;
}

function App() {
  const [userLocation, setUserLocation] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [zoomTo, setZoomTo] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  // Get user location + fetch restaurants
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const location = [lat, lng];
        setUserLocation(location);
        
        const realRestaurants = await fetchGeoapifyCafes(lat, lng);
        setRestaurants(realRestaurants);
        setLoading(false);
      },
      (error) => {
        console.error("Location error:", error);
        setLoading(false);
      }
    );
  }, []);

  // Handle marker click - zoom and animate flower
  const handleMarkerClick = (restaurant) => {
    setZoomTo({ lat: restaurant.lat, lng: restaurant.lng });
    setSelectedRestaurant(restaurant.id);
    
    // Add pop animation class temporarily
    const markerElement = document.querySelector(`[data-restaurant-id="${restaurant.id}"]`);
    if (markerElement) {
      markerElement.classList.add('flower-marker-selected');
      setTimeout(() => {
        markerElement.classList.remove('flower-marker-selected');
      }, 600);
    }
    
    // Keep selected for 3 seconds
    setTimeout(() => {
      setSelectedRestaurant(null);
    }, 3000);
  };

  if (loading) return <div className="loading">🌸 Finding cute restaurants near you... 🌸</div>;
  if (!userLocation) return <div className="error">Please enable location access 💕</div>;

  return (
    <div className="app">
      <div className="map-container">
        <MapContainer center={userLocation} zoom={13} style={{ height: '100vh', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          
          <MapController zoomTo={zoomTo} />
          
          {/* User location with pulsating pink dot */}
          <Marker position={userLocation} icon={pulsatingIcon}>
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <strong>💕 You are here! 💕</strong>
              </div>
            </Popup>
          </Marker>
          
          {/* Restaurant markers */}
          {restaurants.map(restaurant => (
            <Marker 
              key={restaurant.id} 
              position={[restaurant.lat, restaurant.lng]} 
              icon={selectedRestaurant === restaurant.id ? selectedFlowerIcon : flowerIcon}
              eventHandlers={{
                click: () => handleMarkerClick(restaurant)
              }}
            >
              <div data-restaurant-id={restaurant.id}></div>
              <Popup>
                <div style={{ textAlign: 'center' }}>
                  <strong>{restaurant.name}</strong> 🌸<br/>
                  <small>{restaurant.distance} away</small>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Sidebar */}
      <div className="sidebar">
        <h2>🌸 Cute Restaurants Near You</h2>
        {restaurants.map(restaurant => (
          <div 
            key={restaurant.id} 
            className={`cafe-card ${selectedRestaurant === restaurant.id ? 'selected' : ''}`}
            onClick={() => handleMarkerClick(restaurant)}
            style={{ 
              cursor: 'pointer',
              borderColor: selectedRestaurant === restaurant.id ? 'var(--pink-dark)' : undefined,
              boxShadow: selectedRestaurant === restaurant.id ? '0 0 15px rgba(255, 105, 180, 0.5)' : undefined
            }}
          >
            <h3>{restaurant.name}</h3>
            <p>📍 {restaurant.address}</p>
            <p>🚶 {restaurant.distance} away</p>
            <small style={{ color: '#999' }}>Click to zoom and pop! 🌸</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
