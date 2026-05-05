// Import menu item images
import espresso from '../assets/menuItems/espresso.avif'
import img1 from '../assets/menuItems/istockphoto-493685876-612x612.webp'
import img2 from '../assets/menuItems/photo-1461023058943-07fcbe16d735.avif'
import img3 from '../assets/menuItems/photo-1481671703460-040cb8a2d909.avif'
import img4 from '../assets/menuItems/photo-1489866492941-15d60bdaa7e0.avif'
import img5 from '../assets/menuItems/photo-1497515114629-f71d768fd07c.avif'
import img6 from '../assets/menuItems/photo-1497534446932-c925b458314e.avif'
import img7 from '../assets/menuItems/photo-1502462041640-b3d7e50d0662.avif'
import img8 from '../assets/menuItems/photo-1512568400610-62da28bc8a13.avif'
import img9 from '../assets/menuItems/photo-1513558161293-cdaf765ed2fd.avif'
import img10 from '../assets/menuItems/photo-1551024709-8f23befc6f87.avif'
import img11 from '../assets/menuItems/photo-1563227812-0ea4c22e6cc8.avif'
import img12 from '../assets/menuItems/photo-1577209863447-ccd14fed6843.avif'
import img13 from '../assets/menuItems/photo-1586005309510-fee1ad863c04.avif'
import img14 from '../assets/menuItems/photo-1596518431835-6d8469611651.avif'
import img15 from '../assets/menuItems/photo-1597403491447-3ab08f8e44dc.avif'
import img16 from '../assets/menuItems/photo-1606791405792-1004f1718d0c.avif'
import img17 from '../assets/menuItems/photo-1610218588353-03e3130b0e2d.avif'
import img18 from '../assets/menuItems/photo-1610632380989-680fe40816c6.avif'
import img19 from '../assets/menuItems/photo-1643096681472-b3dac550fc51.avif'
import img20 from '../assets/menuItems/premium_photo-1673545518947-ddf3240090b1.avif'
import img21 from '../assets/menuItems/premium_photo-1674327105074-46dd8319164b.avif'
import img22 from '../assets/menuItems/premium_photo-1674327105076-36c4419864cf.avif'
import img23 from '../assets/menuItems/premium_photo-1677607237201-64668c2266ab.avif'

const images = [espresso, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22, img23]

