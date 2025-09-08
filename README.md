# 🎮 Game Life - Life Simulation Game

A comprehensive life simulation game built with vanilla HTML, CSS, and JavaScript. Experience the journey from birth to death, making choices that shape your character's destiny across multiple life domains.

## 🌟 Features

### Core Life Simulation
- **Character Creation**: Customize your character's starting attributes
- **Aging System**: Progress through different life stages with unique events
- **Life Events**: Hundreds of random events that affect your character's story
- **Statistics Management**: Track health, happiness, intelligence, and looks
- **Relationships**: Build friendships, find love, get married, and have children

### Career & Education
- **Education System**: Elementary through University with different paths
- **Career Progression**: Multiple job categories with salary progression
- **Business Ownership**: Start, expand, and sell businesses
- **Music Career**: Learn instruments, perform, and record albums
- **Sports Activities**: Train in various sports and compete in tournaments

### Life Activities
- **Crime System**: Engage in illegal activities with consequences
- **Health Management**: Deal with medical conditions and treatments
- **Travel System**: Visit different countries and vacation destinations
- **Gambling**: Try your luck at various games of chance
- **Social Media**: Build your online presence and fame
- **Pet System**: Adopt and care for various pets

### Advanced Features
- **Achievements System**: Unlock rewards for reaching milestones
- **Inheritance**: Manage family wealth and create wills
- **Dark Mode**: Toggle between light and dark themes
- **Save/Load**: Persistent game progress using localStorage
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for local development server)

### Installation

1. **Clone or Download the Repository**
   ```bash
   git clone https://github.com/yourusername/game-life.git
   cd game-life
   ```

2. **Start Local Server**
   ```bash
   python -m http.server 8000
   ```

3. **Open in Browser**
   Navigate to `http://localhost:8000` in your web browser

### Alternative Setup
You can also open `index.html` directly in your browser, though some features may work better with a local server.

## 🎯 How to Play

1. **Create Your Character**: Start by customizing your character's initial stats
2. **Live Your Life**: Make decisions as life events occur
3. **Manage Resources**: Balance money, health, happiness, and relationships
4. **Explore Activities**: Use the menu buttons to access different life areas:
   - 📚 Education & Career
   - 💕 Relationships & Family
   - 🏃 Sports & Fitness
   - 🎵 Music & Entertainment
   - 🏢 Business & Investments
   - 🌍 Travel & Adventures
   - 🎲 Gambling & Games
   - 🐕 Pets & Companions

5. **Achieve Goals**: Work towards unlocking achievements and building your legacy

## 🛠️ Technical Details

### File Structure
```
game-life/
├── index.html          # Main HTML structure
├── game.js            # Core game logic and mechanics
├── styles.css         # Styling and animations
└── README.md          # This file
```

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript ES6+**: Game logic, state management, and DOM manipulation
- **LocalStorage**: Client-side data persistence

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🎨 Customization

### Adding New Events
Edit the `getEventsForAge()` method in `game.js` to add new life events for specific age ranges.

### Modifying Game Balance
Adjust stat changes, costs, and probabilities in the respective methods to fine-tune gameplay.

### Styling Changes
Modify `styles.css` to customize the visual appearance, colors, and animations.

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

1. **Report Bugs**: Open an issue describing the problem
2. **Suggest Features**: Propose new game mechanics or improvements
3. **Submit Pull Requests**: Fix bugs or implement new features
4. **Improve Documentation**: Help make the README and code comments better

### Development Guidelines
- Follow existing code style and conventions
- Test your changes thoroughly
- Update documentation as needed
- Keep commits focused and descriptive

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🎮 Game Mechanics Overview

### Stats System
- **Health**: Affects lifespan and available activities
- **Happiness**: Influences event outcomes and life satisfaction
- **Intelligence**: Impacts education and career success
- **Looks**: Affects relationships and certain opportunities

### Economy
- Earn money through jobs, businesses, and investments
- Spend on education, assets, entertainment, and necessities
- Manage debt and financial planning

### Relationships
- Build friendships with various characters
- Find romantic partners and get married
- Have children and manage family dynamics
- Maintain relationships through interactions and gifts

## 🔮 Future Enhancements

- Multiplayer functionality
- More detailed family trees
- Additional career paths
- Expanded social media system
- Real estate investment mechanics
- Political career options
- Military service paths

## 📞 Support

If you encounter any issues or have questions:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Include browser version and steps to reproduce

---

**Enjoy your virtual life journey! 🌟**