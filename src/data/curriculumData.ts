import { Module } from '../types';

export const CURRICULUM_DATA: Module[] = [
  {
    id: 'module_01',
    moduleNumber: 1,
    title: 'SQL Fundamentals & Database Architecture',
    description: 'Learn SQL command categories (DDL, DML, DQL, DCL, TCL), core relational concepts, and column data types.',
    cheatsheetSections: ['Section 1: What is SQL?', 'Section 2: Types of SQL Commands', 'Section 3: Common Data Types'],
    conceptContent: `
# Module 01: SQL Fundamentals & Database Architecture

## A. CONCEPT EXPLANATION
SQL (Structured Query Language) is the standard declarative language used to manage and query relational databases.
Instead of detailing step-by-step loops, SQL specifies **what** data is needed, relying on the database query planner for execution.

### SQL Command Categories:
1. **DDL (Data Definition Language)**: Creates & alters structure (\`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\`).
2. **DML (Data Manipulation Language)**: Modifies records (\`INSERT\`, \`UPDATE\`, \`DELETE\`).
3. **DQL (Data Query Language)**: Reads records (\`SELECT\`).
4. **DCL (Data Control Language)**: Manages permissions (\`GRANT\`, \`REVOKE\`).
5. **TCL (Transaction Control Language)**: Manages transactions (\`COMMIT\`, \`ROLLBACK\`).

## B. DATA TYPES
- **Numeric**: \`INT\`, \`DECIMAL(10,2)\`, \`FLOAT\`
- **Text**: \`CHAR\`, \`VARCHAR\`, \`TEXT\`
- **Date/Time**: \`DATE\`, \`TIMESTAMP\`
- **Other**: \`BOOLEAN\`, \`JSON\`
    `,
    quickRevisionContent: `
- SQL is declarative — ask for WHAT you want, not HOW to compute it.
- DDL alters structure; DML alters data.
- Currency should use DECIMAL, never FLOAT.
    `,
    exercises: [
      {
        id: 'm1_ex1',
        title: 'Inspect Department Roster',
        difficulty: 'Beginner',
        problemStatement: 'Write a query to retrieve all department names and their locations from the departments table.',
        businessContext: 'The HR department requires a list of office locations to plan regional events.',
        targetTables: ['departments'],
        expectedOutputDescription: 'All columns of department_name and location.',
        hints: [
          'Use the SELECT statement to specify department_name and location.',
          'Specify FROM departments to target the correct table.',
          'Format: SELECT department_name, location FROM departments;'
        ],
        solutionSQL: 'SELECT department_name, location FROM departments;',
        solutionExplanation: 'Selects department_name and location columns from the departments table.'
      },
      {
        id: 'm1_ex2',
        title: 'Filter Chicago Customers',
        difficulty: 'Intermediate',
        problemStatement: 'Retrieve the first_name, last_name, and email of all customers located in Chicago.',
        businessContext: 'Marketing is launching a localized promotion for clients in Chicago.',
        targetTables: ['customers'],
        expectedOutputDescription: 'Customer contacts filtered by city = "Chicago".',
        hints: [
          'Use a WHERE clause to filter by city.',
          'Ensure strings in WHERE clauses are enclosed in single quotes: city = \'Chicago\'.',
          'Format: SELECT first_name, last_name, email FROM customers WHERE city = \'Chicago\';'
        ],
        solutionSQL: "SELECT first_name, last_name, email FROM customers WHERE city = 'Chicago';",
        solutionExplanation: 'Filters customer contact fields where city matches Chicago.'
      },
      {
        id: 'm1_ex3',
        title: 'High Compensation Employee Roster',
        difficulty: 'Advanced',
        problemStatement: 'Fetch full_name (first_name concatenated with last_name), salary, and hire_date for employees earning strictly more than $90,000.00.',
        businessContext: 'Executive leadership needs to evaluate compensation structures for high earners.',
        targetTables: ['employees'],
        expectedOutputDescription: 'Concatenated full_name, salary, and hire_date for staff earning > 90,000.',
        hints: [
          'Use string concatenation || with a space to combine names.',
          'Use AS to alias the concatenated column as full_name.',
          'Filter with salary > 90000.00.'
        ],
        solutionSQL: "SELECT first_name || ' ' || last_name AS full_name, salary, hire_date FROM employees WHERE salary > 90000.00;",
        solutionExplanation: 'Uses standard string concatenation and numeric comparison filtering.'
      }
    ],
    quiz: [
      {
        id: 'q1_1',
        question: 'Which SQL command category does TRUNCATE belong to?',
        options: ['DML', 'DDL', 'DQL', 'TCL'],
        correctIndex: 1,
        explanation: 'TRUNCATE is a DDL command because it deallocates data pages and alters table structures directly.'
      },
      {
        id: 'q1_2',
        question: 'Why should DECIMAL be used instead of FLOAT for storing currency amounts?',
        options: [
          'FLOAT uses more storage space.',
          'DECIMAL prevents floating-point binary rounding errors.',
          'FLOAT does not allow decimal points.',
          'DECIMAL is faster for multiplication.'
        ],
        correctIndex: 1,
        explanation: 'DECIMAL uses exact fixed-point representation, avoiding floating-point rounding inaccuracies.'
      }
    ]
  },
  {
    id: 'module_02',
    moduleNumber: 2,
    title: 'Table Schema Management & Data Integrity',
    description: 'Master CREATE TABLE, constraints (PK, FK, UNIQUE, CHECK, DEFAULT), ALTER TABLE, and DROP vs TRUNCATE vs DELETE.',
    cheatsheetSections: ['Section 4: Create Database & Table'],
    conceptContent: `
# Module 02: Table Schema & Data Integrity

## Key Concepts
- **PRIMARY KEY**: Unique identifier for each row. Cannot be NULL.
- **FOREIGN KEY**: References a Primary Key in another table, enforcing referential integrity.
- **CHECK**: Validates domain logic (e.g., \`salary > 0\`).
- **DROP vs TRUNCATE vs DELETE**:
  - \`DELETE\` (DML): Removes rows conditionally; row-by-row logging.
  - \`TRUNCATE\` (DDL): Fast deallocation of all data pages.
  - \`DROP\` (DDL): Destroys table definition and data permanently.
    `,
    quickRevisionContent: `
- Primary Key = UNIQUE + NOT NULL.
- TRUNCATE is faster than DELETE without WHERE because it deallocates storage pages directly.
    `,
    exercises: [
      {
        id: 'm2_ex1',
        title: 'Create Vendors Table',
        difficulty: 'Beginner',
        problemStatement: 'Write a DDL statement to create a table named vendors with vendor_id (INTEGER PRIMARY KEY), vendor_name (TEXT NOT NULL), and contact_email (TEXT UNIQUE).',
        businessContext: 'The procurement team needs to track vendor supplier information.',
        targetTables: ['vendors'],
        expectedOutputDescription: 'DDL table creation command.',
        hints: [
          'Use CREATE TABLE vendors (...) syntax.',
          'Specify constraints: PRIMARY KEY, NOT NULL, UNIQUE.',
          'Format: CREATE TABLE vendors (vendor_id INTEGER PRIMARY KEY, vendor_name TEXT NOT NULL, contact_email TEXT UNIQUE);'
        ],
        solutionSQL: 'CREATE TABLE vendors (vendor_id INTEGER PRIMARY KEY, vendor_name TEXT NOT NULL, contact_email TEXT UNIQUE);',
        solutionExplanation: 'Creates table vendors with required primary key, NOT NULL, and UNIQUE constraints.'
      },
      {
        id: 'm2_ex2',
        title: 'Alter Vendors Schema',
        difficulty: 'Intermediate',
        problemStatement: 'Write an ALTER TABLE query to add a phone_number column of type TEXT to the vendors table.',
        businessContext: 'Procurement requested adding phone contact details to vendor records.',
        targetTables: ['vendors'],
        expectedOutputDescription: 'Schema modification adding phone_number.',
        hints: [
          'Use ALTER TABLE table_name ADD COLUMN syntax.',
          'Format: ALTER TABLE vendors ADD phone_number TEXT;'
        ],
        solutionSQL: 'ALTER TABLE vendors ADD phone_number TEXT;',
        solutionExplanation: 'Adds phone_number column to vendors table schema.'
      },
      {
        id: 'm2_ex3',
        title: 'Clean Up Temporary Vendors',
        difficulty: 'Advanced',
        problemStatement: 'Write a DROP TABLE statement to delete the vendors table if it exists.',
        businessContext: 'Clean up temporary tables created during testing.',
        targetTables: ['vendors'],
        expectedOutputDescription: 'Drops vendors table schema.',
        hints: [
          'Use DROP TABLE IF EXISTS table_name.',
          'Format: DROP TABLE IF EXISTS vendors;'
        ],
        solutionSQL: 'DROP TABLE IF EXISTS vendors;',
        solutionExplanation: 'Permanently removes vendors table schema.'
      }
    ],
    quiz: [
      {
        id: 'q2_1',
        question: 'What happens if you attempt to insert a Foreign Key value that does not exist in the parent table?',
        options: [
          'The database automatically creates the parent record.',
          'The database rejects the insert with a Foreign Key constraint violation.',
          'The value is stored as NULL.',
          'The engine truncates the table.'
        ],
        correctIndex: 1,
        explanation: 'Foreign keys enforce referential integrity; missing parent references trigger constraint errors.'
      }
    ]
  },
  {
    id: 'module_03',
    moduleNumber: 3,
    title: 'Basic Data Retrieval & Filtering',
    description: 'Master SELECT, WHERE filters, logical operators (AND/OR/NOT), IN, BETWEEN, LIKE wildcards, NULL handling, ORDER BY, and execution flow.',
    cheatsheetSections: ['Section 6: SELECT Basics & Execution Order'],
    conceptContent: `
# Module 03: Data Retrieval & Filtering

## Logical Query Execution Order:
1. \`FROM\`
2. \`WHERE\`
3. \`GROUP BY\`
4. \`HAVING\`
5. \`SELECT\`
6. \`ORDER BY\`
7. \`LIMIT\`

## Important Rules:
- You cannot use \`SELECT\` aliases in \`WHERE\` because \`WHERE\` evaluates BEFORE \`SELECT\`.
- Always use \`IS NULL\` or \`IS NOT NULL\`. Comparison \`= NULL\` returns UNKNOWN.
    `,
    quickRevisionContent: `
- Wildcards: % matches 0+ characters; _ matches exactly 1 character.
- Order of execution: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.
    `,
    exercises: [
      {
        id: 'm3_ex1',
        title: 'Distinct Customer Cities',
        difficulty: 'Beginner',
        problemStatement: 'Write a query to retrieve all unique city names where customers reside.',
        businessContext: 'Logistics requires a list of active distribution hubs based on customer cities.',
        targetTables: ['customers'],
        expectedOutputDescription: 'Unique list of customer cities.',
        hints: [
          'Use SELECT DISTINCT to remove duplicate rows.',
          'Format: SELECT DISTINCT city FROM customers;'
        ],
        solutionSQL: 'SELECT DISTINCT city FROM customers;',
        solutionExplanation: 'Deduplicates city values using SELECT DISTINCT.'
      },
      {
        id: 'm3_ex2',
        title: 'Filter Mid-Priced Books and Keyboards',
        difficulty: 'Intermediate',
        problemStatement: 'Find product_id, product_name, and unit_price for products priced between $30.00 and $300.00 that contain either "Book" or "Keyboard" in their product_name.',
        businessContext: 'Merchandising wants to evaluate mid-range accessory and catalog sales.',
        targetTables: ['products'],
        expectedOutputDescription: 'Filtered product list with range and wildcard matching.',
        hints: [
          'Use BETWEEN 30.00 AND 300.00 for price filtering.',
          'Use LIKE \'%Book%\' OR LIKE \'%Keyboard%\' grouped in parentheses.',
          'Format: SELECT product_id, product_name, unit_price FROM products WHERE unit_price BETWEEN 30.00 AND 300.00 AND (product_name LIKE \'%Book%\' OR product_name LIKE \'%Keyboard%\');'
        ],
        solutionSQL: "SELECT product_id, product_name, unit_price FROM products WHERE unit_price BETWEEN 30.00 AND 300.00 AND (product_name LIKE '%Book%' OR product_name LIKE '%Keyboard%');",
        solutionExplanation: 'Combines BETWEEN range operator with grouped LIKE wildcard predicates.'
      },
      {
        id: 'm3_ex3',
        title: 'Top 3 Completed Orders',
        difficulty: 'Advanced',
        problemStatement: 'Retrieve the top 3 completed orders with the highest total_amount, sorted by order_date descending and total_amount descending.',
        businessContext: 'Finance department is auditing recent peak revenue transactions.',
        targetTables: ['orders'],
        expectedOutputDescription: '3 completed orders sorted descending by date and amount.',
        hints: [
          'Filter status = \'Completed\'.',
          'Use ORDER BY order_date DESC, total_amount DESC.',
          'Restrict result count using LIMIT 3.'
        ],
        solutionSQL: "SELECT order_id, customer_id, order_date, total_amount FROM orders WHERE status = 'Completed' ORDER BY order_date DESC, total_amount DESC LIMIT 3;",
        solutionExplanation: 'Sorts completed orders by date/amount and limits output payload.'
      }
    ],
    quiz: [
      {
        id: 'q3_1',
        question: 'Why can you use a SELECT column alias in an ORDER BY clause, but NOT in a WHERE clause?',
        options: [
          'ORDER BY executes after SELECT, whereas WHERE executes before SELECT.',
          'ORDER BY only works on numeric data.',
          'WHERE clause only supports primary keys.',
          'Aliases are disabled in database engines.'
        ],
        correctIndex: 0,
        explanation: 'In logical evaluation, WHERE runs at Step 2 (before SELECT at Step 5), while ORDER BY runs at Step 6.'
      }
    ]
  },
  {
    id: 'module_04',
    moduleNumber: 4,
    title: 'Group Summaries & Aggregations',
    description: 'Learn COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING clause, and aggregate expression calculations.',
    cheatsheetSections: ['Section 7: Aggregate Functions, GROUP BY, HAVING'],
    conceptContent: `
# Module 04: Group Summaries & Aggregations

## Core Aggregates
- \`COUNT(*)\`: Counts total rows (including NULLs).
- \`COUNT(col)\`: Counts non-null column values.
- \`SUM(col)\`, \`AVG(col)\`: Numeric totals and averages.
- \`MIN(col)\`, \`MAX(col)\`: Boundaries.

## HAVING vs WHERE:
- \`WHERE\` filters individual rows **before** grouping.
- \`HAVING\` filters aggregated summary groups **after** \`GROUP BY\`.
    `,
    quickRevisionContent: `
- Any non-aggregated column in SELECT MUST appear in GROUP BY.
- HAVING is used for aggregate filtering (e.g. HAVING COUNT(*) > 2).
    `,
    exercises: [
      {
        id: 'm4_ex1',
        title: 'Orders Count by Status',
        difficulty: 'Beginner',
        problemStatement: 'Count total orders for each order status in the orders table.',
        businessContext: 'Operations needs a status summary breakdown of all customer orders.',
        targetTables: ['orders'],
        expectedOutputDescription: 'status and order_count group summary.',
        hints: [
          'Select status and COUNT(*) AS order_count.',
          'Group results BY status.',
          'Format: SELECT status, COUNT(*) AS order_count FROM orders GROUP BY status;'
        ],
        solutionSQL: 'SELECT status, COUNT(*) AS order_count FROM orders GROUP BY status;',
        solutionExplanation: 'Groups orders by status and calculates count per status category.'
      },
      {
        id: 'm4_ex2',
        title: 'Product Stock by Category',
        difficulty: 'Intermediate',
        problemStatement: 'Calculate total stock_quantity and average unit_price (rounded to 2 decimal places) for each category_id with available stock.',
        businessContext: 'Warehouse management needs category inventory levels.',
        targetTables: ['products'],
        expectedOutputDescription: 'category_id, total_stock, avg_unit_price for categories with stock.',
        hints: [
          'Use SUM(stock_quantity) and ROUND(AVG(unit_price), 2).',
          'Use HAVING SUM(stock_quantity) > 0 to filter zero stock groups.',
          'Format: SELECT category_id, SUM(stock_quantity) AS total_stock, ROUND(AVG(unit_price), 2) AS avg_unit_price FROM products GROUP BY category_id HAVING SUM(stock_quantity) > 0;'
        ],
        solutionSQL: 'SELECT category_id, SUM(stock_quantity) AS total_stock, ROUND(AVG(unit_price), 2) AS avg_unit_price FROM products GROUP BY category_id HAVING SUM(stock_quantity) > 0;',
        solutionExplanation: 'Aggregates stock totals and average prices grouped by category_id.'
      },
      {
        id: 'm4_ex3',
        title: 'VIP High Spender Customers',
        difficulty: 'Advanced',
        problemStatement: 'Find customer_id and total_spent for customers who spent strictly more than $1,000.00 across completed orders.',
        businessContext: 'VIP loyalty department wants to identify top-tier customers.',
        targetTables: ['orders'],
        expectedOutputDescription: 'customer_id and total_spent > 1000.00 sorted descending.',
        hints: [
          'Filter WHERE status = \'Completed\'.',
          'Group BY customer_id.',
          'Use HAVING SUM(total_amount) > 1000.00 and ORDER BY total_spent DESC.'
        ],
        solutionSQL: "SELECT customer_id, SUM(total_amount) AS total_spent FROM orders WHERE status = 'Completed' GROUP BY customer_id HAVING SUM(total_amount) > 1000.00 ORDER BY total_spent DESC;",
        solutionExplanation: 'Groups completed orders per customer and filters high spenders with HAVING.'
      }
    ],
    quiz: [
      {
        id: 'q4_1',
        question: 'What is the difference between COUNT(*) and COUNT(column_name)?',
        options: [
          'COUNT(*) counts all rows including NULLs; COUNT(column_name) counts only non-null values.',
          'COUNT(*) is slower than COUNT(column_name).',
          'COUNT(column_name) includes NULL values.',
          'There is no difference.'
        ],
        correctIndex: 0,
        explanation: 'COUNT(*) counts table records regardless of column contents; COUNT(col) ignores NULL entries.'
      }
    ]
  },
  {
    id: 'module_05',
    moduleNumber: 5,
    title: 'Multi-Table Operations (Joins & Set Operators)',
    description: 'Master INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN, CROSS JOIN, SELF JOIN, UNION, UNION ALL, INTERSECT, and EXCEPT.',
    cheatsheetSections: ['Section 8: JOINS', 'Section 10: Set Operators'],
    conceptContent: `
# Module 05: Multi-Table Joins & Set Operators

## Join Types
- **INNER JOIN**: Returns matching rows in both tables.
- **LEFT JOIN**: Returns all left rows + matching right rows (unmatched right columns return NULL).
- **SELF JOIN**: Joins a table with itself (e.g. Employee -> Manager).

## Set Operators (Vertical Stacking)
- **UNION**: Combines results and removes duplicates.
- **UNION ALL**: Combines results retaining duplicates (faster).
    `,
    quickRevisionContent: `
- Placing right-table filters in WHERE converts a LEFT JOIN into an INNER JOIN.
- UNION ALL is faster than UNION because it skips duplicate sorting.
    `,
    exercises: [
      {
        id: 'm5_ex1',
        title: 'Employee Department Listing',
        difficulty: 'Beginner',
        problemStatement: 'Join employees and departments to list first_name, last_name, salary, and department_name.',
        businessContext: 'HR roster listing employees alongside their assigned department names.',
        targetTables: ['employees', 'departments'],
        expectedOutputDescription: 'Employee name, salary, and department_name.',
        hints: [
          'Use INNER JOIN departments d ON e.department_id = d.department_id.',
          'Format: SELECT e.first_name, e.last_name, e.salary, d.department_name FROM employees e INNER JOIN departments d ON e.department_id = d.department_id;'
        ],
        solutionSQL: 'SELECT e.first_name, e.last_name, e.salary, d.department_name FROM employees e INNER JOIN departments d ON e.department_id = d.department_id;',
        solutionExplanation: 'Joins employees with departments using matching department_id.'
      },
      {
        id: 'm5_ex2',
        title: 'Identify Unsold Products',
        difficulty: 'Intermediate',
        problemStatement: 'Use a LEFT JOIN to find product_id, product_name, and unit_price for all products that have never been ordered.',
        businessContext: 'Merchandising wants to identify stagnant products for markdown discounts.',
        targetTables: ['products', 'order_items'],
        expectedOutputDescription: 'Unsold products with NULL order item IDs.',
        hints: [
          'LEFT JOIN order_items oi ON p.product_id = oi.product_id.',
          'Filter WHERE oi.item_id IS NULL.',
          'Format: SELECT p.product_id, p.product_name, p.unit_price FROM products p LEFT JOIN order_items oi ON p.product_id = oi.product_id WHERE oi.item_id IS NULL;'
        ],
        solutionSQL: 'SELECT p.product_id, p.product_name, p.unit_price FROM products p LEFT JOIN order_items oi ON p.product_id = oi.product_id WHERE oi.item_id IS NULL;',
        solutionExplanation: 'Uses LEFT JOIN and checks for NULL foreign keys to isolate unordered catalog items.'
      },
      {
        id: 'm5_ex3',
        title: 'Master Enterprise Email Directory',
        difficulty: 'Advanced',
        problemStatement: 'Combine employee emails and customer emails into a single deduplicated contact list showing email and role ("Employee" or "Customer").',
        businessContext: 'Security compliance requires a master user email directory.',
        targetTables: ['employees', 'customers'],
        expectedOutputDescription: 'Deduplicated email directory with assigned role.',
        hints: [
          'Use UNION to combine query streams and eliminate duplicate email entries.',
          'Format: SELECT email, \'Employee\' AS role FROM employees UNION SELECT email, \'Customer\' AS role FROM customers;'
        ],
        solutionSQL: "SELECT email, 'Employee' AS role FROM employees UNION SELECT email, 'Customer' AS role FROM customers;",
        solutionExplanation: 'Stacks employee and customer email lists vertically using UNION.'
      }
    ],
    quiz: [
      {
        id: 'q5_1',
        question: 'How do you find rows in Table A that have no matching records in Table B?',
        options: [
          'Use a LEFT JOIN from A to B and filter for B.primary_key IS NULL in WHERE.',
          'Use an INNER JOIN with WHERE A.key != B.key.',
          'Use a CROSS JOIN.',
          'Use UNION ALL.'
        ],
        correctIndex: 0,
        explanation: 'LEFT JOIN retains all rows from Table A, producing NULLs for unmatched Table B columns.'
      }
    ]
  },
  {
    id: 'module_06',
    moduleNumber: 6,
    title: 'Subqueries, Correlated Queries & CTEs',
    description: 'Learn Scalar subqueries, multi-row subqueries (IN, ANY, ALL), EXISTS/NOT EXISTS, Correlated subqueries, and Common Table Expressions (WITH).',
    cheatsheetSections: ['Section 9: Subqueries', 'Section 13: CTE & Window Functions'],
    conceptContent: `
# Module 06: Subqueries & CTEs

## Subquery Types
- **Scalar Subquery**: Returns 1 value (used with \`=\`, \`>\`, \`<\`).
- **Multi-Row Subquery**: Returns multiple rows (used with \`IN\`, \`EXISTS\`).
- **Correlated Subquery**: Inner query references outer row column.

## Common Table Expressions (CTEs)
- Temporary named result set created with \`WITH\`.
- Improves query readability and modularity.
    `,
    quickRevisionContent: `
- EXISTS short-circuits on first match; faster than IN for large subqueries.
- CTEs make long nested queries clean and maintainable.
    `,
    exercises: [
      {
        id: 'm6_ex1',
        title: 'Above Average Price Products',
        difficulty: 'Beginner',
        problemStatement: 'Find product_id, product_name, and unit_price for products priced strictly above the average unit price of all products.',
        businessContext: 'Pricing strategy analysis comparing catalog items against company average.',
        targetTables: ['products'],
        expectedOutputDescription: 'Products with unit_price > overall AVG(unit_price).',
        hints: [
          'Use a scalar subquery: (SELECT AVG(unit_price) FROM products).',
          'Format: SELECT product_id, product_name, unit_price FROM products WHERE unit_price > (SELECT AVG(unit_price) FROM products);'
        ],
        solutionSQL: 'SELECT product_id, product_name, unit_price FROM products WHERE unit_price > (SELECT AVG(unit_price) FROM products);',
        solutionExplanation: 'Filters products against scalar subquery calculating overall average price.'
      },
      {
        id: 'm6_ex2',
        title: 'Customers with No Orders via NOT EXISTS',
        difficulty: 'Intermediate',
        problemStatement: 'Retrieve customer_id, first_name, and last_name of customers who have NOT placed any orders using NOT EXISTS.',
        businessContext: 'Re-engagement marketing targeting registered clients without order history.',
        targetTables: ['customers', 'orders'],
        expectedOutputDescription: 'Customer profiles matching correlated NOT EXISTS subquery.',
        hints: [
          'Use WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id).',
          'Format: SELECT c.customer_id, c.first_name, c.last_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);'
        ],
        solutionSQL: 'SELECT c.customer_id, c.first_name, c.last_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);',
        solutionExplanation: 'Evaluates correlated NOT EXISTS subquery to find inactive customer accounts.'
      },
      {
        id: 'm6_ex3',
        title: 'Employees Earning Above Department Average CTE',
        difficulty: 'Advanced',
        problemStatement: 'Use a CTE to calculate average department salary and list employee_id, first_name, last_name, salary, and avg_dept_salary for employees earning above their department average.',
        businessContext: 'HR equity compensation review.',
        targetTables: ['employees'],
        expectedOutputDescription: 'Employees earning above their respective department average.',
        hints: [
          'Define CTE DepartmentAvg AS (SELECT department_id, AVG(salary) AS avg_dept_salary FROM employees WHERE department_id IS NOT NULL GROUP BY department_id).',
          'Join CTE back to employees table on department_id.',
          'Filter WHERE e.salary > da.avg_dept_salary.'
        ],
        solutionSQL: 'WITH DepartmentAvg AS (SELECT department_id, AVG(salary) AS avg_dept_salary FROM employees WHERE department_id IS NOT NULL GROUP BY department_id) SELECT e.employee_id, e.first_name, e.last_name, e.salary, da.avg_dept_salary FROM employees e JOIN DepartmentAvg da ON e.department_id = da.department_id WHERE e.salary > da.avg_dept_salary;',
        solutionExplanation: 'Computes department averages in a CTE and filters employees exceeding group average.'
      }
    ],
    quiz: [
      {
        id: 'q6_1',
        question: 'What is a Correlated Subquery?',
        options: [
          'A subquery that runs once before the main query.',
          'A subquery that references a column from the outer query, evaluating once per outer row.',
          'A query using UNION ALL.',
          'A query saved as a Database View.'
        ],
        correctIndex: 1,
        explanation: 'Correlated subqueries depend on outer query column values and execute repeatedly per outer row.'
      }
    ]
  },
  {
    id: 'module_07',
    moduleNumber: 7,
    title: 'Scalar Functions & Conditional Logic',
    description: 'Master String functions, Numeric functions, Date/Time arithmetic, Null handling (COALESCE, IFNULL, NULLIF), and CASE WHEN expressions.',
    cheatsheetSections: ['Section 11: Built-in Functions & CASE'],
    conceptContent: `
# Module 07: Scalar Functions & CASE

## Core Functions
- **String**: \`CONCAT\`, \`SUBSTR\`, \`LENGTH\`, \`TRIM\`, \`UPPER\`, \`LOWER\`
- **Null Handling**:
  - \`COALESCE(a, b, c)\`: First non-null value.
  - \`NULLIF(a, b)\`: Returns NULL if a == b (prevents divide-by-zero!).
- **CASE WHEN**:
  \`\`\`sql
  CASE
      WHEN condition THEN result
      ELSE default_result
  END
  \`\`\`
    `,
    quickRevisionContent: `
- Divide by zero fix: revenue / NULLIF(quantity, 0).
- COALESCE returns first non-null argument in list.
    `,
    exercises: [
      {
        id: 'm7_ex1',
        title: 'Formatted Customer Email Directory',
        difficulty: 'Beginner',
        problemStatement: 'Retrieve full_name in uppercase and extract email domain (substring after "@") for all customers.',
        businessContext: 'CRM data cleaning and email domain breakdown.',
        targetTables: ['customers'],
        expectedOutputDescription: 'upper_full_name and email_domain.',
        hints: [
          'Use UPPER(first_name || \' \' || last_name).',
          'Use SUBSTR(email, INSTR(email, \'@\') + 1) to extract email domain.',
          'Format: SELECT UPPER(first_name || \' \' || last_name) AS upper_full_name, SUBSTR(email, INSTR(email, \'@\') + 1) AS email_domain FROM customers;'
        ],
        solutionSQL: "SELECT UPPER(first_name || ' ' || last_name) AS upper_full_name, SUBSTR(email, INSTR(email, '@') + 1) AS email_domain FROM customers;",
        solutionExplanation: 'Formats full names to uppercase and extracts email domains using string functions.'
      },
      {
        id: 'm7_ex2',
        title: 'Inventory Stock Level Categorization',
        difficulty: 'Intermediate',
        problemStatement: 'Write a query using CASE WHEN to classify products into inventory_status: "Out of Stock" (stock = 0), "Low Stock" (stock < 30), or "In Stock".',
        businessContext: 'Inventory management status tagging.',
        targetTables: ['products'],
        expectedOutputDescription: 'product_name, stock_quantity, and inventory_status.',
        hints: [
          'Use CASE WHEN stock_quantity = 0 THEN \'Out of Stock\' WHEN stock_quantity < 30 THEN \'Low Stock\' ELSE \'In Stock\' END.',
          'Format: SELECT product_name, stock_quantity, CASE WHEN stock_quantity = 0 THEN \'Out of Stock\' WHEN stock_quantity < 30 THEN \'Low Stock\' ELSE \'In Stock\' END AS inventory_status FROM products;'
        ],
        solutionSQL: "SELECT product_name, stock_quantity, CASE WHEN stock_quantity = 0 THEN 'Out of Stock' WHEN stock_quantity < 30 THEN 'Low Stock' ELSE 'In Stock' END AS inventory_status FROM products;",
        solutionExplanation: 'Categorizes inventory levels dynamically with CASE WHEN logic.'
      },
      {
        id: 'm7_ex3',
        title: 'Null-Safe Net Revenue Calculation',
        difficulty: 'Advanced',
        problemStatement: 'Calculate net revenue per order item considering discount rates using COALESCE to replace NULL discounts with 0.00.',
        businessContext: 'Financial line-item audit.',
        targetTables: ['order_items'],
        expectedOutputDescription: 'item_id, order_id, quantity, unit_price, applied_discount, and net_revenue rounded to 2 decimal places.',
        hints: [
          'Use COALESCE(discount, 0.00).',
          'Net revenue formula: ROUND(quantity * unit_price * (1.00 - COALESCE(discount, 0.00)), 2).',
          'Format: SELECT item_id, order_id, quantity, unit_price, COALESCE(discount, 0.00) AS applied_discount, ROUND(quantity * unit_price * (1.00 - COALESCE(discount, 0.00)), 2) AS net_revenue FROM order_items;'
        ],
        solutionSQL: 'SELECT item_id, order_id, quantity, unit_price, COALESCE(discount, 0.00) AS applied_discount, ROUND(quantity * unit_price * (1.00 - COALESCE(discount, 0.00)), 2) AS net_revenue FROM order_items;',
        solutionExplanation: 'Handles missing discounts safely using COALESCE before performing revenue arithmetic.'
      }
    ],
    quiz: [
      {
        id: 'q7_1',
        question: 'How do you prevent divide-by-zero errors in SQL?',
        options: [
          'Use NULLIF(denominator, 0) to return NULL instead of zero.',
          'Use WHERE denominator != 0 in every query.',
          'Use COALESCE(denominator, 1).',
          'Use ROUND().'
        ],
        correctIndex: 0,
        explanation: 'NULLIF(x, 0) turns 0 into NULL. Dividing any number by NULL yields NULL safely without crashing.'
      }
    ]
  },
  {
    id: 'module_08',
    moduleNumber: 8,
    title: 'Analytical Window Functions',
    description: 'Master OVER, PARTITION BY, ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, running totals, and sliding window frames.',
    cheatsheetSections: ['Section 13: CTE & Window Functions'],
    conceptContent: `
# Module 08: Analytical Window Functions

## Key Feature:
Window functions calculate aggregate values across subset frames **without collapsing individual rows**!

## Functions:
- \`ROW_NUMBER()\`: 1, 2, 3, 4 (unique)
- \`RANK()\`: 1, 1, 3, 4 (gaps on ties)
- \`DENSE_RANK()\`: 1, 1, 2, 3 (no gaps on ties)
- \`LAG(col, offset)\`: Value from N rows before.
- \`LEAD(col, offset)\`: Value from N rows after.
    `,
    quickRevisionContent: `
- ROW_NUMBER = no ties; RANK = ties with gaps; DENSE_RANK = ties without gaps.
- Window functions evaluate AFTER WHERE and GROUP BY clauses.
    `,
    exercises: [
      {
        id: 'm8_ex1',
        title: 'Company Wide Salary Dense Rank',
        difficulty: 'Beginner',
        problemStatement: 'Assign a company_salary_rank to all employees ordered by salary descending using DENSE_RANK().',
        businessContext: 'HR executive salary benchmarking.',
        targetTables: ['employees'],
        expectedOutputDescription: 'employee_id, full_name, salary, and company_salary_rank.',
        hints: [
          'Use DENSE_RANK() OVER (ORDER BY salary DESC).',
          'Format: SELECT employee_id, first_name || \' \' || last_name AS full_name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS company_salary_rank FROM employees;'
        ],
        solutionSQL: "SELECT employee_id, first_name || ' ' || last_name AS full_name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS company_salary_rank FROM employees;",
        solutionExplanation: 'Ranks company salaries using DENSE_RANK without skipping numbers on tied salaries.'
      },
      {
        id: 'm8_ex2',
        title: 'Cumulative Customer Spend Running Total',
        difficulty: 'Intermediate',
        problemStatement: 'Calculate customer_cumulative_spend for each customer over time using SUM() OVER (PARTITION BY customer_id ORDER BY order_date).',
        businessContext: 'Tracking cumulative customer lifetime spend progression.',
        targetTables: ['orders'],
        expectedOutputDescription: 'customer_id, order_id, order_date, total_amount, and customer_cumulative_spend.',
        hints: [
          'Partition by customer_id and order by order_date ASC.',
          'Use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.',
          'Format: SELECT customer_id, order_id, order_date, total_amount, SUM(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS customer_cumulative_spend FROM orders;'
        ],
        solutionSQL: 'SELECT customer_id, order_id, order_date, total_amount, SUM(total_amount) OVER (PARTITION BY customer_id ORDER BY order_date ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS customer_cumulative_spend FROM orders;',
        solutionExplanation: 'Computes running cumulative totals partitioned per customer over chronological orders.'
      },
      {
        id: 'm8_ex3',
        title: 'Repeat Purchase Interval Analysis via LAG',
        difficulty: 'Advanced',
        problemStatement: 'Find customers whose subsequent order was placed within 10 days of their previous order using LAG() to calculate days_between.',
        businessContext: 'Customer repeat purchasing velocity analysis.',
        targetTables: ['orders'],
        expectedOutputDescription: 'customer_id, order_id, order_date, prev_date, and days_between <= 10.',
        hints: [
          'Use a CTE OrderIntervals with LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date ASC) AS prev_date.',
          'Calculate days_between using CAST(JULIANDAY(order_date) - JULIANDAY(prev_date) AS INT).',
          'Filter WHERE prev_date IS NOT NULL AND days_between <= 10.'
        ],
        solutionSQL: 'WITH OrderIntervals AS (SELECT customer_id, order_id, order_date, LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date ASC) AS prev_date FROM orders) SELECT customer_id, order_id, order_date, prev_date, CAST(JULIANDAY(order_date) - JULIANDAY(prev_date) AS INT) AS days_between FROM OrderIntervals WHERE prev_date IS NOT NULL AND (JULIANDAY(order_date) - JULIANDAY(prev_date)) <= 10;',
        solutionExplanation: 'Uses LAG windowing inside a CTE to analyze repeat purchase frequency intervals.'
      }
    ],
    quiz: [
      {
        id: 'q8_1',
        question: 'Which window function should be used if you want ties to share a rank WITHOUT creating gaps in subsequent ranks?',
        options: ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'NTILE()'],
        correctIndex: 2,
        explanation: 'DENSE_RANK() assigns tied items equal rank numbers without skipping subsequent integer ranks (1, 1, 2, 3).'
      }
    ]
  },
  {
    id: 'module_09',
    moduleNumber: 9,
    title: 'Database Objects, Architecture & Transactions',
    description: 'Learn Database Views, Indexing strategies (Clustered vs Non-Clustered), Normalization (1NF to BCNF), ACID properties, and Transactions.',
    cheatsheetSections: ['Section 12: Views & Indexes', 'Section 14: Normalization', 'Section 15: Transactions & ACID'],
    conceptContent: `
# Module 09: Views, Indexes & Transactions

## Concepts
- **Views**: Virtual tables saving query definitions.
- **Indexes**: Acceleration data structures (speeds SELECT, slows INSERT/UPDATE).
- **Normalization**: Eliminates redundancy (1NF -> 2NF -> 3NF -> BCNF).
- **ACID**: Atomicity, Consistency, Isolation, Durability.
    `,
    quickRevisionContent: `
- Clustered Index = physical ordering on disk (1 per table).
- Non-Clustered Index = auxiliary sorted pointer structure.
    `,
    exercises: [
      {
        id: 'm9_ex1',
        title: 'Create High Value Products View',
        difficulty: 'Beginner',
        problemStatement: 'Write a statement to create a view named v_high_value_products that lists product_id, product_name, category_id, unit_price for products priced over $100.00.',
        businessContext: 'Virtual table abstraction for high-end product analytics.',
        targetTables: ['products'],
        expectedOutputDescription: 'View creation statement.',
        hints: [
          'Use CREATE VIEW v_high_value_products AS SELECT ...',
          'Format: CREATE VIEW v_high_value_products AS SELECT product_id, product_name, category_id, unit_price FROM products WHERE unit_price > 100.00;'
        ],
        solutionSQL: 'CREATE VIEW v_high_value_products AS SELECT product_id, product_name, category_id, unit_price FROM products WHERE unit_price > 100.00;',
        solutionExplanation: 'Creates a virtual view filtering high-priced catalog items.'
      },
      {
        id: 'm9_ex2',
        title: 'Create Orders Composite Index',
        difficulty: 'Intermediate',
        problemStatement: 'Create a composite index named idx_orders_customer_date on the orders table covering customer_id and order_date.',
        businessContext: 'Performance optimization for customer order timeline lookups.',
        targetTables: ['orders'],
        expectedOutputDescription: 'Composite index creation DDL.',
        hints: [
          'Use CREATE INDEX idx_orders_customer_date ON orders(customer_id, order_date).',
          'Format: CREATE INDEX idx_orders_customer_date ON orders(customer_id, order_date);'
        ],
        solutionSQL: 'CREATE INDEX idx_orders_customer_date ON orders(customer_id, order_date);',
        solutionExplanation: 'Creates a multi-column B-Tree index to accelerate customer order queries.'
      },
      {
        id: 'm9_ex3',
        title: 'Transaction Salary Salary Raise Block',
        difficulty: 'Advanced',
        problemStatement: 'Write a transaction block (BEGIN TRANSACTION, UPDATE, COMMIT) giving a 5% salary increase to all Engineering department employees (department_id = 1).',
        businessContext: 'Atomic salary adjustment transaction.',
        targetTables: ['employees'],
        expectedOutputDescription: 'Transactional DML execution block.',
        hints: [
          'Begin with BEGIN TRANSACTION;',
          'Update salary = salary * 1.05 WHERE department_id = 1;',
          'Finish with COMMIT;'
        ],
        solutionSQL: 'BEGIN TRANSACTION; UPDATE employees SET salary = salary * 1.05 WHERE department_id = 1; COMMIT;',
        solutionExplanation: 'Wraps salary update inside an atomic transaction block.'
      }
    ],
    quiz: [
      {
        id: 'q9_1',
        question: 'What is the primary drawback of creating too many indexes on a table?',
        options: [
          'It slows down SELECT queries.',
          'It slows down write operations (INSERT, UPDATE, DELETE) because indexes must be updated.',
          'It deletes table primary keys.',
          'It invalidates foreign keys.'
        ],
        correctIndex: 1,
        explanation: 'Every write requires the database engine to synchronously update all underlying index structures.'
      }
    ]
  },
  {
    id: 'module_10',
    moduleNumber: 10,
    title: 'Performance Optimization & Real-World Business Analytics',
    description: 'Learn EXPLAIN plans, SARGability, Deduplication, Nth Highest Salary, MoM/YoY growth %, Churn, Cohort analysis, and RFM Segmentation.',
    cheatsheetSections: ['Section 17: Performance Tips', 'Section 18: Important Interview Questions'],
    conceptContent: `
# Module 10: Performance Optimization & Business Analytics

## Optimization Guidelines
- **SARGability**: Avoid wrapping indexed columns in scalar functions (e.g. use \`WHERE order_date >= '2023-01-01'\` instead of \`WHERE YEAR(order_date) = 2023\`).
- **Nth Highest Salary Pattern**:
  \`\`\`sql
  WITH Ranked AS (
      SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) as rnk
      FROM employees
  )
  SELECT DISTINCT salary FROM Ranked WHERE rnk = N;
  \`\`\`
    `,
    quickRevisionContent: `
- SARGable = Search Argument Able (utilizes B-Tree index).
- MoM Growth % = ((Current - Prior) / Prior) * 100.
    `,
    exercises: [
      {
        id: 'm10_ex1',
        title: 'Find 2nd Highest Employee Salary',
        difficulty: 'Beginner',
        problemStatement: 'Write a query to find the 2nd highest distinct employee salary across the company using DENSE_RANK().',
        businessContext: 'Classic technical interview query challenge.',
        targetTables: ['employees'],
        expectedOutputDescription: 'second_highest_salary scalar value.',
        hints: [
          'Use a CTE with DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk.',
          'Filter WHERE rnk = 2 in the outer query.',
          'Format: WITH SalaryRankings AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) SELECT DISTINCT salary AS second_highest_salary FROM SalaryRankings WHERE rnk = 2;'
        ],
        solutionSQL: 'WITH SalaryRankings AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) SELECT DISTINCT salary AS second_highest_salary FROM SalaryRankings WHERE rnk = 2;',
        solutionExplanation: 'Ranks salaries using DENSE_RANK and isolates the 2nd rank.'
      },
      {
        id: 'm10_ex2',
        title: 'Deduplicate Customer Accounts',
        difficulty: 'Intermediate',
        problemStatement: 'Write a query using ROW_NUMBER() to deduplicate customers by email, keeping the record with the highest customer_id.',
        businessContext: 'Data cleaning and account deduplication pipeline.',
        targetTables: ['customers'],
        expectedOutputDescription: 'Deduplicated list of customers.',
        hints: [
          'Use ROW_NUMBER() OVER (PARTITION BY email ORDER BY customer_id DESC) AS seq inside a CTE.',
          'Filter WHERE seq = 1 in the main query.',
          'Format: WITH DeduplicatedCustomers AS (SELECT customer_id, first_name, last_name, email, city, ROW_NUMBER() OVER (PARTITION BY email ORDER BY customer_id DESC) AS seq FROM customers) SELECT customer_id, first_name, last_name, email, city FROM DeduplicatedCustomers WHERE seq = 1;'
        ],
        solutionSQL: 'WITH DeduplicatedCustomers AS (SELECT customer_id, first_name, last_name, email, city, ROW_NUMBER() OVER (PARTITION BY email ORDER BY customer_id DESC) AS seq FROM customers) SELECT customer_id, first_name, last_name, email, city FROM DeduplicatedCustomers WHERE seq = 1;',
        solutionExplanation: 'Deduplicates records per email using ROW_NUMBER windowing.'
      },
      {
        id: 'm10_ex3',
        title: 'Customer Lifetime Value & Account Status',
        difficulty: 'Advanced',
        problemStatement: 'Calculate customer_id, customer_name, lifetime_orders, lifetime_value (SUM total_amount of completed orders), and account_status ("Active Purchaser" if orders > 0, else "Prospect / Inactive").',
        businessContext: 'Executive customer lifetime value (LTV) report.',
        targetTables: ['customers', 'orders'],
        expectedOutputDescription: 'Customer summary with LTV and account status classification.',
        hints: [
          'Use LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = \'Completed\'.',
          'Use COALESCE(SUM(o.total_amount), 0.00) AS lifetime_value.',
          'Use CASE WHEN COUNT(o.order_id) > 0 THEN \'Active Purchaser\' ELSE \'Prospect / Inactive\' END.'
        ],
        solutionSQL: "SELECT c.customer_id, c.first_name || ' ' || c.last_name AS customer_name, COUNT(o.order_id) AS lifetime_orders, COALESCE(SUM(o.total_amount), 0.00) AS lifetime_value, CASE WHEN COUNT(o.order_id) > 0 THEN 'Active Purchaser' ELSE 'Prospect / Inactive' END AS account_status FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id AND o.status = 'Completed' GROUP BY c.customer_id, c.first_name, c.last_name ORDER BY lifetime_value DESC;",
        solutionExplanation: 'Computes customer lifetime metrics using outer joins, aggregates, and conditional logic.'
      }
    ],
    quiz: [
      {
        id: 'q10_1',
        question: 'What makes a query predicate non-SARGable?',
        options: [
          'Wrapping an indexed column in a function like WHERE YEAR(order_date) = 2023.',
          'Using a JOIN statement.',
          'Using ORDER BY.',
          'Using CTEs.'
        ],
        correctIndex: 0,
        explanation: 'Wrapping indexed columns in scalar functions prevents the database engine from navigating the B-Tree index, forcing a full table scan.'
      }
    ]
  }
];
