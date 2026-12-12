# AI Usage Declaration — AstroSphere

## Introduction

AI tools were used during the development of AstroSphere to support learning, project planning, user interface design, code implementation, debugging and testing.

## AI Tools Used

| AI Tool | Purpose |
|---|---|
| ChatGPT | Learning concepts, planning development phases, generating prompts, troubleshooting and documentation |
| GitHub Copilot | Code generation, implementation, debugging and automated testing |
| Figma AI | User interface design and visual prototyping |

## How AI Was Used

I divided the application development into separate phases and used AI assistance to implement and understand each feature.

AI assistance was used for:

- Understanding React Native and Expo.
- Creating the application architecture and folder structure.
- Designing reusable UI components.
- Implementing navigation.
- Integrating DummyJSON authentication.
- Integrating the Spaceflight News API.
- Implementing Redux Toolkit and RTK Query.
- Implementing persistent favourites.
- Developing personal notes and photo attachments.
- Supporting automated testing and debugging.

## Corrections Made to AI-Generated Output

### Correction 1 — User Profile Information

The initial authentication implementation displayed the username instead of the user's full name.

I identified this issue during manual testing and requested a correction to properly map the user's first name, last name and profile information from the DummyJSON API response.

This improved the accuracy of the displayed profile information.

### Correction 2 — Astronomy Article Filtering

The initial API integration displayed articles related to aircraft compressors, turbines and aeronautical engineering.

I identified that these articles were not sufficiently relevant to the application's astronomy-focused purpose.

I requested changes to the filtering logic to prioritize astronomy, planets, galaxies, space exploration and scientific discoveries.

### Correction 3 — Favourites Persistence

During manual testing, I noticed that saved favourite articles disappeared after restarting the application and logging in again.

I identified this problem and requested the implementation of persistent storage using AsyncStorage.

After the correction, I tested the application again and confirmed that saved favourites remained available.

## Manual Verification

I manually reviewed the application interface and tested the main application flows during development.

I checked navigation, authentication, article display, favourites and personal journal functionality. I also used TypeScript, ESLint and automated testing tools to support code quality verification.

## Responsibility

Although AI tools supported development, I am responsible for understanding, reviewing, testing and maintaining the submitted application.

AI-generated suggestions were evaluated and corrected when necessary to meet the assignment requirements.

## Conclusion

AI tools helped me learn mobile application development and implement AstroSphere through a structured, feature-based development process.