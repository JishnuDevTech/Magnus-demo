// Prices in ₹, transcribed from the menu screenshots supplied. Verify with the restaurant before launch.
const parse = s => s.trim().split(';').map(x => x.trim()).filter(Boolean).map(x => { const [name, price] = x.split('|'); return { name, price, special: /magnus/i.test(name) } })
const S = (title, s) => ({ title, items: parse(s) })

export const MENU = [
  { tab: 'Starters', sections: [
    S('Appetizers', 'Peri Peri Fries|249;Onion Rings|259;Cheesy Italian Fries|339;Baguette Bread (Garlic Bread)|319;Cheese Chilli Toast|349;Baguette Bread (Cheese Garlic Bread)|359;Lemon Garlic Paneer|359;Peri Peri Cottage Cheese|359;Salt & Pepper Mushroom|379;Sautéed Vegetables|389;Spicy Chilli Cheese Khubus|389;Pav Bhaji Bruschetta|389;Galouti Kebabs on Mini Naan|389;Paneer Tacos (Lababdar / Tikka Masala / Hyderabadi / Andhra)|389;Cottage Cheese Skewers|389;Grilled Cottage Cheese|389;Pindi Chole Mini Bites|399;Jacket Paratha|399'),
    S('Pav Mania', 'Soya Kheema Pav|299;Mix Kheema Pav|359;Mushroom Kheema Pav Magnus Special|399'),
    S('Indian Starters', 'Hara Bhara Kabab|329'),
    S('Mexican', 'Nachos with Salsa|369;Cheese Nachos|399;Mexican Wrap|419;Special Enchiladas|459'),
  ] },
  { tab: 'Clay oven', sections: [
    S('From the Clay Oven', 'Tandoori Mushroom Tikka|389;Reshmi Broccoli Tikka|389;Garlicky Cottage Cheese|399;Paneer Angara Tikka|399;Pahadi Paneer Tikka|399;Peri Peri Paneer Tikka|399;Thai Style Paneer Tikka|419;Magnus Paneer Tikka|439;Ghee Roast Mushroom Tikka|439;Tandoori Special Platter|1099'),
  ] },
  { tab: 'Indian mains', sections: [
    S('Indian Mains', 'Dal Tadka|259;Dal Makhani|299;Dal Khichadi|319;Veg Lahori|329;Mushroom Tikka Masala|339;Baigan Masala|339;Sev Bhaji|339;Veg Diwani Handi|339;Methi Matar Malai|339;Veg Kadai|359;Veg Jalfrezi|359;Amritsari Pindi Chole|359;Lasooni Palak|359;Veg Maratha|359;Andhra Style Mix Veg & Paneer|369;Paneer Bhuna|369;Paneer Butter Masala|369;Paneer Tikka Masala|369;Malai Kofta|369;Veg Bhuna|379;Kasuri Paneer|379;Paneer Pasanda|379;Kaju Curry|379;Kolhapuri Masala|389;Paneer Lahori|389;Paneer Lajawab|389;Paneer Peshawari|389;Paneer Dhamaka|389;Kaju Masala|389;Veg Coconut Paneer Magnus Special|459'),
    S('Breads', 'Tandoori Roti (Plain)|39;Tandoori Roti (Butter)|59;Naan (Plain)|79;Kulcha (Plain)|89;Naan (Butter)|99;Kulcha (Onion)|99;Kulcha (Masala Onion)|109;Lachha Paratha|119;Naan (Garlic)|129;Cheese Garlic Naan|149;Folding Naan Magnus Special|179'),
    S('Rice', 'Steamed Rice (Full / Half)|199 / 129;Jeera Rice|279;Veg Pulao|329;Kashmiri Pulao|339;Veg Biryani|349;Hyderabadi Biryani|349;Paneer Tikka Biryani|379'),
  ] },
  { tab: 'Asian', sections: [
    S('Chinese Appetizers', 'Paneer 65|359;Crispy Baby Corn|379;Korean Chilli Paneer|389;Classic Veg Manchurian|389;Paneer Chilli Dry|389;Mushroom Chilli|389;Burnt Garlic Paneer Chilli|389;Crispy Paneer|389'),
    S('Noodles', 'Hakka Noodles|249;Burnt Garlic Noodles|259;Szechuan Noodles|329;Singapore Noodles|329;Chilli Basil Noodles|329;Thai Peanut Noodles|389'),
    S('Curry', 'Red Thai Curry|389;Green Thai Curry|389;Laksa Curry|389;Khao Suey|439'),
  ] },
  { tab: 'Italian & snacks', sections: [
    S('Pizza', 'Margherita Pizza|379;Paneer Chilli Pizza|425;Spicy BBQ Paneer Pizza|425;Nawabi Pizza|425;Mexican Pizza|425;Tabasco Pizza|425;Tex-Mex Pizza|425;Four Cheese Pizza|449;Magnus Special Pizza|449;Sicilian Pizza|449;Pizza Half & Half|449;Green Garden Pizza|449'),
    S('Pasta', 'Alla Arrabbiata|419;Aglio Olio Pepperoncino|439;Alfredo|439;Puttanesca|439;Primavera|439;Pasta Masala Mafia|439;Veggie Stroganoff|439;Mac N Cheese|469;Pasta Del Barone|499;Lasagna|499;Trio Pasta Chef\'s Special|549'),
    S('Sandwiches', 'Veg Grilled Sandwich|259;Veg Club Sandwich|259;Cheese & Corn Sandwich|329;Vegetable Mayo Sandwich|329;Fried Mozzarella Sandwich|329'),
  ] },
  { tab: 'Soups & sides', sections: [
    S('Soups', 'Veg Manchow Soup|229;Hot & Sour Soup|229;Burnt Garlic Soup|239;Minestrone Soup|239;Mulligatawny Soup|249;Tomato Dhaniya Shorba|249;Broccoli Almond Soup|299;Lemon Coriander Soup|299;Crema di Funghi Magnus Special|319'),
    S('Fresh Accompaniments', 'Roasted Papad|29;Fried Papad|39;Masala Papad|49;Butter Masala Papad|59;Curd|69;Veg Raita|79'),
  ] },
  { tab: 'Drinks & sweets', sections: [
    S('Beverages', 'Cold Drink Small|20;Bottled Water|30;Aerated Drinks Can|40;Diet Coke|50;Fresh Lime Soda / Water|80;Iced Tea|179;Ginger Ale|179;Cold Coffee|199;Hot Chocolate Milk|199'),
    S('Ice Cream', 'Vanilla|99;Butterscotch|119;Chocolate|119;Strawberry|119;Pista|149;American Nuts|149;Kaju Anjeer|149'),
  ] },
]