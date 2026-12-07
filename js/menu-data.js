/* ==========================================================================
   De'Flora Café — Complete Menu Data (All 12 Categories & Exact ₹ Pricing)
   ========================================================================== */

const MENU_CATEGORIES = [
  {
    id: "burgers",
    title: "Burgers",
    icon: "🍔",
    badge: "Add-on Cheese +₹19",
    supportsCheeseAddon: true,
    items: [
      { id: "bg-1", name: "Veg Tikki Burger", price: 69, diet: "veg", note: "Crispy herb potato patty, fresh lettuce & house sauce" },
      { id: "bg-2", name: "Paneer Burger", price: 89, diet: "veg", note: "Spiced grilled cottage cheese slab with creamy tandoori mayo" },
      { id: "bg-3", name: "Chicken Burger", price: 89, diet: "nonveg", note: "Juicy seasoned chicken patty with toasted sesame brioche" },
      { id: "bg-4", name: "KFC Chicken Burger", price: 119, diet: "nonveg", note: "Extra-crunchy golden fried chicken fillet with signature zing" }
    ]
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    icon: "🥪",
    badge: "Grilled & Toasted",
    items: [
      { id: "sw-1", name: "Aloo Tikki Sandwich", price: 69, diet: "veg", note: "Spiced mashed potato filling with green mint chutney" },
      { id: "sw-2", name: "Cheese Corn Sandwich", price: 79, diet: "veg", note: "Sweet golden corn kernels folded in melted mozzarella" },
      { id: "sw-3", name: "Paneer Sandwich", price: 89, diet: "veg", note: "Marinated paneer cubes, bell peppers & grilled sourdough" },
      { id: "sw-4", name: "Chicken Sandwich", price: 89, diet: "nonveg", note: "Shredded herb-roasted chicken in creamy pepper dressing" }
    ]
  },
  {
    id: "french-fries",
    title: "French Fries",
    icon: "🍟",
    badge: "Crisp & Golden",
    items: [
      { id: "ff-1", name: "Classic Fries", price: 69, diet: "veg", note: "Crisp golden potato batons lightly dusted with sea salt" },
      { id: "ff-2", name: "Peri Peri Fries", price: 79, diet: "veg", note: "Tossed in bold African bird's-eye chili spice blend" },
      { id: "ff-3", name: "Cheesy Fries", price: 89, diet: "veg", note: "Loaded with warm liquid cheddar & Italian herbs" }
    ]
  },
  {
    id: "pasta",
    title: "Pasta",
    icon: "🍝",
    badge: "Veg / Non-Veg",
    items: [
      {
        id: "ps-1",
        name: "Red Sauce Pasta",
        price: 89,
        nonVegPrice: 99,
        diet: "both",
        note: "Tangy slow-simmered arrabbiata tomato & basil penne"
      },
      {
        id: "ps-2",
        name: "White Sauce Pasta",
        price: 89,
        nonVegPrice: 99,
        diet: "both",
        note: "Velvety garlic-parmesan béchamel cream penne"
      },
      {
        id: "ps-3",
        name: "Mix Sauce Pasta",
        price: 109,
        nonVegPrice: 119,
        diet: "both",
        note: "Rich pink rosé blend of arrabbiata and creamy Alfredo"
      }
    ]
  },
  {
    id: "pizza",
    title: "Pizza",
    icon: "🍕",
    badge: "Special Hand Made Dough",
    items: [
      { id: "pz-1", name: "Margherita Pizza", price: 189, diet: "veg", note: "Hand-stretched crust, San Marzano style sauce & mozzarella" },
      { id: "pz-2", name: "Paneer Pizza", price: 229, diet: "veg", note: "Tikka-spiced paneer, onions, capsicum & melted cheese" },
      { id: "pz-3", name: "Farmhouse Pizza", price: 229, diet: "veg", note: "Garden-fresh mushrooms, sweet corn, olives & bell peppers" },
      { id: "pz-4", name: "Chicken Pizza", price: 239, diet: "nonveg", note: "Smoky roasted chicken chunks, jalapeños & double cheese" }
    ]
  },
  {
    id: "fried-chicken",
    title: "Fried Chicken",
    icon: "🍗",
    badge: "Crispy Crunch",
    items: [
      { id: "fc-1", name: "Chicken Popcorn", price: 79, diet: "nonveg", note: "Bite-sized crunchy spiced chicken nuggets with dip" },
      { id: "fc-2", name: "Crispy Chicken", price: 89, diet: "nonveg", note: "Signature double-breaded golden fried chicken pieces" },
      { id: "fc-3", name: "Chicken Strips", price: 89, diet: "nonveg", note: "Tender boneless chicken tenders in seasoned crumb" },
      { id: "fc-4", name: "Chicken Wings", price: 119, diet: "nonveg", note: "Juicy crispy-glazed wings served piping hot" }
    ]
  },
  {
    id: "maggie",
    title: "Maggie",
    icon: "🍜",
    badge: "Café Comfort",
    items: [
      { id: "mg-1", name: "Veg Maggie", price: 69, diet: "veg", note: "Classic street-style masala noodles tossed with garden veggies" },
      { id: "mg-2", name: "Double Masala Maggie", price: 69, diet: "veg", note: "Extra aromatic roasted spice tadka for bold flavour" },
      { id: "mg-3", name: "Chicken Maggi", price: 79, diet: "nonveg", note: "Loaded with tender shredded chicken & café spices" }
    ]
  },
  {
    id: "coffee",
    title: "Cold Coffee",
    icon: "🧋",
    badge: "Chilled Brews",
    items: [
      { id: "cf-1", name: "Classic Cold Coffee", price: 69, diet: "veg", note: "Frothy blended espresso with chilled milk & cocoa dust" },
      { id: "cf-2", name: "Cold Coffee with Ice Cream", price: 89, diet: "veg", note: "Thick café frappe crowned with a scoop of vanilla ice cream" }
    ]
  },
  {
    id: "mojito",
    title: "Mojito",
    icon: "🍹",
    badge: "Fresh Mint & Lime",
    items: [
      { id: "mj-1", name: "Green Apple Mojito", price: 79, diet: "veg", note: "Crisp orchard green apple fizz with muddled mint leaves" },
      { id: "mj-2", name: "Blue Lagoon", price: 79, diet: "veg", note: "Vibrant citrus blue curaçao cooler with crushed ice" },
      { id: "mj-3", name: "Virgin Mojito", price: 79, diet: "veg", note: "Classic lime, garden mint & sparkling soda refresher" }
    ]
  },
  {
    id: "mocktail",
    title: "Mocktail",
    icon: "🥂",
    badge: "Fruity Coolers",
    items: [
      { id: "mk-1", name: "Strawberry Mocktail", price: 69, diet: "veg", note: "Sweet crushed strawberry cooler with a zesty citrus twist" },
      { id: "mk-2", name: "Blueberry Mocktail", price: 69, diet: "veg", note: "Rich forest blueberry sparkle served chilled" },
      { id: "mk-3", name: "Kaccha Aam", price: 69, diet: "veg", note: "Tangy raw green mango refresher with roasted cumin hint" },
      { id: "mk-4", name: "Blackcurrant Mocktail", price: 69, diet: "veg", note: "Bold dark berry cooler topped with crushed ice" },
      { id: "mk-5", name: "Mango Mocktail", price: 69, diet: "veg", note: "Tropical Alphonso mango fizz for sunny afternoons" },
      { id: "mk-6", name: "Kacha Aam Shikanji", price: 69, diet: "veg", note: "Traditional spiced raw mango & black salt nimbu shikanji" }
    ]
  },
  {
    id: "hot-beverages",
    title: "Hot Beverages",
    icon: "☕",
    badge: "Warm & Cozy",
    items: [
      { id: "hb-1", name: "Hot Chocolate", price: 49, diet: "veg", note: "Silky melted cocoa steamed with creamy milk" },
      { id: "hb-2", name: "Hot Coffee", price: 29, diet: "veg", note: "Aromatic frothy cappuccino-style café coffee" },
      { id: "hb-3", name: "Black Coffee", price: 29, diet: "veg", note: "Pure bold roasted brew served without milk" }
    ]
  },
  {
    id: "shake",
    title: "Thick Shakes",
    icon: "🥤",
    badge: "Creamy Indulgence",
    items: [
      { id: "sh-1", name: "Vanilla Shake", price: 69, diet: "veg", note: "Smooth Madagascar-style vanilla bean milkshake" },
      { id: "sh-2", name: "Strawberry Shake", price: 79, diet: "veg", note: "Creamy pink berry shake blended with ice cream" },
      { id: "sh-3", name: "Blueberry Shake", price: 79, diet: "veg", note: "Velvety blueberry compote swirled into thick cream" },
      { id: "sh-4", name: "Blackcurrant Shake", price: 79, diet: "veg", note: "Rich purple blackcurrant thick shake" },
      { id: "sh-5", name: "Mango Shake", price: 79, diet: "veg", note: "Luscious ripe mango thick shake" },
      { id: "sh-6", name: "Oreo Shake", price: 89, diet: "veg", note: "Crunchy chocolate sandwich cookies blended into cream" },
      { id: "sh-7", name: "KitKat Shake", price: 89, diet: "veg", note: "Crisp wafer chocolate bars blended & topped with crumb" },
      { id: "sh-8", name: "Chocolate Shake", price: 89, diet: "veg", note: "Decadent dark chocolate fudge thick shake" }
    ]
  }
];

const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    title: "Grilled Café Burgers & Masala Maggi",
    caption: "Our signature evening combo — grilled sesame burgers paired with hot masala noodles."
  },
  {
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    title: "Special Hand-Made Dough Pizza",
    caption: "Freshly stretched dough baked to a golden crisp with generous mozzarella."
  },
  {
    src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
    title: "Classic Cold Coffee with Ice Cream",
    caption: "Frothy blended cold brew topped with cocoa drizzle and vanilla scoop."
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
    title: "Virgin & Blue Lagoon Mojitos",
    caption: "Chilled citrus, garden mint, and fruity mocktails crafted for warm afternoons."
  },
  {
    src: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
    title: "Creamy White & Mix Sauce Pasta",
    caption: "Available in both Pure Veg and Non-Veg preparations."
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
    title: "Cozy Botanical Café Corner",
    caption: "Warm rattan textures, greenery, and relaxed seating — Eat Good, Feel Good."
  }
];
