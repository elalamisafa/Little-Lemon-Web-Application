from django.test import TestCase, Client
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from django.contrib.auth.models import User
from restaurant.models import Menu, Booking
import json
from datetime import datetime


class MenuViewTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='testuser', password='testpass123'
        )
        Menu.objects.create(title="IceCream", price=80, inventory=100)
        Menu.objects.create(title="Pasta", price=120, inventory=50)

    def test_get_all_menu_items(self):
        response = self.client.get('/restaurant/menu/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    def test_create_menu_item(self):
        data = {'title': 'Burger', 'price': 50, 'inventory': 20}
        response = self.client.post(
            '/restaurant/menu/', data, format='json'
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Menu.objects.count(), 3)


class BookingViewTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='testuser', password='testpass123'
        )
        self.client.force_authenticate(user=self.user)

    def test_create_booking(self):
        data = {
            'name': 'John',
            'no_of_guests': 4,
            'booking_date': '2024-12-25T19:00:00Z',
        }
        response = self.client.post(
            '/restaurant/booking/tables/', data, format='json'
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_get_all_bookings(self):
        Booking.objects.create(
            name='Jane',
            no_of_guests=2,
            booking_date='2024-12-25T19:00:00Z',
        )
        response = self.client.get('/restaurant/booking/tables/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_booking_requires_auth(self):
        unauthenticated_client = APIClient()
        response = unauthenticated_client.get('/restaurant/booking/tables/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class StaticPageTest(TestCase):
    def test_index_page(self):
        response = self.client.get('/restaurant/')
        self.assertEqual(response.status_code, 200)
