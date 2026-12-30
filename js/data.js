/* Edit prices, names and photos here. img = file name in /img (no extension). sim = 1: photo shows a similar dish. */
const WHATSAPP = "254713060300";
const MENU = [
 ["paneer","Paneer Specials","Paneer Angara:700|Palak Paneer:700|Paneer Tikka Masala:750:matar-paneer*|Paneer Kaju Masala:750|Paneer Butter Masala:750:paneer-butter-masala|Cheese Butter Masala:750|Paneer Bhurji:800:paneer-bhurji*|Paneer Toofani:800|Paneer Makhani:800|Paneer Chatpata:800|Tadka Paneer:800|Achari Paneer:800|Methi Paneer:800|Shahi Paneer:800|Lemon Coriander Paneer:850|Fasting Special Paneer:850|Sizzling Hot Paneer:900|Matka Paneer:1000"],
 ["starters","Starters","Plain Papad (R/F):100|Masala Papad (R/F):150|Papad Roll:500|Crunchy Arabi:600|Dragon Potato:600|Dragon Paneer:700|Poussin Paneer:700|Fasting Paneer:700|Schezwan Paneer:700|Paneer Lollipop:750:veg-lollipop*|Paneer Tikka Dry:800:tikka-paneer"],
 ["chinese","Chinese Cuisine","Chinese Bhel:450|Chilly Paneer Gravy:650:chili-paneer-dry*|Chilly Paneer Dry:700|Lemon Chilly Paneer Dry:750|Mushroom Chilly Paneer Dry:700|Gobi Manchurian Dry:500:corn-mushroom-in-chilli-soya-sauce*|Manchurian Gravy:550|Manchurian Dry:550|Cheese Chilly Potato:600|Veg Bullet Fanta Sauce:650|Sp. Garlic Paneer Dry:650|Sp. Garlic Mushroom Dry:700:crispy-chilli-mushroom*|Veg Hakka Noodles:700|Schezwan Noodles:500|Veg Fried Rice:550:matar-pulao*|Schezwan Fried Rice:450|Tripple Schezwan Fried Rice:500"],
 ["sizzlers","Sizzlers","Vegetable:750:veg-sizzler*|Chinese:800|Paneer Stick:900:saffron-paneer-tikka*|Special:1000"],
 ["curries","Vegetarian Curries","Aloo Mattar:600|Chana Masala:600:chana-masala|Dum Aloo:600|Corn Masala:600|Mix-Veg:600:diwani-handi*|Veg Hariyali:650|Veg Jaipuri:650|Veg Angara:650|Veg Kolhapuri:650:vegetable-patiala*|Veg Tawa Masala:650|Malai Kofta (Sweet/Regular):850:kofta*|Kadhai Kofta:700|Kaju Curry:750|Mushroom Masala:750|Mushroom Paneer Masala:800|Mushroom Paneer Kaju Masala:800|Lalu's Special Veg:850"],
 ["fries","Fries","Plain Chips:250:chips|Poussin Chips:400|Masala Chips:400|Oriental Chips:400|Chatpata Chips:450|Sp. Garlic Chips:450:chips-sichuan*|Fasting Chips:450"],
 ["pizza","Pizza","American:600|Margaretta:600|Hot Indian:600|Italian:600:mushroom-pizza*|Special Pizza:700:vegetable-pizza*"],
 ["soups","Soups","Cream of Tomato Soup:100:cream-of-tomato-soup|Sweet Corn Soup:100:sweet-corn-thick-soup-veg|Veg Manchow Soup:150:hot-and-sour-thick-soup-veg*|Mix Soup:150:burnt-garlic-noodle-clear-soup-veg*|Manchurian Soup:150"],
 ["chapatis","Chapatis","Plain Veg Chapati:350:fulka-roti*|Sp. Chinese Chapati:400|Plain Cheese Chapati:400|Cheese Corn Chapati:450|Cheese Onion Chapati:450|Cheese Paneer Chapati:500|All in One Chapati:550"],
 ["sandwiches","Sandwiches","Bombay Toasted (T/P):300|Vegetable (Non-Grilled):300:veg-sandwich*|Potato Grilled:300|Plain Cheese:300|Toasted Cheese:400"],
 ["south-indian","South Indian Cuisine","Idly Sambhar:350|Plain Dosa:400|Plain Garlic Dosa:450|Plain Cheese Dosa:500|Masala Dosa:450|Masala Garlic Dosa:500|Mysore Masala Dosa:550|Cheese Masala Dosa:550|Palak Paneer Dosa:600"],
 ["weekend","Weekend Specials","Dabeli:150|Vada Pav:150|Pani Puri:300|Sev Puri:400|Dahi Puri:400|Bhel Puri:400|Veg Samosa:250|Paneer Samosa:300|Punjabi Samosa:300","Weekends only: Saturday and Sunday."],
 ["preorder","Pre-Order Food","Paneer Lapata:750|Topping Paneer:750|Paneer Malai Tikka:750:paneer-peshawari-tikka*|Paneer Kasturi Tikka Masala:800","Please order at least 2–3 hours in advance."],
 ["drinks","Refreshing Drinks","Passion Juice:300|Pineapple Juice:300|Watermelon Juice:300|Rose Falooda:700|Lime & Ginger Smoothie:300|Mango Smoothie:300"],
 ["milkshakes","Milkshakes","Vanilla:500|Mango:500|Oreo:600|Twix:600"]
].map(([id,name,list,note])=>({id,name,note,items:list.split("|").map((s,i)=>{
  const [n,p,img=""]=s.split(":");
  return {id:id+"-"+i,cat:id,name:n,price:+p,img:img.replace("*",""),sim:img.endsWith("*")};
})}));

