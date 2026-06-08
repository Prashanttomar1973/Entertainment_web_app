# Entertainment Web App

A responsive, frontend-only web application for discovering and bookmarking movies and TV series. This project features a simulated authentication system, real-time search, and bookmarking functionality, built with HTML, CSS, JavaScript, and Tailwind CSS.

## Features

- **User Authentication (Simulated)**: 
  - Login system utilizing `localStorage` to save user credentials.
  - New users are automatically registered upon first login.
  - Securely handles user sessions (prevents unauthorized access to content without logging in).
- **Media Discovery**: 
  - Browse trending and recommended movies and TV series.
  - Dedicated pages for "Movies" and "TV Series" to filter content by category.
- **Search Functionality**: 
  - Real-time search by title across all available media.
- **Bookmarking System**: 
  - Logged-in users can bookmark their favorite shows and movies.
  - Bookmarks are persisted in `localStorage` uniquely for each user.
  - Dedicated "Bookmarks" page to view all saved items.
- **Responsive Design**: 
  - Fully responsive layout that adapts to different screen sizes, powered by Tailwind CSS.
  - Custom scrollbars for horizontal scroll containers.
- **Accessibility**: 
  - Keyboard navigation support for menu items and interactive elements.
  - ARIA labels and semantic HTML tags.

## Technologies Used

- **HTML5**: Semantic structure.
- **CSS3**: Custom styling, scrollbars, and modal transitions.
- **JavaScript (ES6+)**: Core application logic, DOM manipulation, state management, and `localStorage` interactions.
- **Tailwind CSS**: Utility-first CSS framework (included via CDN) for rapid UI development and responsive design.

## Project Structure

```
Entertainment_Web_App/
│
├── style1.css      # Custom CSS styles (scrollbars, modal transitions, utilities)
│
├── script.js       # Main application logic, state management, and mock data
│
├── index.html          # Main HTML entry point
└── README.md           # Project documentation
```

## Setup and Usage

This is a static frontend project with no build steps or backend required. 

1. **Clone or Download** the repository to your local machine.
2. **Open `index.html`** in any modern web browser.
   - *Tip: You can also use an extension like "Live Server" in VS Code to serve the project locally.*
3. **Login**: Click on the user profile icon in the bottom-left corner to log in. Since the authentication is simulated, you can enter any username and password to create an account and log in.
4. **Explore**: Once logged in, you can search for media, filter by categories using the side navigation, and bookmark your favorite titles.

## Future Enhancements

- Integrate a real backend database (e.g., Firebase, MongoDB) for user authentication and bookmark persistence.
- Fetch media data from an external API like TMDB (The Movie Database) instead of using hardcoded mock data.
- Add detailed media pages containing cast, trailers, and reviews.
