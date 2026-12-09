// Every tool's name, page text, SEO text and search keywords live here.
// The working calculator for each tool is in src/tools/ (see src/tools/index.js).
import { toolComponents } from '../tools/index.js';

export const allTools = [
  // ───────────── Shopping & Money ─────────────
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    category: 'shopping-money',
    icon: 'Percent',
    popular: true,
    added: '2026-12-08',
    short: 'See the sale price and how much you save.',
    title: 'Discount Calculator – Find the Sale Price & Savings Instantly',
    description:
      'Free discount calculator. Enter the original price and the percentage off to see the final sale price and how much you save. Supports stacked discounts.',
    keywords: ['discount', 'sale', 'percent off', 'percentage off', 'savings', 'save', 'price', 'coupon', 'markdown', 'deal', 'how much off'],
    intro:
      'Shops love "30% off, then an extra 10%". This calculator shows exactly what you will pay and how much you save, including stacked discounts, so you can tell a good deal from a clever-sounding one.',
    howTo: [
      'Enter the original price of the item.',
      'Enter the discount percentage, for example 25 for 25% off.',
      'If there is a second discount (like "an extra 10% at checkout"), add it too.',
      'Your final price and total savings appear instantly.',
    ],
    faqs: [
      {
        q: 'How do I calculate a discount?',
        a: 'Multiply the original price by the discount percentage and divide by 100. That is your saving. Subtract it from the original price to get the sale price. For example, 20% off 50 is 50 × 20 ÷ 100 = 10, so you pay 40.',
      },
      {
        q: 'Is 20% off plus an extra 10% the same as 30% off?',
        a: 'No. Stacked discounts apply one after the other. 20% off 100 gives 80, then 10% off 80 gives 72. That is 28% off in total, not 30%.',
      },
      {
        q: 'Does this include sales tax?',
        a: 'No. The result is the discounted price before any tax. If your country adds tax at checkout, it will be added on top of the sale price.',
      },
    ],
    related: ['unit-price-comparison', 'tip-calculator', 'bill-splitter'],
  },
  {
    slug: 'unit-price-comparison',
    name: 'Unit Price Comparison',
    category: 'shopping-money',
    icon: 'Scale',
    popular: true,
    added: '2026-12-08',
    short: 'Find out which pack size is really the cheapest.',
    title: 'Unit Price Calculator – Compare Prices per kg, Litre or Item',
    description:
      'Compare the unit price of different pack sizes in grams, kilograms, ounces, pounds, millilitres, litres or items and instantly see which one is the best value.',
    keywords: ['unit price', 'price per', 'compare prices', 'best value', 'cheaper', 'cheapest', 'bulk', 'pack size', 'per kg', 'per litre', 'per ounce', 'grocery', 'value'],
    intro:
      'Is the big pack really cheaper? Enter the price and size of two or more products and EverydayKit works out the price per unit, even when the sizes are in different units like grams and pounds.',
    howTo: [
      'Enter the price and size of the first product.',
      'Choose its unit, such as g, kg, ml, l, oz, lb or items.',
      'Do the same for the second product. Add more products if you need to.',
      'The cheapest option per unit is highlighted, with how much more the others cost.',
    ],
    faqs: [
      {
        q: 'What is a unit price?',
        a: 'It is the price for a standard amount, such as per kilogram, per litre or per item. It lets you compare products of different sizes fairly.',
      },
      {
        q: 'Can I compare grams with ounces?',
        a: 'Yes. Weights (g, kg, oz, lb) are converted to the same base, and so are volumes (ml, l, fl oz). You cannot compare a weight with a volume, because that depends on the product\'s density.',
      },
      {
        q: 'Which fluid ounce does this use?',
        a: 'The US fluid ounce (29.57 ml), which is used on most packaging that shows fluid ounces.',
      },
    ],
    related: ['discount-calculator', 'trip-budget-calculator', 'bill-splitter'],
  },
  {
    slug: 'tip-calculator',
    name: 'Tip Calculator',
    category: 'shopping-money',
    icon: 'HandCoins',
    popular: true,
    added: '2026-12-08',
    short: 'Work out the tip and total, split between people.',
    title: 'Tip Calculator – Calculate Tip and Split It Between People',
    description:
      'Calculate the tip on any bill, choose a percentage, split it between any number of people and optionally round up. Fast, free and works in any currency.',
    keywords: ['tip', 'tipping', 'gratuity', 'restaurant', 'waiter', 'service charge', 'how much to tip', 'split tip', 'per person'],
    intro:
      'Enter your bill, pick a tip percentage and see the tip, the total and what each person pays. You can round each person\'s share up so nobody needs small change.',
    howTo: [
      'Enter the bill amount.',
      'Tap a common tip percentage or type your own.',
      'Set the number of people sharing the bill.',
      'Turn on rounding if you want each share rounded up to a whole amount.',
    ],
    faqs: [
      {
        q: 'How much should I tip?',
        a: 'It depends on the country. In the US, 15–20% at restaurants is common. In much of Europe, rounding up or leaving 5–10% is usual. In Japan, tipping is generally not expected. Check local customs when travelling.',
      },
      {
        q: 'Should I tip on the amount before or after tax?',
        a: 'Many people tip on the amount before tax, but tipping on the full total is also common. Enter whichever amount you prefer to tip on.',
      },
      {
        q: 'What does rounding up do?',
        a: 'It rounds each person\'s share up to the next whole amount. The extra goes to the tip, and the tool shows the new total and effective tip percentage.',
      },
    ],
    related: ['bill-splitter', 'discount-calculator', 'trip-budget-calculator'],
  },
  {
    slug: 'bill-splitter',
    name: 'Bill Splitter',
    category: 'shopping-money',
    icon: 'Users',
    popular: true,
    added: '2026-12-08',
    short: 'Split a restaurant bill fairly, item by item.',
    title: 'Bill Splitter – Split a Restaurant Bill Fairly With Tax & Tip',
    description:
      'Split a restaurant or group bill fairly. Add what each person ordered plus shared items, and tax and tip are divided in proportion. Free, no sign-up.',
    keywords: ['split bill', 'split the bill', 'restaurant bill', 'divide bill', 'share bill', 'group dinner', 'who owes what', 'split check', 'split restaurant bill', 'friends'],
    intro:
      'Splitting evenly is not always fair. Add what each person ordered, plus anything you shared, and the tax and tip are divided in proportion to what each person had.',
    howTo: [
      'Add each person and the total of the items they ordered.',
      'Enter the total of any shared items, like starters or a bottle of wine. It is split equally.',
      'Enter the tax and tip percentages, if any.',
      'Each person\'s share appears instantly. Copy the summary to send to the group.',
    ],
    faqs: [
      {
        q: 'How is tax and tip divided?',
        a: 'In proportion. If you ordered 40% of the food, you pay 40% of the tax and tip. This is the fairest way when people ordered very different amounts.',
      },
      {
        q: 'Can I just split the bill evenly?',
        a: 'Yes. Leave each person\'s own items at 0 and put the whole bill in "Shared items". It will be divided equally.',
      },
      {
        q: 'Is the tip calculated before or after tax?',
        a: 'Before tax, on the food and drink subtotal. This is the most common approach.',
      },
    ],
    related: ['tip-calculator', 'trip-budget-calculator', 'discount-calculator'],
  },

  // ───────────── Home & Household ─────────────
  {
    slug: 'electricity-cost-calculator',
    name: 'Electricity Cost Calculator',
    category: 'home-household',
    icon: 'Zap',
    popular: true,
    added: '2026-12-08',
    short: 'Find out what an appliance costs to run.',
    title: 'Electricity Cost Calculator – What Does an Appliance Cost to Run?',
    description:
      'Calculate how much electricity an appliance uses and what it costs per day, month and year. Enter watts, hours of use and your price per kWh.',
    keywords: ['electricity', 'electric', 'power', 'energy', 'kwh', 'watts', 'appliance', 'running cost', 'energy bill', 'how much does it cost to run', 'heater', 'fridge', 'air conditioner'],
    intro:
      'Ever wondered what your heater, games console or air conditioner adds to your bill? Enter the appliance\'s power, how long you use it, and your electricity price to see the cost per day, month and year.',
    howTo: [
      'Pick a common appliance or type its power in watts. You will find this on its label or in the manual.',
      'Enter how many hours a day you use it.',
      'Enter your electricity price per kWh. Your energy bill shows this.',
      'See the energy used and cost per day, per month (30 days) and per year (365 days).',
    ],
    faqs: [
      {
        q: 'How do I calculate electricity cost?',
        a: 'Multiply the power in watts by the hours used and divide by 1,000 to get kilowatt-hours (kWh). Then multiply by your price per kWh. A 2,000 W heater used for 3 hours uses 6 kWh. At 0.30 per kWh that costs 1.80.',
      },
      {
        q: 'Where do I find my price per kWh?',
        a: 'On your electricity bill or your supplier\'s website, usually called the "unit rate". If you pay a fixed daily standing charge, it is not included here because it does not change with use.',
      },
      {
        q: 'Why is my real cost different?',
        a: 'Many appliances, like fridges and heaters with thermostats, do not draw full power all the time. The label shows the maximum, so treat the result as an upper estimate.',
      },
    ],
    related: ['paint-calculator', 'working-hours-calculator', 'trip-budget-calculator'],
  },
  {
    slug: 'paint-calculator',
    name: 'Paint Calculator',
    category: 'home-household',
    icon: 'PaintRoller',
    popular: false,
    added: '2026-12-09',
    short: 'Work out how much paint you need for a room.',
    title: 'Paint Calculator – How Much Paint Do I Need for a Room?',
    description:
      'Calculate how many litres or gallons of paint you need for a room. Enter the room size, doors, windows and number of coats. Metric and imperial.',
    keywords: ['paint', 'painting', 'how much paint', 'walls', 'room', 'litres of paint', 'gallons of paint', 'decorating', 'coverage', 'ceiling', 'diy'],
    intro:
      'Buy the right amount of paint the first time. Enter your room\'s size, how many doors and windows it has and how many coats you plan, and we will work out how much paint you need.',
    howTo: [
      'Choose metres or feet.',
      'Enter the room\'s length, width and wall height.',
      'Enter the number of doors and windows, and how many coats you will apply.',
      'Check the coverage on your paint tin and adjust it if it is different.',
    ],
    faqs: [
      {
        q: 'How much area does a litre of paint cover?',
        a: 'Most wall paints cover about 10–12 m² per litre per coat, or about 350–400 sq ft per US gallon. Check your tin: textured or porous walls use more.',
      },
      {
        q: 'How many coats do I need?',
        a: 'Two coats is standard for most walls. You may need three for a big colour change, and one may be enough when repainting the same colour.',
      },
      {
        q: 'What sizes are used for doors and windows?',
        a: 'A standard door is counted as 1.9 m² (21 sq ft) and a window as 1.5 m² (15 sq ft). These areas are subtracted from the walls.',
      },
    ],
    related: ['electricity-cost-calculator', 'moving-checklist', 'unit-price-comparison'],
  },

  // ───────────── Time & Dates ─────────────
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    category: 'time-dates',
    icon: 'Cake',
    popular: true,
    added: '2026-12-09',
    short: 'Exact age in years, months and days.',
    title: 'Age Calculator – Calculate Your Exact Age in Years, Months & Days',
    description:
      'Calculate exact age from a date of birth in years, months and days, plus total days, weeks and the countdown to the next birthday.',
    keywords: ['age', 'how old', 'birthday', 'date of birth', 'born', 'years old', 'calculate age', 'next birthday'],
    intro:
      'Find your exact age, or anyone\'s, in years, months and days. You will also see total months, weeks and days lived, the weekday you were born and how long until the next birthday.',
    howTo: [
      'Enter the date of birth.',
      'The age is calculated as of today. Change the second date to find an age on any other day.',
      'Copy the result if you need it for a form or message.',
    ],
    faqs: [
      {
        q: 'How is age calculated?',
        a: 'We count full years since the birth date, then full months, then the remaining days. If a month is shorter, for example a birthday on the 31st, the month ends on its last day.',
      },
      {
        q: 'What about birthdays on 29 February?',
        a: 'In years without 29 February, the birthday is counted on 28 February. Some countries use 1 March for legal purposes, so check if it matters.',
      },
      {
        q: 'Is my date of birth stored?',
        a: 'No. Everything is calculated in your browser and nothing is sent anywhere.',
      },
    ],
    related: ['date-difference-calculator', 'countdown-calculator', 'return-deadline-calculator'],
  },
  {
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    category: 'time-dates',
    icon: 'CalendarRange',
    popular: false,
    added: '2026-12-09',
    short: 'Days, weeks and weekdays between two dates.',
    title: 'Date Difference Calculator – Days Between Two Dates',
    description:
      'Count the days between two dates, including weeks, months and years, and the number of weekdays (Monday to Friday). Optionally include the end date.',
    keywords: ['days between', 'date difference', 'how many days', 'between dates', 'count days', 'weekdays', 'business days', 'working days', 'duration', 'weeks between'],
    intro:
      'How many days until the holiday, or since you started your job? Pick two dates to see the difference in days, weeks, months and years, plus the number of weekdays.',
    howTo: [
      'Choose a start date and an end date.',
      'Tick "Include end date" if both days should count, for example for a hotel stay or leave request.',
      'See the difference in several formats, including weekdays from Monday to Friday.',
    ],
    faqs: [
      {
        q: 'Should I include the end date?',
        a: 'If you are counting days of something that happens on both dates, like a 3-day event from Monday to Wednesday, include it. If you are counting time between two moments, like days until a deadline, leave it off.',
      },
      {
        q: 'Do weekdays include public holidays?',
        a: 'Weekdays here are simply Monday to Friday. Public holidays differ by country and region, so subtract any that apply to you.',
      },
      {
        q: 'Can the end date be before the start date?',
        a: 'Yes. The dates are swapped automatically and you will see a note.',
      },
    ],
    related: ['age-calculator', 'countdown-calculator', 'working-hours-calculator'],
  },
  {
    slug: 'countdown-calculator',
    name: 'Countdown Calculator',
    category: 'time-dates',
    icon: 'Hourglass',
    popular: false,
    added: '2026-12-09',
    short: 'A live countdown to any date and time.',
    title: 'Countdown Calculator – Live Countdown to Any Date',
    description:
      'Create a live countdown to a birthday, holiday, wedding or deadline. See the days, hours, minutes and seconds left. Your countdowns are saved on your device.',
    keywords: ['countdown', 'how long until', 'days until', 'time until', 'timer', 'event', 'holiday', 'wedding', 'christmas', 'new year', 'days left'],
    intro:
      'Count down to anything: a holiday, a wedding or a launch. Add an event with its date and time and watch the days, hours, minutes and seconds tick down. Your events are saved in this browser.',
    howTo: [
      'Give your event a name.',
      'Pick the date and, optionally, the time.',
      'Press "Add countdown". It is saved on this device, so it is still here when you come back.',
    ],
    faqs: [
      {
        q: 'Which time zone is used?',
        a: 'Your device\'s local time zone.',
      },
      {
        q: 'Are my countdowns saved?',
        a: 'Yes, in your browser\'s local storage on this device only. They are not uploaded anywhere. Clearing your browser data removes them.',
      },
      {
        q: 'What happens when the date passes?',
        a: 'The countdown shows that the event has arrived and how long ago it was.',
      },
    ],
    related: ['date-difference-calculator', 'age-calculator', 'return-deadline-calculator'],
  },
  {
    slug: 'return-deadline-calculator',
    name: 'Return Deadline Calculator',
    category: 'time-dates',
    icon: 'PackageX',
    popular: true,
    added: '2026-12-09',
    short: 'Know the last day to return a purchase.',
    title: 'Return Deadline Calculator – Last Day to Return an Item',
    description:
      'Find the last day you can return a purchase. Enter the purchase or delivery date and the return window to get the deadline and days left. Add it to your calendar.',
    keywords: ['return', 'return deadline', 'refund', 'return policy', 'return window', 'last day to return', 'exchange', 'warranty', 'purchase', 'delivery', 'days to return'],
    intro:
      'Never miss a refund again. Enter when you bought or received an item and how long the shop gives you to return it. You get the exact last day, how many days are left and a calendar reminder.',
    howTo: [
      'Enter the purchase or delivery date. Check the shop\'s policy for which one counts.',
      'Choose the return window, such as 14, 30 or 60 days, or type your own.',
      'See the last day to return it and how many days are left.',
      'Download a calendar reminder so you do not forget.',
    ],
    faqs: [
      {
        q: 'Does the return window start on the purchase day?',
        a: 'Usually the window starts the day after purchase or delivery, so "30 days" from 1 June ends on 1 July. This calculator uses that common rule. Always check the shop\'s own policy.',
      },
      {
        q: 'What does the calendar reminder do?',
        a: 'It downloads a small .ics file that you can open with Google Calendar, Apple Calendar or Outlook. It adds an all-day event on the deadline with a reminder two days before.',
      },
      {
        q: 'What is the EU right to cancel online orders?',
        a: 'In the EU and UK, you usually have 14 days from delivery to cancel most online purchases. Shops can offer longer.',
      },
    ],
    related: ['date-difference-calculator', 'countdown-calculator', 'expiry-date-tracker'],
  },

  // ───────────── Daily Life ─────────────
  {
    slug: 'moving-checklist',
    name: 'Moving Checklist',
    category: 'daily-life',
    icon: 'Truck',
    popular: false,
    added: '2026-12-09',
    short: 'A step-by-step checklist for moving home.',
    title: 'Moving Checklist – Free Printable Moving House To-Do List',
    description:
      'A free interactive moving house checklist, organised week by week. Tick off tasks, add your own and track progress. Saved on your device.',
    keywords: ['moving', 'move house', 'moving house', 'relocation', 'checklist', 'to do list', 'moving day', 'packing', 'new home', 'removal'],
    intro:
      'Moving is stressful enough. This checklist breaks it into simple steps, from eight weeks before to the days after. Tick tasks off as you go, add your own, and pick up where you left off. Your progress is saved in this browser.',
    howTo: [
      'Optionally enter your moving date to see a target date for each stage.',
      'Tick tasks as you complete them. Your progress is saved automatically.',
      'Add your own tasks to any stage.',
      'Copy the remaining tasks to share them with your household.',
    ],
    faqs: [
      {
        q: 'When should I start planning a move?',
        a: 'About eight weeks before is ideal. That gives you time to book movers, give notice and sort out your belongings without rushing.',
      },
      {
        q: 'Is my checklist saved?',
        a: 'Yes, in your browser on this device. It is not uploaded anywhere. If you clear your browser data, it will be reset.',
      },
      {
        q: 'Can I print it?',
        a: 'Yes. Use your browser\'s print option, or copy the remaining tasks into a note or message.',
      },
    ],
    related: ['expiry-date-tracker', 'paint-calculator', 'countdown-calculator'],
  },
  {
    slug: 'expiry-date-tracker',
    name: 'Expiry Date Tracker',
    category: 'daily-life',
    icon: 'Package',
    popular: false,
    added: '2026-12-09',
    short: 'Keep track of food, medicine and document expiry dates.',
    title: 'Expiry Date Tracker – Track Food, Medicine & Document Expiry',
    description:
      'Track expiry dates for food, medicine, documents and subscriptions. See what expires soon at a glance. Free, private and saved on your device.',
    keywords: ['expiry', 'expiration', 'expiry date', 'expires', 'use by', 'best before', 'food', 'medicine', 'passport', 'documents', 'tracker', 'reminder', 'pantry', 'fridge'],
    intro:
      'Stop throwing away food and finding expired medicine or passports at the worst moment. Add items with their expiry dates and see what needs attention first. Everything stays on your device.',
    howTo: [
      'Type the item name and pick its expiry date.',
      'Choose a category, like Food or Documents.',
      'Items are sorted by what expires first and coloured by urgency.',
      'Remove items when you have used or renewed them.',
    ],
    faqs: [
      {
        q: 'Where is my list stored?',
        a: 'In your browser\'s local storage on this device. Nothing is uploaded. Clearing your browser data will remove the list.',
      },
      {
        q: 'What do the colours mean?',
        a: 'Red means expired, amber means it expires within 7 days, and green means it is fine for now.',
      },
      {
        q: 'What is the difference between "use by" and "best before"?',
        a: '"Use by" is about safety: do not eat food after this date. "Best before" is about quality: food is often still safe after it, but may not taste as good.',
      },
    ],
    related: ['moving-checklist', 'return-deadline-calculator', 'countdown-calculator'],
  },

  // ───────────── Work & Productivity ─────────────
  {
    slug: 'working-hours-calculator',
    name: 'Working Hours Calculator',
    category: 'work-productivity',
    icon: 'Clock',
    popular: true,
    added: '2026-12-09',
    short: 'Add up your weekly hours and pay.',
    title: 'Working Hours Calculator – Weekly Timesheet & Pay Calculator',
    description:
      'Calculate hours worked each day and the weekly total, minus breaks. Handles overnight shifts and shows your pay at an hourly rate. Free timesheet calculator.',
    keywords: ['working hours', 'hours worked', 'timesheet', 'time card', 'work hours', 'shift', 'clock in', 'overtime', 'hourly pay', 'wage', 'break', 'weekly hours'],
    intro:
      'Fill in your start time, finish time and breaks for each day, and get your daily and weekly totals in hours and minutes and as decimals. Add an hourly rate to see your pay.',
    howTo: [
      'For each day you worked, enter the start and finish time.',
      'Enter your unpaid break in minutes.',
      'Leave days you did not work empty.',
      'Add your hourly rate to see your pay for the week.',
    ],
    faqs: [
      {
        q: 'What about night shifts?',
        a: 'If your finish time is earlier than your start time, the shift is treated as finishing the next day. For example, 22:00 to 06:00 is 8 hours.',
      },
      {
        q: 'What are decimal hours?',
        a: 'Payroll systems often use decimals. 7 hours 30 minutes is 7.5 hours, and 7 hours 45 minutes is 7.75 hours.',
      },
      {
        q: 'Is my timesheet saved?',
        a: 'Yes, in this browser, so you can fill it in through the week. Use Reset to start a new week.',
      },
    ],
    related: ['date-difference-calculator', 'electricity-cost-calculator', 'countdown-calculator'],
  },

  // ───────────── Travel ─────────────
  {
    slug: 'trip-budget-calculator',
    name: 'Trip Budget Calculator',
    category: 'travel',
    icon: 'Plane',
    popular: true,
    added: '2026-12-09',
    short: 'Plan the total cost of a trip, per person and per day.',
    title: 'Trip Budget Calculator – Plan Your Travel Costs',
    description:
      'Estimate the total cost of a trip, including travel, accommodation, food and activities. See the cost per person and per day, with a safety buffer.',
    keywords: ['trip', 'travel', 'budget', 'holiday', 'vacation', 'cost of trip', 'travel budget', 'hotel', 'flights', 'per person', 'backpacking'],
    intro:
      'Add up the real cost of your next trip before you book. Enter your travel, accommodation, food and activity costs, and see the total, the cost per person and per day, including a buffer for surprises.',
    howTo: [
      'Enter the number of travellers and nights.',
      'Add the cost of getting there, and the accommodation price per night.',
      'Estimate daily food and local transport per person, plus any activities.',
      'Add a buffer, like 10%, for unexpected costs.',
    ],
    faqs: [
      {
        q: 'How many days does the trip have?',
        a: 'We use nights for accommodation and nights + 1 for daily costs like food, because a 3-night trip usually has 4 days.',
      },
      {
        q: 'How much buffer should I add?',
        a: '10–15% is a sensible cushion for most trips. Add more for long or adventurous trips.',
      },
      {
        q: 'Is the accommodation price per person?',
        a: 'No, it is per night for the whole group, which is how hotels and rentals are usually priced.',
      },
    ],
    related: ['bill-splitter', 'tip-calculator', 'countdown-calculator'],
  },

  // ───────────── Files & Images ─────────────
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    category: 'files-images',
    icon: 'ImageDown',
    popular: true,
    added: '2026-12-09',
    short: 'Make photos smaller, privately in your browser.',
    title: 'Image Compressor – Reduce Image File Size Online, Privately',
    description:
      'Compress JPG, PNG and WebP images in your browser. Reduce file size and resize photos without uploading them anywhere. Free and private.',
    keywords: ['compress', 'image', 'photo', 'picture', 'reduce size', 'shrink', 'resize', 'jpg', 'jpeg', 'png', 'webp', 'file size', 'optimize', 'compress image', 'smaller'],
    intro:
      'Need a smaller photo for an email, form or website? Drop your images here to shrink them. Everything happens in your browser, so your photos never leave your device.',
    howTo: [
      'Click to choose images, or drag and drop them into the box.',
      'Choose a format, a quality level and an optional maximum width.',
      'Compare the original and new size.',
      'Download each compressed image.',
    ],
    faqs: [
      {
        q: 'Are my images uploaded?',
        a: 'No. Images are compressed by your own browser and never leave your device. You can even use this tool offline once the page has loaded.',
      },
      {
        q: 'Which format should I choose?',
        a: 'WebP usually gives the smallest files and works in all modern browsers. Choose JPEG if the place you are uploading to does not accept WebP.',
      },
      {
        q: 'Why did my image get bigger?',
        a: 'Some images are already well compressed, and simple graphics are often smaller as PNG. If the new file is not smaller, keep your original.',
      },
      {
        q: 'What happens to transparent backgrounds?',
        a: 'JPEG does not support transparency, so transparent areas become white. Choose WebP to keep transparency.',
      },
    ],
    related: ['trip-budget-calculator', 'moving-checklist', 'unit-price-comparison'],
  },
];

// Only tools that have a working component are shown on the site.
export const tools = allTools.filter((t) => toolComponents[t.slug]);

export const getTool = (slug) => tools.find((t) => t.slug === slug);
export const toolsInCategory = (categorySlug) => tools.filter((t) => t.category === categorySlug);
export const popularTools = () => tools.filter((t) => t.popular);
export const recentTools = (n = 6) =>
  [...tools].sort((a, b) => b.added.localeCompare(a.added) || tools.indexOf(b) - tools.indexOf(a)).slice(0, n);
