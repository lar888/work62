📘 Research Web Platform – Node.js + Express + EJS

A complete modular Node.js + Express application powering a biophysics-oriented research website with an integrated Admin Panel, REST API, and dynamic EJS views.

The site presents scientific publications, research directions, news, funding information, and team members — all searchable and filterable via sidebar tools.

🚀 Features Overview
🌐 Public Website
Includes the following pages:
Home
Publications (Posts)
The Team
Research
News
Funding
Contact

Each scientific section (Publications, The Team, Research, News, Funding, Contact) includes a dynamic sidebar with:

🔍 Live search field

🧬 Filter by Category

📅 Filter by Year

🏷️ Filter by Tags

🔐 Login Modal + Admin Panel

Clicking the Login link opens a modal request:
Username: admin
Password: 12345
After successful login:
The top menu displays Admin and Logout
Admin Panel becomes available at /admin

Basic Authentication applies to Admin Panel AND API

🛠 Admin Panel Functionality (Full CRUD)
You can manage:
Posts (Publications)
Users (Team)
Research Projects
News
Categories
Tags

Admin routes allow adding, editing, and deleting items.
Forms include validation and friendly errors.

📡 REST API (JSON)

Full REST API under /api, protected by Basic Auth.

Example:
GET /api/posts
GET /api/news/:id
POST /api/categories
PATCH /api/research/:id
DELETE /api/users/:id

⚙️ Technologies
Node.js 20+
Express 5
EJS templating
Modular MVC architecture
In-memory models (no external database)
AdminLTE for Admin UI
Custom middleware for auth, validation, and error handling
CORS support

🧾 Environment Setup
Copy example env:
cp .env.example .env
Edit .env:
ADMIN_USER=admin
ADMIN_PASS=12345
ENABLE_BASIC_AUTH=true

PORT=3000
HOST=localhost
NODE_ENV=development

🔐 Basic Authentication
When enabled:
ENABLE_BASIC_AUTH=true

Both API and Admin Panel require HTTP Basic Auth:
Authorization: Basic YWRtaW46MTIzNDU=
(Base64 of admin:12345)
Disable:
ENABLE_BASIC_AUTH=false

🚀 Installation
git clone https://github.com/lar888/work62
cd work62
Install dependencies: yarn
Run the development server: yarn dev
node index.mjs

Server running at:
👉 http://localhost:3000

🧱 Project Structure

work62/
├── src/
│ ├── config/ # ⚙️ App configuration
│ ├── controllers/ # 🎮 Public controllers
│ │ └── admin/ # 🎛 Admin panel controllers
│ ├── data/ # 📦 Initial dataset (fixtures)
│ ├── middleware/ # 🛡 Public middleware
│ │ └── admin/ # 🛡 Admin middleware (auth/validation)
│ ├── models/ # 📊 Public models
│ │ └── admin/ # 📊 Admin-specific models
│ ├── public/ # 🌐 Static assets
│ │ ├── adminlte/css
│ │ ├── adminlte/img
│ │ ├── adminlte/js
│ │ ├── adminlte/webfonts
│ │ ├── css
│ │ ├── images
│ │ └── js
│ ├── routes/
│ │ ├── admin/ # 🛠 Admin routes
│ │ ├── api/ # 📡 REST API routes
│ │ └── web/ # 🌍 Public website routes
│ ├── utils/ # 🛠 Utilities (logger, slugify, helpers)
│ ├── views/ # 👁 EJS Templates
│ │ ├── admin/
│ │ │ ├── categories
│ │ │ ├── main
│ │ │ ├── news
│ │ │ ├── posts
│ │ │ ├── research
│ │ │ ├── search
│ │ │ ├── tags
│ │ │ └── users
│ │ ├── layouts
│ │ └── partials
│ └── server.mjs # 🚀 Express app (exports start/stop)
├── .env
├── .env.example
├── index.mjs # 🏁 Entry point
├── package.json
└── README.md

🛣 Route Overview
🔧 Admin Panel Routes (/admin)
admin.use('/', homeRouter)
admin.use('/posts', postsRouter)
admin.use('/users', usersRouter)
admin.use('/research', researchRouter)
admin.use('/news', newswRouter)
admin.use('/search', searchRouter)
admin.use('/categories', categoriesRouter)
admin.use('/tags', tagsRouter)
Protected by Basic Auth.

📡 API Routes (/api)
api.use('/posts', postsRouter)
api.use('/news', newsRouter)
api.use('/research', researchRouter)
api.use('/users', usersRouter)
api.use('/categories', categoriesRouter)
api.use('/tags', tagsRouter)
Protected by Basic Auth.

