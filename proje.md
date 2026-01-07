You are building a Chinese Baby Gender Prediction app using React Native + Expo.  
The UI and screen components ALREADY EXIST and are located in this absolute path:

C:\Users\Bandy\Desktop\cursor-project\china-calender\screens

Do NOT generate UI or new screens — instead, IMPORT the screens from this folder.
Navigation must use those screens exactly as-is.

📌 App Requirements
- React Native + Expo (managed workflow)
- Use React Navigation (Stack)
- Use ONLY two languages: TR (Turkish) and EN (English) — no other languages allowed
- Add i18n localization system (en.json, tr.json)
- Add a language toggle on app header (EN/TR)
- Implement Chinese Lunar Calendar algorithm in JS utility
- DO NOT modify design, spacing, padding or theme — screens are already built

📌 Features to Implement
- User enters:
  1️⃣ Mother's Date of Birth
  2️⃣ Conception Date OR Last Period Date
- Convert Gregorian dates → Chinese Lunar Date
- Calculate Chinese Lunar Age using (+1 / +2 rule based on Chinese New Year boundary)
- Match Age + Lunar Month against fixed gender matrix JSON
- Show Result Screen (“Boy” or “Girl”) using existing screen
- Show Disclaimer: "For entertainment purposes only"

📌 File Structure
- DO NOT move screens — keep them inside:
  C:\Users\Bandy\Desktop\cursor-project\china-calender\screens
- Create a `/utils` folder for:
    - dateConverter.js (lunar conversion)
    - genderChart.js (matrix data)
    - calculatePrediction.js (main logic)

📌 Logic Outline (implement in JS)
1. Get mother DOB + conception date
2. Convert conception date → chinese lunar date
3. Calculate chinese age:
   - birthYear diff
   - apply +1 or +2 rule based on lunar new year
4. Lookup genderChart[age][lunarMonth]
5. Return { result: "Girl" | "Boy", matchRate: random 90–99% }

📌 Localization
- Add folder `/locales`
- Add en.json and tr.json
- Example keys:
  {
    "start_prediction": "Start Prediction",
    "mother_date_of_birth": "Mother's Date of Birth",
    "prediction_result": "Prediction Result",
    "girl": "It's a Girl!",
    "boy": "It's a Boy!",
    "disclaimer": "This prediction is based on the traditional Chinese Lunar Calendar and for entertainment purposes only."
  }

📌 Deliverables
- App.js navigation using imported screens
- Context or hook for language selection
- Utility functions for lunar conversion + prediction
- SafeExpo-Ready code output only
