# Royal Dream Events - Component-Based Website

A modern, component-based website for Royal Dream Events built with vanilla JavaScript, Bootstrap 5, and PHP. This project provides a clean, organized structure that's easy to maintain and works perfectly with GoDaddy shared hosting.

## 🎯 Project Overview

Royal Dream Events specializes in creating magical memories through event planning services including princess parties, baby showers, corporate events, and more. This website showcases their services with a beautiful, responsive design.

## 🚀 Features

- **Component-Based Architecture**: Modular JavaScript components for easy maintenance
- **Responsive Design**: Mobile-first design using Bootstrap 5
- **Modern UI/UX**: Beautiful gradients, animations, and interactive elements
- **Contact Form**: Functional PHP contact form with spam protection
- **SEO Optimized**: Semantic HTML and proper meta tags
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Performance**: Optimized images, lazy loading, and efficient code

## 📁 Project Structure

```
royaldreamevents.com/
├── index.html                 # Main HTML file
├── contact-form.php          # PHP contact form handler
├── css/
│   └── style.css            # Custom styles and theme
├── js/
│   ├── components/          # JavaScript components
│   │   ├── header.js       # Navigation header
│   │   ├── hero.js         # Hero section
│   │   ├── services.js     # Services showcase
│   │   ├── about.js        # About section
│   │   ├── gallery.js      # Event gallery
│   │   ├── contact.js      # Contact form
│   │   ├── footer.js       # Footer
│   │   └── modals.js       # Modal dialogs
│   └── main.js             # Main application script
├── images/                  # Image assets (to be added)
├── logs/                   # Contact form logs
└── README.md              # This file
```

## 🛠 Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Styling**: Bootstrap 5, Custom CSS with CSS Variables
- **Fonts**: Google Fonts (Raleway, Roboto)
- **Icons**: FontAwesome 6
- **Backend**: PHP (for contact form)
- **Analytics**: Ready for Google Analytics integration

## 🎨 Design System

### Color Palette
- **Primary**: Royal Purple (#6B46C1)
- **Secondary**: Deep Purple (#553C9A)
- **Accent**: Light Purple (#A78BFA)
- **Neutral**: Rose Gold (#F3E8E8), Champagne (#F7E7CE)

### Typography
- **Headings**: Raleway (300, 400, 600, 700)
- **Body**: Roboto (300, 400, 500, 600, 700)

## 🚀 Getting Started

### For Development

1. **Open index.html** in a web browser or serve with a local server
2. **Edit components** in the `js/components/` directory
3. **Customize styles** in `css/style.css`

### For Production (GoDaddy Hosting)

1. **Upload all files** to your GoDaddy hosting directory
2. **Update email settings** in `contact-form.php`
3. **Create logs directory** with write permissions
4. **Test contact form** functionality

## 📝 Component Documentation

Each component is self-contained and handles its own functionality:

- **Header**: Navigation with smooth scrolling
- **Hero**: Eye-catching intro with call-to-action
- **Services**: Showcases event planning services
- **About**: Company information and testimonials
- **Gallery**: Event portfolio with filtering
- **Contact**: Comprehensive contact form
- **Footer**: Company links and information
- **Modals**: Interactive dialogs and forms

## 🔧 Customization

### Adding New Services
Edit the `services` array in `services.js` and add corresponding info in `modals.js`

### Changing Colors
Update CSS variables in `css/style.css`

### Contact Form Configuration
Update email settings in `contact-form.php`

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design for all screen sizes

## 📄 License

This project is proprietary to Royal Dream Events. All rights reserved.

---

**Royal Dream Events** - Creating Magical Memories ✨
