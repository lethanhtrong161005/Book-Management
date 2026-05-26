-- =============================================
-- Seed Data cho Bookstore Order Management Demo
-- =============================================

-- Seed Customers (Pre-condition PC-1)
INSERT INTO customer (full_name, email) VALUES ('Nguyen Van A', 'vana@example.com');
INSERT INTO customer (full_name, email) VALUES ('Tran Thi B', 'thib@example.com');

-- Seed Books (Pre-condition PC-2, PC-3)
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Clean Code', 250000.00, 50, 120);
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Design Patterns', 300000.00, 30, 80);
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Spring Boot in Action', 200000.00, 40, 60);
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Effective Java', 280000.00, 25, 95);
