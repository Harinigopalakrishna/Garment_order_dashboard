from flask import Flask, render_template, request, redirect
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="xyz",  # Your MySQL password
    database="garment_db"
)

garments = [
    {"name": "T-Shirt", "price": 10, "discount": 5},
    {"name": "Jeans", "price": 25, "discount": 10},
    {"name": "Kurtis", "price": 18, "discount": 8},
    {"name": "Jackets", "price": 30, "discount": 15}
]


@app.route('/')
def home():

    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM orders ORDER BY id DESC")
    orders = cursor.fetchall()

    cursor.execute("SELECT SUM(total) AS sales FROM orders")
    result = cursor.fetchone()

    total_sales = result["sales"] if result["sales"] else 0

    return render_template(
        "index.html",
        garments=garments,
        orders=orders,
        total_sales=total_sales
    )


@app.route('/add_order', methods=['POST'])
def add_order():

    name = request.form['customerName']
    phone = request.form['customerPhone']
    address = request.form['customerAddress']
    product = request.form['product']
    quantity = int(request.form['quantity'])

    garment = next(g for g in garments if g["name"] == product)

    unit_price = garment["price"]
    discount = garment["discount"]

    final_price = unit_price - (unit_price * discount / 100)

    total = final_price * quantity

    cursor = db.cursor()

    sql = """
    INSERT INTO orders
    (
        customer_name,
        phone,
        address,
        product,
        quantity,
        unit_price,
        discount,
        total
    )
    VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
    """

    values = (
        name,
        phone,
        address,
        product,
        quantity,
        unit_price,
        discount,
        total
    )

    cursor.execute(sql, values)
    db.commit()

    return redirect('/')


@app.route('/update_status/<int:id>', methods=['POST'])
def update_status(id):

    status = request.form['status']

    cursor = db.cursor()

    cursor.execute(
        "UPDATE orders SET status=%s WHERE id=%s",
        (status, id)
    )

    db.commit()

    return redirect('/')


if __name__ == '__main__':
    app.run(debug=True)