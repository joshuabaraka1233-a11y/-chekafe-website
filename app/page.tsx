
'use client';

import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Phone,
  Search,
  ChevronDown,
  X
} from 'lucide-react';

const menu = [
  { name: 'Cheka Pork Ramen', category: 'Ramen', price: 1550, description: 'Pork vegetable soup, homemade egg noodles, braised pork, spinach, bamboo shoots and green leek.' },
  { name: 'Cheka Chicken Ramen', category: 'Ramen', price: 1550, description: 'Chicken vegetable soup, homemade egg noodles, braised chicken, chilli oil and spinach.' },
  { name: 'Spicy Mabo Tofu Ramen', category: 'Ramen', price: 1500, description: 'Minced pork, tofu, spinach, spicy onion and homemade chilli.' },
  { name: 'Spicy Chicken Ramen', category: 'Ramen', price: 1500, description: 'Chicken soup, spicy chicken, homemade noodles, spinach and chilli oil.' },
  { name: 'Pork or Chicken Ginger Soba Noodle', category: 'Ramen', price: 1450, description: 'Homemade noodles, ginger pork or chicken, dashi soup and green leek.' },
  { name: 'Pork or Chicken Ginger Udon Noodle', category: 'Ramen', price: 1450, description: 'Rice udon noodles, ginger pork or chicken and dashi soup.' },
  { name: 'Cold Noodle Salad', category: 'Ramen', price: 1450, description: 'Homemade noodles, chicken, tomato, leek, cucumber and seaweed.' },
  { name: 'Pan Fried Noodle', category: 'Ramen', price: 1450, description: 'Homemade egg noodles, pork, vegetables and tofu.' },
  { name: 'Cheka Dumplings', category: 'Ramen', price: 850, description: 'Fish, pork, chicken or vegetable.' },

  { name: 'Prawn Tempura Sushi Roll', category: 'Sushi', price: 1850, description: 'Sushi rice and prawn tempura.' },
  { name: 'Salmon Roll', category: 'Sushi', price: 1650, description: 'Salmon.' },
  { name: 'Malindi Roll', category: 'Sushi', price: 1850, description: 'Soft shell crab, tempura and avocado.' },
  { name: 'Cheka Roll', category: 'Sushi', price: 1950, description: 'Salmon.' },
  { name: 'Dragon Roll', category: 'Sushi', price: 1550, description: 'Eel, prawn tempura, avocado, cucumber and mayo.' },
  { name: 'Tuna Roll', category: 'Sushi', price: 1450, description: 'Tuna.' },
  { name: 'Eel Fish Roll', category: 'Sushi', price: 2550, description: 'Grilled eel, sugar snap and cucumber.' },
  { name: 'Natto Roll', category: 'Sushi', price: 1150, description: 'Egg soaked in soy sauce and fermented soy.' },
  { name: 'Vege Roll', category: 'Sushi', price: 1050, description: 'Avocado.' },
  { name: 'Salmon Chirashi Sushi Bowl', category: 'Sushi', price: 1350, description: 'Salmon.' },

  { name: 'Teriyaki Chicken Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'White Fish Cutlet Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'Fried Chicken Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'Pork Ginger Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'Beef BBQ Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'Grilled Salmon Belly and Collar Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'Pork Kimuchi Bento', category: 'Cheka Bento', price: 1400 },
  { name: 'Pork Cutlet Bento', category: 'Cheka Bento', price: 1400 },

  { name: 'Prawn Tempura', category: 'A La Carte', price: 2350, description: '30 minutes to cook. 5 prawns, 3 vegetables and 3 sugar snaps.' },
  { name: 'Tempura Platter', category: 'A La Carte', price: 2550, description: '30 minutes to cook. Prawns, fish, chicken and vegetables.' },
  { name: 'Sashimi Platter', category: 'A La Carte', price: 1350, description: 'One person: KSh 1,350. Two people: KSh 2,550.' },
  { name: 'Japanese Pancake', category: 'A La Carte', price: 1550, description: 'Pork, squid or vegetable.' },
  { name: 'Deep Fried Soft Shell Crab', category: 'A La Carte', price: 2650 },
  { name: 'Pan-fried Beef Tongue', category: 'A La Carte', price: 1100 },
  { name: 'Cheka Curry', category: 'A La Carte', price: 1450, description: 'Chicken or fish.' },
  { name: 'Seared Beef', category: 'A La Carte', price: 1400 },
  { name: 'Roasted Pork', category: 'A La Carte', price: 1350 },

  { name: 'Cheka Sweet Chilli Wings', category: 'Small Plates', price: 900 },
  { name: 'Squid Teriyaki', category: 'Small Plates', price: 950 },
  { name: 'Fried Octopus', category: 'Small Plates', price: 1050 },
  { name: 'Chicken Teriyaki', category: 'Small Plates', price: 1200 },
  { name: 'Tuna Sashimi', category: 'Small Plates', price: 1150 },
  { name: 'Salmon Sashimi', category: 'Small Plates', price: 1150 },
  { name: 'Salmon Teriyaki', category: 'Small Plates', price: 2350 },
  { name: 'Fresh Kimuchi', category: 'Small Plates', price: 550 },
  { name: 'Grilled Salmon Belly and Collar', category: 'Small Plates', price: 850 },
  { name: 'Salmon Salad', category: 'Small Plates', price: 1350 },
  { name: 'Tuna Salad', category: 'Small Plates', price: 1100 },
  { name: 'Natto', category: 'Small Plates', price: 750, description: 'Fermented soybeans with dashi soy sauce.' },
  { name: 'Sweet Miso Octopus', category: 'Small Plates', price: 450, description: 'New menu.' },

  { name: 'Braised Pork Bowl', category: 'Rice', price: 1050 },
  { name: 'Miso Soup', category: 'Rice', price: 350 },
  { name: 'Rice', category: 'Rice', price: 250 },

  { name: 'Vege Roll', category: 'Vegetarian', price: 1050, description: 'Avocado.' },
  { name: 'Cheka Salad', category: 'Vegetarian', price: 1000, description: 'Soy and sesame dressing.' },
  { name: 'Vege Curry', category: 'Vegetarian', price: 1200, description: 'Tofu.' },
  { name: 'Vege Dumplings', category: 'Vegetarian', price: 850, description: 'Tofu.' },
  { name: 'Vege Noodles', category: 'Vegetarian', price: 1400, description: 'Thick or light. Chicken vegetable soup.' },
  { name: 'Vege Udon/Soba Sushi Bowl', category: 'Vegetarian', price: 1000, description: 'Udon or soba with soy and fish dashi soup.' },
  { name: 'Salad', category: 'Vegetarian', price: 650, description: 'Soy and sesame dressing.' },

  { name: 'Fried Chicken', category: 'Kids', price: 1050 },
  { name: 'Chips', category: 'Kids', price: 450 },

  { name: 'Cheese Cake', category: 'Dessert', price: 650, description: 'Japanese warm cheesecake.' },
  { name: 'Chocolate Cake', category: 'Dessert', price: 650 },
  { name: 'Croissants', category: 'Dessert', price: 450, description: 'Waiting time: 25 minutes.' },
  { name: 'Sweet Bean Ice Cream', category: 'Dessert', price: 550, description: 'Sweet beans in vanilla ice cream.' },

  { name: 'Chekafe Homemade Ginger Ale', category: 'Soft Drinks', price: 600 },
  { name: 'Chekafe Homemade Lemonade', category: 'Soft Drinks', price: 500 },
  { name: 'Virgin Mojito', category: 'Soft Drinks', price: 600 },
  { name: 'Red Bull', category: 'Soft Drinks', price: 450, description: 'Energy drink / sugar free.' },
  { name: 'Watermelon Juice', category: 'Soft Drinks', price: 400 },
  { name: 'Mango / Pineapple / Orange Juice', category: 'Soft Drinks', price: 400 },
  { name: 'Sparkling Water 500ml', category: 'Soft Drinks', price: 300 },
  { name: 'Still Water 500ml', category: 'Soft Drinks', price: 250 },
  { name: 'Soda', category: 'Soft Drinks', price: 300, description: 'Coke, Fanta, Coke Zero, Sprite, tonic or soda water.' },
  { name: 'Red Bull Energy Drink', category: 'Soft Drinks', price: 500 },

  { name: 'Matcha Japanese Hot Latte', category: 'Tea', price: 500 },
  { name: 'Matcha Japanese Iced Latte', category: 'Tea', price: 550 },
  { name: 'Japanese Oolong Tea', category: 'Tea', price: 450 },
  { name: 'Japanese Brown Tea', category: 'Tea', price: 350 },
  { name: 'Chekafe Homemade Dawa', category: 'Tea', price: 550 },

  { name: 'Chekafe Original Sangria Glass', category: 'Beer & Alcohol', price: 900, description: 'Red or white.' },
  { name: 'House Wine Glass (Dry)', category: 'Beer & Alcohol', price: 750, description: 'Red or white.' },
  { name: 'House Wine Bottle (Dry)', category: 'Beer & Alcohol', price: 3350, description: 'Red or white.' },
  { name: "Dragon's Back Bottle", category: 'Beer & Alcohol', price: 4300, description: 'Red or white.' },
  { name: 'Flagstone Wine Bottle (Rosé)', category: 'Beer & Alcohol', price: 3850 },
  { name: 'Ginger Ale Cocktail', category: 'Beer & Alcohol', price: 750, description: 'Dry gin.' },
  { name: 'Mojito Cocktail', category: 'Beer & Alcohol', price: 800, description: 'Rum.' },
  { name: 'Gin & Tonic', category: 'Beer & Alcohol', price: 750 },
  { name: 'Sake 180ml', category: 'Beer & Alcohol', price: 850, description: 'Hot or cold.' },
  { name: 'Sake 360ml', category: 'Beer & Alcohol', price: 1550, description: 'Hot or cold.' },
  { name: '254 x Chekafe Craft Beer', category: 'Beer & Alcohol', price: 600, description: 'Sorghum citrus, mandarin and African twist.' },
  { name: '254 Niaje', category: 'Beer & Alcohol', price: 650, description: 'Lager, light, crispy and fresh.' },
  { name: '254 Sand Trap', category: 'Beer & Alcohol', price: 800, description: 'IPA, hoppy, juicy and luscious.' },
  { name: '254 Golden Rump', category: 'Beer & Alcohol', price: 650, description: 'Session IPA, light, hoppy and tropical.' },
  { name: '254 Niaje Berry Shandy', category: 'Beer & Alcohol', price: 500, description: 'Niaje beer, cranberry juice and soda water.' },
  { name: '254 Citrus Shandy', category: 'Beer & Alcohol', price: 500, description: 'Sand Trap, ginger ale and pineapple juice.' },
  { name: 'Heineken Can 500ml', category: 'Beer & Alcohol', price: 600 },
  { name: 'Beer', category: 'Beer & Alcohol', price: 450, description: 'Tusker Lager, Tusker Cider or Whitecap.' },
  { name: 'Japanese Whisky Highball', category: 'Beer & Alcohol', price: 750, description: 'Jameson 45ml and soda water.' },
  { name: 'Double Shot', category: 'Beer & Alcohol', price: 550, description: 'Rum, whisky, gin or Jameson.' },
];

