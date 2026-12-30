# Food Dey — Premium Starter

A fresh Expo Router starter for Food Dey.

## Start the app

1. Extract the ZIP.
2. Open the extracted `FoodDey_Premium` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run:

   ```bash
   npm install
   ```

5. Then run:

   ```bash
   npx expo start
   ```

6. Scan the QR code with Expo Go.

## Important

- `package.json` is directly inside the project root.
- This is a local-data prototype. It does not yet connect to a backend, grocery vendors, YouTube API, or a real AI service.
- Food photography uses remote Unsplash image URLs, so an internet connection is needed for those images to load.
- Recipe screens share one reusable layout with Ingredients, Method, and a video-player placeholder.
- Special Moments is accessible from the drawer, not shown as a Home section.

## Project structure

- `app/(tabs)` — Home, Planner, Pantry, Grocery List
- `app/recipe/[id].tsx` — reusable recipe detail
- `app/moments.tsx` — Special Moments
- `app/budget.tsx` — Budget Meals
- `app/favorites.tsx` — Favourites
- `app/ai-chef.tsx` — AI Chef prototype
- `app/profile.tsx` — Household preferences
- `components` — shared UI components
- `data` — local prototype data
- `theme` — colors, spacing and typography

## Latest feedback update

- Explore keeps All, Breakfast, Lunch and Dinner as the main meal filters.
- Culture filters (All, Igbo, Yoruba, Hausa, Other Tribes) appear after a specific meal category is selected.
- Food photos are bundled locally and matched to the four sample meals so they don't rely on random remote images.
- The selected Artisan logo is included in the assets folder.
- First launch shows a lightweight welcome form (name required, email optional). The details are saved locally on this device for the prototype, and the Discover screen greets the user by name. This is not server authentication yet.
