from django.test import TestCase
from restaurant.models import Menu


class MenuViewTest(TestCase):
    def setUp(self):
        Menu.objects.create(title="IceCream", price=80, inventory=100)
        Menu.objects.create(title="Pasta", price=120, inventory=50)
        Menu.objects.create(title="Grilled Fish", price=150, inventory=30)

    def test_getall(self):
        items = Menu.objects.all()
        self.assertEqual(items.count(), 3)


class MenuTest(TestCase):
    def test_create_menu_item(self):
        item = Menu.objects.create(title="Burger", price=50, inventory=20)
        self.assertEqual(str(item), "Burger : 50")

    def test_get_item(self):
        item = Menu.objects.create(title="Pizza", price=100, inventory=40)
        retrieved = Menu.objects.get(id=item.id)
        self.assertEqual(retrieved.title, "Pizza")
        self.assertEqual(retrieved.price, 100)
        self.assertEqual(retrieved.inventory, 40)

    def test_delete_item(self):
        item = Menu.objects.create(title="Salad", price=30, inventory=60)
        item_id = item.id
        item.delete()
        with self.assertRaises(Menu.DoesNotExist):
            Menu.objects.get(id=item_id)

    def test_update_item(self):
        item = Menu.objects.create(title="Soup", price=40, inventory=25)
        item.price = 45
        item.save()
        updated = Menu.objects.get(id=item.id)
        self.assertEqual(updated.price, 45)
