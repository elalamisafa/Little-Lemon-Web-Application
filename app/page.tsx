import { CheckCircle2, FolderTree, FileCode, TestTube, Shield, Database, Globe } from "lucide-react"

export default function Home() {
  const files = [
    { path: "manage.py", desc: "Django management script" },
    { path: "requirements.txt", desc: "Python dependencies" },
    { path: "Readme.txt", desc: "API paths and setup instructions" },
    { path: "littlelemon/settings.py", desc: "Project settings (MySQL + DRF + Djoser)" },
    { path: "littlelemon/urls.py", desc: "Root URL configuration" },
    { path: "littlelemon/wsgi.py", desc: "WSGI application" },
    { path: "restaurant/models.py", desc: "Menu & Booking models" },
    { path: "restaurant/serializers.py", desc: "DRF serializers" },
    { path: "restaurant/views.py", desc: "API views & viewsets" },
    { path: "restaurant/urls.py", desc: "App URL routing" },
    { path: "restaurant/admin.py", desc: "Admin registration" },
    { path: "restaurant/tests.py", desc: "Model unit tests" },
    { path: "restaurant/test_views.py", desc: "API view tests" },
    { path: "restaurant/templates/index.html", desc: "Static HTML homepage" },
  ]

  const criteria = [
    { icon: Globe, label: "Django serves static HTML content", done: true },
    { icon: Database, label: "MySQL database connection configured", done: true },
    { icon: FileCode, label: "Menu and Booking APIs implemented", done: true },
    { icon: Shield, label: "User registration & authentication (Djoser + Token Auth)", done: true },
    { icon: TestTube, label: "Unit tests included (models + views)", done: true },
    { icon: CheckCircle2, label: "API testable with Insomnia REST client", done: true },
  ]

  return (
    <main className="min-h-screen bg-[#fefce8]">
      <header className="bg-[#495e57] text-[#f4ce14] px-6 py-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-balance">Little Lemon Capstone Project</h1>
        <p className="mt-2 text-lg text-[#edefee]">Back-End Developer Capstone - Django REST Framework</p>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-10 space-y-10">
        {/* How to download */}
        <section className="rounded-xl bg-[#fff] p-6 shadow-sm border border-[#e5e7cb]">
          <h2 className="text-2xl font-bold text-[#495e57] mb-3">How to Download</h2>
          <p className="text-[#3a3a3a] leading-relaxed">
            Click the <strong>three dots (...)</strong> in the top-right corner of this preview, then select{" "}
            <strong>{'"Download ZIP"'}</strong>. The ZIP contains the full Django project inside the{" "}
            <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded text-sm font-mono">littlelemon-capstone/</code> folder.
          </p>
        </section>

        {/* Grading criteria checklist */}
        <section className="rounded-xl bg-[#fff] p-6 shadow-sm border border-[#e5e7cb]">
          <h2 className="text-2xl font-bold text-[#495e57] mb-4">Grading Criteria</h2>
          <ul className="space-y-3">
            {criteria.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <item.icon className="h-5 w-5 shrink-0 text-[#4caf50]" />
                <span className="text-[#3a3a3a]">{item.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Project files */}
        <section className="rounded-xl bg-[#fff] p-6 shadow-sm border border-[#e5e7cb]">
          <h2 className="text-2xl font-bold text-[#495e57] mb-4 flex items-center gap-2">
            <FolderTree className="h-6 w-6" />
            Project Files
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e5e7cb]">
                  <th className="py-2 pr-4 font-semibold text-[#495e57]">File</th>
                  <th className="py-2 font-semibold text-[#495e57]">Description</th>
                </tr>
              </thead>
              <tbody>
                {files.map((f) => (
                  <tr key={f.path} className="border-b border-[#f0f0e8]">
                    <td className="py-2 pr-4 font-mono text-sm text-[#495e57]">{f.path}</td>
                    <td className="py-2 text-[#555]">{f.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* API Endpoints */}
        <section className="rounded-xl bg-[#fff] p-6 shadow-sm border border-[#e5e7cb]">
          <h2 className="text-2xl font-bold text-[#495e57] mb-4">API Endpoints</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-[#495e57] mb-1">Menu</h3>
              <ul className="space-y-1 text-sm text-[#3a3a3a]">
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">GET  /restaurant/menu/</code> - List all menu items</li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">POST /restaurant/menu/</code> - Create a menu item</li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">GET  /restaurant/menu/{'<id>'}</code> - Get single item</li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">PUT  /restaurant/menu/{'<id>'}</code> - Update item</li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">DELETE /restaurant/menu/{'<id>'}</code> - Delete item</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[#495e57] mb-1">Bookings (Requires Authentication)</h3>
              <ul className="space-y-1 text-sm text-[#3a3a3a]">
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">GET    /restaurant/booking/tables/</code></li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">POST   /restaurant/booking/tables/</code></li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">{'GET    /restaurant/booking/tables/<id>/'}</code></li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">{'PUT    /restaurant/booking/tables/<id>/'}</code></li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">{'DELETE /restaurant/booking/tables/<id>/'}</code></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-[#495e57] mb-1">Authentication (Djoser)</h3>
              <ul className="space-y-1 text-sm text-[#3a3a3a]">
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">POST /auth/users/</code> - Register</li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">POST /auth/token/login/</code> - Login (get token)</li>
                <li><code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">POST /auth/token/logout/</code> - Logout</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Setup instructions */}
        <section className="rounded-xl bg-[#fff] p-6 shadow-sm border border-[#e5e7cb]">
          <h2 className="text-2xl font-bold text-[#495e57] mb-4">Setup Instructions</h2>
          <ol className="list-decimal list-inside space-y-2 text-[#3a3a3a] text-sm leading-relaxed">
            <li>Create a virtual environment: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">python -m venv venv</code></li>
            <li>Activate it: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">source venv/bin/activate</code></li>
            <li>Install dependencies: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">pip install -r requirements.txt</code></li>
            <li>Create a MySQL database called <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">littlelemon</code></li>
            <li>Update <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">littlelemon/settings.py</code> DATABASES with your MySQL credentials</li>
            <li>Run migrations: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">python manage.py makemigrations && python manage.py migrate</code></li>
            <li>Create superuser: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">python manage.py createsuperuser</code></li>
            <li>Run server: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">python manage.py runserver</code></li>
            <li>Run tests: <code className="bg-[#f0f0f0] px-1.5 py-0.5 rounded font-mono">python manage.py test restaurant</code></li>
          </ol>
        </section>
      </div>

      <footer className="bg-[#495e57] text-[#edefee] text-center py-6 mt-10">
        <p className="text-sm">Little Lemon Restaurant - Back-End Developer Capstone</p>
      </footer>
    </main>
  )
}
