# Onboarding UI - React Native Expo

A beautiful animated onboarding screen built with React Native, Expo, and React Native Reanimated. Features smooth transitions, interactive scrolling, and dynamic background colors.

## 🚀 Features

- **Smooth Animations**: Built with React Native Reanimated for fluid transitions
- **Dynamic Background**: Background color changes based on scroll position
- **Interactive Navigation**: Skip button and progress indicators
- **Responsive Design**: Optimized for different screen sizes
- **Horizontal Scrolling**: Swipe through onboarding slides
- **Custom Components**: Modular logo, indicators, and progress components

## 📱 Preview

The onboarding flow includes three main slides:
1. **Set Your Goals** - "A goal without plan is only a dream"
2. **Work On Your Agenda** - "The secret of your success is determined by your agenda"  
3. **Analyse In Details** - "The more you analyse, the more you learn"

## 📱 App Screenshots

<div align="center">
  <img src="./assets/images/screen1.png" alt="Screen 1" width="250" style="margin:10px;" />
  <img src="./assets/images/screen2.png" alt="Screen 2" width="250" style="margin:10px;" />
  <img src="./assets/images/screen3.png" alt="Screen 3" width="250" style="margin:10px;" />
</div>


## 🛠️ Tech Stack

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **React Native Reanimated** - Animation library
- **TypeScript** - Type safety
- **React Hooks** - State management

## 📁 Project Structure

```
Onboarding/
├── app/
│   └── index.tsx           # Main onboarding screen
├── assets/
│   └── images/             # Onboarding slide images
│       ├── 1.png
│       ├── 2.png
│       └── 3.png
├── components/
│   ├── logo.tsx           # Logo component
│   ├── indicator.tsx      # Page indicator dots
│   ├── SkipButton.tsx     # Skip navigation button
│   └── circleprogress.tsx # Circular progress indicator
└── helpers/
    ├── config.js          # Screen width configuration
    └── data.js            # Onboarding content data
```

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Onboarding
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install required packages**
   ```bash
   npx expo install react-native-reanimated
   ```

4. **Start the development server**
   ```bash
   npx expo start
   ```

## 📝 Usage

The onboarding screen automatically handles:
- Horizontal scrolling between slides
- Dynamic background color transitions
- Progress tracking and indicators
- Skip functionality to jump to the last slide

### Customizing Content

Edit `helpers/data.js` to customize the onboarding slides:

```javascript
export const data = [
  {
    id: 1,
    title: 'Your Title',
    icon: YourImage,
    color: '#yourcolor',
    description: 'Your description text',
  },
  // Add more slides...
];
```

### Customizing Styles

Modify the `StyleSheet` in `app/index.tsx` to change:
- Layout dimensions
- Typography styles
- Component positioning
- Color schemes

## 🎨 Key Components

- **MainContainer**: Animated view with dynamic background
- **Header**: Logo and skip button
- **ScrollView**: Horizontal sliding content
- **Footer**: Page indicators and progress circle
- **Custom Animations**: Scroll-based color interpolation

## 📱 Platform Support

- ✅ iOS
- ✅ Android
- ✅ Expo Go
- ✅ Development Build

## 🔄 Animation Details

The app uses React Native Reanimated for:
- **Background Color Interpolation**: Smooth color transitions based on scroll position
- **Scroll Handler**: Tracks horizontal scroll offset
- **Shared Values**: Efficient animation value sharing between components

## 🚀 Deployment

For production deployment:

```bash
# Build for production
npx expo build

# Or create development build
npx expo run:android
npx expo run:ios
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React Native Reanimated team for the amazing animation library
- Expo team for the excellent development platform
- Design inspiration from modern onboarding patterns

---

Built with ❤️ using React Native and Expo