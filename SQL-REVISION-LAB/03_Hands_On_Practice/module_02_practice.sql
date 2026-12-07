-- Module 02 Practice: Table Schema Management & Data Integrity

-- Exercise 1 (Beginner): Create a temporary vendor table.
-- Task: Create a table named 'vendors' with vendor_id (PK), vendor_name (NOT NULL), and contact_email (UNIQUE).
CREATE TABLE IF NOT EXISTS vendors (
    vendor_id INTEGER PRIMARY KEY AUTOINCREMENT,
    vendor_name TEXT NOT NULL,
    contact_email TEXT UNIQUE
);

-- Exercise 2 (Intermediate): Schema modification.
-- Task: Alter the vendors table to add a phone_number column.
ALTER TABLE vendors ADD phone_number TEXT;

-- Exercise 3 (Advanced): Schema Cleanup.
-- Task: Write commands to demonstrate table truncation and dropping.
-- Truncate vendors data
DELETE FROM vendors; -- Emulating truncate in SQLite
-- Drop vendors table
DROP TABLE IF EXISTS vendors;
