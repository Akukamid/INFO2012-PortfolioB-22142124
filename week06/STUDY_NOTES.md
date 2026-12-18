# Week 6 revision notes — React product directory

## Following one product through the page

Start with Red Lipstick in `src/App.jsx`. It has ID 4, category `beauty`, stock 91 and status `In Stock`. App passes the whole products array to ProductList. ProductList uses `.map()` to turn each item into a ProductCard and passes the title, category, stock and status as props. For Red Lipstick the result is a heading, “Stock: 91” and a Beauty badge.

Props are inputs to a component. The simplest example here is `<Header title="Product Directory" />`. Header reads `title` and puts it in an h1. The braces in `<h1>{title}</h1>` tell React to display the value of the variable. Without the braces the page would literally say “title”.

## Why the badges behave differently

Each card gets one category badge. The ternary expression picks Beauty or Fragrances because those are the two categories in the supplied data. If a third category were added, the current fallback would incorrectly label it Fragrances.

The Low Stock badge is optional, so the card uses `isLowStock && ...`. Check the mascara and Calvin Klein CK One side by side. The mascara has 5 units and says In Stock. CK One has 29 units and says Low Stock. The status field controls the badge. Guessing a cutoff from the number would give different results.

## Where the three lists come from

- All Products uses the original six items in their supplied order.
- Beauty Products uses `.filter()`. Four items pass the category check.
- Products A–Z uses `.slice().sort(...)`. Sorting changes the array it runs on, so taking a copy first keeps the original order for All Products.

Each list uses the same ProductList component. On the page there are 16 cards (6 + 4 + 6), but only six distinct products. The same ID can appear in each separate list. Within a list, `key={product.id}` lets React match each card to its product even when the order changes. A position like “first card” can refer to a different product after sorting.

## Checking the numbers

ProductStats receives the original six items. Counting beauty products gives 4, and counting items with the Low Stock status gives 2. The beauty percentage is `Math.round((4 / 6) * 100)`, which displays 67%.

An empty array has two separate effects. ProductList returns “No products found.” ProductStats shows zero counts and 0%. It checks the total before dividing because zero divided by zero gives NaN.

## Questions to practise

1. If Red Lipstick changed to Low Stock, what would update? Its badge would appear in all three lists and the low-stock count would rise to 3. The beauty percentage would still be 67%.
2. Why does CK One appear first in Products A–Z? Its title starts with “Calvin”, which sorts before “Chanel”. The mascara still appears first in All Products.
3. Where would a change to the stock label go? In ProductCard. Every list renders that component, so one edit updates the label everywhere.

Revision notes prepared with ChatGPT assistance.
