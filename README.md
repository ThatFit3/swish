# swish
a to-do list app that uses gesture-based navigation.

Built with **React Native** for [**Phantom**](https://phantom.hackclub.com), a [Hack Club](https://hackclub.com) Program


> 🔰 This is my first React Native project, my main goal of this project is to learn about React Native's architecture, syntaxes, features and environments

> ⚙️💦 THIS PROJECT IS STILL IN WIP (I dont really know how much effort I want to put into this)

## Features:

- **Gesture-based navigation**: move between pages with swipes and drags (⚙️ WIP)
- **Add and complete task** (✅ Completed)
- **Edit and delete task** (⚙️ WIP)
- **Clean and minimal** interface (⚙️ WIP)(p/s: i hate front-end design tbh)
- **Persistant storage** or **Firebase storage** (⚙️ WIP) (p/s havent really decide which to use here lol)

## Tech Stack
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)

### Prerequisites
- [Node.js](https://nodejs.org/) (**v24** or newer)
- npm or yarn
- [Expo Go](https://expo.dev/go) app on your phone

### Installation
 
```bash
# Clone the repository
git clone https://github.com/ThatFit3/swish.git
 
# Move into the project folder
cd swish
 
# Install dependencies
npm install
```
 
### Running the app
 
```bash
npx expo start
```
 
Then scan the QR code with Expo Go (Android) or the Camera app (iOS)


## Project Structure

```
├── app/                    # All the app pages
    └──_ layout.tsx         # Root structure
    └── add_task.tsx        # '/add_task' page. Where the function to add task is located
    └── index.tsx           # '/' page. The main page
├── assets/                 # Where all app assets is located (images, logos, fonts)
├── components/             # Where all the app components is located
├── constants/              # Where all the app constant is located
    └── Colors.ts           # The app color scheme
    └── Structure.ts        # The app data structures/schemes
├── context/                # Where all the app context located
└── package.json            # All packages required to run the project
```

## Acknowledgements

Thank you to:

- [**Phantom**](https://phantom.hackclub.com) Program for giving me the motivation to start this project
- [**Net Ninja**](https://www.youtube.com/@NetNinja) for the [React Native Course](https://youtube.com/playlist?list=PL4cUxeGkcC9hNTz3sxqGTfxAwU-DIHJd2&si=pZH8gFSjQ-NfslWr)

**Signed by [*ThatFit3*](https://github.com/ThatFit3)**
