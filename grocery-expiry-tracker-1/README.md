# Grocery Expiry Tracker

A simple React Native application built with Expo to help users track the expiry dates of grocery items. This app allows users to add items, view them in a list, and see how many days are left until each item expires.

## Features

- Add grocery items with their expiry dates.
- View a list of grocery items with days remaining until expiry.
- Store items locally using AsyncStorage.

## Folder Structure

```
grocery-expiry-tracker
├── src
│   ├── components
│   │   ├── ItemList.tsx
│   │   └── ItemForm.tsx
│   ├── screens
│   │   ├── HomeScreen.tsx
│   │   └── AddItemScreen.tsx
│   └── services
│       └── storage.ts
├── App.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/grocery-expiry-tracker.git
   ```
2. Navigate to the project directory:
   ```
   cd grocery-expiry-tracker
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Usage

- Launch the app on your device or emulator.
- Use the "Add Item" button to navigate to the Add Item screen.
- Fill in the item name and expiry date, then submit the form.
- Return to the Home screen to see the list of grocery items and their expiry status.

## Technologies Used

- React Native
- Expo
- React Navigation
- AsyncStorage

## Contributing

Feel free to submit issues or pull requests for any improvements or bug fixes. 

## License

This project is licensed under the MIT License.