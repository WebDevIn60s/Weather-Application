# 🌤️ Modern Weather Application

A beautiful, responsive weather application built with HTML, CSS, and JavaScript. Features a modern UI with smooth animations, real-time weather data, and 5-day forecasts.

![Weather App Preview](https://img.shields.io/badge/Status-Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🚀 Project Preview

<p align="center">
  <img src="weather app 1.png" width="410"/>
  <img src="weather app 2.png" width="104"/>
</p>

----

## ✨ Features

- **Real-time Weather Data**: Get current weather information for any city worldwide
- **5-Day Forecast**: View upcoming weather predictions
- **Geolocation Support**: Automatically detect and display weather for your current location
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, aesthetic interface with smooth animations and transitions
- **Detailed Weather Info**: Humidity, wind speed, pressure, and visibility data
- **LocalStorage**: Remembers your last searched city
- **Beautiful Gradients**: Eye-catching color schemes and animations

## 🚀 Getting Started

### Prerequisites

Before you begin, you'll need:
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- An API key from OpenWeatherMap

### Step 1: Get Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/)
2. Click on "Sign Up" to create a free account
3. After signing in, go to your profile → "My API Keys"
4. Copy your API key (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)
5. Note: It may take a few minutes for your new API key to activate

### Step 2: Download the Project Files

You have three files that work together:

```
weather-app/
├── weather-app.html    (Main HTML file)
├── styles.css          (Styling)
├── script.js           (JavaScript functionality)
└── README.md           (This file)
```

### Step 3: Set Up Your API Key

1. Open the `script.js` file in your text editor
2. Find this line at the top of the file:
   ```javascript
   const API_KEY = 'YOUR_API_KEY_HERE';
   ```
3. Replace `'YOUR_API_KEY_HERE'` with your actual API key:
   ```javascript
   const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
   ```
4. Save the file

### Step 4: Run the Application

**Option A: Direct File Opening**
1. Simply double-click the `weather-app.html` file
2. It will open in your default web browser

**Option B: Using a Local Server (Recommended)**

Using VS Code with Live Server extension:
1. Install the "Live Server" extension in VS Code
2. Right-click on `weather-app.html`
3. Select "Open with Live Server"

Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then visit `http://localhost:8000/weather-app.html`

Using Node.js:
```bash
npx serve
```

### Step 5: Using the Application

1. **Search by City Name**:
   - Type a city name in the search box
   - Click the arrow button or press Enter
   - Example: "London", "New York", "Tokyo"

2. **Use Your Location**:
   - Click the location icon button
   - Allow location access when prompted
   - Weather data for your current location will appear

3. **View Weather Details**:
   - Current temperature and conditions
   - Feels-like temperature
   - Humidity, wind speed, pressure, visibility
   - 5-day forecast with daily predictions

## 📁 File Structure Explained

### weather-app.html
The main HTML file containing:
- Semantic HTML5 structure
- Search interface
- Weather display sections
- Loading and error states
- 5-day forecast grid

### styles.css
Complete styling including:
- CSS custom properties (variables) for easy theming
- Responsive design with media queries
- Gradient backgrounds and animations
- Card-based layout system
- Smooth transitions and hover effects
- Mobile-first responsive breakpoints

### script.js
JavaScript functionality:
- API integration with OpenWeatherMap
- Geolocation support
- Dynamic content rendering
- LocalStorage for persistence
- Error handling
- State management

## 🎨 Customization

### Change Color Scheme

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --accent-color: #667eea;
    /* Add your preferred colors */
}
```

### Popular Color Schemes

**Ocean Blue:**
```css
--primary-gradient: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);
--accent-color: #2E3192;
```

**Sunset:**
```css
--primary-gradient: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
--accent-color: #FF6B6B;
```

**Forest Green:**
```css
--primary-gradient: linear-gradient(135deg, #134E5E 0%, #71B280 100%);
--accent-color: #134E5E;
```

### Change Temperature Units

In `script.js`, modify the `currentUnit` variable:

```javascript
let currentUnit = 'metric'; // For Celsius
// OR
let currentUnit = 'imperial'; // For Fahrenheit
```

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: ≤ 480px

## 🔧 Troubleshooting

### API Key Not Working
- Wait 5-10 minutes after creating a new API key
- Check if you copied the complete key
- Ensure there are no extra spaces in the API_KEY variable
- Verify your API key is active on OpenWeatherMap dashboard

### Location Not Working
- Make sure you allowed location access in your browser
- Check if your browser supports geolocation
- Try searching for a city manually instead

### City Not Found
- Check spelling of the city name
- Try adding the country code (e.g., "London, UK")
- Some small cities might not be in the database

### Styling Issues
- Clear your browser cache (Ctrl+Shift+Delete)
- Make sure all three files are in the same folder
- Check browser console for errors (F12)

## 🚀 Advanced Features (Optional Enhancements)

Want to extend the app? Here are some ideas:

1. **Temperature Unit Toggle**: Add a button to switch between Celsius and Fahrenheit
2. **Weather Alerts**: Display severe weather warnings
3. **Hourly Forecast**: Show weather predictions by hour
4. **Multiple Cities**: Save and track multiple favorite cities
5. **Weather Maps**: Integrate weather map layers
6. **Dark Mode**: Add a theme toggle
7. **Charts**: Visualize temperature trends using Chart.js
8. **Air Quality**: Add air quality index data

## 📚 API Reference

### OpenWeatherMap API Endpoints Used

**Current Weather:**
```
GET https://api.openweathermap.org/data/2.5/weather
Parameters:
  - q: City name
  - lat, lon: Coordinates
  - units: metric/imperial
  - appid: Your API key
```

**5-Day Forecast:**
```
GET https://api.openweathermap.org/data/2.5/forecast
Parameters:
  - lat, lon: Coordinates
  - units: metric/imperial
  - appid: Your API key
```

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 💡 Tips

- The app stores your last searched city in localStorage
- Weather icons are provided by OpenWeatherMap
- All animations are CSS-based for optimal performance
- The app is fully responsive and works offline after first load (except API calls)

## 🎓 Learning Resources

- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [CSS Gradients](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient)
- [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify your API key is correct and active
3. Check the browser console for error messages (F12)
4. Ensure all files are in the same directory

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**

Enjoy your weather app! 🌈
