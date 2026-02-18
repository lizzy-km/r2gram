# **App Name**: R2gram

## Core Features:

- User Authentication: Secure user authentication using Firebase Auth, supporting social logins (Google/Apple) and JWT-based sessions.
- Profile Management: Users can create and manage their profiles, including username, bio, and profile picture (stored in Cloudflare R2).
- Post Creation and Storage: Users can upload images/videos directly to Cloudflare R2 via presigned URLs, with metadata stored in Firestore.
- Media Optimization: Images and videos are optimized on-the-fly using Cloudflare Images, serving different sizes based on the viewing context (e.g., thumbnails vs. full-screen).
- Social Feed: A personalized feed that aggregates posts from followed users. Fan-out on write ensures a fast read experience.
- Follow/Unfollow: Users can follow and unfollow other users. Number of followers and following count maintained on the user document.
- AI Caption Suggestions: Suggest relevant captions and hashtags for the post, using a generative AI tool to enhance user engagement.

## Style Guidelines:

- Primary Background: Pure White (`#FFFFFF`) for Light Mode; Deep Black (`#000000`) for Dark Mode. Avoid 'off-blacks' or grays to ensure OLED screens have perfect contrast.
- Accent Color: Instagram Blue (`#0095F6`) for 'Follow' buttons and links.
- Surface Color: Light Gray (`#FAFAFA`) for search bars or background fills in Light Mode.
- iOS: San Francisco (System Default).
- Android: Roboto or Inter.
- Rules: Use Semibold for usernames and Regular for captions. Font size for body text should be 14px; usernames should be 14px - 16px.
- Feed Image: Aspect Ratio 4:5 (1080x1350) Vertical scroll, edge-to-edge width.
- Story Circle 64x64px with 2px padding Gradient border if 'Unseen' (`#f9ce34`, `#ee2a7b`, `#6228d7`).
- Action Icons 24x24px (Outline style) Change to 'Filled' on active state (e.g., Liked heart).
- Post Padding 12px horizontal gutter Ensures text doesn't touch the screen edge.
- Border Radius 8px for buttons/cards Minimal rounding; avoid 'pill' shapes for main feed items.
- Haptic Feedback: Trigger a 'Light Impact' haptic on a double-tap to like.
- The 'Pop' Effect: When a user likes a post, the heart icon should scale up to 1.2x and then spring back to 1.0x using a Spring Timing Function (Damping 0.5, Stiffness 100).
- Skeleton Screens: While Firebase is fetching data, show 'Skeleton' gray boxes instead of a spinning loader. This makes the app feel faster than it actually is.
- Avatar Style: Always request a cropped square from R2: media.app.com/cdn-cgi/image/width=150,height=150,fit=crop,format=webp/{r2_key}
- Feed Quality: Use format=auto and quality=80 to balance crisp visuals with low data usage.
- Blur-up Loading: Store a tiny Base64 string (5x5 pixels) of the image in Firestore. Display this blurred version as a background-image while the high-res file loads from R2.
- The Tab Bar: 5-tab system (Home, Search, Create, Reels, Profile).
- The 'Create' Drawer: The '+' button should trigger a Bottom Sheet (not a new page), allowing users to quickly choose between 'Post,' 'Story,' or 'Reel.'