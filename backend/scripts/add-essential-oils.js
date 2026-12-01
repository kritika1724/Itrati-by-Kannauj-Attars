/* eslint-disable no-console */
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config()
dotenv.config({ path: path.join(__dirname, '..', '.env') })

const Product = require('../models/Product')
const { clearCacheByPrefix } = require('../utils/appCache')
const { PRODUCTS_CACHE_KEY_PREFIX } = require('../utils/cacheKeys')
const { getRedisClient } = require('../config/redis')

const productDetails = [
  {
    name: 'Rooh Gulab (Rose)',
    shortDescription: 'A deep, luxurious rose concentrate with an elegant floral character.',
    description:
      'Rooh Gulab is a rich rose concentrate prized for its soft, dewy floral profile and lasting elegance. It is a beautiful choice for fine fragrance compositions, traditional attar accords, and luxurious rose-led blends.',
  },
  {
    name: 'Rooh Keora',
    shortDescription: 'An intensely floral keora concentrate with a fresh green lift.',
    description:
      'Rooh Keora carries the distinctive floral, green, and lightly aquatic character of the keora flower. Its expressive profile brings a traditional Kannauj-inspired touch to floral accords, perfume oils, and aromatic blends.',
  },
  {
    name: 'Jasmine Sambac',
    shortDescription: 'A sweet, heady white-floral oil with a lush jasmine bloom.',
    description:
      'Jasmine Sambac offers a full-bodied white-floral aroma with sweet petals, soft indolic depth, and a naturally opulent finish. It works beautifully in floral perfumes, bridal blends, and traditional attar compositions.',
  },
  {
    name: 'Jasmine Grandi',
    shortDescription: 'A radiant jasmine oil with a smooth, elegant floral sweetness.',
    description:
      'Jasmine Grandi has a graceful floral profile with creamy petals, gentle sweetness, and a refined green undertone. It adds a classic jasmine heart to fine fragrances, floral blends, and artisan perfume oils.',
  },
  {
    name: 'Tuberose Absolute',
    shortDescription: 'A bold white-floral absolute with creamy, narcotic depth.',
    description:
      'Tuberose Absolute is a powerful floral material with creamy petals, green nuances, and an intensely rich white-flower trail. A small amount adds drama and lasting floral depth to premium perfumes and attar blends.',
  },
  {
    name: 'Keora Water',
    shortDescription: 'A fresh floral water with the distinctive aroma of keora blossoms.',
    description:
      'Keora Water has a bright floral-green aroma inspired by the keora flower. Its refreshing character makes it well suited to fragrance rituals, aromatic waters, traditional preparations, and floral ambient blends.',
  },
  {
    name: 'Rose Water',
    shortDescription: 'A delicately floral aromatic water with a classic rose aroma.',
    description:
      'Rose Water offers a clean, gentle rose fragrance that feels fresh, soft, and timeless. It is ideal for scenting traditional preparations, floral mists, ambient rituals, and rose-forward aromatic blends.',
  },
  {
    name: 'Khus Water',
    shortDescription: 'A cool, earthy aromatic water with the refreshing character of khus.',
    description:
      'Khus Water carries the dry, rooty, and naturally cooling scent profile associated with vetiver. Its grounding aroma is a refreshing addition to aromatic waters, summer blends, and traditional fragrance rituals.',
  },
  {
    name: 'Mogra Water',
    shortDescription: 'A soft white-floral aromatic water with a sweet mogra aroma.',
    description:
      'Mogra Water captures the sweet, creamy, and comforting scent of mogra blossoms. It lends a gentle floral touch to personal fragrance rituals, ambient waters, and traditional floral preparations.',
  },
  {
    name: 'Herbal Water',
    shortDescription: 'A clean, green aromatic water with a naturally herbal character.',
    description:
      'Herbal Water has a fresh green aroma with a light botanical character. It is a versatile option for aromatic waters, traditional preparations, and blends that call for a crisp, herbaceous impression.',
  },
  {
    name: 'Sandal Water',
    shortDescription: 'A soft woody aromatic water with a calm sandalwood character.',
    description:
      'Sandal Water brings a smooth, gentle woody scent with the warm and meditative character associated with sandalwood. It is suited to aromatic waters, traditional rituals, and subtle woody-floral blends.',
  },
  {
    name: 'Sandalwood Oil',
    shortDescription: 'A smooth, creamy wood oil with a warm, lasting sandalwood aroma.',
    description:
      'Sandalwood Oil has a soft, creamy, and quietly luxurious woody profile. Its rounded character brings depth, warmth, and excellent harmony to attars, perfume oils, incense-inspired blends, and fine fragrances.',
  },
  {
    name: 'Kapoor Kachri Oil',
    shortDescription: 'A warm, earthy-spicy oil with a dry herbal undertone.',
    description:
      'Kapoor Kachri Oil offers an earthy, woody-spicy aroma with a dry herbal lift. Its distinctive profile is valued in traditional fragrance compositions, grounding accords, and blends that need an aromatic root-like character.',
  },
  {
    name: 'Agarwood Oil',
    shortDescription: 'A deep, resinous wood oil with a rich oudh-inspired character.',
    description:
      'Agarwood Oil has a dark, resinous, and richly woody aroma with the unmistakable depth of an oudh-style fragrance profile. It gives premium attars, incense accords, and oriental perfumes a bold and lasting foundation.',
  },
  {
    name: 'Lemongrass Oil',
    shortDescription: 'A bright citrus-herbal oil with a clean, energetic freshness.',
    description:
      'Lemongrass Oil has a crisp, zesty, and green citrus aroma that instantly brightens a blend. It is well suited to fresh fragrance compositions, home-aroma blends, and energetic herbal-citrus accords.',
  },
  {
    name: 'Carrot Oil',
    shortDescription: 'An earthy, softly sweet oil with a warm root-vegetal character.',
    description:
      'Carrot Oil brings a subtle earthy sweetness and a warm root-like nuance to fragrance compositions. It is a distinctive material for natural-style blends, woody accords, and formulations that need quiet depth.',
  },
  {
    name: 'Nagarmotha Oil',
    shortDescription: 'A dry, smoky-earthy oil with a refined woody depth.',
    description:
      'Nagarmotha Oil has a deep earthy, woody, and gently smoky aroma. Also known for its cypriol-like character, it is a valuable base note for oudh accords, chypre styles, woody attars, and long-lasting perfumes.',
  },
  {
    name: 'Calamus Oil',
    shortDescription: 'A sharp, green-spicy oil with an aromatic root character.',
    description:
      'Calamus Oil has a distinctive green, spicy, and rooty fragrance profile. It adds an unusual aromatic accent to traditional blends, botanical perfumes, and compositions that benefit from dry herbal complexity.',
  },
  {
    name: 'Palmarosa Oil',
    shortDescription: 'A fresh rosy-grass oil with a soft, clean floral touch.',
    description:
      'Palmarosa Oil blends green grassiness with a delicate rosy floral sweetness. Its bright, balanced character works well in rose accords, fresh floral perfumes, and clean botanical fragrance blends.',
  },
  {
    name: 'Ginger Oil',
    shortDescription: 'A lively warm-spicy oil with a fresh ginger sparkle.',
    description:
      'Ginger Oil delivers a vibrant spicy freshness with warm, citrusy, and lightly woody facets. It gives perfumes, attars, and aromatic blends an energetic opening and a sophisticated spice accent.',
  },
  {
    name: 'Rooh Khus (Vetiver) Oil',
    shortDescription: 'A rich vetiver concentrate with cool earth, roots, and smoky depth.',
    description:
      'Rooh Khus is a concentrated vetiver oil with a deeply earthy, dry, and naturally cooling character. Its rooty green profile creates an elegant base for traditional attars, summer fragrances, and woody compositions.',
  },
  {
    name: 'Ginger Grass Oil',
    shortDescription: 'A green, lemony-spicy oil with a fresh grassy lift.',
    description:
      'Ginger Grass Oil combines a clean grassy character with lemony freshness and a gentle spice note. It is a lively material for fresh aromatic perfumes, herbal blends, and green-citrus compositions.',
  },
  {
    name: 'Rosemary Oil',
    shortDescription: 'A brisk herbal oil with camphoraceous, green freshness.',
    description:
      'Rosemary Oil has an invigorating herbaceous aroma with clean green and lightly camphoraceous facets. It is ideal for aromatic fragrance blends, fresh botanical accords, and crisp herb-led compositions.',
  },
  {
    name: 'Jatamansi Oil (Spikenard)',
    shortDescription: 'A dark, earthy root oil with a deep, meditative character.',
    description:
      'Jatamansi Oil, also known as Spikenard, has a distinctive earthy, mossy, and root-like aroma. Its contemplative depth makes it a beautiful base material for traditional attars, woody blends, and incense-inspired perfumes.',
  },
  {
    name: 'Sugandh Bala Oil',
    shortDescription: 'A warm, earthy-aromatic oil with a soft woody dry-down.',
    description:
      'Sugandh Bala Oil carries a gentle earthy aroma with warm woody and aromatic nuances. It brings a traditional character to grounding fragrance blends, classic attars, and compositions with a natural-style base.',
  },
  {
    name: 'Cardamom Oil',
    shortDescription: 'A sparkling green spice oil with warm, elegant sweetness.',
    description:
      'Cardamom Oil has a bright aromatic spice profile with cool green freshness and a soft warm finish. It is excellent for premium oriental perfumes, gourmand accents, fresh-spicy blends, and refined attar compositions.',
  },
  {
    name: 'Sugandh Kokila Oil',
    shortDescription: 'A sweet-spicy aromatic oil with a warm traditional profile.',
    description:
      'Sugandh Kokila Oil offers a warm, sweet-spicy aroma with an unmistakably traditional character. It enriches attars, aromatic blends, and incense-inspired compositions with a nuanced spice-led depth.',
  },
  {
    name: 'Mace Oil',
    shortDescription: 'A warm, radiant spice oil with sweet woody undertones.',
    description:
      'Mace Oil has a smooth, warm spice aroma with lightly sweet, woody, and peppery facets. It lends richness and refinement to oriental perfumes, festive blends, and sophisticated spicy compositions.',
  },
  {
    name: 'Tagetes Oil',
    shortDescription: 'A bold green-floral oil with fruity and herbaceous facets.',
    description:
      'Tagetes Oil has an expressive green-floral profile with fruity, herbaceous, and lightly leathery nuances. It is a characterful ingredient for modern perfumes, green floral accords, and experimental artisan blends.',
  },
  {
    name: 'Nutmeg Oil',
    shortDescription: 'A soft, sweet-spicy oil with warm woody nuances.',
    description:
      'Nutmeg Oil brings a comforting warm spice character with subtle sweetness and a gentle woody trail. It fits naturally into festive blends, oriental perfumes, gourmand accords, and classic spice-led attars.',
  },
  {
    name: 'Basil Oil',
    shortDescription: 'A crisp green-herbal oil with a fresh aromatic lift.',
    description:
      'Basil Oil has a clean herbal fragrance with green, slightly sweet, and aromatic facets. It gives fresh botanical perfumes, herbaceous accords, and summer blends a bright and distinctive opening.',
  },
  {
    name: 'Morpankhi Oil',
    shortDescription: 'A fresh green woody oil with a clean, forest-like aroma.',
    description:
      'Morpankhi Oil carries a clean green-woody character reminiscent of fresh foliage and forest air. It is a versatile choice for natural-style compositions, green accords, and aromatic woody blends.',
  },
  {
    name: 'Clove Oil',
    shortDescription: 'A rich, warm spice oil with a bold clove character.',
    description:
      'Clove Oil has a powerful warm-spicy aroma with sweet, dry, and slightly woody facets. It adds intensity to oriental perfumes, festive accords, incense-style blends, and traditional attar compositions.',
  },
]

