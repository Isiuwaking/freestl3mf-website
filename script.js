const cats=[["Lamps & Lighting","Moon, tree, vase and sculpture lamps. Size, colours, light type, STL/3MF and print settings."],
["Photo Lamps & Lithophanes","Your photos glowing in light. Photo count, size, shell thickness 0.8–2.8 mm, format and settings."],
["City Maps & Architecture","Streets, rivers and labels. City, size, colours, parts and print settings."],
["Home & Household","Useful things for the home. Size, fit, strength and format."],
["Kitchen","Kitchen helpers and holders. Size, food-safe note, format and settings."],
["Tools & Functional","Brackets, holders and fixes. Load/use, size, strength and format."],
["Toys & Games","Fun prints and moving toys. Age note, parts, size and format."],
["Art & Decor","Sculpture and wall decor. Size, colours and format."],
["Animals","Real-looking and cute animals. Size, pose, colours and format."],
["Human Figures","People, couples and gifts. Height, colours and format."],
["Buildings","Houses, castles and city pieces. Scale, parts and format."],
["Phone Cases & Accessories","Phone type/brand, phone model, product model, size/fit, buttons and camera holes, STL/3MF format."],
["Inventions & Gadgets","New ideas you will not find everywhere. Use, size, parts and format."],
["Education","Learning models for school and home. Subject, size and format."],
["Seasonal & Gifts","Holiday and gift prints. Occasion, size, colours and format."]];
document.getElementById('cats').innerHTML=cats.map(c=>`<div class="cat"><h3>${c[0]}</h3><p>${c[1]}</p><p><em>First free files coming</em></p></div>`).join('');
function price(){let s=+q1.value+ +q2.value;let idea=document.getElementById('idea').value.toLowerCase();
if(/photo|face|map|city|moving|motor|light|thread|exact|fit|detailed/.test(idea))s+=2;
let hard=s>=3;let t=hard?'Hard design · CA$5':'Easy design · CA$3';
priceBox.textContent=t+(hard?' — detailed work':' — simple work');priceField.value=t;}
['q1','q2','idea'].forEach(id=>document.getElementById(id).addEventListener('input',price));price();