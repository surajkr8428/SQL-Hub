# Mistakes Log — Personal SQL Learning Notes

Use this log to record incorrect query attempts, understanding traps, and takeaways during practice.

---

## 📌 Template Entry
- **Date**: YYYY-MM-DD
- **Module / Topic**: Module 03 / Filtering
- **Problem**: Finding customers with missing emails.
- **My Incorrect Attempt**: `SELECT * FROM customers WHERE email = NULL;`
- **Correct Solution**: `SELECT * FROM customers WHERE email IS NULL;`
- **Why I Made the Mistake**: Forgot that comparison operators with NULL evaluate to UNKNOWN instead of true/false.
- **Key Takeaway**: Always use `IS NULL` or `IS NOT NULL`.

---

## 📝 Log Entries
*(Add your entries here as you practice)*
