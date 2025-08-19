# 📌 Todo Backend (Express + MongoDB + Render)

API สำหรับจัดการงาน (Todo List) พัฒนาด้วย **Node.js + Express + MongoDB
(Mongoose)** รองรับการ Deploy บน **Render** และเชื่อมต่อกับ **MongoDB
Atlas**

------------------------------------------------------------------------

## ฟีเจอร์

-   เพิ่ม / แก้ไข / ลบ / ดึงงาน (CRUD)
-   Mark งานว่าเสร็จ (completed) หรือยัง
-   Pagination + Search
-   เชื่อมต่อ MongoDB Atlas ได้ทันที
-   รองรับการ Deploy ฟรีบน Render

------------------------------------------------------------------------

## 📂 โครงสร้างโปรเจกต์

    todo-backend-mongodb/
     ├── src/
     │   ├── index.js          # main server
     │   ├── lib/db.js         # ฟังก์ชันเชื่อม MongoDB
     │   ├── models/Todo.js    # Schema สำหรับ Todo
     │   ├── routes/todos.js   # Routing ของ API
     │   └── middleware/error.js
     ├── package.json
     ├── .env.example
     └── README.md

------------------------------------------------------------------------

## ⚙️ การติดตั้ง (Local)

1.  โคลนโปรเจกต์

    ``` bash
    git clone https://github.com/<username>/todo-backend-mongodb.git
    cd todo-backend-mongodb
    ```

2.  ติดตั้ง dependencies

    ``` bash
    npm install
    ```

3.  สร้างไฟล์ `.env` ที่ root ของโปรเจกต์

    ``` env
    PORT=3000
    MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/todo?retryWrites=true&w=majority
    CORS_ORIGIN=*
    ```

4.  รันในโหมด dev

    ``` bash
    npm run dev
    ```

    หรือรันปกติ

    ``` bash
    npm start
    ```

------------------------------------------------------------------------

## 🔍 การใช้งาน API

### Health check

    GET /health

### ดึง Todo ทั้งหมด

    GET /todos

### เพิ่ม Todo

    POST /todos
    Body:
    {
      "title": "เรียน MongoDB",
      "note": "อ่าน Atlas + Render"
    }

### แก้ไข Todo

    PATCH /todos/:id
    Body:
    {
      "completed": true
    }

### Toggle completed

    POST /todos/:id/toggle

### ลบ Todo

    DELETE /todos/:id

------------------------------------------------------------------------

## ☁️ การ Deploy บน Render

1.  Push โค้ดขึ้น GitHub

    ``` bash
    git add .
    git commit -m "initial commit"
    git push origin main
    ```

2.  เข้า [Render](https://render.com) → New → Web Service

    -   Build Command: `npm install`\
    -   Start Command: `npm start`

3.  ตั้งค่า Environment Variables:

    -   `MONGODB_URI` = connection string จาก MongoDB Atlas\
    -   `CORS_ORIGIN` = `*`

4.  กด Deploy ✅

------------------------------------------------------------------------

## 🛡️ คำแนะนำด้านความปลอดภัย

-   ห้าม push ไฟล์ `.env` ขึ้น GitHub (`.gitignore` ต้องมี `.env`)\
-   ตั้งรหัสผ่าน MongoDB ให้ซับซ้อน\
-   ถ้าเป็น production จริง ไม่ควรใช้ `0.0.0.0/0` ใน Atlas ควร whitelist
    IP ของ Render เท่านั้น

------------------------------------------------------------------------

## 📜 License

MIT
