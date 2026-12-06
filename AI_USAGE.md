# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2

- Tool(s): ChatGPT

- What I asked for:
- I asked how to make bold for text in jsx at header
- I asked how to add logo image at the header

- What I kept, changed or rejected, and why:
  -There is two way to bold text which is using <strong> in jsx or use font-weight: bold in index,css
  -Add logo image by putting logo in the project, and must import the image on the Header.jsx with correct path, then add in the Header function <img src={logo} alt="My logo" className="header-logo"/> then i remove the logo with campuseats text to replace it with the image. Then style the logo size in index.css with className header-logo.

- One thing the AI got wrong and how I fixed it:
  -I'm choose to use font-weight in index.css because i can control the boldness based on different values (400, 500, or 800) compared to <strong>
  -The image path is wrong because the path depends on where the image location is so i adjust the path based on my folder and directory.

## Week 3

- Tool(s): ChatGpt

- What I asked for:

1. Features of spice-level badge and filter (tbh I never done code for filtering, so in need help of AI)
2. To do part for lab 3
3. make changes on order details making it more like receipts

- What I kept, changed or rejected, and why:

1. The AI suggest me to make 3 changes of file (vendors.json, MenuList.jsx, MenuItemCard.jsx)
   Vendors.json: add new property name "spiceLevel"
   MenuList.jsx: add a controlled slider
   MenuItemCard.jsx: display a badge showing each item's spicy level

useState being used to remember the maximum spice level selected by the user

2.

a. The usage of cart.reduce for cart count
const cartCount = cart.reduce(
(total, line) => total + line.qty,
0
)

b. Show pickup time and total paid

<span>Pickup Time</span>
<strong>{lastOrder.pickupTime}</strong>

<span>Total Paid</span>
<strong>RM {lastOrder.total.toFixed(2)}</strong>

c. when user click add button to add quantity of item
<button type="button" onClick={() => onChangeQty(item.id, 1)}>+</button>

d. uses of onRemove() for remove item on the checkout page

e. usage of cart.reduce to total price everything on cart
const total = cart.reduce(
(sum, line) => sum + line.item.price \* line.qty,
0
)

3. using success icon, back to menu button

- One thing the AI got wrong and how I fixed it:

1. It doesnt give the suitable color of slider that match the theme of my web, and i need to add a little space below the slider for organization purpose

2. To make sure only todo parts where change, i need to go through every code so no changes happened on unnecessary part

3. Mainly on color and style being fixed to meet my taste

## Week 4

- Tool(s): Chatgpt
- What I asked for:

1. help for todo part in lab 4 supplement
2. explaining how useLocalStorage works

- What I kept, changed or rejected, and why:

1. the path file given is different so i need to align with my file path
   I encounter error on My order page so i asked how to fix it, and it suggests to clean data of local storage in console (localStorage.removeItem('campuseats-orders')) basically it clear all previous data before doing lab 3 because different data structure
2. Now I know useLocalStorage saves data in the browser's localStorage, allowing the application to retrieve the previously saved value even after the user refreshes or reopens the page.

- One thing the AI got wrong and how I fixed it:

1. Error occurred at both file CheckoutForm.jsx and CartPage.jsx because the prop name passed from the parent component (CartPage.jsx) did not match the prop name expected by the child component (CheckoutForm.jsx). I fixed it by using the same prop name, onPlaceOrder, in both components.
2. AI cannot know my css so i encountered underlined at text of vendor name because of link so i need to add .vendor-card {
   text-decoration: none;
   color: inherit;
   }
   to ensure it looks proper
3. className for css is different from my className in css so i need to refer back my index.css

## Week 5

- Tool(s): ChatGpt
- What I asked for: 
1.  the personal feature (spice-level badge and filter), how to add key of spice for each user, and if the user is guest, the spice set to any (show all menu)
2. I had issues with the cart and order that shows even i already log out 
3. I ask to help me adjust when user in guest mode add to cart item lead to log in page

