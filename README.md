# LawfulCart: An E-commerce Website Guided by UX Laws

Welcome to LawfulCart! This is a modern e-commerce website built with Next.js that demonstrates the practical application of key UX (User Experience) laws to create a more intuitive, efficient, and enjoyable shopping experience. The project uses a GenAI-powered feature for personalized recommendations.

## Core Features

-   **Enhanced Product Discovery**: Streamlined product search and category filters.
-   **Familiar Interface**: Intuitive and consistent navigation and shopping cart functionality.
-   **Simplified Actions**: Prominent, easy-to-click buttons and interactive elements.
-   **Personalized Recommendations**: AI-driven product suggestions that adapt to user behavior.
-   **Clear Visual Hierarchy**: A clean, organized layout that's easy to understand.
-   **Animated Transitions**: Smooth animations that guide the user and improve perceived performance.

## Getting Started

To get this project up and running on your local machine, follow these simple steps.

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env.local` in the root of your project and add your Google AI API key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).
    ```
    GOOGLE_API_KEY=your_google_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## UX Laws Applied in LawfulCart

This website was designed with four key UX laws in mind. Here's how they are applied:

### 1. Jakob's Law
**"Users spend most of their time on other sites. This means they prefer your site to work the same way as all the other sites they already know."**

-   **Familiar Layout**: LawfulCart uses a standard e-commerce structure: a header with navigation and a cart icon at the top, a main content area for products, and a footer. This predictability makes it easy for users to navigate.
-   **Conventional Icons**: The use of a recognizable shopping cart icon in the top-right corner means users instantly know where to find their selected items.
-   **Standard Cart/Checkout Flow**: The process of adding items to a cart and viewing them in a side panel is a widely adopted pattern, reducing the learning curve.

### 2. Hick's Law
**"The time it takes to make a decision increases with the number and complexity of choices."**

-   **Product Categorization**: On the main page, products are organized into a few simple categories (`All`, `Music`, `Electronics`, `Home`). Users can click these tabs to filter the products, which simplifies the process of finding what they want without being overwhelmed by the entire catalog.
-   **Simplified Navigation**: The header contains a minimal number of navigation links, preventing choice paralysis and guiding users to the most important sections of the site.

### 3. Fitts's Law
**"The time to acquire a target is a function of the distance to and size of the target."**

-   **Large, Prominent Buttons**: Key call-to-action buttons like "Add to Cart" and "Proceed to Checkout" are large, have a high-contrast accent color, and are placed in predictable locations, making them easy and fast to click.
-   **Easily Clickable Elements**: Product cards are large, clickable targets. The shopping cart icon in the header is also sufficiently large and spaced from other elements to be easily tapped or clicked.

### 4. Weber's Law
**"The just-noticeable difference between two stimuli is proportional to the magnitude of the stimuli."**

-   **AI-Powered Personalization**: The "Just For You" section on the homepage is a practical application of this law. It uses a GenAI model to analyze a user's browsing and purchase history and provides personalized recommendations. The recommendations change subtly over time, adapting to the user's evolving tastes without being jarring or random. This makes the suggestions feel more natural and genuinely helpful.
-   **Subtle Animations**: UI animations and transitions are designed to be smooth and non-disruptive, providing visual feedback without overwhelming or distracting the user.

You can learn more by visiting the [/ux-laws-explained](/ux-laws-explained) page on the website.
