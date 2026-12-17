# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Building a UI imperatively requires the programmer to specify how the computer should perform each
   step to create or change the user interface while declarative UI only describes what the interface
   should look like, and React handles the necessary DOM updates.

2. Why must a component name start with a capital letter?
   React treats uppercase and lowercase JSX tags differently. Uppercase names refer to React
   components, while lowercase names are interpreted as built-in or custom HTML element tags.

3. What does a fragment <>...</> do, and why not just use a <div>?
   A fragment (<>...</>) groups multiple elements so they can be returned together without adding an extra DOM element. A <div> creates an additional DOM element, so a fragment is useful when a wrapper is unnecessary. <div> is suitable when need container for CSS styling, a layout or other attributes.

4. Name one benefit of splitting the UI into small components.
   One benefit of splitting the UI into small components is reusability. The same component can be
   reused for different content instead of rewriting the same UI code repeatedly, saving time and
   making debugging easier.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

File involved:
CheckoutForm.jsx
CartPage.jsx
services/orders.js
hooks/useMyOrders.js
OrdersPage.jsx

a. When click the Place order button, the CheckoutForm.jsx components calls the handlePlaceOrder() function in CartPage.jsx through the onPlaceOrder prop.
b. In CartPage.jsx, handlePlaceOrder() calls and awaits placeOrders(user, cart, details) from services/orders.js.
c. In services/orders.js, placeOrders() groups the cart items by vendor, prepares the order documents using writeBatch(), and saves them to Firestore using batch.commit().
d. After order is successfully saved, CartPage.jsx calls clearCart() to empty the cart and navigate ('/orders') to redirect to the order page.
e. In OrdersPage.jsx, the useMyOrders() custom hook from hooks/useMyOrders.js retrieves the orders and uses useEffect() to call subscribeToMyOrders() from services/orders.js, which listens for changes using Firestore onSnapshot().
f.When Firestore detects the new order, subscribeToMyOrders() in services/orders.js converts the documents into an array and calls onData(orders).
g. The callback in hooks/useMyOrders.js then calls setOrders(data) to update the orders state, causing OrdersPage.jsx to re-render and display the new order using orders.map().

setOrders() never call directly in CartPage.jsx because the Firestore listener automatically detects the new order and updates the state through the callback.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

The orders collection is stored at the top level in Firestore to make it easier to manage and query orders from different students and vendors in one location. The system can retrieve a student's orders using studentUid without need to search through individual documents.

Storing only IDs may cause issues because the original order information might change if the vendor or menu item details are updated later. Therefore, the system copies the vendor name, item names and prices into each order to preserve the original order information. It also makes displaying order details easier because the system does not need to fetch vendor and menu information separately.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

File:
services/vendors.js
MenuList.jsx
hooks/useLocalStorage.js

Personal Feature: spice-level badge and filter
a. The menu items are stored in the Firestore subcollection vendors/{vendorId}/menu/{itemId}, where each menu document contains a spiceLevel field. In services/vendors.js, uses this code:
collection(db, 'vendors', vendorId, 'menu')
that become the collection path.

b. In services/vendors.js, the following line filters the menu items based on the selected maximum spice level:
where('spiceLevel', '<=', maxSpice).

c. The spiceLevel field is read from each Firestore document using ...d.data()

snapshot.docs.map((d) => ({
id: d.id,
vendorId,
...d.data()
}))

d. The selected maxSpice value is passed from VendorPage.jsx through useVendor() hook in useVendor.js to subscribeToMenu() in services/vendors.js.

Stretch Task
Instead of deleting, keep a record: make Cancel set status: 'Cancelled' with updateDoc and 
hide cancelled orders. Which is better for the shop, delete or soft-cancel? 

File involved:
services/orders.js — replaced deleteDoc() with updateDoc() to set status: 'Cancelled'
OrdersPage.jsx — filtered out cancelled orders using orders.filter().

Soft-cancelling is better for the shop because it keeps a record of cancelled orders instead of permanently deleting them. This allows the shop to review past orders, track cancellations and keep complete order history. However, cancelled orders is hidden from the student's active orders list to indicate it already been canceled from the order list. 

# Week 7 reflection
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
      match /menu/{itemId} {
        allow read: if true;
        allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
      }

This is menu security rule where it allows all users to read menu items, including guests and students.
However, only admin and authenticated vendors owner of the shop are allowed to write (create, update or delete menu items).
isAdmin() function checks admin access, while signedIn() and vendorOwner(vendorId) verify user authenticated and owns the shop.
This rules prevents students and guests from modifying menu information.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

users  -- Who can read?: User can read their own document, while admin can read all users.
      -- Who can write?: Admin can update and delete user documents, while user can create their own profile with role student and update information without changing their role.

vendors  -- Who can read?: Everyone can see approved vendors, while admin and vendor owner can read         
            pending vendor documents.
         -- Who can write?: Admin can create, update, delete vendor documents, authenticated users can apply 
         as vendors, and shop owners can update their vendor information without changing approval. 

menu  -- Who can read?: Everyone can read every vendor menu.
      -- Who can write?: Admin and vendor owner only.

orders  -- Who can read?: The student who placed the order, vendor who owns the shop and admin.
      -- Who can write?: Students can create orders, and vendors can update the status of the order. 
      Students can only update pickupTime while status is received, and nobody can delete orders. 

      Stretch Task: 
      Students able to change pickup time and cancel order within the first 5 minutes on 'Received' status.

3.  Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
Hiding vendor button in React is not enough to stop the access because React only controls the user interface.
Student might use developer tools or bypass the interface to send direct requests to Firebase.
Firestore Security Rules provide protection by checking user's authentication and permissions before allowing database operations.

   match /menu/{itemId} {
        allow read: if true;
        allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
   }

Here only admin and vendors owner can modify menu items, so student cannot change a menu price. 

# Week 8 reflection
1.  List your tests (at least 3). For each: what it checks, and what bug it would catch.
Test: features.test.js

maxSpice = 0 checks that only non-spicy items and items without a spiceLevel (indicate as 0) are displayed. 
It will catches bugs where spicy items appear even spice level is not 0. 
maxSpice = 3 checks that all menu items are displayed (below spice level 3). It catches bugs where items that below spice level 3 are not displayed, or if the menu items spice level more than 3, but were displayed.
no spice level checks that an item without a spice level is treated as 0. It catches bugs that items with missing spice information were excluded. 

2.  Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
I followed the step of the lab 8:

1.firebase login
2.Initialized firebase hosting using firebase init hosting
3.Configured the public directory as dist and enabled single-page application, no for overwrite and Github
4.Adding deploy script "deploy" : "npm run build && firebase deploy" to package.json
5.Ran npm run deploy to get the hosting URL

Hosting URL: https://campuseats-2418784.web.app

In package.json I'm missing , between every script, so i got the error

3. One decision from Weeks 5–8 you would make differently now, and why.
I want to make more proper dashboard page so it will be more organized and the layout managable for vendor owner. I'm not added image for all the menu to show how it will show if no image added, but if want to to be used fore real user it would be better to add image to all menu item to make it like proper ordering web. 
The spice-level filtering logic could be seperate into a pure function instead of keeping it embedded in other components and Firebase queries. This would make the code easier to test, maintain, and reuse. 