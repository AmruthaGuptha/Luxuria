from db import connect

def get_all_products():
    conn = connect()
    cur = conn.cursor()

    cur.execute("SELECT id, name, price FROM products")
    rows = cur.fetchall()

    conn.close()

    return [
        {"id": r[0], "name": r[1], "price": r[2]}
        for r in rows
    ]