const categoryOrder = [
  'Ramen', 'Sushi', 'Cheka Bento', 'A La Carte', 'Small Plates',
  'Rice', 'Vegetarian', 'Kids', 'Dessert', 'Soft Drinks', 'Tea', 'Beer & Alcohol'
];

const formatPrice = (price: number) => `KSh ${price.toLocaleString('en-KE')}`;

export default function Home() {
  const [search, setSearch] = useState('');
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedAll, setExpandedAll] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const filteredMenu = menu.filter((item) =>
    `${item.name} ${item.description || ''} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const groupedMenu = categoryOrder.map((category) => ({
    category,
    items: filteredMenu.filter((item) => item.category === category)
  })).filter((group) => group.items.length > 0);

  const phone = '0717700666';
  const whatsapp = `https://wa.me/254717700666?text=${encodeURIComponent('Hello CHEKAFE, I would like to make an enquiry.')}`;

  const toggleCategory = (category: string) => {
    setOpenCategory((current) => current === category ? null : category);
    setExpandedAll(false);
  };

  const closeNavigation = () => setMobileOpen(false);

  return (
    <main>
      <div className="announcement">
        <span>JAPANESE DINING IN NAIROBI</span>
        <span className="announcement-right">RIARA ROAD · VICTORIA SQUARE</span>
      </div>

      <header className="header" style={{ position: 'relative' }}>
        <a href="#home" className="brand" onClick={closeNavigation}>
          <span className="brand-mark">茶</span>
          <span>CHEKAFE<small>JAPANESE RESTAURANT</small></span>
        </a>

        <nav
          id="main-navigation"
          className="nav"
          aria-label="Main navigation"
          style={{
            display: mobileOpen ? 'flex' : 'none',
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: '5.5%',
            left: 'auto',
            width: 'min(340px, 89vw)',
            flexDirection: 'column',
            gap: 0,
            padding: '12px',
            background: '#fff5ed',
            border: '1px solid #e8c5b2',
            borderRadius: '18px',
            boxShadow: '0 20px 55px rgba(50,17,20,.22)',
            zIndex: 100,
          }}
        >
          {[
            ['Our story', '#story'],
            ['Menu', '#menu'],
            ['The space', '#gallery'],
            ['Find us', '#visit'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={closeNavigation}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '17px 16px',
                borderBottom: '1px solid #e8c5b2',
                color: '#59171b',
                fontSize: '11px',
                letterSpacing: '1.2px',
              }}
            >
              {label}
              <ArrowUpRight size={14} />
            </a>
          ))}

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={closeNavigation}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '12px',
              padding: '16px',
              borderRadius: '999px',
              background: 'linear-gradient(145deg,#76262b,#59171b)',
              color: '#fff5ed',
              fontSize: '9px',
              fontWeight: 700,
              letterSpacing: '1.4px',
            }}
          >
            MAKE AN ENQUIRY
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            className="mobile-toggle"
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="main-navigation"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: '1px solid #e8c5b2',
              background: mobileOpen ? '#59171b' : 'rgba(254,215,184,.3)',
              color: mobileOpen ? '#fff5ed' : '#59171b',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={21} /> : <MenuIcon size={21} />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image"/>
        <div className="hero-shade"/>
        <div className="hero-content">
          <p className="eyebrow light">A TASTE OF JAPAN IN NAIROBI</p>
          <h1>Find your<br/><em>happy place.</em></h1>
          <p className="hero-copy">Thoughtful flavours. Beautiful moments.<br/>A table waiting just for you.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#menu">EXPLORE THE MENU <ArrowRight size={16}/></a>
            <a className="text-link light-link" href="#story">DISCOVER CHEKAFE <ArrowDown size={14}/></a>
          </div>
        </div>
        <div className="hero-note"><span>01 / 04</span><span>GOOD FOOD, GOOD COMPANY</span></div>
        <div className="vertical-note">CHEKAFE · NAIROBI · KENYA</div>
      </section>

      <section className="intro section-pad reveal" id="story">
        <div className="intro-label"><span className="red-dot"/> A PLACE TO PAUSE</div>
        <div className="intro-main">
          <p className="eyebrow">WELCOME TO CHEKAFE</p>
          <h2>More than a meal.<br/><em>A moment to savour.</em></h2>
          <p className="intro-copy">Step into a welcoming space where Japanese-inspired food meets warm hospitality. Whether it’s a quick catch-up, a relaxed lunch or an evening out, make room for something memorable.</p>
          <a className="text-link dark-link" href="#visit">COME FIND US <ArrowUpRight size={15}/></a>
        </div>
        <div className="intro-image-wrap">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=85" alt="Warm contemporary restaurant interior"/>
          <span className="image-caption">A LITTLE SPACE TO UNWIND</span>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">MADE TO BE ENJOYED</p>
            <h2>A little taste<br/><em>of something special.</em></h2>
          </div>
          <p className="section-aside">Explore the CHEKAFE menu. Open a category to discover Japanese favourites, delicious drinks and something for every appetite.</p>
        </div>

        <div className="menu-controls reveal">
          <label className="menu-search">
            <Search size={17}/>
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenCategory(null);
                setExpandedAll(false);
              }}
              placeholder="Search dishes or categories..."
            />
          </label>
          <button
            className="expand-all-button"
            onClick={() => {
              setExpandedAll(!expandedAll);
              setOpenCategory(null);
            }}
          >
            {expandedAll ? 'COLLAPSE ALL' : 'EXPAND ALL'}
            <ChevronDown className={expandedAll ? 'chevron rotated' : 'chevron'} size={16}/>
          </button>
        </div>

        <div className="menu-result-heading">
          <span>EXPLORE THE MENU</span>
          <span>{filteredMenu.length} ITEMS</span>
        </div>

        <div className="accordion-menu">
          {groupedMenu.map((group, index) => {
            const isOpen = expandedAll || openCategory === group.category;

            return (
              <section className={`menu-category ${isOpen ? 'category-open' : ''}`} key={group.category}>
                <button
                  className="category-trigger"
                  onClick={() => toggleCategory(group.category)}
                  aria-expanded={isOpen}
                >
                  <span className="category-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="category-title-wrap">
                    <strong>{group.category}</strong>
                    <small>{group.items.length} {group.items.length === 1 ? 'ITEM' : 'ITEMS'}</small>
                  </span>
                  <span className="category-line"/>
                  <span className="category-icon">
                    <ChevronDown className={isOpen ? 'chevron rotated' : 'chevron'} size={20}/>
                  </span>
                </button>

                {isOpen && (
                  <div className="category-content">
                    {group.items.map((item, itemIndex) => (
                      <article className="menu-item" key={`${item.category}-${item.name}-${itemIndex}`}>
                        <div className="menu-item-number">{String(itemIndex + 1).padStart(2, '0')}</div>
                        <div className="menu-item-info">
                          <h3>{item.name}</h3>
                          {item.description && <p>{item.description}</p>}
                        </div>
                        <div className="menu-item-price">{formatPrice(item.price)}</div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {groupedMenu.length === 0 && (
            <p className="empty-menu">No dishes found. Try another search.</p>
          )}
        </div>

        <div className="coming-soon reveal">
          <div><span>COMING SOON</span><h3>Pizza</h3></div>
          <div><span>COMING SOON</span><h3>Burger</h3></div>
        </div>
        <p className="menu-disclaimer">Menu and prices are based on the supplied CHEKAFE menu. Please confirm current availability, ingredients and prices with the restaurant.</p>
      </section>

      <section className="quote-band reveal">
        <div className="quote-image"/>
        <div className="quote-content">
          <p className="eyebrow light">THE CHEKAFE EXPERIENCE</p>
          <h2>Good things happen<br/>around <em>the table.</em></h2>
          <p>Bring your people. Try something new. Stay for one more conversation.</p>
          <a className="text-link light-link" href={whatsapp} target="_blank" rel="noreferrer">PLAN YOUR VISIT <ArrowUpRight size={15}/></a>
        </div>
      </section>

      <section className="gallery section-pad reveal" id="gallery">
        <div className="section-heading">
          <div><p className="eyebrow">STEP INSIDE</p><h2>Come for the food.<br/><em>Stay for the feeling.</em></h2></div>
          <p className="section-aside">A welcoming setting for everyday catch-ups and special occasions.</p>
        </div>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85" alt="Restaurant dining room"/>
          <img src="https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=900&q=85" alt="Japanese dining table"/>
          <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=85" alt="Restaurant atmosphere"/>
        </div>
      </section>

      <section className="visit section-pad reveal" id="visit">
        <div className="visit-copy">
          <p className="eyebrow">YOUR TABLE AWAITS</p>
          <h2>See you<br/><em>at CHEKAFE.</em></h2>
          <p>Find us at Victoria Square on Riara Road. We’d love to welcome you.</p>
          <div className="visit-details">
            <div><MapPin size={18}/><span><b>FIND US</b>Riara Road, Victoria Square<br/>Nairobi, Kenya</span></div>
            <div><Clock3 size={18}/><span><b>OPENING HOURS</b>Open daily · Closes 10:30 PM<br/><small>Please confirm today's hours before visiting.</small></span></div>
            <div><Phone size={18}/><span><b>CALL THE RESTAURANT</b><a href={`tel:${phone}`}>0717 700666</a></span></div>
          </div>
          <div className="visit-actions">
            <a className="button button-dark" href="https://www.google.com/maps/search/?api=1&query=CHEKAFE+Japanese+Restaurant+Riara+Road+Nairobi" target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowUpRight size={16}/></a>
            <a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">WHATSAPP US</a>
          </div>
        </div>
        <div className="visit-photo">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85" alt="Restaurant dining setting"/>
          <span>RIARA ROAD · NAIROBI</span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a href="#home" className="brand brand-footer"><span className="brand-mark">茶</span><span>CHEKAFE<small>JAPANESE RESTAURANT</small></span></a>
          <p>Good food. Good company.<br/>A little moment just for you.</p>
          <a className="social-link" href="https://www.instagram.com/chekafe/" target="_blank" rel="noopener noreferrer"><Instagram size={17}/> FOLLOW ALONG <ArrowUpRight size={14}/></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CHEKAFE JAPANESE RESTAURANT</span>
          <span>RIARA ROAD, NAIROBI, KENYA</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
        <p className="demo-note">Independent website concept prepared for presentation. Not an official CHEKAFE website.</p>
      </footer>
    </main>
  );
}
