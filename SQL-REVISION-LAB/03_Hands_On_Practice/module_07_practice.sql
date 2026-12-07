-- Module 07 Practice: Scalar Functions & Conditional Logic

-- Exercise 1 (Beginner): String formatting.
-- Task: Retrieve customer full_name formatted in UPPERCASE and email domain using SUBSTR and INSTR.
SELECT
    UPPER(first_name || ' ' || last_name) AS upper_full_name,
    SUBSTR(email, INSTR(email, '@') + 1) AS email_domain
FROM customers;

-- Exercise 2 (Intermediate): Inventory status classification.
-- Task: Use CASE WHEN to categorize products into 'Out of Stock', 'Low Stock' (< 30), or 'In Stock'.
SELECT
    product_name,
    stock_quantity,
    CASE
        WHEN stock_quantity = 0 THEN 'Out of Stock'
        WHEN stock_quantity < 30 THEN 'Low Stock'
        ELSE 'In Stock'
    END AS inventory_status
FROM products;

-- Exercise 3 (Advanced): Null-safe order margin calculation.
-- Task: Calculate item total revenue safely using COALESCE and discount multipliers.
SELECT
    item_id,
    order_id,
    quantity,
    unit_price,
    COALESCE(discount, 0.00) AS applied_discount,
    ROUND(quantity * unit_price * (1.00 - COALESCE(discount, 0.00)), 2) AS net_revenue
FROM order_items;
