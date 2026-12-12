# 🌌 AstroSphere

### Space & Science Discovery Mobile Application with Personal Notes and Photos

![React Native](https://img.shields.io/badge/React_Native-Mobile-blue)
![Expo](https://img.shields.io/badge/Expo-Framework-black)
![TypeScript](https://img.shields.io/badge/TypeScript-Language-blue)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-State_Management-purple)
![Jest](https://img.shields.io/badge/Jest-Testing-green)

**Discover. Explore. Save. Remember.**

---

## 1. Assignment Information

| Information | Details |
|---|---|
| Module | IN3210 – Mobile Applications Development |
| Assignment | Assignment 2 – Build Your Own Discovery App |
| Index Number | 234147T |
| Domain | Space & Science |
| Twist | Personal Notes & Photos |
| Application Name | AstroSphere |
| University | University of Moratuwa |

---

## 2. Project Overview

AstroSphere is a cross-platform mobile application developed using
React Native, Expo and TypeScript.

The application allows users to discover space and science news,
explore astronomical discoveries, save favourite articles and
maintain personal journal entries with notes and photos.

AstroSphere retrieves real articles from the Spaceflight News API
and uses DummyJSON for user authentication.

The application provides a consistent and responsive user interface
with a space-inspired design.

---

## 3. Project Objectives

- Develop a cross-platform mobile application.
- Integrate real data from a public REST API.
- Implement user authentication and input validation.
- Provide smooth navigation between application screens.
- Manage shared application state using Redux Toolkit.
- Implement persistent local storage.
- Allow users to attach personal notes and photos to favourite articles.
- Maintain reusable, readable and testable code.

---

## 4. Application Features

### User Authentication

- User login using DummyJSON.
- Simulated user registration.
- Input validation.
- Password visibility toggle.
- Secure authentication token storage on mobile devices.
- Personalized user profile.
- Logout functionality.
- Protected application routes.

### Space and Science Discovery

- Retrieve real articles from the Spaceflight News API.
- Astronomy-focused article filtering.
- Featured article display.
- Article images, titles and summaries.
- Publication dates and news sources.
- Article details screen.
- Access to original article websites.
- Loading, error, offline and empty states.

### Favourites

- Add articles to favourites.
- Remove articles from favourites.
- View saved articles on a separate screen.
- Synchronize favourite status across screens.
- Prevent duplicate favourites.
- Preserve favourites after restarting the application.
- Maintain separate favourites for authenticated users.

### Personal Notes and Photos

- Add personal notes to favourite articles.
- Edit and delete existing notes.
- Capture photos using the device camera.
- Select photos from the gallery.
- Preview attached photos.
- Replace and remove photos.
- Handle camera and gallery permissions.
- Preserve notes and photos across application restarts.
- Display saved journal entries on the Article Details screen.

### User Profile and Appearance

- Display authenticated user information.
- Display profile image and username.
- Light and dark theme options.
- Persistent theme preference.
- Logout functionality.

---

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile application development |
| Expo | Development environment and mobile testing |
| TypeScript | Type-safe application development |
| Expo Router | Screen navigation and routing |
| Redux Toolkit | Application state management |
| RTK Query | API requests and caching |
| DummyJSON | User authentication and simulated registration |
| Spaceflight News API | Real space and science articles |
| AsyncStorage | Persistent favourites and personal notes |
| Expo SecureStore | Secure authentication token storage |
| Expo ImagePicker | Camera and gallery access |
| Expo FileSystem | Persistent mobile photo storage |
| Feather Icons | Consistent application icons |
| Jest | Automated unit testing |
| ESLint | Code quality and coding standards |
| Figma | User interface design |
| Git and GitHub | Version control and source code management |

---

## 6. Application Architecture

AstroSphere follows a feature-based architecture that separates
the user interface, navigation, state management, API communication
and persistent storage.

```mermaid
flowchart TD
    A[React Native UI] --> B[Expo Router]
    A --> C[Redux Toolkit]
    C --> D[RTK Query]
    D --> E[Spaceflight News API]
    A --> F[Authentication Service]
    F --> G[DummyJSON API]
    F --> H[Expo SecureStore]
    C --> I[AsyncStorage]
    A --> J[Expo ImagePicker]
    J --> K[Expo FileSystem]
```

### Architecture Components

- **Presentation Layer:** Application screens and reusable UI components.
- **Navigation Layer:** Expo Router and typed route parameters.
- **State Management Layer:** Redux Toolkit and RTK Query.
- **API Layer:** DummyJSON and Spaceflight News API.
- **Storage Layer:** AsyncStorage, SecureStore and FileSystem.
- **Testing Layer:** Jest unit tests and manual application testing.

---

## 7. Project Structure

The main project folders are organized as follows:

```text
AstroSphere/
│
├── assets/
├── screenshots/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── services/
│   ├── store/
│   ├── storage/
│   ├── theme/
│   ├── types/
│   └── utils/
│
├── tests/
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── eslint.config.js
├── README.md
└── AI_USAGE.md
```

### Folder Responsibilities

| Folder | Responsibility |
|---|---|
| assets | Application images and static resources |
| app | Application routes and navigation layouts |
| components | Reusable user interface components |
| features | Feature-specific screens and functionality |
| services | API communication and application services |
| store | Redux state management |
| storage | Persistent storage functionality |
| theme | Centralized design tokens |
| types | TypeScript type definitions |
| utils | Validation and reusable utility functions |
| tests | Automated tests |
| screenshots | Application screenshots |

---

## 8. API Integration

### DummyJSON API

DummyJSON is used for user authentication and simulated registration.

Base URL:

https://dummyjson.com

| Endpoint | Method | Purpose |
|---|---|---|
| /auth/login | POST | Authenticate user |
| /users/add | POST | Simulate registration |
| /auth/me | GET | Retrieve authenticated user |
| /auth/refresh | POST | Refresh authentication tokens |

### Spaceflight News API

The Spaceflight News API provides real space and science articles.

Base URL:

https://api.spaceflightnewsapi.net/v4/

| Endpoint | Method | Purpose |
|---|---|---|
| /articles/ | GET | Retrieve articles |
| /articles/{id}/ | GET | Retrieve individual article details |

Article information includes:

- Article ID
- Title
- Summary
- Image URL
- News source
- Publication date
- Original article URL

The application filters retrieved content to prioritize astronomy,
space exploration, planets, galaxies and scientific discoveries.

---

## 9. State Management

AstroSphere uses Redux Toolkit to manage shared application state.

Redux Toolkit helps maintain consistent data across application
screens, particularly authentication, favourites and personal
journal functionality.

RTK Query is used for:

- Fetching articles from the API.
- Caching API responses.
- Managing loading states.
- Handling API errors.
- Refreshing retrieved data.

This approach reduces duplicated API logic and improves
application maintainability.

---

## 10. Data Persistence and Security

Different storage mechanisms are used according to the type of data.

| Data | Storage Mechanism |
|---|---|
| Authentication tokens | Expo SecureStore |
| Favourite articles | AsyncStorage |
| Personal notes | AsyncStorage |
| Journal photo references | Persistent local storage |
| Mobile photo files | Expo FileSystem |
| Theme preference | AsyncStorage |
| API article cache | RTK Query |

Authentication tokens are stored securely on supported mobile devices.

Passwords are not stored locally.

Favourites and journal entries are associated with the authenticated
user and can be restored after application restarts.

---

## 11. Compulsory Twist – Personal Notes and Photos

According to my index number, the assigned twist is Personal Notes
and Photos.

This feature allows users to create personal journal entries
associated with their favourite articles.

### User Workflow

1. Log into the application.
2. Discover a space or science article.
3. Open the Article Details screen.
4. Add the article to favourites.
5. Open the Personal Journal.
6. Enter a personal note.
7. Capture a photo or choose one from the gallery.
8. Save the journal entry.
9. Restart the application.
10. Access the previously saved note and photo.

Users can also edit or delete their existing journal entries.

---

## 12. Application Navigation

The application uses Expo Router for navigation.

```mermaid
flowchart TD
    A[Login] --> B[Registration]
    B --> A
    A --> C[Home]
    C --> D[Article Details]
    C --> E[Favourites]
    C --> F[Profile]
    E --> D
    D --> G[Personal Journal]
    F --> H[Logout]
    H --> A
```

The application includes separate authentication routes,
bottom tab navigation and article details navigation.

Article Details and Personal Journal screens receive article IDs
through typed route parameters.

---

## 13. UI Design

The application uses a modern space-inspired design with reusable
components and centralized theme tokens.

### Dark Theme Colour Palette

| Design Element | Colour |
|---|---|
| Background | #0B1120 |
| Card Background | #172238 |
| Primary Colour | #7C3AED |
| Accent Colour | #38BDF8 |
| Primary Text | #F8FAFC |
| Secondary Text | #94A3B8 |

The design focuses on:

- Consistent colours and typography.
- Responsive mobile layouts.
- Reusable UI components.
- Feather icons.
- Accessible touch targets.
- Clear loading and error messages.
- Consistent navigation.

### Figma Design

[View AstroSphere Figma Design](https://www.figma.com/design/0ffSKy8LQrHZie0hWqdRQh/Untitled?node-id=0-1)

---

## 14. Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Expo Go on your mobile device

### Step 1 – Clone the Repository

```bash
git clone https://github.com/NooraRafiuddeen/AstroSphere.git
```

### Step 2 – Navigate to the Project

```bash
cd AstroSphere
```

### Step 3 – Install Dependencies

```bash
npm install
```

### Step 4 – Start the Application

```bash
npx expo start
```

### Step 5 – Run on a Mobile Device

1. Install Expo Go on your mobile phone.
2. Connect the laptop and mobile phone to the same network.
3. Open Expo Go.
4. Scan the QR code displayed in the terminal.
5. Open AstroSphere.

### Alternative Connection

If the local network connection does not work:

```bash
npx expo start --tunnel
```

### Run on a Web Browser

```bash
npx expo start --web
```

Web preview is useful for development and interface testing.
Native mobile features should be verified using a physical device.

---

## 15. Demo Login Credentials

Use the following predefined DummyJSON account:

| Field | Value |
|---|---|
| Username | emilys |
| Password | emilyspass |
| User | Emily Johnson |

### Registration Note

DummyJSON registration is simulated.

Newly registered accounts are not permanently added to the
DummyJSON server. Therefore, predefined DummyJSON accounts
must be used for actual login testing.

---

## 16. Testing

Jest is used to test application logic and improve code reliability.

The testing areas include:

- Login input validation.
- Registration validation.
- Favourites management.
- Duplicate favourite prevention.
- Personal journal management.

### Run Automated Tests

```bash
npm test
```

### TypeScript Validation

```bash
npx tsc --noEmit
```

### ESLint Validation

```bash
npx eslint .
```

### Expo Compatibility Check

```bash
npx expo-doctor
```

### Manual Testing

The application was manually reviewed during development to check
authentication, navigation, API data display, favourites,
personal journal functionality and data persistence.

Native camera, gallery, permissions and secure storage should also
be verified on a physical mobile device.

---

## 17. Bonus Feature

AstroSphere includes light and dark appearance options.

Users can switch between themes through the Profile screen.

The theme preference is stored locally using AsyncStorage so that
the selected appearance can be restored after restarting
the application.

---

## 18. Key Decisions

### Decision 1 – Selecting Expo

I selected Expo instead of React Native CLI because Expo simplifies
the development environment and supports mobile testing without
installing Android Studio locally.

This was useful because my laptop has limited storage and I was
developing my first React Native mobile application.

### Decision 2 – Using Redux Toolkit and RTK Query

I selected Redux Toolkit because several screens need access to
shared application data.

RTK Query simplifies fetching, caching and managing API responses.
It also provides a structured way to handle loading and error states.

### Decision 3 – Using Separate Storage Mechanisms

I selected SecureStore for authentication tokens because they
contain sensitive authentication information.

AsyncStorage is used for favourites, personal notes and preferences.
FileSystem is used for persistent mobile photo storage.

This separates sensitive data from ordinary application data.

### Decision 4 – Feature-Based Architecture

I organized the application into separate features, services,
components and storage modules.

This improves code readability, maintainability, reusability and
testability.

### Decision 5 – Astronomy-Focused Content Filtering

During API integration, I noticed that some retrieved articles
were related to aircraft engines and aeronautical engineering.

I refined the article filtering to prioritize astronomy and space
science content, making the application more relevant to its purpose.

---

## 19. Application Screenshots

### Authentication and Home

| Login | Registration | Home |
|---|---|---|
| ![Login](screenshots/login.png) | ![Registration](screenshots/register.png) | ![Home](screenshots/home.png) |

### Article Details, Favourites and Journal

| Article Details | Favourites | Personal Journal |
|---|---|---|
| ![Details](screenshots/details.png) | ![Favourites](screenshots/favourites.png) | ![Journal](screenshots/journal.png) |

### Personal Journal Details and Profile

| Details with Journal | Profile | Light Mode |
|---|---|---|
| ![Journal Details](screenshots/details-with-journal.png) | ![Profile](screenshots/profile.png) | ![Light Mode](screenshots/light-mode.png) |

---

## 20. Version Control

Git and GitHub were used throughout the development process.

The project was developed using feature-based branches and
meaningful commits.

| Branch | Purpose |
|---|---|
| main | Stable application |
| feature/ui-design | UI development |
| feature/navigation | Navigation implementation |
| feature/authentication | Authentication |
| feature/api-integration | Redux and API integration |
| feature/favourites | Favourites persistence |
| feature/personal-journal | Personal notes and photos |
| feature/testing | Automated testing and bonus feature |
| docs/project-documentation | Project documentation |

Completed features were reviewed and merged into the main branch.

---

## 21. Known Limitations

- DummyJSON registration is simulated.
- Newly registered accounts cannot be used for permanent login.
- Internet access is required to retrieve new space articles.
- Locally saved data is not synchronized between different devices.
- Native mobile and web platforms have different storage and
  permission capabilities.
- Article availability depends on the external public API.

---

## 22. Future Improvements

- Permanent user registration using a production backend.
- Cloud database integration.
- Cloud synchronization of favourites and journal entries.
- Advanced article search and filtering.
- Push notifications for new astronomical discoveries.
- Google Play Store and Apple App Store distribution.

---

## 23. AI Usage

AI tools were used to support learning, planning, design,
implementation, debugging and documentation.

For detailed information about AI usage and corrections made
during development, refer to:

[AI_USAGE.md](AI_USAGE.md)

---

## 24. References

- [React Native](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [DummyJSON](https://dummyjson.com/)
- [Spaceflight News API](https://www.spaceflightnewsapi.net/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Jest](https://jestjs.io/)
- [Figma](https://www.figma.com/)

---

## 25. Author

**Index Number:** 234147T

**Module:** IN3210 – Mobile Applications Development

**University:** University of Moratuwa

**Project:** AstroSphere
### Test Results

| Check | Result |
|---|---|
| Jest Test Suites | 4/4 passed |
| Jest Unit Tests | 6/6 passed |
| TypeScript | 0 errors |
| ESLint | 0 errors, 4 warnings |
---

*Discover the universe, one article at a time.*