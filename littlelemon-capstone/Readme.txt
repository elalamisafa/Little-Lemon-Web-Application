Little Lemon Restaurant API - Back-End Developer Capstone Project
==================================================================

API Paths:
/restaurant/menu/
/restaurant/menu/<int:pk>
/restaurant/booking/tables/
/restaurant/booking/tables/<int:pk>

Authentication:
/auth/users/
/auth/token/login/
/auth/token/logout/

Static Page:
/restaurant/

Setup Instructions:
1. Create a virtual environment: python -m venv venv
2. Activate it: source venv/bin/activate (Linux/Mac) or venv\Scripts\activate (Windows)
3. Install dependencies: pip install -r requirements.txt
4. Create a MySQL database called 'littlelemon'
5. Update DATABASES in littlelemon/settings.py with your MySQL credentials
6. Run migrations: python manage.py makemigrations && python manage.py migrate
7. Create superuser: python manage.py createsuperuser
8. Run server: python manage.py runserver
9. Test with Insomnia or browser at http://127.0.0.1:8000/
