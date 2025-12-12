// server.js
const express = require('express');
const cors = require('cors');
const sql = require('mssql');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8080',
  credentials: true
}));
app.use(express.json());

// SQL Server Configuration
const sqlConfig = {
  user: process.env.DB_WEB_USER,
  password: process.env.DB_WEB_PASSWORD,
  server: process.env.DB_WEB_SERVER,
  database: process.env.DB_WEB_DATABASE,
  port: parseInt(process.env.DB_PORT || '1433'),
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

// Create connection pool
let pool;

async function connectDB() {
  try {
    pool = await sql.connect(sqlConfig);
    console.log('✅ Connected to SQL Server');
    return pool;
  } catch (err) {
    console.error('❌ SQL Server connection error:', err);
    throw err;
  }
}

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Admin Middleware
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, full_name, phone, address } = req.body;

    // Check if user exists
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('email', sql.NVarChar, email)
      .query('SELECT * FROM users WHERE username = @username OR email = @email');

    if (result.recordset.length > 0) {
      return res.status(400).json({ message: 'Username or email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const insertResult = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('email', sql.NVarChar, email)
      .input('password_hash', sql.NVarChar, hashedPassword)
      .input('full_name', sql.NVarChar, full_name)
      .input('phone', sql.NVarChar, phone)
      .input('address', sql.NVarChar, address)
      .query(`
        INSERT INTO users (username, email, password_hash, full_name, phone, address)
        OUTPUT INSERTED.user_id
        VALUES (@username, @email, @password_hash, @full_name, @phone, @address)
      `);

    res.status(201).json({ 
      message: 'User registered successfully',
      user_id: insertResult.recordset[0].user_id
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .query('SELECT * FROM users WHERE username = @username OR email = @username');

    if (result.recordset.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = result.recordset[0];

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { user_id: user.user_id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    // Remove password from response
    delete user.password_hash;

    res.json({ token, user });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Change Password
app.put('/api/auth/change-password', authenticateToken, async (req, res) => {
  try {
    const { current_password, new_password } = req.body;

    // Get current user
    const result = await pool.request()
      .input('user_id', sql.Int, req.user.user_id)
      .query('SELECT password_hash FROM users WHERE user_id = @user_id');

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify current password
    const validPassword = await bcrypt.compare(current_password, result.recordset[0].password_hash);
    if (!validPassword) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(new_password, 10);

    // Update password
    await pool.request()
      .input('user_id', sql.Int, req.user.user_id)
      .input('password_hash', sql.NVarChar, hashedPassword)
      .query('UPDATE users SET password_hash = @password_hash WHERE user_id = @user_id');

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================== USER ROUTES ====================

// Get all users (Admin only)
app.get('/api/users', authenticateToken, isAdmin, async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT user_id, username, email, full_name, phone, address, role, created_at, updated_at 
      FROM users
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user by ID
app.get('/api/users/:id', authenticateToken, async (req, res) => {
  try {
    const result = await pool.request()
      .input('user_id', sql.Int, req.params.id)
      .query(`
        SELECT user_id, username, email, full_name, phone, address, role, created_at, updated_at 
        FROM users WHERE user_id = @user_id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user
app.put('/api/users/:id', authenticateToken, async (req, res) => {
  try {
    const { full_name, email, phone, address } = req.body;

    await pool.request()
      .input('user_id', sql.Int, req.params.id)
      .input('full_name', sql.NVarChar, full_name)
      .input('email', sql.NVarChar, email)
      .input('phone', sql.NVarChar, phone)
      .input('address', sql.NVarChar, address)
      .query(`
        UPDATE users 
        SET full_name = @full_name, email = @email, phone = @phone, address = @address 
        WHERE user_id = @user_id
      `);

    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user (Admin only)
app.delete('/api/users/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    await pool.request()
      .input('user_id', sql.Int, req.params.id)
      .query('DELETE FROM users WHERE user_id = @user_id');
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user role (Admin only)
app.patch('/api/users/:id/role', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { role } = req.body;

    await pool.request()
      .input('user_id', sql.Int, req.params.id)
      .input('role', sql.NVarChar, role)
      .query('UPDATE users SET role = @role WHERE user_id = @user_id');

    res.json({ message: 'User role updated successfully' });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================== CATEGORY ROUTES ====================

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT c.*, COUNT(p.product_id) as product_count 
      FROM categories c 
      LEFT JOIN products p ON c.category_id = p.category_id 
      GROUP BY c.category_id, c.name, c.description, c.is_active, c.created_at, c.updated_at
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create category (Admin only)
app.post('/api/categories', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { name, description, is_active } = req.body;

    const result = await pool.request()
      .input('name', sql.NVarChar, name)
      .input('description', sql.NVarChar, description)
      .input('is_active', sql.Bit, is_active !== undefined ? is_active : true)
      .query(`
        INSERT INTO categories (name, description, is_active)
        OUTPUT INSERTED.category_id
        VALUES (@name, @description, @is_active)
      `);

    res.status(201).json({ 
      message: 'Category created successfully',
      category_id: result.recordset[0].category_id
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update category (Admin only)
app.put('/api/categories/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { name, description, is_active } = req.body;

    await pool.request()
      .input('category_id', sql.Int, req.params.id)
      .input('name', sql.NVarChar, name)
      .input('description', sql.NVarChar, description)
      .input('is_active', sql.Bit, is_active)
      .query(`
        UPDATE categories 
        SET name = @name, description = @description, is_active = @is_active 
        WHERE category_id = @category_id
      `);

    res.json({ message: 'Category updated successfully' });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete category (Admin only)
app.delete('/api/categories/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    await pool.request()
      .input('category_id', sql.Int, req.params.id)
      .query('DELETE FROM categories WHERE category_id = @category_id');
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================== PRODUCT ROUTES ====================

// Get all products with filters
app.get('/api/products', async (req, res) => {
  try {
    const { category_id, search, page = 1, limit = 12 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.category_id 
      WHERE 1=1
    `;
    
    const request = pool.request();

    if (category_id) {
      query += ' AND p.category_id = @category_id';
      request.input('category_id', sql.Int, category_id);
    }

    if (search) {
      query += ' AND (p.name LIKE @search OR p.description LIKE @search)';
      request.input('search', sql.NVarChar, `%${search}%`);
    }

    // Get total count
    const countQuery = query.replace('p.*, c.name as category_name', 'COUNT(*) as total');
    const countResult = await request.query(countQuery);
    const total = countResult.recordset[0].total;

    // Get products with pagination
    query += ' ORDER BY p.created_at DESC OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY';
    request.input('offset', sql.Int, offset);
    request.input('limit', sql.Int, parseInt(limit));

    const result = await request.query(query);

    res.json({
      products: result.recordset,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const result = await pool.request()
      .input('product_id', sql.Int, req.params.id)
      .query(`
        SELECT p.*, c.name as category_name 
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.category_id 
        WHERE p.product_id = @product_id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create product (Admin only)
app.post('/api/products', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { name, category_id, description, price, stock, image_url, is_active } = req.body;

    const result = await pool.request()
      .input('name', sql.NVarChar, name)
      .input('category_id', sql.Int, category_id)
      .input('description', sql.NVarChar, description)
      .input('price', sql.Decimal(12, 2), price)
      .input('stock', sql.Int, stock)
      .input('image_url', sql.NVarChar, image_url)
      .input('is_active', sql.Bit, is_active !== undefined ? is_active : true)
      .query(`
        INSERT INTO products (name, category_id, description, price, stock, image_url, is_active)
        OUTPUT INSERTED.product_id
        VALUES (@name, @category_id, @description, @price, @stock, @image_url, @is_active)
      `);

    res.status(201).json({ 
      message: 'Product created successfully',
      product_id: result.recordset[0].product_id
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update product (Admin only)
app.put('/api/products/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { name, category_id, description, price, stock, image_url, is_active } = req.body;

    await pool.request()
      .input('product_id', sql.Int, req.params.id)
      .input('name', sql.NVarChar, name)
      .input('category_id', sql.Int, category_id)
      .input('description', sql.NVarChar, description)
      .input('price', sql.Decimal(12, 2), price)
      .input('stock', sql.Int, stock)
      .input('image_url', sql.NVarChar, image_url)
      .input('is_active', sql.Bit, is_active)
      .query(`
        UPDATE products 
        SET name = @name, category_id = @category_id, description = @description, 
            price = @price, stock = @stock, image_url = @image_url, is_active = @is_active 
        WHERE product_id = @product_id
      `);

    res.json({ message: 'Product updated successfully' });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete product (Admin only)
app.delete('/api/products/:id', authenticateToken, isAdmin, async (req, res) => {
  try {
    await pool.request()
      .input('product_id', sql.Int, req.params.id)
      .query('DELETE FROM products WHERE product_id = @product_id');
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================== CART ROUTES ====================

// Get user cart
app.get('/api/cart', authenticateToken, async (req, res) => {
  try {
    const result = await pool.request()
      .input('user_id', sql.Int, req.user.user_id)
      .query(`
        SELECT c.*, p.name, p.price, p.stock, p.image_url, cat.name as category_name
        FROM cart c
        JOIN products p ON c.product_id = p.product_id
        LEFT JOIN categories cat ON p.category_id = cat.category_id
        WHERE c.user_id = @user_id
      `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add to cart
app.post('/api/cart', authenticateToken, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;

    // Check if product exists and has stock
    const productResult = await pool.request()
      .input('product_id', sql.Int, product_id)
      .query('SELECT stock FROM products WHERE product_id = @product_id');

    if (productResult.recordset.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (productResult.recordset[0].stock < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Check if item already in cart
    const existingResult = await pool.request()
      .input('user_id', sql.Int, req.user.user_id)
      .input('product_id', sql.Int, product_id)
      .query('SELECT * FROM cart WHERE user_id = @user_id AND product_id = @product_id');

    if (existingResult.recordset.length > 0) {
      // Update quantity
      const newQuantity = existingResult.recordset[0].quantity + quantity;
      await pool.request()
        .input('cart_id', sql.Int, existingResult.recordset[0].cart_id)
        .input('quantity', sql.Int, newQuantity)
        .query('UPDATE cart SET quantity = @quantity WHERE cart_id = @cart_id');
    } else {
      // Insert new item
      await pool.request()
        .input('user_id', sql.Int, req.user.user_id)
        .input('product_id', sql.Int, product_id)
        .input('quantity', sql.Int, quantity)
        .query('INSERT INTO cart (user_id, product_id, quantity) VALUES (@user_id, @product_id, @quantity)');
    }

    res.json({ message: 'Product added to cart' });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update cart item quantity
app.put('/api/cart/:id', authenticateToken, async (req, res) => {
  try {
    const { quantity } = req.body;

    await pool.request()
      .input('cart_id', sql.Int, req.params.id)
      .input('user_id', sql.Int, req.user.user_id)
      .input('quantity', sql.Int, quantity)
      .query('UPDATE cart SET quantity = @quantity WHERE cart_id = @cart_id AND user_id = @user_id');

    res.json({ message: 'Cart updated' });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove from cart
app.delete('/api/cart/:id', authenticateToken, async (req, res) => {
  try {
    await pool.request()
      .input('cart_id', sql.Int, req.params.id)
      .input('user_id', sql.Int, req.user.user_id)
      .query('DELETE FROM cart WHERE cart_id = @cart_id AND user_id = @user_id');

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Clear cart
app.delete('/api/cart', authenticateToken, async (req, res) => {
  try {
    await pool.request()
      .input('user_id', sql.Int, req.user.user_id)
      .query('DELETE FROM cart WHERE user_id = @user_id');
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================== ORDER ROUTES ====================

// Create order
app.post('/api/orders', authenticateToken, async (req, res) => {
  const transaction = new sql.Transaction(pool);
  
  try {
    await transaction.begin();

    const { items, shipping_address, payment_method } = req.body;

    // Calculate total
    let total = 0;
    for (const item of items) {
      const result = await transaction.request()
        .input('product_id', sql.Int, item.product_id)
        .query('SELECT price, stock FROM products WHERE product_id = @product_id');

      if (result.recordset.length === 0) {
        throw new Error(`Product ${item.product_id} not found`);
      }

      if (result.recordset[0].stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${item.product_id}`);
      }

      total += result.recordset[0].price * item.quantity;
    }

    // Create order
    const orderResult = await transaction.request()
      .input('user_id', sql.Int, req.user.user_id)
      .input('total_amount', sql.Decimal(12, 2), total)
      .input('shipping_address', sql.NVarChar, shipping_address)
      .input('payment_method', sql.NVarChar, payment_method)
      .query(`
        INSERT INTO orders (user_id, total_amount, shipping_address, payment_method, status)
        OUTPUT INSERTED.order_id
        VALUES (@user_id, @total_amount, @shipping_address, @payment_method, 'pending')
      `);

    const orderId = orderResult.recordset[0].order_id;

    // Create order items and update stock
    for (const item of items) {
      const productResult = await transaction.request()
        .input('product_id', sql.Int, item.product_id)
        .query('SELECT price FROM products WHERE product_id = @product_id');

      const price = productResult.recordset[0].price;
      const subtotal = price * item.quantity;

      await transaction.request()
        .input('order_id', sql.Int, orderId)
        .input('product_id', sql.Int, item.product_id)
        .input('quantity', sql.Int, item.quantity)
        .input('price', sql.Decimal(12, 2), price)
        .input('subtotal', sql.Decimal(12, 2), subtotal)
        .query(`
          INSERT INTO order_items (order_id, product_id, quantity, price, subtotal)
          VALUES (@order_id, @product_id, @quantity, @price, @subtotal)
        `);

      // Update stock
      await transaction.request()
        .input('product_id', sql.Int, item.product_id)
        .input('quantity', sql.Int, item.quantity)
        .query('UPDATE products SET stock = stock - @quantity WHERE product_id = @product_id');
    }

    // Clear cart
    await transaction.request()
      .input('user_id', sql.Int, req.user.user_id)
      .query('DELETE FROM cart WHERE user_id = @user_id');

    await transaction.commit();

    res.status(201).json({ 
      message: 'Order created successfully',
      order_id: orderId
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Create order error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
});

// Get user orders
app.get('/api/orders/my-orders', authenticateToken, async (req, res) => {
  try {
    const result = await pool.request()
      .input('user_id', sql.Int, req.user.user_id)
      .query(`
        SELECT o.*, COUNT(oi.order_item_id) as total_items
        FROM orders o
        LEFT JOIN order_items oi ON o.order_id = oi.order_id
        WHERE o.user_id = @user_id
        GROUP BY o.order_id, o.user_id, o.total_amount, o.shipping_address, 
                 o.payment_method, o.status, o.created_at, o.updated_at
        ORDER BY o.created_at DESC
      `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all orders (Admin only)
app.get('/api/orders', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.query;
    const request = pool.request();

    let query = `
      SELECT o.*, u.username, u.full_name, COUNT(oi.order_item_id) as items_count
      FROM orders o
      JOIN users u ON o.user_id = u.user_id
      LEFT JOIN order_items oi ON o.order_id = oi.order_id
    `;

    if (status) {
      query += ' WHERE o.status = @status';
      request.input('status', sql.NVarChar, status);
    }

    query += ' GROUP BY o.order_id, o.user_id, o.total_amount, o.shipping_address, o.payment_method, o.status, o.created_at, o.updated_at, u.username, u.full_name ORDER BY o.created_at DESC';

    const result = await request.query(query);
    res.json(result.recordset);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get order details
app.get('/api/orders/:id', authenticateToken, async (req, res) => {
  try {
    // Get order
    const orderResult = await pool.request()
      .input('order_id', sql.Int, req.params.id)
      .query(`
        SELECT o.*, u.username, u.full_name
        FROM orders o
        JOIN users u ON o.user_id = u.user_id
        WHERE o.order_id = @order_id
      `);

    if (orderResult.recordset.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const order = orderResult.recordset[0];

    // Check authorization
    if (req.user.role !== 'admin' && order.user_id !== req.user.user_id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Get order items
    const itemsResult = await pool.request()
      .input('order_id', sql.Int, req.params.id)
      .query(`
        SELECT oi.*, p.name, p.image_url
        FROM order_items oi
        JOIN products p ON oi.product_id = p.product_id
        WHERE oi.order_id = @order_id
      `);

    order.items = itemsResult.recordset;

    res.json(order);
  } catch (error) {
    console.error('Get order detail error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update order status (Admin only)
app.patch('/api/orders/:id/status', authenticateToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    await pool.request()
      .input('order_id', sql.Int, req.params.id)
      .input('status', sql.NVarChar, status)
      .query('UPDATE orders SET status = @status WHERE order_id = @order_id');

    res.json({ message: 'Order status updated' });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// ==================== START SERVER ====================

const PORT = process.env.PORT || 5000;

// Connect to database then start server
async function startServer() {
  try {
    await connectDB();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();