export const menuItems = [
    // Coffee
    { category: 'Coffee', name: 'Espresso', desc: 'Pure, concentrated, and unapologetically bold.', price: 'Rs. 350', img: images[0] },
    { category: 'Coffee', name: 'Americano', desc: 'Espresso stretched with hot water — clean, strong, satisfying.', price: 'Rs. 600', img: images[1] },
    { category: 'Coffee', name: 'Cappuccino', desc: 'Equal parts espresso, steamed milk, and velvety foam.', price: 'Rs. 650', img: images[2] },
    { category: 'Coffee', name: 'Plain Latte', desc: 'Smooth espresso with silky steamed milk. A timeless classic.', price: 'Rs. 650 / 700', img: images[3] },
    { category: 'Coffee', name: 'Mocha Latte', desc: 'Smooth, rich, and perfectly balanced. The kind of coffee that makes you slow down.', price: 'Rs. 700 / 750', img: images[4] },
    { category: 'Coffee', name: 'Spanish Latte', desc: 'Sweetened condensed milk meets bold espresso. Indulgent and smooth.', price: 'Rs. 700 / 750', img: images[5] },
    { category: 'Coffee', name: 'Caramel Latte', desc: 'Buttery caramel swirled into a creamy latte. Warm and comforting.', price: 'Rs. 700 / 750', img: images[6] },
    { category: 'Coffee', name: 'Hazelnut Latte', desc: 'Nutty, aromatic, and perfectly sweet. A café favourite.', price: 'Rs. 700 / 750', img: images[7] },
    { category: 'Coffee', name: 'Parched Special', desc: "Our signature creation. You'll have to try it to understand.", price: 'Rs. 750', img: images[8], badge: 'House Special' },

    // Hold the Caffeine
    { category: 'Hold the Caffeine', name: 'Hot Chocolate', desc: 'Rich, velvety, and deeply comforting. The classic done right.', price: 'Rs. 600', img: images[9] },
    { category: 'Hold the Caffeine', name: 'Caramel Frappé', desc: 'Blended, iced, and dripping with caramel. Pure indulgence.', price: 'Rs. 600', img: images[10] },
    { category: 'Hold the Caffeine', name: 'Chocolate Frappé', desc: 'Thick, chocolatey, and impossible to put down.', price: 'Rs. 600', img: images[11] },
    { category: 'Hold the Caffeine', name: 'Pistachio Frappé', desc: 'Nutty, creamy, and a little bit luxurious.', price: 'Rs. 600', img: images[12] },
    { category: 'Hold the Caffeine', name: 'Bueno Frappé', desc: 'Kinder Bueno vibes in a glass. Need we say more?', price: 'Rs. 600', img: images[13] },
    { category: 'Hold the Caffeine', name: 'Hazelnut Frappé', desc: 'Smooth hazelnut blended to icy perfection.', price: 'Rs. 600', img: images[14] },
    { category: 'Hold the Caffeine', name: 'Oreo Frappé', desc: 'Cookies and cream, blended cold. A crowd-pleaser every time.', price: 'Rs. 600', img: images[15] },
    { category: 'Hold the Caffeine', name: 'Coconut Frappé', desc: 'Tropical, creamy, and refreshingly different.', price: 'Rs. 600', img: images[16] },

    // Coolers
    { category: 'Coolers', name: 'Berry Cola', desc: 'Strawberry, lemon, and a cola base — refreshing in the most unexpected way.', price: 'Rs. 350', img: images[17] },
    { category: 'Coolers', name: 'Berriade', desc: 'A berry-forward lemonade that hits every note.', price: 'Rs. 350', img: images[18] },
    { category: 'Coolers', name: 'Mangolicious', desc: 'Ripe mango, chilled and crafted into something special.', price: 'Rs. 350', img: images[19] },
    { category: 'Coolers', name: 'Peach Blast', desc: 'Sweet peach with a refreshing finish. Summer in a glass.', price: 'Rs. 350', img: images[20] },
    { category: 'Coolers', name: 'Strawberry Vice', desc: 'Bold strawberry flavor with a tangy twist.', price: 'Rs. 350', img: images[21] },
    { category: 'Coolers', name: 'Tropical', desc: 'A blend of tropical fruits that takes you somewhere warmer.', price: 'Rs. 350', img: images[22] },
    { category: 'Coolers', name: 'Pineapple', desc: 'Crisp, tangy pineapple — light and endlessly refreshing.', price: 'Rs. 350', img: images[23] },

    // Sandwiches
    { category: 'Sandwiches', name: 'Peri Peri Panini', desc: 'Spicy, smoky, and packed with bold peri peri flavor. Not for the faint-hearted. 🌶️', price: 'Rs. 650', img: images[0] },
    { category: 'Sandwiches', name: 'Honey Mustard Panini', desc: 'Sweet meets tangy in the most delightful way. A menu standout.', price: 'Rs. 650', img: images[1] },
    { category: 'Sandwiches', name: 'Fajita Panini', desc: 'Crisp on the outside, bold and well-seasoned inside. Hearty and satisfying. 🌶️', price: 'Rs. 650', img: images[2] },
    { category: 'Sandwiches', name: 'Chimichurri Panini', desc: 'Herby, garlicky chimichurri sauce with a satisfying crunch.', price: 'Rs. 650', img: images[3] },
    { category: 'Sandwiches', name: 'Peri Peri Loaf', desc: 'All the bold peri peri heat, packed into a soft loaf. 🌶️', price: 'Rs. 650', img: images[4] },
    { category: 'Sandwiches', name: 'Honey Mustard Loaf', desc: 'Tangy honey mustard on soft loaf bread — simple and satisfying.', price: 'Rs. 650', img: images[5] },
    { category: 'Sandwiches', name: 'Fajita Loaf', desc: 'Seasoned fajita filling in a soft loaf. Comfort food, elevated. 🌶️', price: 'Rs. 650', img: images[6] },
    { category: 'Sandwiches', name: 'Chimichurri Loaf', desc: 'Fresh chimichurri herbs in every bite of this soft loaf.', price: 'Rs. 650', img: images[7] },
    { category: 'Sandwiches', name: 'Peri Peri Croissant', desc: 'Buttery, flaky croissant with a fiery peri peri kick. 🌶️', price: 'Rs. 800', img: images[8] },
    { category: 'Sandwiches', name: 'Honey Mustard Croissant', desc: 'Sweet meets tangy in a golden, flaky croissant. A menu standout.', price: 'Rs. 800', img: images[9] },
    { category: 'Sandwiches', name: 'Fajita Croissant', desc: 'Bold fajita seasoning wrapped in a buttery croissant. 🌶️', price: 'Rs. 800', img: images[10] },
    { category: 'Sandwiches', name: 'Chimichurri Croissant', desc: 'Herby chimichurri in a golden, flaky croissant. Unexpectedly brilliant.', price: 'Rs. 800', img: images[11] },

    // Pizza
    { category: 'Pizza', name: 'Peri Peri Pizza', desc: 'Spicy peri peri sauce, loaded toppings, and a perfectly baked crust. 🌶️', price: 'Rs. 1,100', img: images[12] },
    { category: 'Pizza', name: 'Chicken & Sausage Pizza', desc: 'Hearty chicken and savory sausage on a golden crust. A crowd favorite.', price: 'Rs. 1,100', img: images[13] },
    { category: 'Pizza', name: 'Fajita Pizza', desc: 'Seasoned fajita chicken with peppers and onions on a crispy base. 🌶️', price: 'Rs. 1,100', img: images[14] },
    { category: 'Pizza', name: 'Pepperoni Pizza', desc: 'Classic pepperoni, generous cheese, timeless flavor.', price: 'Rs. 1,200', img: images[15] },

    // All Day Breakfast
    { category: 'All Day Breakfast', name: 'Nutella Crêpes', desc: 'Warm, light, generously filled. Perfect for sweet tooth moments.', price: 'Rs. 400', img: images[16] },
    { category: 'All Day Breakfast', name: 'Biscoff Crêpes', desc: 'Caramelized Biscoff spread in a soft, delicate crêpe. Dangerously good.', price: 'Rs. 450', img: images[17] },
    { category: 'All Day Breakfast', name: 'Sausage & Cheese Crêpes', desc: 'Soft crêpe, savory sausage, melted cheese. A comforting classic, done right.', price: 'Rs. 500', img: images[18] },
    { category: 'All Day Breakfast', name: 'Egg & Cheese Croissant', desc: 'Fluffy egg and melted cheese in a buttery, golden croissant. The perfect start.', price: 'Rs. 700', img: images[19] },
    { category: 'All Day Breakfast', name: 'Lasagna', desc: 'Layers of pasta, rich meat sauce, and bubbling cheese. Proper comfort food.', price: 'Rs. 700', img: images[20] },

    // Desserts
    { category: 'Desserts', name: 'Caramel Brownie', desc: 'Fudgy brownie with a golden caramel swirl. Unapologetically indulgent.', price: 'Rs. 250', img: images[21] },
    { category: 'Desserts', name: 'Nutella Brownie', desc: 'Rich chocolate brownie with a Nutella heart. Pure bliss.', price: 'Rs. 250', img: images[22] },
    { category: 'Desserts', name: 'Banana Bread', desc: 'Soft, not-too-sweet, and exactly what you need with your morning coffee.', price: 'Rs. 250', img: images[23] },
    { category: 'Desserts', name: 'Choux Pastry', desc: 'Light, airy, and filled with something wonderful.', price: 'Rs. 250', img: images[0] },
    { category: 'Desserts', name: 'Éclairs', desc: 'Delicate pastry, dreamy filling. Our most-talked-about treat.', price: 'Rs. 250', img: images[1] },
    { category: 'Desserts', name: 'Caramel Crunch', desc: 'A guest favorite. Crunch, sweetness, and depth in every bite.', price: 'Rs. 250', img: images[2] },
    { category: 'Desserts', name: 'Carrot Cake', desc: 'Moist, spiced, and topped with cream cheese frosting. A hidden gem.', price: 'Rs. 250', img: images[3] },
    { category: 'Desserts', name: 'Orange Mousse', desc: 'Light, citrusy, and elegantly refreshing. A palate cleanser and a dessert in one.', price: 'Rs. 250', img: images[4] },
    { category: 'Desserts', name: 'Coffee Cake', desc: 'Moist, fragrant, and pairs perfectly with a latte.', price: 'Rs. 250', img: images[5] },
    { category: 'Desserts', name: 'Tres Leches Cake', desc: 'Soaked in three milks, impossibly soft, and absolutely dreamy.', price: 'Rs. 250', img: images[6] },
    { category: 'Desserts', name: 'Chocolate Chip Cookie', desc: 'Crisp edges, chewy center, loaded with chocolate chips.', price: 'Rs. 180', img: images[7] },
    { category: 'Desserts', name: 'Oatmeal Raisin Cookie', desc: 'Hearty, chewy, and just the right amount of sweet.', price: 'Rs. 180', img: images[8] },
    { category: 'Desserts', name: 'Double Chocolate Cookie', desc: 'For when one type of chocolate just isn\'t enough.', price: 'Rs. 180', img: images[9] },
    { category: 'Desserts', name: 'Turkish Cookie', desc: 'A unique, aromatic cookie with a distinctly rich character.', price: 'Rs. 180', img: images[10] },
]
