// scripts/initDatabase.js
const sql = require('mssql');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const sqlConfig = {
  user: process.env.DB_WEB_USER,
  password: process.env.DB_WEB_PASSWORD,
  server: process.env.DB_WEB_SERVER,
  database: 'master',
  port: parseInt(process.env.DB_PORT || '1433'),
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true,
  },
};

async function initDatabase() {
  let pool;

  try {
    console.log('\n📌 Connecting to SQL Server...');
    pool = await sql.connect(sqlConfig);
    console.log('✅ Connected to SQL Server');

    const dbName = process.env.DB_WEB_DATABASE;

    // Check if DB exists
    const checkDB = await pool.request()
      .input('dbname', sql.NVarChar, dbName)
      .query('SELECT database_id FROM sys.databases WHERE name = @dbname');

    if (checkDB.recordset.length === 0) {
      await pool.request().query(`CREATE DATABASE [${dbName}]`);
      console.log(`🆕 Database '${dbName}' created`);
    } else {
      console.log(`ℹ Database '${dbName}' already exists`);
    }

    // Reconnect to new DB
    await pool.close();
    sqlConfig.database = dbName;
    pool = await sql.connect(sqlConfig);

    console.log(`\n📌 Connected to database '${dbName}'`);
    console.log('📌 Creating tables...');

    // --- CREATE TABLES ---
    await pool.request().batch(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='users' AND xtype='U')
      CREATE TABLE users (
        user_id INT IDENTITY(1,1) PRIMARY KEY,
        username NVARCHAR(50) UNIQUE NOT NULL,
        email NVARCHAR(100) UNIQUE NOT NULL,
        password_hash NVARCHAR(255) NOT NULL,
        full_name NVARCHAR(100),
        phone NVARCHAR(20),
        address NVARCHAR(MAX),
        role NVARCHAR(10) DEFAULT 'user' CHECK (role IN ('user','admin')),
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE()
      );

      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='categories' AND xtype='U')
      CREATE TABLE categories (
        category_id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(100) NOT NULL,
        description NVARCHAR(MAX),
        is_active BIT DEFAULT 1,
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE()
      );

      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='products' AND xtype='U')
      CREATE TABLE products (
        product_id INT IDENTITY(1,1) PRIMARY KEY,
        category_id INT,
        name NVARCHAR(200) NOT NULL,
        description NVARCHAR(MAX),
        price DECIMAL(12,2) NOT NULL,
        stock INT DEFAULT 0,
        image_url NVARCHAR(500),
        is_active BIT DEFAULT 1,
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL
      );

      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='cart' AND xtype='U')
      CREATE TABLE cart (
        cart_id INT IDENTITY(1,1) PRIMARY KEY,
        user_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT DEFAULT 1,
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
        CONSTRAINT unique_user_product UNIQUE (user_id, product_id)
      );

      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='orders' AND xtype='U')
      CREATE TABLE orders (
        order_id INT IDENTITY(1,1) PRIMARY KEY,
        user_id INT NOT NULL,
        total_amount DECIMAL(12,2) NOT NULL,
        shipping_address NVARCHAR(MAX) NOT NULL,
        payment_method NVARCHAR(20) DEFAULT 'COD' CHECK (payment_method IN ('COD','Banking','Credit Card')),
        status NVARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','processing','shipped','delivered','cancelled')),
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
      );

      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='order_items' AND xtype='U')
      CREATE TABLE order_items (
        order_item_id INT IDENTITY(1,1) PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(12,2) NOT NULL,
        subtotal DECIMAL(12,2) NOT NULL,
        created_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(product_id)
      );
    `);

    console.log('✅ Tables created');

    // --- CREATE INDEXES ---
    await pool.request().batch(`
      CREATE INDEX idx_username ON users(username);
      CREATE INDEX idx_email ON users(email);

      CREATE INDEX idx_category_name ON categories(name);

      CREATE INDEX idx_product_category ON products(category_id);
      CREATE INDEX idx_product_price ON products(price);
      CREATE INDEX idx_product_name ON products(name);

      CREATE INDEX idx_cart_user ON cart(user_id);

      CREATE INDEX idx_order_user ON orders(user_id);
      CREATE INDEX idx_order_status ON orders(status);
      CREATE INDEX idx_order_created ON orders(created_at);

      CREATE INDEX idx_order_item_order ON order_items(order_id);
      CREATE INDEX idx_order_item_product ON order_items(product_id);
    `);

    console.log('✅ Indexes created');

    // --- INSERT ADMIN + USER ---
    console.log('\n📌 Inserting default accounts...');

    const adminHash = await bcrypt.hash('admin123', 10);
    const userHash = await bcrypt.hash('user123', 10);

    await pool.request().batch(`
      IF NOT EXISTS (SELECT * FROM users WHERE username='admin')
      INSERT INTO users (username, email, password_hash, full_name, role)
      VALUES ('admin','admin@shopvn.com','${adminHash}','Admin User','admin');

      IF NOT EXISTS (SELECT * FROM users WHERE username='user')
      INSERT INTO users (username, email, password_hash, full_name, phone, address)
      VALUES ('user','user@example.com','${userHash}','Nguyễn Văn A','0901234567','123 Đường ABC, Quận 1, TP.HCM');
    `);

    console.log('✅ Accounts created');

    // --- INSERT CATEGORIES + PRODUCTS ---
    console.log('\n📌 Inserting categories & products...');

    await pool.request().batch(`
      MERGE categories AS target
      USING (VALUES
        (1, 'Điện thoại', 'Điện thoại di động các loại'),
        (2, 'Laptop', 'Máy tính xách tay'),
        (3, 'Tablet', 'Máy tính bảng'),
        (4, 'Phụ kiện', 'Phụ kiện công nghệ'),
        (5, 'Tai nghe', 'Tai nghe và loa'),
        (6, 'Đồng hồ', 'Đồng hồ thông minh')
      ) AS source(category_id, name, description)
      ON target.category_id = source.category_id
      WHEN NOT MATCHED THEN
        INSERT (category_id, name, description, is_active)
        VALUES (source.category_id, source.name, source.description, 1);
    `);

    console.log('✅ Categories inserted');

    // PRODUCTS via MERGE
    const productInsert = `
      MERGE products AS target
      USING (VALUES
        (1,'iPhone 15 Pro Max 256GB','iPhone 15 Pro Max với chip A17 Pro mạnh mẽ, camera 48MP',29990000,50,'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400'),
        (1,'Samsung Galaxy S24 Ultra','Flagship với bút S-Pen, camera 200MP',27990000,45,'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400'),
        (1,'Xiaomi 14 Pro','Snapdragon 8 Gen 3, camera Leica',19990000,60,'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400'),
        (2,'MacBook Pro M3 14 inch','Chip M3 mạnh mẽ, màn hình Retina XDR',45990000,30,'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'),
        (2,'Dell XPS 15','Intel Core i7, RTX 4060',42990000,25,'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400'),
        (3,'iPad Pro M2 12.9 inch','Màn hình Liquid Retina XDR',28990000,40,'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400'),
        (3,'Samsung Galaxy Tab S9 Ultra','Màn hình 14.6 inch, S-Pen',25990000,35,'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400'),
        (4,'Apple Magic Keyboard','Bàn phím không dây cho iPad',7990000,100,'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'),
        (4,'Logitech MX Master 3S','Chuột không dây cao cấp',2490000,120,'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'),
        (5,'AirPods Pro 2','Chống ồn chủ động',5990000,80,'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400'),
        (5,'Sony WH-1000XM5','Tai nghe chống ồn hàng đầu',8990000,60,'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400'),
        (6,'Apple Watch Series 9','GPS, Always-On Retina',10990000,70,'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400')
      ) AS source(category_id,name,description,price,stock,image_url)
      ON target.name = source.name
      WHEN NOT MATCHED THEN
        INSERT (category_id,name,description,price,stock,image_url,is_active)
        VALUES (source.category_id,source.name,source.description,source.price,source.stock,source.image_url,1);
    `;

    await pool.request().batch(productInsert);
    console.log('✅ Products inserted');

    // --- DONE ---
    console.log('\n========================================');
    console.log('🎉 DATABASE INITIALIZED SUCCESSFULLY!');
    console.log('========================================');
    console.log('👤 Admin: admin / admin123');
    console.log('👤 User: user / user123\n');

  } catch (err) {
    console.error('❌ ERROR:', err);
    process.exit(1);
  } finally {
    if (pool) pool.close();
  }
}

initDatabase();
