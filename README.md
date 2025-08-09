# 🌸 Cute Cafe Map 🌸

A beautiful and interactive web application that helps you discover cute restaurants and cafes near your location with adorable flower markers and smooth animations!

## 🎯 Live Demo

**🌍 [Visit the Live App](https://your-vercel-url-here.vercel.app)**
*Replace with your actual Vercel deployment URL*

## ✨ Features

- 🌸 **Flower Markers**: Restaurants are marked with cute flower emojis
- 📍 **Pulsating Location Dot**: Your current location shows as an animated pink dot
- 🎊 **Pop Animations**: Click any restaurant to see delightful bounce animations
- 🔍 **Smart Zoom**: Automatically zooms to selected restaurants on the map
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- 🎨 **Pink Theme**: Beautiful gradient backgrounds and cute styling throughout
- 🌐 **Real-time Data**: Fetches live restaurant data using Geoapify API
- 📋 **Interactive Sidebar**: Click restaurant cards to navigate on the map

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Mapping**: Leaflet + React-Leaflet
- **API**: Geoapify Places API (free tier)
- **Styling**: CSS3 with custom animations
- **Deployment**: Vercel
- **Version Control**: Git + GitHub

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Geoapify API key (free)

### Installation

1. **Clone the repository**
git clone https://github.com/azraattar/cafe-map-.git
cd cafe-map-

text

2. **Install dependencies**
npm install --legacy-peer-deps

text

3. **Set up environment variables**

Create a `.env` file in the root directory:
REACT_APP_GEOAPIFY_API_KEY=your_api_key_here

text

4. **Get your Geoapify API key**
- Visit [Geoapify MyProjects](https://myprojects.geoapify.com/)
- Sign up for free (no credit card required)
- Create a new project and copy the API key
- Add it to your `.env` file

5. **Start the development server**
npm start

text

6. **Open your browser**
Navigate to `http://localhost:3000` and allow location access

## 🎨 Screenshots

*Add screenshots of your app here when deployed*

## 🔧 Configuration

### API Settings
- **Free tier**: 3,000 requests per day
- **Search radius**: 2km (expandable to 5km)
- **Results limit**: Up to 40 restaurants per search

### Customization
- Change colors in `src/App.css` (CSS variables section)
- Modify search radius in `fetchGeoapifyCafes` function
- Replace flower emoji with custom SVG icons

## 📱 How to Use

1. **Allow location access** when prompted
2. **View nearby restaurants** marked with flower icons 🌸
3. **Click any flower** to zoom in with animations
4. **Click restaurant cards** in sidebar to navigate
5. **Enjoy the cute pulsating dot** showing your location

## 🌟 Features in Detail

### 🌸 Interactive Map
- Powered by Leaflet for smooth performance
- Custom flower markers for restaurants
- Pink pulsating dot for user location
- Smooth zoom animations on click

### 🎭 Animations
- **Flower Pop**: Bounce and glow effect on click
- **Pulsating Location**: Continuous pink pulse animation
- **Smooth Transitions**: Animated map movements
- **Hover Effects**: Interactive restaurant cards

### 📊 Real Data
- Fetches live restaurant data from Geoapify
- Automatic fallback to wider search radius
- Distance calculations included
- Address and basic info displayed

## 🚢 Deployment

This app is deployed on Vercel with automatic deployments from GitHub.

### Deploy Your Own
1. Fork this repository
2. Connect to Vercel
3. Add `REACT_APP_GEOAPIFY_API_KEY` environment variable
4. Deploy automatically!

### Build Commands
npm run build # Production build
npm start # Development server
npm test # Run tests

text

## 🐛 Troubleshooting

### Common Issues
- **Empty sidebar**: Check API key and location permissions
- **No markers**: Try wider search radius or different location
- **Build errors**: Use `npm install --legacy-peer-deps`
- **CORS errors**: Add your domain to Geoapify allowed origins

### Support
If you encounter issues, check:
- Browser console for errors
- Network tab for API responses
- Geoapify dashboard for API usage

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 💝 Acknowledgments

- **Leaflet** for the amazing mapping library
- **Geoapify** for providing free geolocation API
- **React-Leaflet** for seamless React integration
- **Vercel** for free hosting and deployment
- **OpenStreetMap** contributors for map data

## 👩‍💻 Author

**Azra Attar**
- GitHub: [@azraattar](https://github.com/azraattar)
- Project Link: [https://github.com/azraattar/cafe-map-](https://github.com/azraattar/cafe-map-)

---

Made with 💕 and lots of 🌸 by Azra
