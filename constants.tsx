
import { Product, Store } from './types';

export const PRODUCTS: Product[] = [
  // --- WEDDING ---
  {
    id: 'w-aishwarya-abhishek',
    name: 'Aishwarya & Abhishek Bachchan',
    category: 'WEDDING',
    image: 'https://www.edc.co.in/images/aishwarya-abhishek-pic1.jpg',
    hoverImage: 'https://www.edc.co.in/images/aishwarya-abhishek-pic2.jpg',
    gallery: [
      'https://www.edc.co.in/images/aishwarya-abhishek-pic1.jpg',
      'https://www.edc.co.in/images/aishwarya-abhishek-pic2.jpg'
    ],
    description: 'The union of two legendary families, celebrated with a suite featuring intricate laser-cut motifs and gold leaf accents on custom ivory stock.',
    materials: ['Gold Leaf', 'Ivory Art Card', 'Laser-cut Detailing']
  },
  {
    id: 'w-bhutan-royal',
    name: 'King of Bhutan : Jigme Khesar',
    category: 'WEDDING',
    image: 'https://www.edc.co.in/images/kings-of-bhutan-pic3.jpg',
    hoverImage: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://www.edc.co.in/images/kings-of-bhutan-pic3.jpg',
      'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200'
    ],
    description: 'A spiritual odyssey. Designed for His Majesty, using hand-carved textures and sacred Buddhist iconography.',
    materials: ['Handmade Paper', 'Silk Brocade', 'Hand-stamping']
  },
  {
    id: 'w-salman-khan',
    name: 'Salman Khan',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&q=80&w=1200',
    hoverImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200'
    ],
    description: 'A bold, contemporary aesthetic with deep black textures and silver holographic embossing.',
    materials: ['Black Suede', 'Holographic Foil', 'Acrylic Accents']
  },
  {
    id: 'w-arun-jaitley',
    name: 'Arun Jaitley',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Dignified and stately, utilizing classical typography and heavy-weight linen paper.',
    materials: ['Linen Paper', 'Letterpress', 'Wax Seal']
  },
  {
    id: 'w-sanjiv-goenka',
    name: 'Sanjiv Goenka',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Corporate precision meets family heritage. A multi-layered suite with metallic silver accents.',
    materials: ['Metallic Paper', 'Silver Foil']
  },
  {
    id: 'w-asin-rahul',
    name: 'Asin Thottumkal & Rahul Sharma',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A monolithic gold-finished invitation suite housed in a handcrafted black velvet box.',
    materials: ['24k Gold Plating', 'Black Velvet']
  },
  {
    id: 'w-lara-mahesh',
    name: 'Lara Dutta & Mahesh Bhupathi',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1532417344469-368f9aa6a7cc?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Chic and minimalist, using pearl-finish stock and subtle floral blind embossing.',
    materials: ['Pearl Stock', 'Blind Embossing']
  },
  {
    id: 'w-harbhajan-geeta',
    name: 'Harbhajan Singh & Geeta Basra',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'The "Lal Quila" inspired red box collection features intricate gold screen printing.',
    materials: ['Crimson Silk', 'Gold Screen Print']
  },
  {
    id: 'w-sunil-bharti-mittal',
    name: 'Sunil Bharti Mittal',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Technological precision meets traditional craft. A multi-layered suite with copper accents.',
    materials: ['Metallic Paper', 'Copper Foil']
  },
  {
    id: 'w-ramola-ajitabh',
    name: 'Ramola & Ajitabh Bachchan',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1549462980-6a620021f460?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Classic Victorian charm with delicate lace patterns embossed on heavy ivory stock.',
    materials: ['Lace Embossing', 'Ivory Stock']
  },
  {
    id: 'w-rana-kapoor',
    name: 'Rana Kapoor',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Architectural marvel with 3D pop-up elements of classical structures.',
    materials: ['3D Sculpture', 'Embossed Card']
  },
  {
    id: 'w-nayantara-bhartia',
    name: 'Nayantara Shamit Bhartia',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1519225495810-7517830680fa?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A modern garden theme, featuring laser-cut floral envelopes and botanical illustrations.',
    materials: ['Laser-cut Sleeve', 'Textured Paper']
  },
  {
    id: 'w-manju-lulla',
    name: 'Manju & Kishore Lulla',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1605656816944-971cd5c1407f?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Cinematic luxury housed in a leather-bound box with custom brass hardware.',
    materials: ['Leather Binding', 'Brass Hardware']
  },
  {
    id: 'w-pinky-reddy',
    name: 'Pinky & Sanjay Reddy',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Celebration of Deccan heritage with hand-painted motifs and Hyderabadi aesthetics.',
    materials: ['Hand-painted Motifs', 'Gold Gilded Edges']
  },
  {
    id: 'w-shatrughan-sinha',
    name: 'Shatrughan Sinha',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1520127875148-d3fd3a5f75a9?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Powerful and vibrant, featuring bold typography and heavy gold foil.',
    materials: ['Navy Card', 'Heavy gold foil']
  },
  {
    id: 'w-chiranjeevi',
    name: 'Chiranjeevi',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Grandeur in detail. Royal South Indian collection using temple-inspired architecture.',
    materials: ['Temple Gold Foil', 'Saffron Silk']
  },
  {
    id: 'w-chanda-kochhar',
    name: 'Chanda & Deepak Kochhar',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Structured elegance. Grid-based design using metallic silver and mahogany tones.',
    materials: ['Silver Foil', 'Mahogany Paper']
  },
  {
    id: 'w-hazoorilal',
    name: 'Hazoorilal Jewellers',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Inspired by fine jewelry, resonating royalty through gold and blue palettes.',
    materials: ['Velvet', '24k Gold Foil']
  },
  {
    id: 'w-priyanka-nagar',
    name: 'Priyanka Nagar',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Dreamy and ethereal, using translucent vellum overlays and rose-gold foiling.',
    materials: ['Vellum Overlay', 'Rose Gold Foil']
  },
  {
    id: 'w-tulsi-tanti',
    name: 'Tulsi Tanti',
    category: 'WEDDING',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Inspired by sustainability. This eco-luxe suite used seed paper and organic inks.',
    materials: ['Seed Paper', 'Organic Inks']
  },

  // --- DINNER ---
  {
    id: 'd-ambani',
    name: 'Nita & Mukesh Ambani',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A bespoke dinner suite featuring hand-painted floral borders.',
    materials: ['Fine Bone Paper', 'Silver Foil']
  },
  {
    id: 'd-ratan-tata',
    name: 'Ratan Tata',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Epitome of understated luxury. Minimalist charcoal grey card with debossed typography.',
    materials: ['Charcoal Felt', 'Letterpress']
  },
  {
    id: 'd-aamir-khan',
    name: 'Aamir Khan',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Contemporary art-deco inspired dinner invites with geometric gold patterns.',
    materials: ['Navy Stock', 'Geometric Gold Foil']
  },
  {
    id: 'd-sachin',
    name: 'Sachin Tendulkar',
    category: 'DINNER',
    image: 'https://www.edc.co.in/images/sachin-tendulkar-pic(1).jpg',
    gallery: [],
    description: 'Classic and timeless dinner stationery using heavy linen card.',
    materials: ['Linen Stock', 'Emerald Ink']
  },
  {
    id: 'd-sanjiv-goenka',
    name: 'Sanjiv Goenka',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Regal and sophisticated dinner suite for the industrialist.',
    materials: ['Grey Felt', 'Matte Silver Letterpress']
  },
  {
    id: 'd-nandita-jain',
    name: 'Nandita Jain',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Soft pastels and intricate lace motifs defining feminine grace.',
    materials: ['Ivory Stock', 'Laser-cut Detailing']
  },
  {
    id: 'd-jyotiraj-scindia',
    name: 'Jyotiraj Scindia',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Royal lineage reflected in deep reds and aged gold crests.',
    materials: ['Crimson Velvet', 'Gold Crest Foiling']
  },
  {
    id: 'd-rana-kapoor',
    name: 'Rana Kapoor',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Modern banker aesthetics with traditional Indian patterns.',
    materials: ['Heavy Navy Stock', 'Geometric Copper Foil']
  },
  {
    id: 'd-munjal',
    name: 'Mukta & Sunilkant Munjal',
    category: 'DINNER',
    image: 'https://images.unsplash.com/photo-1549462980-6a620021f460?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Warm, organic textures for an intimate high-profile dinner.',
    materials: ['Textured Kraft', 'Copper Foil']
  },

  // --- SPECIAL OCCASION ---
  {
    id: 'so-nita-ambani',
    name: 'Nita Ambani',
    category: 'SPECIAL OCCASION',
    image: 'https://www.edc.co.in/images/nita-ambani-pic-1.jpg',
    gallery: [],
    description: 'Grand celebratory suite with mechanical elements and silk-lined trays.',
    materials: ['Raw Silk', '24k Gold Plating']
  },
  {
    id: 'so-kokilaben-ambani',
    name: 'Kokilaben Ambani',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Graceful and traditional, featuring sacred motifs and gold-threaded embroidery.',
    materials: ['Silk Texture', 'Zari Work']
  },
  {
    id: 'so-karan-johar',
    name: 'Karan Johar',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'High-drama and glamour, utilizing mirror-finish acrylics.',
    materials: ['Mirror Acrylic', 'Black Suede']
  },
  {
    id: 'so-shyam-bhartia',
    name: 'Shyam Bhartia',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Understated and elite. A classic combination of deep blues and silvers.',
    materials: ['Midnight Stock', 'Silver Foil']
  },
  {
    id: 'so-sandy-khurana',
    name: 'Sandy Khurana',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Personalized couture piece from the EDC founder herself.',
    materials: ['Hand-dyed Paper', 'Calligraphy']
  },
  {
    id: 'so-chareka',
    name: 'Chareka',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Delicate floral overlays and hand-painted botanicals.',
    materials: ['Vellum', 'Watercolor Paper']
  },
  {
    id: 'so-suhel-seth',
    name: 'Suhel Seth',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Witty and sharp. A typographic-heavy suite with high-contrast finishes.',
    materials: ['Cotton Paper', 'Spot Varnish']
  },
  {
    id: 'so-sunil-vaswani',
    name: 'Sunil Vaswani',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'International luxury at its finest, with globe-trotting aesthetics.',
    materials: ['Gold Leaf', 'Art Card']
  },
  {
    id: 'so-kunal-dalmia',
    name: 'Kunal Dalmia',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1532417344469-368f9aa6a7cc?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Clean architectural lines and heavy-duty card stock.',
    materials: ['Grey Kraft', 'Blind Embossing']
  },
  {
    id: 'so-tapesh-anand',
    name: 'Tapesh Anand',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Modern interpretation of classic Indian celebratory stationery.',
    materials: ['Saffron Silk', 'Gold Foil']
  },
  {
    id: 'so-dilip-modi',
    name: 'Dilip Modi',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Corporate dignity and personal warmth combined in a refined suite.',
    materials: ['Linen Paper', 'Copper Stamping']
  },
  {
    id: 'so-nikhil-vaswani',
    name: 'Nikhil Vaswani',
    category: 'SPECIAL OCCASION',
    image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Sleek, minimalist design with metallic accents.',
    materials: ['Metallic Card', 'Laser Engraving']
  },

  // --- KIDS ---
  {
    id: 'k-laila-khan',
    name: 'Laila Khan Furniturewala',
    category: 'KIDS',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A whimsical and playful collection, featuring hand-illustrated carousels and soft pastel textures.',
    materials: ['Watercolor Paper', 'Silk Ribbon', 'Hand-drawn Art']
  },
  {
    id: 'k-shweta-amit',
    name: 'Shweta & Amit Bhosale',
    category: 'KIDS',
    image: 'https://images.unsplash.com/photo-1549462980-6a620021f460?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Dreamy nursery themes featuring laser-cut clouds and silver-star hot-stamping on premium card stock.',
    materials: ['Silver Stamping', 'Pastel Card', 'Laser-cut Overlays']
  },
  {
    id: 'k-himanshu',
    name: 'Himanshu Lalwani',
    category: 'KIDS',
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Fun and educational theme with interactive pull-out tabs and vibrant, eco-friendly organic inks.',
    materials: ['Die-cut Card', 'Organic Inks', 'Interactive Elements']
  },
  {
    id: 'k-alyza-rai',
    name: 'Alyza Rai',
    category: 'KIDS',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Soft pinks and pearlescent finishes for a little princess, featuring delicate rose gold foiling.',
    materials: ['Pearl Stock', 'Rose Gold Foil', 'Satin Finishing']
  },
  {
    id: 'k-neesa',
    name: 'Neesa Khurana',
    category: 'KIDS',
    image: 'https://www.edc.co.in/images/neesa-kids-pic(1).jpg',
    gallery: [],
    description: 'A delicate garden of paper flowers and soft textures, utilizing fine handmade paper with pressed flower accents.',
    materials: ['Handmade Paper', 'Pressed Flowers', 'Vellum Sleeves']
  },
  {
    id: 'k-ryan-sao',
    name: 'Ryan Sao',
    category: 'KIDS',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Adventurous themes with hand-sketched illustrations of nature on earth-toned matte card.',
    materials: ['Kraft Paper', 'Matte Ink', 'Hemp String']
  },
  {
    id: 'k-rania-jivraj',
    name: 'Rania & Jivraj Khurana',
    category: 'KIDS',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Classic childhood nostalgia meets modern luxury stationery with silver-lined envelopes.',
    materials: ['Fine Parchment', 'Silver Lining', 'Embossed Logos']
  },

  // --- PERSONALISED STATIONERY ---
  {
    id: 'ps-nita-mukesh',
    name: 'Nita & Mukesh Ambani',
    category: 'PERSONALISED STATIONERY',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Executive correspondence sets with custom family crests.',
    materials: ['Custom Watermarked Paper', 'Gold Engraving']
  },
  {
    id: 'ps-sanjay-dutt',
    name: 'Sanjay Dutt',
    category: 'PERSONALISED STATIONERY',
    image: 'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Bespoke letterheads with a bold, rugged aesthetic.',
    materials: ['Heavyweight Kraft', 'Wax Seal']
  },
  {
    id: 'ps-hema-malini',
    name: 'Hema Malini',
    category: 'PERSONALISED STATIONERY',
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Graceful note cards with delicate floral illustrations.',
    materials: ['Fine Parchment', 'Gold Foil']
  },
  {
    id: 'ps-priyanka-chopra',
    name: 'Priyanka Chopra',
    category: 'PERSONALISED STATIONERY',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Elegant personal correspondence sets with rose-gold monograms.',
    materials: ['Fine Parchment', 'Rose Gold Foil']
  },
  {
    id: 'ps-karan-johar',
    name: 'Karan Johar',
    category: 'PERSONALISED STATIONERY',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'High-contrast stationery for the cinematic visionary.',
    materials: ['Black Card', 'High-gloss Silver']
  },
  {
    id: 'ps-shilpa-shetty',
    name: 'Shilpa Shetty',
    category: 'PERSONALISED STATIONERY',
    image: 'https://images.unsplash.com/photo-1549462980-6a620021f460?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Wellness and grace inspired stationery using textured organic stock.',
    materials: ['Textured Kraft', 'Copper Foil']
  },

  // --- E-INVITE ---
  {
    id: 'ei-natasha-yash',
    name: 'Natasha Narang & Yash Goenka',
    category: 'E-INVITE',
    image: 'https://images.unsplash.com/photo-1605656816944-971cd5c1407f?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A cinematic motion-graphic invitation video with 4K resolution.',
    materials: ['Digital Motion Graphics', '4K Video']
  },
  {
    id: 'ei-allison-kabir',
    name: 'Allison & Kabir Chadha',
    category: 'E-INVITE',
    image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Interactive cinematic video and digital invitation suite featuring integrated RSVP tracking.',
    materials: ['HTML5 Interactive', '4K Video Content', 'Responsive Design']
  },

  // --- PACKAGING ---
  {
    id: 'pkg-cavalli',
    name: 'Cavalli Caffe',
    category: 'PACKAGING',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'High-fashion luxury coffee packaging with animal print textures.',
    materials: ['Embossed Tin', 'Animal Print Fabric']
  },
  {
    id: 'pkg-diageo',
    name: 'Diageo',
    category: 'PACKAGING',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Bespoke liquor boxes featuring mahogany wood finishes.',
    materials: ['Mahogany Wood', 'Laser-etched Glass']
  },
  {
    id: 'pkg-teachers',
    name: "Teacher's",
    category: 'PACKAGING',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Heritage scotch packaging with classic plaid linings.',
    materials: ['Textured Card', 'Gold Stamping']
  },
  {
    id: 'pkg-raghavendra',
    name: 'Raghavendra Rathore',
    category: 'PACKAGING',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Princely Jodhpur-inspired packaging with bandhgala button details.',
    materials: ['Deep Velvet', 'Custom Buttons']
  },
  {
    id: 'pkg-mirari',
    name: 'Mirari',
    category: 'PACKAGING',
    image: 'https://images.unsplash.com/photo-1532417344469-368f9aa6a7cc?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Jewelry boxes that are works of art, featuring silk cushions.',
    materials: ['Silk Interior', 'Magnetic Catch']
  },

  // --- OTHERS ---
  {
    id: 'o-nita-ambani',
    name: 'Nita Ambani',
    category: 'OTHERS',
    image: 'https://www.edc.co.in/images/nita-ambani-pic-big.jpg',
    hoverImage: 'https://www.edc.co.in/images/nita-ambani-pic-big1.jpg',
    gallery: [
      'https://www.edc.co.in/images/nita-ambani-pic-big.jpg',
      'https://www.edc.co.in/images/nita-ambani-pic-big1.jpg'
    ],
    description: 'Signature celebratory suites for the first lady of Indian industry.',
    materials: ['Raw Silk', '24k Gold']
  },
  {
    id: 'o-kokilaben',
    name: 'Kokilaben D. Ambani',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    hoverImage: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://www.edc.co.in/images/nita-ambani-pic-big.jpg',
      'https://www.edc.co.in/images/nita-ambani-pic-big1.jpg'
    ],
    description: 'Graceful and timeless event stationery with sacred motifs.',
    materials: ['Parchment', 'Gold Crest']
  },
  {
    id: 'o-manav',
    name: 'Manav Gangwani',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'High-couture event stationery for the fashion maestro.',
    materials: ['Metallic Paper', 'Embossing']
  },
  {
    id: 'o-asin-std',
    name: 'Asin Thottumkal and Rahul Sharma Save the Date',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A pre-wedding teaser suite with gold-etched details.',
    materials: ['Art Card', 'Gold Foil']
  },
  {
    id: 'o-filmfare',
    name: 'Filmfare',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Official award ceremony invitations featuring the Black Lady silhouette.',
    materials: ['Gold Leaf', 'High-gloss Black Card']
  },
  {
    id: 'o-roberto',
    name: 'Roberto Cavalli',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Luxury event suite for the iconic fashion house.',
    materials: ['Exotic Textures', 'Signature Branding']
  },
  {
    id: 'o-pucci',
    name: 'Emillio Pucci',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Vibrant and patterned stationery reflecting the brand\'s DNA.',
    materials: ['Bespoke Printed Paper', 'Vellum']
  },
  {
    id: 'o-india-tv',
    name: 'India TV',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Corporate event stationery for the news powerhouse.',
    materials: ['Linen Paper', 'Embossed Logo']
  },
  {
    id: 'o-agarwal',
    name: 'Bina & Pramod Agarwal',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Dignified and celebratory event invites for the industrialist family.',
    materials: ['Silk Stock', 'Gold Foil']
  },
  {
    id: 'o-rohit-bal',
    name: 'Rohit Bal',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Intricate lotus-themed designs inspired by the maestro of Indian fashion.',
    materials: ['Crimson Silk', 'Gold Screen Print']
  },
  {
    id: 'o-priyanka',
    name: 'Priyanka Chopra',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Special bespoke event stationery for global events.',
    materials: ['Fine Parchment', 'Rose Gold Foil']
  },
  {
    id: 'o-harbhajan-cocktail',
    name: 'Harbhajan Singh Cocktail Invite',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'A vibrant and energetic cocktail suite for the star cricketer.',
    materials: ['Navy Stock', 'Silver Stamping']
  },
  {
    id: 'o-shantanu-nikhil',
    name: 'Shantanu & Nikhil',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1549462980-6a620021f460?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Edgy, architectural stationery reflecting the designer duo\'s aesthetic.',
    materials: ['Leatherette', 'Gunmetal Foil']
  },
  {
    id: 'o-kasmia',
    name: 'Kasmia',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Soft, feminine event stationery for the luxury label.',
    materials: ['Pastel Card', 'Blind Embossing']
  },
  {
    id: 'o-gauri-nainika',
    name: 'Gauri Nainika',
    category: 'OTHERS',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    gallery: [],
    description: 'Romantic and floral event invitations for the fashion house.',
    materials: ['Textured Paper', 'Laser-cut Flowers']
  }
];

