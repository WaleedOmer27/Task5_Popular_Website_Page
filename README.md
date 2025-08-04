# Spotify Webpage Clone

This project is a modern and interactive clone of a portion of the Spotify interface, focused on showcasing albums in a horizontally scrollable layout with modal functionality.

---

## 🔗 Website Chosen

**Spotify** — one of the world’s leading music streaming platforms. The original site is known for its clean, dark-themed aesthetic with bright green highlights and a sleek, intuitive user experience. This clone mimics that design while adding a few enhancements.

---

## 🛠️ Tools Used

- **HTML5** — For structuring the webpage
- **CSS3** — For styling the layout, scroll behavior, and modal
- **JavaScript (Vanilla)** — For interactivity (album modal popups)
- **Responsive Design Techniques** — To ensure the layout adapts across screen sizes

---

## 🎨 Design Enhancements Made Compared to the Original

- **Horizontal Scroll for Albums**  
  Albums are displayed in a modern, responsive horizontally scrollable container, optimized for both desktop and mobile devices.

- **Custom Modal Popups**  
  Clicking on an album opens a styled modal that displays the album's image, title, and artist name — a feature not found directly in Spotify’s homepage UI.

- **Smooth Scroll Behavior**  
  Native horizontal scroll behavior is enhanced with `scroll-behavior: smooth` and `scroll-padding` for a more polished user experience.

- **Custom Scrollbar Styling**  
  The scrollbar was styled using `scrollbar-color` and `::-webkit-scrollbar` to match Spotify’s branding colors.

- **Responsive Layouts and Button Transitions**  
  Button animations and media queries help the site adapt gracefully to different screen sizes.

---

## 🚧 Challenges Faced

- **Scrollbar Customization Limits**  
  Native scrollbar behavior is handled differently across browsers. Ensuring it looked consistent and responsive required testing with both Firefox and Chrome.

- **Modal Alignment and Behavior**  
  Making the modal both responsive and visually aligned took multiple iterations, especially to make it work across various viewport sizes and devices.

- **Maintaining Clean Layout without Frameworks**  
  The entire UI was built without using any CSS frameworks like Bootstrap or Tailwind, so spacing, alignment, and responsiveness had to be handled manually using raw CSS.

- **Image Responsiveness**  
  Ensuring all album images retained quality and didn’t stretch or overflow their containers on mobile required fine-tuning `object-fit` and `clamp()` sizing logic.

---

## 📁 Project Structure

```
/project-folder
│
├── index.html           # Main HTML file
├── style.css            # CSS styling file
├── script.js            # JavaScript for modal functionality
├── /img                 # Folder containing album images
└── README.md            # This file
```

---

## 📸 Preview

> The webpage opens with a hero section followed by an interactive "Your Albums" section with scrollable cards. Clicking any album opens a modal with album details.

---

## 📌 Future Improvements

- Add a search bar to filter albums dynamically
- Integrate music preview with Spotify API
- Improve mobile-first layout with collapsible navbars

---

## 👤 Author

Created as a UI/UX design enhancement project for educational/demo purposes.