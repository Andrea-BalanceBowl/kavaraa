import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // --- USERS ---
  const hashedPassword = await bcrypt.hash('Password123!', 10)

  const consumer = await prisma.user.upsert({
    where: { email: 'consumer@kavaraa.com' },
    update: {},
    create: {
      email: 'consumer@kavaraa.com',
      password: hashedPassword,
      name: 'Amara Johnson',
      role: 'CONSUMER',
    },
  })

  await prisma.user.upsert({
    where: { email: 'provider@kavaraa.com' },
    update: {},
    create: {
      email: 'provider@kavaraa.com',
      password: hashedPassword,
      name: 'Dr. Keisha Williams',
      role: 'PROVIDER',
    },
  })

  await prisma.user.upsert({
    where: { email: 'payer@kavaraa.com' },
    update: {},
    create: {
      email: 'payer@kavaraa.com',
      password: hashedPassword,
      name: 'Marcus Reed',
      role: 'PAYER_ADMIN',
    },
  })

  await prisma.user.upsert({
    where: { email: 'county@kavaraa.com' },
    update: {},
    create: {
      email: 'county@kavaraa.com',
      password: hashedPassword,
      name: 'Fatima Hassan',
      role: 'COUNTY_ADMIN',
    },
  })

  await prisma.user.upsert({
    where: { email: 'admin@kavaraa.com' },
    update: {},
    create: {
      email: 'admin@kavaraa.com',
      password: hashedPassword,
      name: 'Super Admin',
      role: 'SUPER_ADMIN',
    },
  })

  // Consumer profile
  await prisma.consumerProfile.upsert({
    where: { userId: consumer.id },
    update: {},
    create: {
      userId: consumer.id,
      goals: JSON.stringify(['blood_pressure', 'energy']),
      dietaryPrefs: JSON.stringify(['halal']),
      spiceLevel: 'medium',
      budgetLevel: 'moderate',
      streak: 7,
    },
  })

  // --- RECIPES ---
  const recipes = [
    {
      title: 'Hibiscus Zobo Tea',
      description: 'A vibrant, tangy tea made from dried hibiscus flowers. BP-lowering powerhouse.',
      ingredients: JSON.stringify(['2 cups dried hibiscus flowers', '4 cups water', '1 cinnamon stick', '3 cloves', '1 tbsp fresh ginger', 'honey to taste', 'lime juice']),
      steps: JSON.stringify(['Rinse hibiscus flowers', 'Boil water with cinnamon, cloves, and ginger for 5 min', 'Add hibiscus flowers, steep 10 min', 'Strain and sweeten lightly', 'Serve hot or over ice with lime']),
      tags: JSON.stringify(['bp-friendly', 'vegan', 'halal', 'no-added-sugar']),
      healthFocus: 'Blood Pressure Support',
      culturalNote: 'Zobo is a beloved West African drink, especially in Nigeria. Known for generations as a refreshing and healing beverage.',
      costPerServing: 0.75,
      flavorScore: 4.8,
      prepTime: 20,
      servings: 6,
    },
    {
      title: 'Grilled Suya Chicken',
      description: 'Smoky, spiced grilled chicken skewers marinated in classic suya spice blend. High-protein, lean, and deeply flavorful.',
      ingredients: JSON.stringify(['1.5 lbs chicken breast, cubed', '2 tbsp suya spice blend (groundnut, ginger, paprika)', '1 tbsp olive oil', '1 tsp garlic powder', 'sliced onions and tomatoes to serve', 'fresh cilantro']),
      steps: JSON.stringify(['Mix suya spices with olive oil', 'Coat chicken and marinate 1 hour', 'Thread onto skewers', 'Grill 12-15 min turning frequently', 'Rest 5 min', 'Serve with sliced onions, tomatoes, and cilantro']),
      tags: JSON.stringify(['high-protein', 'halal', 'diabetes-friendly', 'gluten-free']),
      healthFocus: 'Protein & Blood Sugar Balance',
      culturalNote: 'Suya is a beloved street food across West Africa, originating from the Hausa people of Nigeria. The groundnut-based spice mix is its signature.',
      costPerServing: 3.50,
      flavorScore: 4.9,
      prepTime: 30,
      servings: 4,
    },
    {
      title: 'Classic Jollof Rice (Heart-Healthy)',
      description: 'The legendary one-pot rice dish, made lighter with less oil and more vegetables.',
      ingredients: JSON.stringify(['2 cups parboiled rice', '1 can crushed tomatoes', '2 red bell peppers', '1 scotch bonnet', '1 onion', '2 cups low-sodium chicken broth', '2 tbsp olive oil', 'thyme, bay leaves, curry powder']),
      steps: JSON.stringify(['Blend tomatoes, peppers, onion', 'Fry blended mixture in olive oil 20 min until reduced', 'Add broth, spices', 'Add washed rice, stir', 'Cook covered on low heat 30 min until rice absorbs liquid', 'Fluff and serve']),
      tags: JSON.stringify(['halal', 'bp-friendly', 'vegan', 'high-fiber']),
      healthFocus: 'Heart Health',
      culturalNote: 'Jollof Rice is THE iconic West African dish — every country claims the best version. Nigerians, Ghanaians, and Senegalese all have their own treasured recipe.',
      costPerServing: 1.80,
      flavorScore: 4.9,
      prepTime: 60,
      servings: 6,
    },
    {
      title: 'Egusi Spinach Soup',
      description: 'Melon seed stew with leafy greens. Incredibly nutrient-dense and satisfying.',
      ingredients: JSON.stringify(['1 cup ground egusi seeds', '2 cups fresh spinach', '1 lb goat meat or chicken', '1 can crushed tomatoes', '2 tbsp palm oil (small)', '1 onion', 'crayfish', 'stock cubes', 'scotch bonnet']),
      steps: JSON.stringify(['Fry onions in palm oil', 'Add blended tomatoes and crayfish, cook 15 min', 'Mix egusi with water to paste, add to pot', 'Add cooked meat and broth', 'Simmer 20 min', 'Add spinach last 5 min']),
      tags: JSON.stringify(['high-protein', 'high-fiber', 'halal', 'diabetes-friendly']),
      healthFocus: 'Blood Sugar & Gut Health',
      culturalNote: 'Egusi soup is a staple across Central and West Africa. The egusi seed (melon) is packed with healthy fats and protein.',
      costPerServing: 3.20,
      flavorScore: 4.7,
      prepTime: 45,
      servings: 5,
    },
    {
      title: 'Ethiopian Misir Dal (Red Lentils)',
      description: 'Spiced red lentils with berbere — a fiber-rich, protein-packed legume stew.',
      ingredients: JSON.stringify(['1.5 cups red lentils', '1 onion', '2 tbsp berbere spice', '2 garlic cloves', '1 tsp ginger', '1 can diced tomatoes', '2 cups water', '2 tbsp olive oil', 'salt to taste']),
      steps: JSON.stringify(['Rinse lentils', 'Sauté onion in oil until golden', 'Add garlic, ginger, berbere — cook 2 min', 'Add tomatoes and water', 'Add lentils, bring to boil', 'Simmer 20 min stirring often until thick']),
      tags: JSON.stringify(['vegan', 'high-fiber', 'high-protein', 'bp-friendly', 'diabetes-friendly']),
      healthFocus: 'Blood Sugar & Gut Health',
      culturalNote: 'Misir Wot is a beloved Ethiopian dish often served at celebrations. Red lentils are an ancient superfood across the Horn of Africa.',
      costPerServing: 1.20,
      flavorScore: 4.6,
      prepTime: 30,
      servings: 4,
    },
    {
      title: 'Okra Stew with Brown Rice',
      description: 'Hearty, slimy (in the best way!) okra stew served over fiber-rich brown rice.',
      ingredients: JSON.stringify(['2 cups sliced okra', '1 onion', '1 can crushed tomatoes', '1 cup shrimp or chicken', '1 tbsp olive oil', '1 cup brown rice', 'thyme, garlic, cayenne']),
      steps: JSON.stringify(['Cook brown rice according to package', 'Sauté onion and garlic in oil', 'Add tomatoes, cook 10 min', 'Add okra and protein', 'Simmer 15 min', 'Season and serve over rice']),
      tags: JSON.stringify(['high-fiber', 'halal', 'bp-friendly', 'diabetes-friendly']),
      healthFocus: 'Gut Health & Blood Sugar',
      culturalNote: 'Okra traveled from West Africa with the transatlantic slave trade and became central to Southern U.S. and Caribbean cuisines. A deeply diaspora ingredient.',
      costPerServing: 2.10,
      flavorScore: 4.5,
      prepTime: 35,
      servings: 4,
    },
    {
      title: 'Kachumbari Salad',
      description: 'Fresh East African tomato-onion salad. Simple, bright, and full of antioxidants.',
      ingredients: JSON.stringify(['3 ripe tomatoes', '1 red onion', '1 bunch cilantro', '1 lime', 'pinch chili flakes', 'salt and pepper']),
      steps: JSON.stringify(['Dice tomatoes and onion', 'Chop cilantro', 'Combine all ingredients', 'Squeeze lime juice', 'Toss and let rest 10 min', 'Season to taste']),
      tags: JSON.stringify(['vegan', 'bp-friendly', 'low-calorie', 'halal', 'high-fiber']),
      healthFocus: 'Heart Health & Antioxidants',
      culturalNote: 'Kachumbari is the essential fresh salad of Kenya, Uganda, and Tanzania. It is served alongside nyama choma (grilled meat) at every celebration.',
      costPerServing: 0.60,
      flavorScore: 4.4,
      prepTime: 10,
      servings: 4,
    },
    {
      title: 'Peanut Butter Groundnut Stew',
      description: 'West African peanut stew — creamy, warming, and packed with healthy fats and protein.',
      ingredients: JSON.stringify(['1 lb chicken thighs', '1/2 cup natural peanut butter', '1 can crushed tomatoes', '1 onion', '2 garlic cloves', '1 cup low-sodium broth', '1 tbsp ginger', 'cayenne, thyme']),
      steps: JSON.stringify(['Brown chicken, set aside', 'Sauté onion, garlic, ginger', 'Add tomatoes, cook 10 min', 'Whisk peanut butter with broth, add to pot', 'Add chicken back, simmer 25 min', 'Season and serve over rice or with fufu']),
      tags: JSON.stringify(['halal', 'high-protein', 'gluten-free']),
      healthFocus: 'Protein & Healthy Fats',
      culturalNote: 'Maafe or groundnut stew is a cornerstone of Senegambian cuisine, beloved from Senegal to Ghana. Peanuts were originally cultivated in South America but are now deeply woven into African cooking.',
      costPerServing: 3.00,
      flavorScore: 4.8,
      prepTime: 45,
      servings: 4,
    },
    {
      title: 'Fufu with Light Soup',
      description: 'Cassava fufu paired with a light, peppery tomato-herb soup. Comforting and filling.',
      ingredients: JSON.stringify(['2 cups cassava flour', 'hot water', '1 lb fish fillets', '1 can tomatoes', '1 onion', 'fresh herbs', 'scotch bonnet', 'low-sodium broth']),
      steps: JSON.stringify(['Make light soup: blend tomatoes, pepper, onion', 'Simmer with fish and broth 20 min', 'Boil water for fufu', 'Mix cassava flour with hot water, knead until smooth', 'Form into balls', 'Serve soup with fufu on side']),
      tags: JSON.stringify(['halal', 'high-fiber', 'gluten-free']),
      healthFocus: 'Gut Health & Sustained Energy',
      culturalNote: 'Fufu is sacred comfort food across West and Central Africa. The ritual of pounding, kneading, and sharing fufu is a communal act of love.',
      costPerServing: 2.50,
      flavorScore: 4.7,
      prepTime: 40,
      servings: 4,
    },
    {
      title: 'Moroccan Lemon Herb Salmon',
      description: 'Salmon fillet with chermoula — a vibrant North African herb and spice marinade.',
      ingredients: JSON.stringify(['4 salmon fillets', '1 bunch cilantro and parsley', '2 lemons', '3 garlic cloves', '1 tsp cumin', '1 tsp paprika', '1/4 cup olive oil', 'salt']),
      steps: JSON.stringify(['Blend herbs, garlic, lemon juice, olive oil, spices into chermoula', 'Coat salmon fillets', 'Marinate 30 min', 'Bake 400°F for 15 min or grill 4 min each side', 'Serve with couscous or roasted vegetables']),
      tags: JSON.stringify(['pescatarian', 'bp-friendly', 'high-protein', 'halal']),
      healthFocus: 'Heart Health & Omega-3s',
      culturalNote: 'Chermoula is a North African treasure — used in Moroccan, Algerian, and Tunisian cooking for marinating fish. It is both a marinade and a sauce.',
      costPerServing: 4.50,
      flavorScore: 4.7,
      prepTime: 40,
      servings: 4,
    },
    {
      title: 'Plantain & Black Bean Bowl',
      description: 'Roasted sweet plantains over spiced black beans — a Caribbean-African diaspora fusion.',
      ingredients: JSON.stringify(['2 ripe plantains', '1 can black beans', '1 tsp cumin', '1 tsp garlic powder', '1 lime', 'avocado', 'fresh cilantro', '1 tbsp olive oil']),
      steps: JSON.stringify(['Preheat oven to 400°F', 'Slice plantains, brush with oil, roast 20 min', 'Warm black beans with cumin and garlic', 'Build bowl: beans, plantains, avocado', 'Dress with lime juice and cilantro']),
      tags: JSON.stringify(['vegan', 'high-fiber', 'diabetes-friendly', 'halal', 'gluten-free']),
      healthFocus: 'Blood Sugar Balance',
      culturalNote: 'Plantains are the thread connecting African, Caribbean, and Latin American food cultures. Sweet plantains (maduros) vs. green plantains — both beloved.',
      costPerServing: 2.20,
      flavorScore: 4.6,
      prepTime: 25,
      servings: 2,
    },
    {
      title: 'Turmeric Lentil Soup',
      description: 'A deeply anti-inflammatory soup with golden turmeric, lentils, and warm spices.',
      ingredients: JSON.stringify(['1 cup green lentils', '1 onion', '2 garlic cloves', '1 tsp turmeric', '1 tsp cumin', '1 tsp coriander', '1 can diced tomatoes', '4 cups low-sodium broth', '1 lemon']),
      steps: JSON.stringify(['Sauté onion and garlic', 'Add spices, cook 1 min', 'Add tomatoes and lentils', 'Add broth, bring to boil', 'Simmer 30 min until lentils soft', 'Finish with lemon juice']),
      tags: JSON.stringify(['vegan', 'bp-friendly', 'diabetes-friendly', 'high-fiber', 'halal']),
      healthFocus: 'Anti-Inflammation & Blood Pressure',
      culturalNote: 'Turmeric has been used medicinally for 4,000 years across South Asia and East Africa. Its golden color is a symbol of health and prosperity.',
      costPerServing: 1.00,
      flavorScore: 4.5,
      prepTime: 35,
      servings: 4,
    },
    {
      title: 'Injera Veggie Platter',
      description: 'Ethiopian spongy sourdough flatbread with an assortment of spiced vegetable sides.',
      ingredients: JSON.stringify(['2 cups teff flour', '2 cups water', 'pinch salt', '1 cup spiced chickpeas (shiro)', '1 cup collard greens (gomen)', '1 cup beet salad', '1 cup split peas (kik alicha)']),
      steps: JSON.stringify(['Ferment teff batter 2-3 days (shortcut: use 1 cup teff + 1 cup AP flour + 1 tbsp vinegar)', 'Pour thin circles on non-stick pan, cook 2 min covered', 'Prepare each veggie side separately with berbere, turmeric', 'Arrange on large injera circle', 'Serve communal style']),
      tags: JSON.stringify(['vegan', 'high-fiber', 'bp-friendly']),
      healthFocus: 'Gut Health & Fiber',
      culturalNote: 'Injera is the center of Ethiopian social eating — a communal plate everyone eats from with their hands. Teff is an ancient grain with remarkable nutritional value.',
      costPerServing: 2.80,
      flavorScore: 4.6,
      prepTime: 60,
      servings: 4,
    },
    {
      title: 'Mango Ginger Smoothie',
      description: 'A bright, tropical smoothie with digestive benefits from ginger and vitamin C from mango.',
      ingredients: JSON.stringify(['2 cups frozen mango chunks', '1 cup coconut water', '1 inch fresh ginger', '1 lime', 'pinch turmeric', '1 tbsp chia seeds']),
      steps: JSON.stringify(['Add all ingredients to blender', 'Blend until smooth', 'Taste and adjust sweetness (mango should be enough)', 'Pour over ice', 'Top with chia seeds']),
      tags: JSON.stringify(['vegan', 'halal', 'diabetes-friendly', 'high-fiber']),
      healthFocus: 'Energy & Gut Health',
      culturalNote: 'Mango is the king of fruits across tropical Africa, South Asia, and the Caribbean. This smoothie bridges those culinary traditions.',
      costPerServing: 1.50,
      flavorScore: 4.8,
      prepTime: 5,
      servings: 2,
    },
    {
      title: 'Garlic Kale & Sweet Potato',
      description: 'Simple, hearty sauté of nutrient-dense kale and sweet potatoes. Budget-friendly and powerful.',
      ingredients: JSON.stringify(['1 bunch kale', '2 sweet potatoes, cubed', '4 garlic cloves', '1 onion', '1 tbsp olive oil', 'paprika, cumin, salt']),
      steps: JSON.stringify(['Roast sweet potatoes at 400°F for 25 min', 'In large pan, sauté onion and garlic in oil', 'Add kale, cook until wilted 5 min', 'Add roasted potatoes', 'Season with paprika and cumin', 'Serve as side or over brown rice']),
      tags: JSON.stringify(['vegan', 'halal', 'bp-friendly', 'high-fiber', 'diabetes-friendly']),
      healthFocus: 'Blood Pressure & Gut Health',
      culturalNote: 'Dark leafy greens like kale and collards are central to African diaspora cooking — from Ethiopian gomen to Southern collard greens. A healing tradition.',
      costPerServing: 1.30,
      flavorScore: 4.4,
      prepTime: 30,
      servings: 3,
    },
  ]

  for (const recipe of recipes) {
    await prisma.recipe.create({ data: recipe })
  }

  console.log(`✅ Created ${recipes.length} recipes`)

  // --- CHALLENGES ---
  const challenge1 = await prisma.challenge.create({
    data: {
      title: '7-Day Balanced Plate',
      description: 'Fill half your plate with veggies, quarter with whole grains, quarter with protein — every meal for 7 days.',
      duration: 7,
      tags: JSON.stringify(['nutrition', 'beginner-friendly', 'all-goals']),
    },
  })

  const challenge2 = await prisma.challenge.create({
    data: {
      title: 'No Soda Week',
      description: 'Swap every soda and sweetened drink for water, hibiscus tea, or coconut water. 7 days. You got this.',
      duration: 7,
      tags: JSON.stringify(['hydration', 'bp-friendly', 'diabetes-friendly']),
    },
  })

  await prisma.challenge.create({
    data: {
      title: 'Hibiscus Hydration',
      description: 'Drink a glass of hibiscus tea every day for 14 days. Track how you feel.',
      duration: 14,
      tags: JSON.stringify(['bp-friendly', 'hydration', 'herbal']),
    },
  })

  // Check-in for consumer
  await prisma.challengeCheckIn.create({
    data: {
      userId: consumer.id,
      challengeId: challenge1.id,
      note: 'Day 1 done! Jollof rice with side salad.',
    },
  })
  await prisma.challengeCheckIn.create({
    data: {
      userId: consumer.id,
      challengeId: challenge2.id,
      note: 'Swapped my Coke for zobo tea. Honestly better.',
    },
  })

  // --- PARTNERS ---
  const jollofBowl = await prisma.partner.create({
    data: {
      name: 'Jollof Bowl',
      type: 'FOOD_PARTNER',
      email: 'orders@jollofbowl.com',
      phone: '301-555-0101',
      address: '4501 Good Luck Rd, Lanham, MD 20706',
      notes: 'West African comfort food. BP-friendly and diabetes-friendly menu options.',
    },
  })

  const clinic1 = await prisma.partner.create({
    data: {
      name: 'PG County Community Health Clinic',
      type: 'PROVIDER',
      email: 'intake@pgchc.org',
      phone: '301-555-0202',
      address: '6200 Marlboro Pike, Upper Marlboro, MD 20774',
    },
  })

  const clinic2 = await prisma.partner.create({
    data: {
      name: 'Suitland Family Medicine',
      type: 'PROVIDER',
      email: 'care@suitlandfm.org',
      phone: '301-555-0303',
      address: '4900 Auth Way, Suitland, MD 20746',
    },
  })

  await prisma.partner.create({
    data: {
      name: 'CareFirst BlueCross BlueShield',
      type: 'PAYER',
      email: 'population.health@carefirst.com',
      phone: '800-555-0404',
      notes: 'Medicaid managed care partner. Piloting Food-as-Medicine coverage.',
    },
  })

  // --- PARTICIPANTS ---
  const firstNames = ['Aaliyah', 'Devon', 'Jasmine', 'Marcus', 'Keisha', 'Tyrell', 'Nadia', 'Darnell', 'Imani', 'Xavier', 'Latoya', 'Jermaine', 'Simone', 'Rasheed', 'Brianna', 'Corey', 'Zara', 'Antoine', 'Maya', 'Kendrick']
  const lastNames = ['Thompson', 'Williams', 'Johnson', 'Brown', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor', 'Anderson', 'Jackson', 'White', 'Harris', 'Martin', 'Garcia', 'Robinson', 'Lewis', 'Walker', 'Hall', 'Young']
  const conditions = [['HTN'], ['DIABETES'], ['HTN', 'DIABETES']]
  const tracks = ['HYPERTENSION', 'DIABETES']

  for (let i = 0; i < 20; i++) {
    const condition = conditions[i % 3]
    const track = condition.includes('DIABETES') ? 'DIABETES' : 'HYPERTENSION'
    const provider = i < 10 ? clinic1 : clinic2

    const participant = await prisma.participant.create({
      data: {
        firstName: firstNames[i],
        lastName: lastNames[i],
        dateOfBirth: `${1960 + (i % 30)}-${String((i % 12) + 1).padStart(2, '0')}-15`,
        zipCode: ['20706', '20774', '20746', '20783', '20770'][i % 5],
        conditions: JSON.stringify(condition),
        status: i < 16 ? 'ACTIVE' : i < 18 ? 'COMPLETED' : 'CHURNED',
        providerId: provider.id,
        engagementScore: Math.floor(Math.random() * 40) + 60,
      },
    })

    // Program assignment
    await prisma.programAssignment.create({
      data: {
        participantId: participant.id,
        track,
        modules: JSON.stringify(
          track === 'HYPERTENSION'
            ? ['Understanding Blood Pressure', 'DASH Diet Basics', 'Reducing Sodium', 'Hibiscus Tea Protocol', 'Stress & BP Connection']
            : ['Understanding Diabetes', 'Carb Pairing Strategies', 'Fiber & Blood Sugar', 'Portion Guidance', 'Reading Food Labels']
        ),
        mealPlanTemplate: track === 'HYPERTENSION' ? 'htn_7day' : 'diabetes_7day',
      },
    })

    // Baseline metrics
    const baselineSystolic = 140 + Math.floor(Math.random() * 20)
    const baselineDiastolic = 88 + Math.floor(Math.random() * 12)
    const baselineA1C = 6.8 + Math.random() * 2.5
    const baselineWeight = 180 + Math.floor(Math.random() * 60)

    await prisma.participantMetric.createMany({
      data: [
        { participantId: participant.id, type: 'BP_SYSTOLIC', value: baselineSystolic, isBaseline: true, date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) },
        { participantId: participant.id, type: 'BP_DIASTOLIC', value: baselineDiastolic, isBaseline: true, date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) },
        { participantId: participant.id, type: 'A1C', value: parseFloat(baselineA1C.toFixed(1)), isBaseline: true, date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) },
        { participantId: participant.id, type: 'WEIGHT', value: baselineWeight, isBaseline: true, date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) },
      ],
    })

    // Follow-up metrics (improvements)
    if (i < 17) {
      await prisma.participantMetric.createMany({
        data: [
          { participantId: participant.id, type: 'BP_SYSTOLIC', value: baselineSystolic - Math.floor(Math.random() * 15) - 3, isBaseline: false },
          { participantId: participant.id, type: 'BP_DIASTOLIC', value: baselineDiastolic - Math.floor(Math.random() * 8) - 2, isBaseline: false },
          { participantId: participant.id, type: 'A1C', value: parseFloat((baselineA1C - Math.random() * 0.8).toFixed(1)), isBaseline: false },
          { participantId: participant.id, type: 'WEIGHT', value: baselineWeight - Math.floor(Math.random() * 12), isBaseline: false },
        ],
      })
    }

    // Produce prescriptions
    await prisma.producePrescription.create({
      data: {
        participantId: participant.id,
        amount: 50,
        redemptionStatus: i < 14 ? 'REDEEMED' : i < 18 ? 'PENDING' : 'EXPIRED',
        vendor: ['PG Farmers Market', 'Langley Park Market', 'Oxon Hill Fresh Hub'][i % 3],
        notes: 'Monthly produce prescription. Emphasis on leafy greens and low-glycemic vegetables.',
      },
    })

    // Fulfillments
    if (i < 15) {
      await prisma.fulfillment.create({
        data: {
          participantId: participant.id,
          foodPartnerId: jollofBowl.id,
          status: i < 12 ? 'FULFILLED' : 'PENDING',
          items: JSON.stringify([
            { name: 'Jollof Bowl Classic', quantity: 2 },
            { name: 'Hibiscus Tea', quantity: 2 },
          ]),
          notes: 'Weekly program meal delivery',
          fulfilledAt: i < 12 ? new Date() : null,
        },
      })
    }
  }

  console.log('✅ Created 20 participants with metrics, prescriptions, and fulfillments')

  // --- MEAL PLANS ---
  await prisma.mealPlan.create({
    data: {
      userId: consumer.id,
      title: '7-Day Hypertension Support Plan',
      planType: 'htn_7day',
      days: JSON.stringify([
        { day: 1, meals: { breakfast: 'Mango Ginger Smoothie', lunch: 'Kachumbari Salad + Grilled Suya Chicken', dinner: 'Jollof Rice + Steamed Broccoli' } },
        { day: 2, meals: { breakfast: 'Oatmeal with banana', lunch: 'Turmeric Lentil Soup', dinner: 'Okra Stew with Brown Rice' } },
        { day: 3, meals: { breakfast: 'Mango Ginger Smoothie', lunch: 'Plantain & Black Bean Bowl', dinner: 'Egusi Spinach Soup' } },
        { day: 4, meals: { breakfast: 'Greek yogurt + fruit', lunch: 'Ethiopian Misir Dal', dinner: 'Grilled Suya Chicken + Garlic Kale' } },
        { day: 5, meals: { breakfast: 'Mango Ginger Smoothie', lunch: 'Injera Veggie Platter', dinner: 'Peanut Butter Groundnut Stew' } },
        { day: 6, meals: { breakfast: 'Oatmeal + almonds', lunch: 'Moroccan Lemon Herb Salmon', dinner: 'Garlic Kale & Sweet Potato' } },
        { day: 7, meals: { breakfast: 'Mango Ginger Smoothie', lunch: 'Classic Jollof Rice', dinner: 'Egusi Spinach Soup' } },
      ]),
    },
  })

  console.log('✅ Created meal plan')
  console.log('\n🎉 Seed complete! Demo accounts:')
  console.log('   consumer@kavaraa.com / Password123!')
  console.log('   provider@kavaraa.com / Password123!')
  console.log('   payer@kavaraa.com / Password123!')
  console.log('   county@kavaraa.com / Password123!')
  console.log('   admin@kavaraa.com / Password123!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