export const STORES: Store[] = [
  {
    id: 'delhi',
    city: 'New Delhi',
    address: 'D-19, Defence Colony, New Delhi - 110024',
    phone: '011 4155 3228 / +91 9999991222',
    email: 'delhi@edc.co.in',
    coordinates: [28.5823, 77.2344]
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    address: 'Dresswala House, 72 Shaheed Bhagat Singh, 2nd Floor, Mumbai - 400023',
    phone: '+91 9920065371',
    email: 'mumbai@edc.co.in',
    coordinates: [18.9272, 72.8335]
  },
  {
    id: 'kolkata',
    city: 'Kolkata',
    address: '8B, Alipore Park Tower, Alipore Road, Near Kothari Hospital, Kolkata - 700027',
    phone: '+91 9831070307',
    email: 'kolkata@edc.co.in',
    coordinates: [22.5290, 88.3639]
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    address: 'H.No:8-2-601/P/14/B, Road No. 10, Banjara Hills, Hyderabad - 500034',
    phone: '040 3153 8890 / +91 8885048484',
    email: 'hyderabad@edc.co.in',
    coordinates: [17.4123, 78.4324]
  },
  {
    id: 'dubai',
    city: 'Dubai',
    address: '16, Village Mall, Jumierah Beach Road, PO Box No. 214683, Dubai, UAE',
    phone: '+971 4385 5440 / +971 561151266',
    email: 'dubai@edc.co.in',
    coordinates: [25.2285, 55.2708]
  },
  {
    id: 'newyork',
    city: 'New York',
    address: '245 East, 63rd Street, Suite 325, New York 10065',
    phone: '+1 646 912 2805',
    email: 'nyc@edc.co.in',
    coordinates: [40.7648, -73.9631]
  }
];
