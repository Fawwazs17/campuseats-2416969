# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

   With plain DOM code I tell the browser every step: create the element, set its text, append it, and change it again by hand when data changes. With React I describe what the screen should look like for the current data, and React works out the DOM changes for me.

2. Why must a component name start with a capital letter?

   JSX treats lowercase tags like `<header>` as normal HTML elements, and capitalised tags like `<Header />` as components. If I named it `header`, React would render an empty HTML header tag instead of calling my function.

3. What does a fragment `<>...</>` do, and why not just use a `<div>`?

   A component must return one element, and a fragment groups several elements without adding anything to the page. A `<div>` would add an extra box to the DOM that can break the layout or CSS, such as a grid or flex parent.

4. Name one benefit of splitting the UI into small components.

   Each piece can be reused and changed in one place. For example, MenuItemCard is written once, and later the same card can show every dish on the menu.

# Week 6

> PLACEHOLDER: answer each question in your own words (4-8 sentences each). Not written by AI.

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

   _TODO (owner)_

2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

   _TODO (owner)_

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

   _TODO (owner)_

Bugs hit this week (M2 section 4.3): _TODO (owner): what happened, the cause, your fix._

# Week 7

> PLACEHOLDER: answer each question in your own words (4-8 sentences each). Not written by AI.

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

   _TODO (owner)_

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

   _TODO (owner)_

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

   _TODO (owner)_

# Week 8

> PLACEHOLDER: answer each question in your own words (4-8 sentences each). Not written by AI.

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

   _TODO (owner)_

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

   _TODO (owner)_

3. One decision from Weeks 5-8 you would make differently now, and why.

   _TODO (owner)_
