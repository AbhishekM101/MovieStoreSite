# Abhi's Movie-Themed Portfolio

A cinematic React portfolio showcasing your Movie Store project with movie theater aesthetics and interactive effects.

## Features

🎬 **Movie Theater Theme**
- Dark background with gold and red accents
- Film strip borders and popcorn decorations
- Cinematic shadows and glows
- Movie theater ambiance effects

🎭 **Interactive Elements**
- Clickable photo with rotation effect
- Expandable question sections
- Interactive video player with hover controls
- Animated popcorn decoration
- Smooth scroll animations

🎨 **Modern React Features**
- TypeScript for type safety
- Framer Motion for smooth animations
- Responsive design for all devices
- Component-based architecture
- CSS animations and transitions

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Customization

### Replace Placeholders

Edit the following placeholders in the components:

- `{{YOUR_DESCRIPTION_PLACEHOLDER}}` - Your personal description
- `{{QUESTION_1_TITLE_PLACEHOLDER}}` - First question title
- `{{QUESTION_1_ANSWER_PLACEHOLDER}}` - First question answer
- `{{QUESTION_2_TITLE_PLACEHOLDER}}` - Second question title
- `{{QUESTION_2_ANSWER_PLACEHOLDER}}` - Second question answer
- `{{VIDEO_CAPTION_PLACEHOLDER}}` - Video caption

### Assets

Your assets are already in place:
- `public/me.jpg` - Your photo
- `public/demo.mp4` - Your demo video

## Project Structure

```
src/
├── components/
│   ├── AnimatedHeader.tsx      # Animated header with entrance effects
│   ├── AnimatedSection.tsx     # Reusable animated section wrapper
│   ├── AboutSection.tsx        # About section with photo
│   ├── QuestionSection.tsx     # Expandable question sections
│   ├── VideoSection.tsx        # Interactive video player
│   └── Decorations.tsx         # Movie-themed decorations
├── styles/
│   └── App.css                 # Main styles with movie theme
└── App.tsx                      # Main app component
```

## Interactive Features

- **Photo Click**: Click your photo to see a rotation effect
- **Question Toggle**: Click questions to expand/collapse answers
- **Video Controls**: Hover over video to show controls, click to play/pause
- **Popcorn Animation**: Click the popcorn for a spin effect
- **Scroll Animations**: Sections animate in as you scroll

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Technologies Used

- React 18 with TypeScript
- Framer Motion for animations
- CSS3 with modern features
- HTML5 Video API
- Intersection Observer API for scroll effects

Enjoy your cinematic portfolio! 🍿🎬