- What I kept, changed or rejected, and why:

1. The AI suggest dropdown but i love the slider function so i keep the slider of spice level
2. Adding key for each user cart and order, so when log out cart become 0 and order is empty. If log in to others account it not showing others user cart and order
3. adding route to MenuList.jsx, and add this condition:
if (!user) {
      navigate('/login')
      return
    }
    so when it not user means guest, it will navigate to the login page and the item is not added to the cart

- One thing the AI got wrong and how I fixed it:
1. I adjust to use slider instead of dropdown by adjust select to input at MenuList.jsx
         <input
          id="maxSpice"
          type="range"
          min="0"
          max="3"
          step="1"
          value={maxSpice === 'any' ? 3 : Number(maxSpice)}
          disabled={!user}
          onChange={(event) =>
            setMaxSpice(event.target.value)
          }
         />

## Week 6

- Tool(s): ChatGpt
- What I asked for:
1. Help on To do part
2. how onSnapshot() work for spice level

- What I kept, changed or rejected, and why:
1. I need to double check the file and components so the onSnapshot() work and connect properly.
If the path is not same as mine, I will make changes to it. 

- One thing the AI got wrong and how I fixed it:
1. The button of steps not working properly where it doesnt show the indicator of received to preparing. I need to check the index.css and see the background colour not work properly. 
2. I encounter issues when I slide of the spice level, the menu were not shown. I learned that the slider HTML range sliders return strings while Firestore spiceLevel is stored as a number. so I use Number() to converts the slider value into the number.
 #setMaxSpice(Number(event.target.value))

## Week 7

- Tool(s): Chatgpt
- What I asked for:
1. To-Do Part
2. Adding Feature of spice filter and badge to the vendor dashboard
3. Adding photo url to the menu form
4. How to add time limit and make rule of changing status following sequence

- What I kept, changed or rejected, and why:
2. AI recommended me to use spice filter as not spicy, mild, normal, spicy, but i preferred spice filter based on level.

- One thing the AI got wrong and how I fixed it:
1. I encountered an issue when vendors tried to add new menu items. The subscribeToMenu function required four arguments: vendorId, maxSpice, onData and onError. However, the existing useSubscription call only passed vendorId, causing the callback arguments to be passed incorrectly.

I fixed this by passing a default maximum spice level of 3:

const { data: menu } = useSubscription(
  subscribeToMenu,
  [vendorId, 3],
  []
)

I also used Number(values.spiceLevel) to convert the selected spice level from a string into a JavaScript number before saving it to Firestore.
Then, I added a dropdown to the vendor dashboard so vendors can select a spice level from 0 to 3 when adding a menu item.

## Week 8

- Tool(s): ChatGpt
- What I asked for:

1. Verify my TODO part
2. How to run the React Profiler
3. Stretch task on executing lighthouse to verify performance score, and improve performance score
4. Verify my test for features of spice level
5. When shop is closed, button disable to add the menu and item remove on cart
6. Update cancel order button

- What I kept, changed or rejected, and why:

1. I had issues with updating scripts, then AI said I miss comma (,)
3. Default the lighthouse tick all score that wanted to evaluate, and since the lab 8 said wanted to know the performance score so I only tick performance.
4. Since we wanted to test the implementation of logic in filtering spice level, I need to check if the given logic same as my implementation.

- One thing the AI got wrong and how I fixed it:

2. For react profiler, I do asked on how to ensure only the clicked card and cart badge only re-render, and follow the lab 8 instructions. It suggest some changes neeeded which I need to verify back on lab 8 to ensure it align with what needed to be changes. 
3. Several evaluation need to be done for lighthouse because the score not consistent for the first two result. The AI help me on suggesting improvement to improve the score, however the score is consistent which needed my identification of possible improvement to increase performance score. 
4. The AI not give full test of the part that need to be tested including edge tests. So I provided my implemetation of filtering the spice level and AI give me the recommended testing. 