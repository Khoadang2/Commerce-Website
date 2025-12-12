-- -- database.sql
-- -- Create database
-- CREATE DATABASE IF NOT EXISTS shopvn CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE shopvn;

-- -- ==================== USERS TABLE ====================
-- CREATE TABLE IF NOT EXISTS users (
--   user_id INT PRIMARY KEY AUTO_INCREMENT,
--   username VARCHAR(50) UNIQUE NOT NULL,
--   email VARCHAR(100) UNIQUE NOT NULL,
--   password_hash VARCHAR(255) NOT NULL,
--   full_name VARCHAR(100),
--   phone VARCHAR(20),
--   address TEXT,
--   role ENUM('user', 'admin') DEFAULT 'user',
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   INDEX idx_username (username),
--   INDEX idx_email (email)
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- ==================== CATEGORIES TABLE ====================
-- CREATE TABLE IF NOT EXISTS categories (
--   category_id INT PRIMARY KEY AUTO_INCREMENT,
--   name VARCHAR(100) NOT NULL,
--   description TEXT,
--   is_active BOOLEAN DEFAULT TRUE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   INDEX idx_name (name)
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- ==================== PRODUCTS TABLE ====================
-- CREATE TABLE IF NOT EXISTS products (
--   product_id INT PRIMARY KEY AUTO_INCREMENT,
--   category_id INT,
--   name VARCHAR(200) NOT NULL,
--   description TEXT,
--   price DECIMAL(12, 2) NOT NULL,
--   stock INT DEFAULT 0,
--   image_url VARCHAR(500),
--   is_active BOOLEAN DEFAULT TRUE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL,
--   INDEX idx_category (category_id),
--   INDEX idx_name (name),
--   INDEX idx_price (price)
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- ==================== CART TABLE ====================
-- CREATE TABLE IF NOT EXISTS cart (
--   cart_id INT PRIMARY KEY AUTO_INCREMENT,
--   user_id INT NOT NULL,
--   product_id INT NOT NULL,
--   quantity INT DEFAULT 1,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
--   FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
--   UNIQUE KEY unique_user_product (user_id, product_id),
--   INDEX idx_user (user_id)
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- ==================== ORDERS TABLE ====================
-- CREATE TABLE IF NOT EXISTS orders (
--   order_id INT PRIMARY KEY AUTO_INCREMENT,
--   user_id INT NOT NULL,
--   total_amount DECIMAL(12, 2) NOT NULL,
--   shipping_address TEXT NOT NULL,
--   payment_method ENUM('COD', 'Banking', 'Credit Card') DEFAULT 'COD',
--   status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
--   INDEX idx_user (user_id),
--   INDEX idx_status (status),
--   INDEX idx_created (created_at)
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- ==================== ORDER ITEMS TABLE ====================
-- CREATE TABLE IF NOT EXISTS order_items (
--   order_item_id INT PRIMARY KEY AUTO_INCREMENT,
--   order_id INT NOT NULL,
--   product_id INT NOT NULL,
--   quantity INT NOT NULL,
--   price DECIMAL(12, 2) NOT NULL,
--   subtotal DECIMAL(12, 2) NOT NULL,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
--   FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
--   INDEX idx_order (order_id),
--   INDEX idx_product (product_id)
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- ==================== SAMPLE DATA ====================

-- -- Insert admin user (password: admin123)
-- INSERT INTO users (username, email, password_hash, full_name, role) VALUES
-- ('admin', 'admin@shopvn.com', '$2a$10$xKDQ7Y0v4h0FZGVnLQZdVu1YhJ7C.5XYjxZKPWLrJYnZQZcQGxFAK', 'Admin User', 'admin');

-- -- Insert sample user (password: user123)
-- INSERT INTO users (username, email, password_hash, full_name, phone, address) VALUES
-- ('user', 'user@example.com', '$2a$10$xKDQ7Y0v4h0FZGVnLQZdVu1YhJ7C.5XYjxZKPWLrJYnZQZcQGxFAK', 'Nguyễn Văn A', '0901234567', '123 Đường ABC, Quận 1, TP.HCM');

-- -- Insert categories
-- INSERT INTO categories (name, description, is_active) VALUES
-- ('Điện thoại', 'Điện thoại di động các loại', TRUE),
-- ('Laptop', 'Máy tính xách tay', TRUE),
-- ('Tablet', 'Máy tính bảng', TRUE),
-- ('Phụ kiện', 'Phụ kiện công nghệ', TRUE),
-- ('Tai nghe', 'Tai nghe và loa', TRUE),
-- ('Đồng hồ', 'Đồng hồ thông minh', TRUE);

-- -- Insert sample products
-- INSERT INTO products (category_id, name, description, price, stock, image_url, is_active) VALUES
-- -- Điện thoại
-- (1, 'iPhone 15 Pro Max 256GB', 'iPhone 15 Pro Max với chip A17 Pro mạnh mẽ, camera 48MP', 29990000, 50, 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400', TRUE),
-- (1, 'Samsung Galaxy S24 Ultra', 'Flagship với bút S-Pen, camera 200MP, màn hình Dynamic AMOLED', 27990000, 45, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', TRUE),
-- (1, 'Xiaomi 14 Pro', 'Snapdragon 8 Gen 3, camera Leica, sạc nhanh 120W', 19990000, 60, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400', TRUE),
-- (1, 'OPPO Find X7 Pro', 'Camera Hasselblad, màn hình 120Hz, thiết kế cao cấp', 22990000, 40, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', TRUE),

-- -- Laptop
-- (2, 'MacBook Pro M3 14 inch', 'Chip M3 mạnh mẽ, màn hình Retina XDR, 512GB SSD', 45990000, 30, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', TRUE),
-- (2, 'Dell XPS 15', 'Intel Core i7, RTX 4060, màn hình 4K OLED', 42990000, 25, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400', TRUE),
-- (2, 'ASUS ROG Zephyrus G14', 'Gaming laptop AMD Ryzen 9, RTX 4070', 38990000, 20, 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400', TRUE),
-- (2, 'Lenovo ThinkPad X1 Carbon', 'Business laptop nhẹ, bền, Intel Core i7', 35990000, 35, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400', TRUE),

-- -- Tablet
-- (3, 'iPad Pro M2 12.9 inch', 'Chip M2, màn hình Liquid Retina XDR, 256GB', 28990000, 40, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', TRUE),
-- (3, 'Samsung Galaxy Tab S9 Ultra', 'Màn hình 14.6 inch, S-Pen, Snapdragon 8 Gen 2', 25990000, 35, 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400', TRUE),
-- (3, 'iPad Air M2', 'Chip M2, màn hình 10.9 inch, thiết kế mỏng nhẹ', 15990000, 50, 'https://images.unsplash.com/photo-1585790050230-5dd28404f905?w=400', TRUE),

-- -- Phụ kiện
-- (4, 'Apple Magic Keyboard', 'Bàn phím không dây cho iPad Pro, trackpad', 7990000, 100, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', TRUE),
-- (4, 'Logitech MX Master 3S', 'Chuột không dây cao cấp, đa thiết bị', 2490000, 120, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', TRUE),
-- (4, 'Anker PowerCore 26800mAh', 'Pin sạc dự phòng dung lượng lớn, sạc nhanh', 1290000, 200, 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400', TRUE),

-- -- Tai nghe
-- (5, 'AirPods Pro 2', 'Chống ồn chủ động, chip H2, sạc không dây', 5990000, 80, 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400', TRUE),
-- (5, 'Sony WH-1000XM5', 'Tai nghe chống ồn hàng đầu, âm thanh Hi-Res', 8990000, 60, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400', TRUE),
-- (5, 'Samsung Galaxy Buds2 Pro', 'Tai nghe true wireless, chống ồn, âm thanh 360', 3990000, 90, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', TRUE),

-- -- Đồng hồ
-- (6, 'Apple Watch Series 9', 'GPS, Always-On Retina, theo dõi sức khỏe', 10990000, 70, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400', TRUE),
-- (6, 'Samsung Galaxy Watch 6', 'Wear OS, theo dõi giấc ngủ, đo nhịp tim', 7990000, 65, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', TRUE),
-- (6, 'Garmin Fenix 7', 'Đồng hồ thể thao GPS, pin 18 ngày', 15990000, 40, 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400', TRUE);

-- -- Insert sample cart items (for user with user_id = 2)
-- INSERT INTO cart (user_id, product_id, quantity) VALUES
-- (2, 1, 1),
-- (2, 14, 1),
-- (2, 17, 2);

-- -- Insert sample orders
-- INSERT INTO orders (user_id, total_amount, shipping_address, payment_method, status) VALUES
-- (2, 35980000, 'Nguyễn Văn A - 0901234567\n123 Đường ABC, Quận 1, TP.HCM', 'COD', 'delivered'),
-- (2, 8990000, 'Nguyễn Văn A - 0901234567\n123 Đường ABC, Quận 1, TP.HCM', 'Banking', 'processing');

-- -- Insert order items
-- INSERT INTO order_items (order_id, product_id, quantity, price, subtotal) VALUES
-- (1, 1, 1, 29990000, 29990000),
-- (1, 17, 1, 5990000, 5990000),
-- (2, 18, 1, 8990000, 8990000);

-- -- ==================== VIEWS ====================

-- -- View for product statistics
-- CREATE OR REPLACE VIEW product_stats AS
-- SELECT 
--   p.product_id,
--   p.name,
--   p.price,
--   p.stock,
--   c.name as category_name,
--   COALESCE(SUM(oi.quantity), 0) as total_sold,
--   COALESCE(SUM(oi.subtotal), 0) as total_revenue
-- FROM products p
-- LEFT JOIN categories c ON p.category_id = c.category_id
-- LEFT JOIN order_items oi ON p.product_id = oi.product_id
-- GROUP BY p.product_id;

-- -- View for order statistics
-- CREATE OR REPLACE VIEW order_stats AS
-- SELECT 
--   o.order_id,
--   o.user_id,
--   u.username,
--   u.full_name,
--   o.total_amount,
--   o.status,
--   o.created_at,
--   COUNT(oi.order_item_id) as total_items
-- FROM orders o
-- JOIN users u ON o.user_id = u.user_id
-- LEFT JOIN order_items oi ON o.order_id = oi.order_id
-- GROUP BY o.order_id;

-- -- ==================== STORED PROCEDURES ====================

-- -- Procedure to get user order history
-- DELIMITER //
-- CREATE PROCEDURE GetUserOrderHistory(IN userId INT)
-- BEGIN
--   SELECT 
--     o.*,
--     COUNT(oi.order_item_id) as total_items
--   FROM orders o
--   LEFT JOIN order_items oi ON o.order_id = oi.order_id
--   WHERE o.user_id = userId
--   GROUP BY o.order_id
--   ORDER BY o.created_at DESC;
-- END //
-- DELIMITER ;

-- -- Procedure to update product stock
-- DELIMITER //
-- CREATE PROCEDURE UpdateProductStock(
--   IN productId INT,
--   IN quantityChange INT
-- )
-- BEGIN
--   UPDATE products 
--   SET stock = stock + quantityChange 
--   WHERE product_id = productId;
-- END //
-- DELIMITER ;

-- -- ==================== TRIGGERS ====================

-- -- Trigger to validate cart quantity before insert
-- DELIMITER //
-- CREATE TRIGGER validate_cart_quantity_before_insert
-- BEFORE INSERT ON cart
-- FOR EACH ROW
-- BEGIN
--   DECLARE available_stock INT;
  
--   SELECT stock INTO available_stock
--   FROM products
--   WHERE product_id = NEW.product_id;
  
--   IF NEW.quantity > available_stock THEN
--     SIGNAL SQLSTATE '45000'
--     SET MESSAGE_TEXT = 'Quantity exceeds available stock';
--   END IF;
-- END //
-- DELIMITER ;

-- -- Trigger to validate cart quantity before update
-- DELIMITER //
-- CREATE TRIGGER validate_cart_quantity_before_update
-- BEFORE UPDATE ON cart
-- FOR EACH ROW
-- BEGIN
--   DECLARE available_stock INT;
  
--   SELECT stock INTO available_stock
--   FROM products
--   WHERE product_id = NEW.product_id;
  
--   IF NEW.quantity > available_stock THEN
--     SIGNAL SQLSTATE '45000'
--     SET MESSAGE_TEXT = 'Quantity exceeds available stock';
--   END IF;
-- END //
-- DELIMITER ;

-- -- ==================== INDEXES FOR PERFORMANCE ====================

-- -- Additional indexes for better query performance
-- CREATE INDEX idx_products_category_active ON products(category_id, is_active);
-- CREATE INDEX idx_products_price_stock ON products(price, stock);
-- CREATE INDEX idx_orders_user_status ON orders(user_id, status);
-- CREATE INDEX idx_orders_created_status ON orders(created_at, status);
-- CREATE INDEX idx_order_items_order_product ON order_items(order_id, product_id);