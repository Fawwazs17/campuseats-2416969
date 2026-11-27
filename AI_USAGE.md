# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Claude Code (Claude Opus 5.5)
- What I asked for: To check my repo against the lab status page and the Week 1-2 lab sheet, then finish what was missing. It wrote VendorCard (B2) for my restaurant, Kedai Ayam Gunting at Mahallah Zubair, put all four components in App.jsx (B3), and drafted this log and REFLECTION.md.
- What I kept, changed or rejected, and why: I kept the VendorCard and App.jsx code because it follows the lab sheet. I reworded the reflection answers in my own words. I checked the location and opening hours against the real stall, because the AI did not know them.
- One thing the AI got wrong and how I fixed it: Its first check only used the status page, and it missed that VendorCard.jsx did not exist at all. I asked it to read the actual lab sheet on iTa'LeEm, and then it found B2 and all of Part C were missing.

## Week 2
- Tool(s): Claude Code (Claude Opus 5.5)
- What I asked for: To finish Part C of the lab. It made src/data/vendors.js with Kedai Ayam Gunting first, changed MenuItemCard to take props, added MenuList with .map(), made VendorCard clickable with useState in App, and passed onAdd down so Add to cart updates the badge. It ran the app and checked that the badge counts up, Sold out cannot be added, and switching vendor changes the menu.
- What I kept, changed or rejected, and why: I kept the code because it follows the lab sheet step by step. I kept the extra CSS for .vendor-grid, .selected and .tag, because the starter CSS had no styles for them and the vendor buttons looked like plain browser buttons. I changed the Kedai Ayam Gunting menu to match the real stall, because the AI made up example dishes.
- One thing the AI got wrong and how I fixed it: It guessed my restaurant's menu, including Cheesy Fries and Teh Ais, which the stall does not sell. I had it remove them and add Sosej Gunting and Ayam Cheese in vendors.js.

## Week 3
- Tool(s): Claude Code (Claude Opus 5.5)
- What I asked for: To build the cart page (quantities with – / +, total), the checkout form with validation, and my personal feature for matric digit 9, Recently viewed (newest first, no duplicates, max 5, Clear button). It tested each part in the browser and helped me draft my M1 report.
- What I kept, changed or rejected, and why: I kept the cart, checkout and Recently viewed code because they work and I can explain them: the cart is lifted to App, the total is derived with reduce, and the form inputs are controlled. I did not yet change the form to the lab's Mahallah dropdown, or load the menu with fetch from public/api/vendors.json. Those are listed as not done yet in my M1 submission.
- One thing the AI got wrong and how I fixed it: It built Week 3 from the "CampusEats by Week 4" overview before we found the Week 3 lab sheet in the SLIDES FOLDER. So its checkout form asks for a phone number instead of a mahallah, and the cart shows under the menu instead of in a separate view. I noted the differences against the lab sheet to fix next.

## Week 3 (lab sheet fixes, after M1)
- Tool(s): Claude Code (Claude Opus 5.5)
- What I asked for: To bring Week 3 in line with the Lab 3 sheet on a separate branch, so the react-done tag for M1 stays untouched. It moved the menu into public/api/vendors.json and loaded it with useEffect, fetch and an AbortController, added Loading and ErrorMessage in Status.jsx with a Try again button that bumps reloadKey, changed cart lines to { item, qty } with handleChangeQty and handleRemove plus a Remove button, added a view state ('menu', 'cart', 'done') with Header buttons, moved CartPage to src/components, and changed the form to name (3+ characters), a Mahallah dropdown and a pickup time between 07:00 and 22:00. It tested each part in the browser, including the error state by hiding the JSON file.
- What I kept, changed or rejected, and why: I kept the structure because it follows the lab sheet. My menu item ids now start with my matric number.
- One thing the AI got wrong and how I fixed it: Its first "Order placed" message said the receipt would be delivered to the mahallah, which the app does not do. It changed the message to only show the name, mahallah and pickup time.

## Week 4
- Tool(s): Claude Code (Claude Opus 5.5)
- What I asked for: To build Week 4 from the "CampusEats by Week 4" overview, because no Week 4 lab sheet is posted yet. It added React Router with 5 pages (HomePage, VendorPage at /vendors/:vendorId, CartPage, OrdersPage, NotFoundPage) inside a Layout with an Outlet, a CartProvider using Context, and the hooks useCart, useVendors (the fetch from Week 3 moved into a hook) and useLocalStorage, so the cart, orders and Recently viewed survive a refresh. It tested every route, checkout, the orders list, a wrong URL and a page refresh in the browser.
- What I kept, changed or rejected, and why: I kept it because it matches the overview. The context and the useCart hook are in separate files so the lint rule for fast refresh passes. To reach 8 menu items I gave it four more dishes the stall sells (Ayam Gepuk Gajus, Ayam Geprek, Nasi Ayam Pop and Pizza Gepuk) with prices between RM 15 and 20. It looked up what ayam gepuk, ayam geprek and ayam pop are to write their descriptions, and wrote the Pizza Gepuk one from its name because it found nothing online.
- One thing the AI got wrong and how I fixed it: It built Week 4 before the Week 4 lab sheet was posted, so it used react-router-dom, a /vendors/:vendorId route and the 404 page for an unknown vendor. When the lab sheet came out I had it switch to react-router, /vendor/:id and a "Vendor not found" message, rename cartCount to count and retry to reload, and make MenuList call useCart() itself. It also did the Week 4 step of my personal feature: Recently viewed now shows on the home page as links back to each vendor.

## Week 5
- Tool(s): Claude Code (Claude Opus 5.5)
- What I asked for: To do Lab 5 Part B on my own Week 4 code (Route A, because all six Week 4 checks pass). It added firebase.js reading the six VITE_FIREBASE_ values from .env.local, a .env.example with the values left blank, auth-context.js, AuthProvider.jsx (onAuthStateChanged with cleanup, register, login, loginWithGoogle, logout), useAuth.js, authErrors.js, LoginPage and RegisterPage, ProtectedRoute around /cart and /orders, and Log in / Log out in the Header. For my personal feature (digit 9) it made useRecentlyViewed.js so each user's list is saved under ce-recent-<uid>, guests keep it only in memory, and Log out removes the key. It tested everything with a script in a real browser: a guest opening /orders goes to /login and comes back after logging in, refresh keeps me signed in, wrong password and weak password show friendly messages, and user B does not see user A's list.
- What I kept, changed or rejected, and why: I kept the code because it follows the lab sheet file by file. It also changed my Week 4 useLocalStorage so it loads the saved value again when the key changes (a guest becomes a user after Firebase answers), and does not save when the key is null (guests). I kept that because without it the list of the user would be overwritten by the guest's empty list right after a refresh. It did not test Google sign-in, because that needs my real Google account in a pop-up: I test it myself.
- One thing the AI got wrong and how I fixed it: Its first test run said the header did not show my name and that Recently viewed did not save. The app was fine: its test clicked before Firebase had finished signing me back in after the page loaded, so I was still a guest for that moment. It changed the test to wait until the header shows Log out before clicking.
