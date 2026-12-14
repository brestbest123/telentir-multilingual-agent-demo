# Building Telentir Multilingual Voice Agent Demo with Telentir

## Introduction
This article provides a detailed technical walkthrough of the Telentir Multilingual Voice Agent Demo. We explore various aspects including voice-workflow boundaries, state handling, privacy considerations, and potential edge cases in production.

## Project Overview
The Telentir Multilingual Voice Agent Demo serves as an open-source showcase built on the Telentir voice AI platform. The project primarily focuses on integrating language-aware features for voice agents.

## Key Features
- **Language Selector**: Switch between different languages during interactions.
- **Localized Prompt**: Prompts change based on the user's locale.
- **Contact Locale**: Maintains information relevant to the user's location.
- **Test-call Flow**: Simulates call operations suitable for demo purposes.
- **Fallback Language**: Ensures conversations can continue even if the desired language isn't supported.
- **QA Notes**: Provides additional insights into the setup.

## Technical Implementation
The demo is implemented using **Next.js**, **React**, and **TypeScript**. Dependencies were managed effectively to ensure compatibility with the Telentir SDK and API.

### Getting Started
To set up the project locally, follow these steps:
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd telentir-multilingual-agent-demo
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the provided `.env.example`, inputting your Telentir API key as needed.
4. Start the application:
   ```bash
   npm run dev
   ```

## Testing
The project includes Jest tests which verify that the main components function correctly. You can run tests using:
```bash
npm run test
```

## Conclusion
This demo illustrates the implementation of a multilingual voice agent utilizing the Telentir API effectively. It lays the groundwork for further enhancements and additional features.

## Additional Resources
- [Telentir Documentation](https://telentir.com/docs)
- [GitHub Repository](<your-repo-url>)