Routes support:
GET all
GET by ID
POST
PUT
PATCH
DELETE

🌍 Web Routes (Public Website)
web.use('/', homeRouter) # Home
web.use('/login', authRouter) # Login modal handler
web.use('/contact', contactRouter)
web.use('/funding', fundingRouter)
web.use('/users', usersRouter)
web.use('/research', researchRouter)
web.use('/news', newsRouter)
web.use('/posts', postsRouter)

All pages use EJS templates.
Most contain a dynamic sidebar for searching and filtering.

🧩 Example: Posts (/api/posts)
POST request:
{
"id": 1,
"title": "Molecular Dynamics of Protein Folding",
"alias": "molecular-dynamics-of-protein-folding",
"description": "Computational simulations reveal new insights into folding pathways of small proteins.",
"category_id": 1,
"year": 2023,
"image": "https://picsum.photos/640/480?random=1",
"selected": true
}

Response:
{
"success": true,
"data": { ... },
"message": "Пост успішно створено"
}

📰 Example: News (/api/news)
Sample Data:
{
"id": 1,
"image": "https://picsum.photos/640/480?random=1",
"date": "2025-01-05",
"description": "Researchers identify a new protein folding pathway that may explain resilience in neurodegenerative diseases."
}

🔬 Example: Research (/api/research)
Sample Data:
{
"id": 1,
"image": "https://picsum.photos/640/480?random=1",
"title": "Electron and Proton Transfer in Proteins",
"description": "Life depends on the efficient movement of electrons and protons through protein structures. Our research focuses on the physical principles and structural determinants that govern these transfer processes, from redox cofactors to hydrogen-bonded networks. By combining biochemical, spectroscopic, and computational approaches, we seek to understand how proteins optimize charge transfer for processes such as respiration, photosynthesis, and enzymatic catalysis."
}

👩‍🔬 Example: Users (/api/users)
Sample Data:
{
"id": 1,
"image": "https://picsum.photos/640/480?random=1",
"member": "Alice Morgan - Post Doctoral Researcher",
"description": "Focuses on protein folding mechanisms and misfolding in neurodegenerative diseases. Her work combines biochemical assays with computational simulations to understand how proteins adopt stable structures and what happens when these processes go wrong, providing insights into Alzheimer’s and Parkinson’s disease."
}

📂 Categories API Example (/api/categories)
Sample Data:
{
"id": 1,
"title": "Biophysics",
"alias": "biophysics"
}

🏷️ Tags API Example (/api/tags)
Sample Data:
{
"id": 1,
"title": "protein folding",
"alias": "protein-folding"
}

⚠️ Error Handling
Global Error Middleware
Catches unexpected errors
Logs details via logger
Returns JSON for API
Returns plain HTML/text for Web + Admin
Validation Middleware

Each entity has its own validator:
middleware/postsValidation.mjs
middleware/usersValidation.mjs
middleware/newsValidation.mjs
middleware/categoriesValidation.mjs
middleware/tagsValidation.mjs
...

Invalid requests return:
{ "success": false, "error": "Некоректні дані" }

📜 HTTP Configuration
Constant Description Value
HTTP_STATUS.OK Success 200
HTTP_STATUS.CREATED Created 201
HTTP_STATUS.BAD_REQUEST Invalid request 400
HTTP_STATUS.UNAUTHORIZED Unauthorized 401
HTTP_STATUS.NOT_FOUND Not found 404
HTTP_STATUS.INTERNAL_SERVER_ERROR Server error 500

🧾 Content Type Constants
Constant Description Value
CONTENT_TYPE.TEXT Plain text response text/plain; charset=utf-8
CONTENT_TYPE.HTML HTML response text/html; charset=utf-8
CONTENT_TYPE.JSON JSON response application/json; charset=utf-8
CONTENT_TYPE.FORM Form data submission application/x-www-form-urlencoded

🧠 Logging
Located at src/utils/logger.mjs
Example output:
[2025-10-19T21:48:10.342Z] API: Отримання списку новин
Functions:
log(message, data?)
error(message, err?)
info, warn, debug

🧪 Example Curl Commands

# Get all posts (with Basic Auth enabled)

curl -u admin:12345 http://localhost:3000/api/posts

# Create new post

curl -X POST http://localhost:3000/api/posts \
 -u admin:12345 \
 -H "Content-Type: application/json" \
 -d '{
"title":"Quantum Biology",
"description":"Study of quantum effects in living systems",
"category":"Biophysics",
"tags":["quantum","biology"],
"year":2025,
"image":"https://picsum.photos/640/480?random=5",
"selected":false
}'

🏁 License
MIT License — free for personal, academic, and research use.
