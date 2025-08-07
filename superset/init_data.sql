-- Create a sales table
CREATE TABLE IF NOT EXISTS sales (
                                     id INTEGER PRIMARY KEY,
                                     date TEXT,
                                     product TEXT,
                                     quantity INTEGER,
                                     amount DECIMAL(10,2)
    );

-- Insert some sample data
INSERT INTO sales (date, product, quantity, amount) VALUES
                                                        ('2024-01-01', 'Widget A', 10, 150.00),
                                                        ('2024-01-01', 'Widget B', 5, 75.00),
                                                        ('2024-01-02', 'Widget A', 8, 120.00),
                                                        ('2024-01-02', 'Widget C', 12, 180.00),
                                                        ('2024-01-03', 'Widget B', 15, 225.00);

-- Create a products table
CREATE TABLE IF NOT EXISTS products (
                                        id INTEGER PRIMARY KEY,
                                        product TEXT,
                                        category TEXT,
                                        unit_price DECIMAL(10,2)
    );

-- Insert product data
INSERT INTO products (product, category, unit_price) VALUES
                                                         ('Widget A', 'Category 1', 15.00),
                                                         ('Widget B', 'Category 1', 15.00),
                                                         ('Widget C', 'Category 2', 15.00);