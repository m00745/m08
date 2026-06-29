# CyberGuard - Professional Password Strength Checker

![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-Production%20Ready-brightgreen.svg)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)

> A professional-grade, cybersecurity-themed password strength analyzer with advanced security features, real-time analysis, and beautiful dark theme UI.

## 🚀 Features

### Core Features
- ✅ **Real-time Password Analysis** - Instant feedback as you type
- ✅ **Password Strength Levels** - 5-tier strength classification (Very Weak → Very Strong)
- ✅ **Animated Strength Bar** - Visual progress indicator with color gradients
- ✅ **Security Score** - Comprehensive 0-100 security rating
- ✅ **Requirements Checklist** - Live requirement validation with animations
- ✅ **Show/Hide Toggle** - Password visibility control
- ✅ **Copy to Clipboard** - One-click password copying

### Advanced Analytics
- 📊 **Shannon Entropy Calculation** - Precise randomness measurement in bits
- 📊 **Entropy Visualization** - Interactive entropy bar with percentage
- 📊 **Character Set Analysis** - Detailed breakdown of character types used
- 📊 **Combination Counter** - Shows possible password combinations
- ⏱️ **Time to Crack Analysis** - Estimates for 3 attack scenarios:
  - Online Attack (100 guesses/second)
  - Offline Attack (1 billion guesses/second)
  - GPU Attack (1 trillion guesses/second)

### Security Detection
- 🔍 **Repeated Pattern Detection** - Identifies repeated characters/sequences
- 🔍 **Keyboard Sequence Detection** - Warns about "qwerty", "123456" patterns
- 🔍 **Dictionary Word Detection** - Flags common dictionary words
- 🔍 **Common Password Detection** - Checks against 100+ most common passwords
- 🔍 **Consecutive Character Detection** - Finds alphabetic sequences

