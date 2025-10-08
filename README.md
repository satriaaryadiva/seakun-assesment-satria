
🧩 Seakun Frontend Assessment — Vue.js + TypeScript

A frontend assessment project for **Seakun.id**, built using **Vue 3 + TypeScript**.  
This project displays a paginated list of orders with **filtering**, **sorting**, and **modern responsive UI**.

---

 🚀 Features

✅ Fetch order data from public API  
✅ Filter by email / order ID / account name  
✅ Sort ascending or descending by created date  
✅ Pagination (5 items per page)  
✅ View order details in a modal  
✅ Clean layout with responsive design  
✅ SEO optimized meta tags  
✅ Semantic HTML structure  

---

 🛠️ Tech Stack

- ⚡ **Vue 3 (Composition API)**
- 🔷 **TypeScript**
- 🎨 Custom CSS (no UI libraries used)
- 🔁 Fetch API
- 💡 Semantic HTML + Accessibility
- 🌐 SEO Optimized (Meta, OG, Manifest, Schema)

---

📡 API Source

 All order data is fetched from:

 https://seakun-frontend-assessment.vercel.app/data.json


---

 💻 Project Setup

```bash
# Clone the repository
git clone https://github.com/satriaarya/seakun-frontend-assessment.git

# Navigate to folder
cd seakun-frontend-assessment

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

🧠 Folder Structure
src/
│
├── api/
│   └── api.ts               # fetchOrders() function
│
├── components/
│   ├── FilterBox.vue        # Search + Sort component
│   ├── OrderItem.vue        # Each order card
│   ├── OrderList.vue        # Paginated order list
│   ├── Pagination.vue       # Pagination component
│   └── OrderModal.vue       # Order details modal
│
├── views/
│   └── HomeView.vue         # Main page logic
│
├── assets/
│   └── styles.css           # Custom modern CSS
│
└── App.vue                  # Root app layout

🌈 SEO & Optimization

✅ Added meta, og, and twitter tags

✅ Added manifest.json

✅ Added schema.org structured data

✅ Dynamic page title via Vue lifecycle

✅ Accessible color contrast and alt attributes

🧑‍💻 Author

👋 Satria Arya Diva
Frontend Developer | Passionate in Web & AI
📧 satriaarya125@gmail.com

🌐 https://satriaarya.vercel.app

💼 Fiverr Profile

🏁 Deployment

Deployed on Vercel
➡️ https://seakun-frontend-assessment.vercel.app