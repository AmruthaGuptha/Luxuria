from db import connect

conn = connect()
cur = conn.cursor()

cur.execute("""
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price INTEGER
)
""")

cur.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    password TEXT
)
""")

cur.execute("DELETE FROM products")

cur.executemany("""
INSERT INTO products (name, price)
VALUES (?, ?)
""", [
    ("Luxury Watch", 1500),
    ("Designer Dress", 3000),
    ("Luxury Bag", 4500),
    ("Sunglasses", 1200),
    ("Heels", 2000)
])

conn.commit()
conn.close()

print("Database Ready")