### Password Generator
- ⚡ **Random Password Generation** - Cryptographically random passwords
- ⚡ **Adjustable Length** - 8-64 character range with slider
- ⚡ **Customizable Options**:
  - Uppercase letters (A-Z)
  - Lowercase letters (a-z)
  - Numbers (0-9)
  - Special symbols (!@#$%^&*)
- ⚡ **Guaranteed Diversity** - Ensures at least one character from each selected type

### User Experience
- 🎨 **Dark Cybersecurity Theme** - Professional dark UI with neon accents
- 🎨 **Light Mode Support** - Optional light theme toggle
- 🎨 **Responsive Design** - Perfect on desktop, tablet, and mobile
- 🎨 **Smooth Animations** - Glassmorphism effects and micro-interactions
- 🎨 **Matrix Rain Animation** - Ambient cybersecurity aesthetic
- 🎨 **Glowing Neon Accents** - Green (#00ff88) and Blue (#00c8ff) highlights

### Security & Privacy
- 🔒 **100% Client-Side Processing** - All analysis happens in your browser
- 🔒 **No Data Transmission** - Passwords never sent to any server
- 🔒 **No Password Storage** - Nothing is logged or cached
- 🔒 **Transparent Security** - Open-source, auditable code

### Accessibility
- ♿ **WCAG 2.1 Compliant** - Full accessibility support
- ♿ **Keyboard Navigation** - Complete keyboard support
- ♿ **Screen Reader Support** - ARIA labels and roles
- ♿ **High Contrast Mode** - Works with system preferences
- ♿ **Reduced Motion Support** - Respects prefers-reduced-motion

### Developer Features
- 💻 **Vanilla JavaScript** - No frameworks or dependencies
- 💻 **Clean Code Architecture** - Modular, well-commented code
- 💻 **CSS Variables** - Easy theme customization
- 💻 **Performance Optimized** - ~50KB total file size
- 💻 **Cross-Browser Compatible** - Works in all modern browsers

## 🛠️ Technical Stack

- **HTML5** - Semantic markup with accessibility support
- **CSS3** - Advanced features (CSS Grid, Flexbox, Variables, Animations)
- **JavaScript (ES6+)** - Modern vanilla JavaScript (no frameworks)
- **Performance** - Optimized bundle size and rendering

## 📋 System Requirements

- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- JavaScript enabled
- 4MB free disk space
- No additional dependencies or installation required

## 🚀 Quick Start

### Method 1: Direct Browser Access
1. Download or clone the repository
2. Open `index.html` in your web browser
3. Start using the password checker immediately

### Method 2: Local Server (Recommended for Development)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npm install -g http-server
http-server

# Using Ruby
ruby -run -ehttpd . -p8000
```
Then visit `http://localhost:8000`

### Method 3: Deployment
Deploy to any static hosting service:
- Netlify (recommended)
- Vercel
- GitHub Pages
- AWS S3
- Firebase Hosting

## 📚 Usage Guide

### Analyzing Passwords

1. **Enter Password**: Type or paste your password in the input field
2. **View Analysis**: Real-time analysis appears instantly
3. **Review Strength**: Check the strength bar and security score
4. **Examine Details**: Review entropy, crack time, and security tips
5. **Improve Password**: Use suggestions to strengthen your password

### Password Requirements

The checker validates these requirements:
- ✓ **Minimum 8 characters** - Basic security threshold
- ✓ **Uppercase Letter** - At least one A-Z
- ✓ **Lowercase Letter** - At least one a-z
- ✓ **Number** - At least one 0-9
- ✓ **Special Character** - At least one !@#$%^&*
- ⭐ **12+ Characters** - Bonus for excellent length

### Strength Levels

| Level | Score | Color | Recommendation |
|-------|-------|-------|-----------------|
| Very Weak | 0-19 | Red | Do not use |
| Weak | 20-39 | Orange | Poor security |
| Medium | 40-59 | Yellow | Acceptable |
| Strong | 60-79 | Light Green | Good security |
| Very Strong | 80-100 | Green | Excellent security |

### Using the Password Generator

1. **Adjust Length**: Use the slider (8-64 characters)
2. **Select Types**: Check desired character types
3. **Generate**: Click "Generate Strong Password"
4. **Copy**: Click the copy button or use Ctrl+C
5. **Analyze**: Generated password is automatically analyzed

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `T` | Toggle dark/light theme |
| `V` | Show/hide password |
| `C` | Copy password to clipboard |
| `G` | Generate new password |
| `H` | Show help menu |

## 🔒 Security Metrics Explained

### Entropy (Bits)
- **Definition**: Measures randomness and unpredictability
- **Calculation**: `bits = length × log₂(charset_size)`
- **Good Level**: 50+ bits for basic security, 128+ for excellent
- **Why It Matters**: Higher entropy = harder to guess

### Time to Crack
Three attack scenarios are calculated:

**Online Attack (100 guesses/second)**
- Typical account lockout rate
- Includes network latency
- Most realistic for most services

**Offline Attack (1 billion guesses/second)**
- Password hashes (like from a database breach)
- Modern multi-core CPU power
- Represents worst-case if password leaks

**GPU Attack (1 trillion guesses/second)**
- High-end graphics cards
- Specialized cracking tools
- Maximum theoretical threat

### Character Set
Entropy depends on character variety:
- Lowercase only: 26 possibilities per character
- + Uppercase: 52 possibilities
- + Numbers: 62 possibilities
- + Symbols: 94 possibilities

## 🎨 Customization

### Theme Colors
Edit CSS variables in `style.css`:
```css
:root {
    --color-neon-green: #00ff88;   /* Primary accent */
    --color-neon-blue: #00c8ff;    /* Secondary accent */
    --color-bg-primary: #0d1117;   /* Dark background */
    /* ... more variables ... */
}
```

### Typography
Modify font families and sizes:
```css
:root {
    --font-mono: 'Courier New', monospace;     /* Code font */
    --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-size-base: 1rem;
    /* ... more typography ... */
}
```

### Animation Speed
Adjust transition durations:
```css
:root {
    --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-normal: 300ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 🔍 Detection Methods

### Common Passwords
The checker includes database of 100+ most common weak passwords:
- "password", "123456", "qwerty", "admin", etc.
- Case-insensitive comparison
- Exact match detection

### Keyboard Sequences
Detects predictable patterns:
- "qwerty", "asdfgh", "zxcvbnm"
- "123456", "654321", "1234567"
- Sequential key patterns

### Dictionary Words
Scans for common dictionary words:
- English words (especially 4+ characters)
- Case-insensitive detection
- Partial word matching

### Pattern Algorithms
- **Repeated Characters**: Regex `/(.)\1{2,}/g`
- **Consecutive Chars**: ASCII code sequence detection
- **Repeated Substrings**: Mathematical frequency analysis

## 📊 Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Opera | 76+ | ✅ Full |
| IE 11 | Any | ❌ Not supported |

## ⚡ Performance

- **Initial Load**: < 100ms
- **Real-time Analysis**: < 50ms per keystroke
- **Bundle Size**: ~50KB (HTML + CSS + JS combined)
- **No Dependencies**: Pure vanilla JavaScript
- **Memory Usage**: < 5MB RAM

## 🔐 Security Best Practices

### For Users:
1. ✅ Use unique passwords for each account
2. ✅ Never reuse passwords across websites
3. ✅ Use 12+ characters minimum
4. ✅ Include mixed character types
5. ✅ Enable two-factor authentication
6. ✅ Store passwords in password manager
7. ✅ Update passwords quarterly

### For Password Managers:
- KeePass (local, open-source)
- Bitwarden (cloud, open-source)
- 1Password (commercial)
- LastPass (commercial)

### For This Tool:
- Passwords are analyzed locally only
- Nothing is transmitted to servers
- Nothing is stored or logged
- Code is open-source and auditable

## 🧪 Testing

### Manual Testing Checklist
- [ ] Test all password strength levels
- [ ] Verify keyboard shortcuts
- [ ] Check responsive design on mobile
- [ ] Test accessibility with screen reader
- [ ] Verify theme toggle persistence
- [ ] Test password generator with all options
- [ ] Check copy-to-clipboard functionality
- [ ] Test in different browsers

### Example Test Passwords

```
Very Weak:     password, 123456, admin
Weak:          Pass@123
Medium:        MyPass123@
Strong:        K9$mP2#xL@qR
Very Strong:   7yT&k2pQx%vM9nL#3sH5jW
```

## 🐛 Troubleshooting

### Issue: Password analysis not updating
**Solution**: Ensure JavaScript is enabled in browser settings

### Issue: Copy button not working
**Solution**: Browser may require HTTPS for clipboard access. Use local file or HTTPS deployment.

### Issue: Theme not persisting
**Solution**: Check if localStorage is enabled in browser settings

### Issue: Keyboard shortcuts not responding
**Solution**: Ensure focus is not in an input field (except for specific shortcuts)

## 📁 File Structure

```
cyberguard/
├── index.html          # Main HTML structure (semantic markup)
├── style.css           # Styling (CSS variables, animations, responsive)
├── script.js           # JavaScript logic (analysis engine, UI control)
└── README.md           # This file
```

## 💡 Code Architecture

### PasswordChecker Class
Main application controller with methods for:
- Password analysis and validation
- Entropy calculation
- Advanced pattern detection
- UI updates and animations
- Event handling
- Local storage management

### Key Methods
- `analyzePassword()` - Main analysis engine
- `calculateEntropy()` - Shannon entropy calculation
- `performAdvancedAnalysis()` - Detection of patterns
- `updateSecurityScore()` - Comprehensive scoring
- `generatePassword()` - Secure random generation

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Additional language support
- Enhanced detection algorithms
- Performance optimizations
- Accessibility enhancements
- Bug fixes and improvements

## 📄 License

MIT License - Feel free to use, modify, and distribute

## 🙋 Support

For issues, questions, or suggestions:
1. Check the Help menu (press H)
2. Review keyboard shortcuts
3. Test in different browsers
4. Clear browser cache

## 📚 Educational Resources

### Understanding Password Security:
- [OWASP Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [NIST Digital Identity Guidelines](https://pages.nist.gov/800-63-3/)
- [EFF Diceware Guide](https://www.eff.org/dice)

### Cryptography:
- [Shannon Entropy Explained](https://en.wikipedia.org/wiki/Entropy_(information_theory))
- [Brute Force Attacks](https://en.wikipedia.org/wiki/Brute-force_attack)
- [Password Hashing Algorithms](https://en.wikipedia.org/wiki/Cryptographic_hash_function)

## 🎯 Future Roadmap

- [ ] Breach database integration (HaveIBeenPwned API)
- [ ] Passphrase generator mode
- [ ] Password history tracking (local storage)
- [ ] Biometric fingerprint strength analysis
- [ ] Multi-language support
- [ ] Native mobile apps
- [ ] Advanced visualization charts
- [ ] Export analysis as PDF
- [ ] Dark web mention monitoring simulation

## ⭐ Credits

Built with ❤️ as a professional cybersecurity project

---

## 🔐 Privacy Policy

**CyberGuard Privacy Statement:**

- No passwords are ever transmitted over the internet
- All analysis happens exclusively in your browser
- No user data is collected or stored
- No tracking cookies or analytics
- No third-party services
- You have complete control of your data

**Your passwords are your responsibility. Store them securely!**

---

## 📞 Contact & Support

For technical support or inquiries, please ensure you have:
- Browser and OS information
- Steps to reproduce any issues
- Expected vs actual behavior

---

**CyberGuard** - Your Password, Your Security. 🛡️

*Last Updated: 2024*
*Version: 1.0.0*
