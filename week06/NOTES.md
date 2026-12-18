# Practical 5 notes

A component is a function that returns JSX. App passes product data down through props. ProductList maps each product to a ProductCard, using its ID as a stable key.

ProductCard uses a ternary for the category badge and && for the low-stock badge. `isBeauty` and `isLowStock` name the conditions so the JSX is easy to read. Low stock follows availabilityStatus rather than a new numeric threshold.

ProductStats calculates values before returning JSX. `filter()` selects matching items and `.length` counts them. The zero-total check prevents a division-by-zero result in the percentage.

The alphabetical list copies PRODUCTS with `slice()` before calling `sort()`, because sort changes the array it receives. This preserves the order of All Products.

The three named sections group each heading with its list. App.css stays unchanged as required.

Before submitting, explain each component in your own words. Test an empty array, a fragrance card and an In Stock card. Verify the alphabetical list without changing the original list. Restore the supplied data after testing.

This revision keeps the same exercise features. It changes layout of the source, naming and grouping; it does not add a framework or extra dependencies.