/* Stand-in photos, given in order to dishes without their own. Swap for real photos above (name:price:photo). */
const FILL={
 paneer:"paneer-butter-masala jalfrezi-paneer vegetable-patiala paneer-butter-masala matar-paneer paneer-butter-masala paneer-bhurji vegetable-patiala paneer-bhurji jalfrezi-paneer kofta matar-paneer paneer-peshawari-tikka saffron-paneer-tikka kofta",
 starters:"plain-naan fulka-roti veg-spring-roll harabhara-kebab chips-sichuan paneer-peshawari-tikka saffron-paneer-tikka tikka-paneer chili-paneer-dry",
 chinese:"american-corn chili-paneer-dry chili-paneer-dry crispy-chilli-mushroom corn-mushroom-in-chilli-soya-sauce corn-mushroom-in-chilli-soya-sauce chips-sichuan crispy-chilli-mushroom chili-paneer-dry burnt-garlic-noodle-clear-soup-veg burnt-garlic-noodle-clear-soup-veg matar-pulao matar-pulao",
 sizzlers:"veg-sizzler veg-sizzler",
 curries:"matar-paneer vegetable-patiala american-corn vegetable-patiala diwani-handi vegetable-patiala diwani-handi kofta vegetable-patiala jalfrezi-paneer matar-paneer jalfrezi-paneer vegetable-patiala",
 fries:"chips chips-sichuan chips chips-sichuan chips",
 pizza:"vegetable-pizza mushroom-pizza vegetable-pizza",
 soups:"hot-and-sour-thick-soup-veg",
 chapatis:"garlic-naan-turbo-naan butter-naan butter-naan plain-naan butter-naan lachha-paratha",
 sandwiches:"veg-sandwich veg-sandwich cheese-finger veg-sandwich",
 "south-indian":"diwani-handi fulka-roti lachha-paratha plain-naan fulka-roti lachha-paratha plain-naan fulka-roti lachha-paratha",
 weekend:"veg-burger veg-burger tikki tikki tikki corn-mushroom-in-chilli-soya-sauce vegetable-cutlet veg-spring-roll vegetable-cutlet",
 preorder:"paneer-butter-masala paneer-peshawari-tikka saffron-paneer-tikka"
};
MENU.forEach(c=>{
  if(c.id==="drinks"||c.id==="milkshakes")return c.items.forEach(i=>i.img="");
  const f=(FILL[c.id]||"").split(" ");let n=0;
  c.items.forEach(i=>{if(!i.img){i.img=f[n++%f.length];i.sim=true}});
});
