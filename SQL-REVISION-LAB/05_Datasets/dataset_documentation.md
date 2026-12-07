# Dataset Documentation & Entity Relationship Guide

This document describes the relational schema and data characteristics designed for the SQL Revision Lab practice database.

---

## 🗂️ Relational Entity-Relationship Diagram (ERD) Text Representation

```
[departments] 1 <--- N [employees] N <--- 1 [employees (manager)]
     ^
     | (unassigned NULLs exist)

[customers] 1 <--- N [orders] 1 <--- N [order_items] N ---> 1 [products] N ---> 1 [categories]
                       1
                       |
                       V
                       N
                  [payments]
```

---

## 📋 Table Specifications

### 1. `departments`
- `department_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `department_name` (TEXT, UNIQUE): Name of department (Engineering, Sales, Marketing, HR, Data Science).
- `location` (TEXT): Office location.

### 2. `employees`
- `employee_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `first_name`, `last_name` (TEXT): Employee full name.
- `email` (TEXT, UNIQUE): Corporate email.
- `department_id` (INTEGER, FK -> departments): FK linking employee to department. *Contains NULLs for unassigned staff.*
- `manager_id` (INTEGER, FK -> employees): Self-referencing FK for reporting structure. *Top executives have NULL manager_id.*
- `salary` (DECIMAL): Base annual compensation. *Includes equal salaries for dense rank practice.*
- `hire_date` (DATE): Date of joining company.

### 3. `customers`
- `customer_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `first_name`, `last_name` (TEXT): Customer name.
- `email` (TEXT, UNIQUE): Account email address.
- `city`, `country` (TEXT): Customer location.
- `signup_date` (DATE): Registration date.

### 4. `categories`
- `category_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `category_name` (TEXT, UNIQUE): Product category.
- `description` (TEXT): Overview of category scope.

### 5. `products`
- `product_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `product_name` (TEXT): Commercial item title.
- `category_id` (INTEGER, FK -> categories): Category classification.
- `unit_price` (DECIMAL): Standard catalog price.
- `stock_quantity` (INTEGER): Current inventory on hand. *Includes zero stock for conditional checks.*

### 6. `orders`
- `order_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `customer_id` (INTEGER, FK -> customers): Customer who placed order.
- `order_date` (DATE): Timestamp of purchase.
- `status` (TEXT): Enum: `Completed`, `Pending`, `Cancelled`, `Shipped`, `Processing`.
- `total_amount` (DECIMAL): Pre-calculated gross total.

### 7. `order_items`
- `item_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `order_id` (INTEGER, FK -> orders): FK linking line item to master order.
- `product_id` (INTEGER, FK -> products): Purchased product.
- `quantity` (INTEGER): Units ordered.
- `unit_price` (DECIMAL): Price per unit at purchase.
- `discount` (DECIMAL): Applied discount rate (0.00 - 1.00).

### 8. `payments`
- `payment_id` (INTEGER, PK, AUTOINCREMENT): Primary Key.
- `order_id` (INTEGER, FK -> orders): FK linking payment to order.
- `payment_date` (DATE): Timestamp of transaction.
- `payment_method` (TEXT): Enum: `Credit Card`, `PayPal`, `Bank Transfer`, `Debit Card`.
- `amount` (DECIMAL): Processed financial transaction value.
- `payment_status` (TEXT): Enum: `Success`, `Failed`, `Refunded`, `Pending`.

---

## 🎯 Analytical Features of the Dataset
- **Self-Joins**: `employees.manager_id` allows computing manager names and reporting depths.
- **Outer Join Scenarios**: Products without sales, customers without orders, employees without departments.
- **Windowing & Ranking**: Multiple employee salaries permit testing `RANK()` vs `DENSE_RANK()`.
- **Date & Time Wrangling**: Multiple order dates over months enable testing `LAG()`, `LEAD()`, MoM Growth, and Cohort analysis.
- **Null Value Testing**: Unassigned departments and top-level managers without leads.