const makeProduct = ({ name, shortDescription, description }) => ({
  name,
  category: 'Essential Oils',
  buyerType: 'both',
  price: 5000,
  packs: [{ label: '500 g', price: 5000, salePrice: null }],
  images: [],
  availableSizesText: '500 g',
  shortDescription,
  description,
  highlights: ['500 g pack', 'Made in Kannauj', 'Bulk availability'],
  sample: { enabled: false, label: '', price: 0 },
})

const waitForRedisReady = async (timeoutMs = 10_000) => {
  const redis = getRedisClient()
  if (!redis || redis.status === 'ready') return

  await new Promise((resolve) => {
    const timeout = setTimeout(resolve, timeoutMs)
    redis.once('ready', () => {
      clearTimeout(timeout)
      resolve()
    })
  })
}

const run = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required')
  await mongoose.connect(process.env.MONGO_URI)

  let created = 0
  let skipped = 0
  let updated = 0
  for (const details of productDetails) {
    const { shortDescription: _shortDescription, description: _description, ...newProduct } = makeProduct(details)
    const result = await Product.updateOne(
      { name: details.name },
      {
        $set: { shortDescription: details.shortDescription, description: details.description },
        $setOnInsert: newProduct,
      },
      { upsert: true }
    )
    if (result.upsertedCount) created += 1
    else if (result.modifiedCount) updated += 1
    else skipped += 1
  }

  await waitForRedisReady()
  await clearCacheByPrefix(PRODUCTS_CACHE_KEY_PREFIX)
  console.log(`Essential-oil catalogue complete: ${created} created, ${updated} descriptions updated, ${skipped} already current.`)
  await mongoose.disconnect()
}

run().catch(async (error) => {
  console.error(error.message || error)
  await mongoose.disconnect().catch(() => {})
  process.exitCode = 1
})
