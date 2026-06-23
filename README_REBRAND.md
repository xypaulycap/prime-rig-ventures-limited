# Ochinanwata Energy Limited - Rebranding Instructions

You can use the automated script included in this folder to instantly convert this template into the **Ochinanwata Energy Limited** website.

## What the script will change:
1. **Company Name & Text:** All instances of "Prime Rig Ventures" will be rewritten to "Ochinanwata Energy".
2. **Colors:** The entire global theme will switch to your requested **Black, White, and Yellow** color scheme.
3. **Styling (Sharp Edges):** All rounded corners (`border-radius`) on cards, images, and buttons will be forced to `0px` to give a sharp, rigid look.
4. **Shadows:** The light, soft shadows will be replaced with much darker, prominent box-shadows.

## How to execute the rebrand:

1. Copy this entire project folder to a new location (so you don't overwrite the original Prime Rig site).
2. Open the **copied folder** in your terminal or command prompt.
3. Run the automated rebranding script by typing:

   `node execute_rebrand.js`

4. You will see a list of files that were automatically updated.
5. **Final Step (Update your Images):** 
   - Add your new logo to the `public/images/` folder and name it `ochinanwata_logo.png` (the script automatically updates the code to look for this exact filename).
   - Add your new Certificate of Incorporation to the `public/images/` folder and name it `ochinanwata_cert.jpeg`.

After doing this, your new website will be perfectly styled and ready to go! You can safely delete `execute_rebrand.js` and this `README_REBRAND.md` file afterwards.
