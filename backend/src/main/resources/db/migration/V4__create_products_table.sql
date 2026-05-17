CREATE TABLE products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed 10 sample products
INSERT INTO products (name, description, price, quantity, image_url) VALUES
('Laptop Dell XPS 15', 'High-performance laptop with 15.6" OLED display, Intel Core i9, 32GB RAM', 1299.99, 50, 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400'),
('iPhone 15 Pro Max', 'Latest Apple smartphone with A17 Pro chip, titanium design', 1199.99, 100, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400'),
('Sony WH-1000XM5', 'Industry-leading noise canceling wireless headphones', 349.99, 200, 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400'),
('Samsung 4K Monitor 32"', '32-inch 4K UHD IPS display with HDR600', 449.99, 75, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400'),
('Mechanical Keyboard RGB', 'Cherry MX Brown switches, per-key RGB lighting', 129.99, 150, 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400'),
('Logitech MX Master 3S', 'Advanced ergonomic wireless mouse with MagSpeed scroll', 99.99, 300, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'),
('iPad Air M2', 'Apple tablet with M2 chip, 10.9" Liquid Retina display', 599.99, 80, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400'),
('Nintendo Switch OLED', '7-inch OLED screen gaming console with wide adjustable stand', 349.99, 120, 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400'),
('AirPods Pro 2nd Gen', 'Active Noise Cancellation, Adaptive Transparency, USB-C', 249.99, 250, 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400'),
('Samsung Galaxy S24 Ultra', 'AI-powered flagship with S Pen, 200MP camera', 1299.99, 90, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400');
