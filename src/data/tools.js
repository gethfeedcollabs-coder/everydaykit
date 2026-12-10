// Every tool's name, page text, SEO text and search keywords live here.
// The working calculator for each tool is in src/tools/ (see src/tools/index.js).
import { toolComponents } from '../tools/index.js';
import { categories } from './categories.js';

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
  // ───────────── Health & Fitness ─────────────
  {
    slug: 'calorie-calculator',
    name: 'Calorie Calculator',
    category: 'health-fitness',
    icon: 'Flame',
    popular: true,
    added: '2026-12-10',
    short: 'How many calories a day to lose, keep or gain weight.',
    title: 'Calorie Calculator – Daily Calories to Lose or Maintain Weight',
    description:
      'Free calorie calculator. Enter your age, height, weight and activity level to see how many calories you need a day to maintain, lose or gain weight. Metric and US units.',
    keywords: ['calorie', 'calories', 'kcal', 'tdee', 'bmr', 'maintenance calories', 'calorie deficit', 'diet', 'lose weight', 'weight loss', 'gain weight', 'how many calories', 'energy', 'food', 'cut', 'bulk'],
    intro:
      'Find out how many calories your body uses in a normal day, and how much to eat to lose, keep or gain weight at a steady pace. It uses the Mifflin-St Jeor formula, the one most dietitians start with.',
    howTo: [
      'Choose metric or US units.',
      'Enter your sex, age, height and weight.',
      'Pick how active you are on a typical week.',
      'See your maintenance calories and daily targets for losing or gaining weight.',
    ],
    faqs: [
      {
        q: 'How is this calculated?',
        a: 'First it estimates the calories your body burns at rest (your BMR) with the Mifflin-St Jeor formula. Then it multiplies that by your activity level to get your daily total, often called TDEE or maintenance calories.',
      },
      {
        q: 'How much should I eat to lose 0.5 kg (1 lb) a week?',
        a: 'About 550 calories a day less than your maintenance number. Losing 1 kg of body fat takes roughly 7,700 calories, so a 550 calorie gap each day adds up to about 0.5 kg a week.',
      },
      {
        q: 'How accurate is it?',
        a: 'It is a good starting point, usually within about 10% for most people. Track your weight for 2 to 3 weeks and adjust by 100 to 200 calories if you are not moving in the direction you want.',
      },
      {
        q: 'Why are some targets marked "too low"?',
        a: 'Eating under about 1,200 calories a day (women) or 1,500 (men) makes it hard to get enough nutrients and is best done with a doctor. Choose a slower weekly goal instead.',
      },
    ],
    related: ['protein-calculator', 'weight-loss-tracker', 'bmi-calculator'],
  },
  {
    slug: 'protein-calculator',
    name: 'Protein Calculator',
    category: 'health-fitness',
    icon: 'Egg',
    popular: true,
    added: '2026-12-10',
    short: 'How much protein to eat a day, and per meal.',
    title: 'Protein Calculator – How Much Protein Do I Need a Day?',
    description:
      'Free protein calculator. Enter your weight and goal (general health, exercise, weight loss or muscle building) to see how many grams of protein you need per day and per meal.',
    keywords: ['protein', 'protein intake', 'grams of protein', 'how much protein', 'muscle', 'gym', 'macros', 'diet', 'high protein', 'weight loss', 'bodybuilding', 'nutrition', 'meal'],
    intro:
      'Protein keeps you full and helps your muscles recover, but how much do you actually need? Enter your weight and goal to get a daily range in grams, split across your meals, with everyday foods to show what it looks like.',
    howTo: [
      'Choose metric or US units and enter your weight.',
      'Pick the goal that fits you best.',
      'Choose how many meals you usually eat a day.',
      'See your daily protein range, the amount per meal, and food examples.',
    ],
    faqs: [
      {
        q: 'How much protein do I need a day?',
        a: 'The basic guideline for adults is 0.8 g per kg of body weight. People who exercise regularly often do better with 1.2 to 1.6 g per kg, and people building muscle or losing weight with 1.6 to 2.2 g per kg.',
      },
      {
        q: 'Why does losing weight need more protein?',
        a: 'When you eat less, extra protein helps you keep muscle and feel full, so more of the weight you lose comes from fat.',
      },
      {
        q: 'Is it better to spread protein across meals?',
        a: 'Yes. Most people do well with 20 to 40 g at each meal rather than most of it at dinner.',
      },
      {
        q: 'Is a high-protein diet safe?',
        a: 'For healthy people, intakes up to about 2 g per kg are generally considered safe. If you have kidney disease or another condition, ask your doctor first.',
      },
    ],
    related: ['calorie-calculator', 'water-intake-calculator', 'weight-loss-tracker'],
  },
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    category: 'health-fitness',
    icon: 'Gauge',
    popular: false,
    added: '2026-12-10',
    short: 'Check your BMI and healthy weight range.',
    title: 'BMI Calculator – Body Mass Index & Healthy Weight Range',
    description:
      'Free BMI calculator for adults. Enter your height and weight in metric or US units to see your body mass index, what it means, and the healthy weight range for your height.',
    keywords: ['bmi', 'body mass index', 'healthy weight', 'ideal weight', 'overweight', 'underweight', 'obese', 'weight for height', 'height', 'weight'],
    intro:
      'BMI compares your weight with your height. It is a quick, rough check, and this calculator also shows the weight range that counts as healthy for your height.',
    howTo: [
      'Choose metric or US units.',
      'Enter your height and weight.',
      'See your BMI, its category, and the healthy weight range for your height.',
    ],
    faqs: [
      {
        q: 'What is a healthy BMI?',
        a: 'For adults, 18.5 to 24.9 is called a healthy weight. Under 18.5 is underweight, 25 to 29.9 is overweight, and 30 or more is obesity.',
      },
      {
        q: 'How is BMI calculated?',
        a: 'Weight in kilograms divided by height in metres squared. For example, 70 kg and 1.75 m gives 70 ÷ (1.75 × 1.75) = 22.9.',
      },
      {
        q: 'Is BMI accurate for everyone?',
        a: 'No. It does not tell muscle from fat, so very muscular people can score high. Some groups, including many people of Asian background, may have health risks at a lower BMI. Waist size is a useful second check.',
      },
      {
        q: 'Can children use this?',
        a: 'No. Children and teenagers need BMI-for-age charts, because a healthy BMI changes as they grow. This tool is for adults aged 18 and over.',
      },
    ],
    related: ['calorie-calculator', 'weight-loss-tracker', 'protein-calculator'],
  },
  {
    slug: 'water-intake-calculator',
    name: 'Water Intake Calculator',
    category: 'health-fitness',
    icon: 'GlassWater',
    popular: false,
    added: '2026-12-10',
    short: 'How much water to drink today.',
    title: 'Water Intake Calculator – How Much Water Should I Drink a Day?',
    description:
      'Free water intake calculator. Enter your weight, exercise and the weather to see how much water to drink a day, in litres, ounces and glasses.',
    keywords: ['water', 'water intake', 'hydration', 'drink', 'drinking water', 'how much water', 'litres', 'liters', 'glasses of water', 'dehydration', 'fluid', 'ounces'],
    intro:
      'Forget the one-size "8 glasses" rule. This estimate is based on your body weight, adds extra for exercise and hot weather, and shows the answer in litres, ounces and glasses.',
    howTo: [
      'Choose metric or US units and enter your weight.',
      'Add how many minutes you exercise today.',
      'Tick the box if it is hot or humid.',
      'See how much to drink and how many glasses that is.',
    ],
    faqs: [
      {
        q: 'How is this worked out?',
        a: 'About 33 ml per kg of body weight (roughly half an ounce per pound), plus about 350 ml (12 oz) for every 30 minutes of exercise and 500 ml (17 oz) extra in hot weather.',
      },
      {
        q: 'Do tea, coffee and food count?',
        a: 'Yes. All drinks count, including tea and coffee, and about a fifth of the water most people get comes from food such as fruit, vegetables and soup.',
      },
      {
        q: 'How can I tell if I am drinking enough?',
        a: 'Pale yellow urine and rarely feeling thirsty are good signs. Dark yellow urine, headaches and tiredness can mean you need more.',
      },
      {
        q: 'Can I drink too much water?',
        a: 'It is rare, but drinking very large amounts quickly can be dangerous. Spread your water through the day. If you have heart or kidney problems, follow your doctor\'s advice on fluids.',
      },
    ],
    related: ['protein-calculator', 'calorie-calculator', 'bmi-calculator'],
  },
  {
    slug: 'weight-loss-tracker',
    name: 'Weight Loss Tracker',
    category: 'health-fitness',
    icon: 'TrendingDown',
    popular: true,
    added: '2026-12-10',
    short: 'Log your weigh-ins and see your journey to your goal.',
    title: 'Weight Loss Tracker – Log Your Weight & Track Progress to Your Goal',
    description:
      'Free, private weight loss tracker. Log your weight, set a goal, and see a chart of your progress, your average weekly change and when you will reach your goal. No sign-up.',
    keywords: ['weight loss', 'weight tracker', 'weight log', 'weight journey', 'lose weight', 'goal weight', 'progress', 'weigh in', 'diet tracker', 'weight chart', 'weight gain'],
    intro:
      'Keep a simple log of your weigh-ins and watch your progress. Set a goal weight to see how far you have come, your average change each week, and the date you will reach your goal at your current pace. Everything stays on your device.',
    howTo: [
      'Choose kg or lb and type your goal weight.',
      'Add a weigh-in with today\'s date and your weight.',
      'Come back and add a new weigh-in every few days or once a week.',
      'See your chart, progress, weekly average and expected goal date.',
    ],
    faqs: [
      {
        q: 'Is my weight data private?',
        a: 'Yes. Your weigh-ins are saved only in this browser on this device. Nothing is uploaded, and there is no account. Clearing your browser data will delete them.',
      },
      {
        q: 'How often should I weigh myself?',
        a: 'Once a week, or a few times a week at the same time of day, is plenty. Weight goes up and down by 1 to 2 kg (2 to 4 lb) from day to day because of water and food, so look at the trend, not single days.',
      },
      {
        q: 'How is the goal date worked out?',
        a: 'The tracker draws a straight trend line through all your weigh-ins to find your average change per week, then works out when that pace would reach your goal. It updates every time you add a weigh-in.',
      },
      {
        q: 'What is a healthy rate of weight loss?',
        a: 'Most guidance suggests about 0.5 to 1 kg (1 to 2 lb) a week. Faster loss is harder to keep up and more likely to come back.',
      },
    ],
    related: ['calorie-calculator', 'protein-calculator', 'bmi-calculator'],
  },
  // ───────────── Batch: global everyday tools ─────────────
  {
    slug: 'currency-converter',
    name: 'Currency Converter',
    category: 'shopping-money',
    icon: 'Coins',
    popular: true,
    added: '2026-12-10',
    short: 'Convert between 160+ currencies at today’s rate.',
    title: 'Currency Converter – Live Exchange Rates for 160+ Currencies',
    description:
      'Free currency converter with daily exchange rates for over 160 currencies, including USD, EUR, GBP, CAD, INR and AUD. Fast, simple and works on any device.',
    keywords: ['currency', 'currency converter', 'exchange rate', 'convert money', 'forex', 'usd', 'eur', 'cad', 'inr', 'gbp', 'dollar', 'euro', 'rupee', 'pound', 'money converter', 'fx'],
    intro:
      'Find out what your money is worth in another currency. Rates update every day from a free exchange rate service, and a quick table shows common amounts so you can compare prices while you shop or travel.',
    howTo: [
      'Type the amount you want to convert.',
      'Choose the currency you have and the one you want.',
      'Tap the swap button to flip them.',
      'See the converted amount and a table of common amounts.',
    ],
    faqs: [
      { q: 'Where do the exchange rates come from?', a: 'From Exchange Rate API, a free service that publishes mid-market rates once a day. The time of the last update is shown under the result.' },
      { q: 'Why is my bank’s rate different?', a: 'This tool shows the mid-market rate, which is halfway between buying and selling prices. Banks, card providers and exchange counters usually add 1–3% or a fixed fee on top.' },
      { q: 'Does it work offline?', a: 'Yes, once you have opened it. The last rates are saved on your device and used if you lose your connection.' },
      { q: 'Is my amount sent anywhere?', a: 'No. Your browser downloads the list of rates and does the maths on your device. The amount you type never leaves it.' },
    ],
    related: ['tip-calculator', 'trip-budget-calculator', 'percentage-calculator'],
  },
  {
    slug: 'loan-calculator',
    name: 'Loan & EMI Calculator',
    category: 'shopping-money',
    icon: 'Landmark',
    popular: true,
    added: '2026-12-10',
    short: 'Monthly payment (EMI), total interest and payoff plan.',
    title: 'Loan Calculator – Monthly Payment, EMI & Total Interest',
    description:
      'Free loan and EMI calculator. Enter the amount, interest rate and term to see your monthly payment, total interest and a year-by-year schedule. Works for car, personal and student loans.',
    keywords: ['loan', 'loan calculator', 'emi', 'emi calculator', 'monthly payment', 'interest', 'car loan', 'auto loan', 'personal loan', 'student loan', 'amortization', 'repayment', 'borrow', 'finance'],
    intro:
      'See what a loan really costs before you sign. Enter the amount, interest rate and term to get your monthly payment (called EMI in India), the total interest, and how much you save by paying a little extra each month.',
    howTo: [
      'Choose your currency and enter the loan amount.',
      'Enter the yearly interest rate and the term in years.',
      'Optionally add an extra monthly payment.',
      'See your monthly payment, total interest and a yearly schedule.',
    ],
    faqs: [
      { q: 'How is the monthly payment worked out?', a: 'It uses the standard amortization formula: payment = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r the monthly interest rate and n the number of months. Banks in India call this the EMI.' },
      { q: 'What does an extra payment do?', a: 'Every extra amount goes straight to the balance, so you pay less interest and finish sooner. The calculator shows how many years earlier you finish and how much interest you save.' },
      { q: 'Does this include fees or insurance?', a: 'No. It shows the loan payment only. Add any processing fees, insurance or taxes your lender charges separately.' },
    ],
    related: ['mortgage-calculator', 'compound-interest-calculator', 'percentage-calculator'],
  },
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    category: 'shopping-money',
    icon: 'House',
    popular: true,
    added: '2026-12-10',
    short: 'Monthly mortgage payment with your down payment.',
    title: 'Mortgage Calculator – Monthly Payment, Down Payment & Interest',
    description:
      'Free mortgage calculator. Enter the home price, down payment, interest rate and amortization period to see your monthly payment, total interest and how extra payments help.',
    keywords: ['mortgage', 'mortgage calculator', 'home loan', 'house', 'down payment', 'monthly payment', 'amortization', 'interest rate', 'mortgage payment', 'buy a house', 'home'],
    intro:
      'Work out your monthly mortgage payment in seconds. Enter the home price and your down payment, add the interest rate and amortization period, and see the total interest and a year-by-year breakdown.',
    howTo: [
      'Choose your currency and enter the home price.',
      'Enter your down payment as a percentage.',
      'Enter the interest rate and how many years you will take to repay.',
      'See your monthly payment, total interest and yearly balance.',
    ],
    faqs: [
      { q: 'What is an amortization period?', a: 'It is the total number of years it takes to pay off the mortgage. 25 years is common in Canada and 30 years in the US. A shorter period means higher payments but much less interest.' },
      { q: 'Does this include property tax and insurance?', a: 'No. It shows principal and interest only. Property tax, home insurance and mortgage default insurance (such as CMHC in Canada or PMI in the US) are extra.' },
      { q: 'Is interest calculated the same way in every country?', a: 'This tool compounds interest monthly, the most common method. Canadian fixed-rate mortgages compound twice a year by law, which makes the real payment slightly lower than shown, usually by less than 1%.' },
    ],
    related: ['loan-calculator', 'compound-interest-calculator', 'moving-checklist'],
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    category: 'shopping-money',
    icon: 'PiggyBank',
    popular: false,
    added: '2026-12-10',
    short: 'See how your savings grow with interest over time.',
    title: 'Compound Interest Calculator – Savings & Investment Growth',
    description:
      'Free compound interest calculator. Enter a starting amount, monthly deposits, interest rate and years to see how much your savings or investments could grow, with a year-by-year chart.',
    keywords: ['compound interest', 'savings', 'investment', 'interest calculator', 'savings calculator', 'sip', 'sip calculator', 'grow money', 'retirement', 'deposit', 'returns', 'fd', 'invest'],
    intro:
      'Small amounts add up. See how a starting sum and regular monthly deposits grow when interest earns interest. It works for savings accounts, deposits, and long-term investing plans like a SIP.',
    howTo: [
      'Enter your starting amount and how much you add each month.',
      'Enter the yearly interest rate or expected return.',
      'Choose how many years, and how often interest is added.',
      'See the final balance, how much is interest, and a yearly chart.',
    ],
    faqs: [
      { q: 'What is compound interest?', a: 'It is interest earned on both your deposits and the interest already added. Over many years it makes savings grow much faster than simple interest.' },
      { q: 'Can I use this as a SIP calculator?', a: 'Yes. Leave the starting amount at 0, enter your monthly SIP as the monthly deposit and your expected yearly return as the rate. Real returns from investments go up and down, so treat the result as an estimate.' },
      { q: 'Does it include tax or inflation?', a: 'No. Taxes on interest and the effect of inflation are not included.' },
    ],
    related: ['loan-calculator', 'mortgage-calculator', 'percentage-calculator'],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    category: 'daily-life',
    icon: 'BadgePercent',
    popular: true,
    added: '2026-12-10',
    short: 'Percent of a number, percent change and more.',
    title: 'Percentage Calculator – Percent of, Percent Change & Increase',
    description:
      'Free percentage calculator. Find X% of a number, what percent one number is of another, the percentage change between two numbers, and increase or decrease by a percentage.',
    keywords: ['percentage', 'percent', 'percentage calculator', 'percent of', 'percent change', 'percentage increase', 'percentage decrease', 'what percent', 'how to calculate percentage', 'marks', '%'],
    intro:
      'Four everyday percentage questions in one place: what is 20% of 150, what percent is 30 of 150, how much did a price go up, and what is a number plus or minus a percentage. Answers appear as you type.',
    howTo: [
      'Pick the question that matches yours.',
      'Type the two numbers in that row.',
      'The answer appears right below.',
    ],
    faqs: [
      { q: 'How do I calculate a percentage of a number?', a: 'Multiply the number by the percentage and divide by 100. For example, 20% of 150 is 150 × 20 ÷ 100 = 30.' },
      { q: 'How do I work out a percentage change?', a: 'Subtract the old value from the new value, divide by the old value, and multiply by 100. Going from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% more.' },
      { q: 'How do I find my exam percentage?', a: 'Use "X is what percent of Y". Enter the marks you got as X and the total marks as Y. 45 out of 60 is 75%.' },
    ],
    related: ['discount-calculator', 'tip-calculator', 'unit-converter'],
  },
  {
    slug: 'unit-converter',
    name: 'Unit Converter',
    category: 'daily-life',
    icon: 'Ruler',
    popular: true,
    added: '2026-12-10',
    short: 'cm to inches, kg to lbs, cups to ml and more.',
    title: 'Unit Converter – cm to Inches, kg to lbs, °C to °F, Cups to ml',
    description:
      'Free unit converter for length, weight, cooking measures, temperature, area and speed. Convert cm to inches, kg to lbs, cups to ml, Celsius to Fahrenheit and more, metric and imperial.',
    keywords: ['unit converter', 'convert', 'conversion', 'cm to inches', 'inches to cm', 'kg to lbs', 'lbs to kg', 'celsius to fahrenheit', 'fahrenheit', 'cups to ml', 'ounces', 'grams', 'feet', 'metres', 'miles', 'km', 'metric', 'imperial', 'measurement', 'tablespoon', 'teaspoon'],
    intro:
      'Switch between metric and imperial in a tap. Length, weight, cooking measures, temperature, area and speed are all here, and every answer also shows the value in all the other units.',
    howTo: [
      'Choose what you are converting, such as length or weight.',
      'Type a number and pick the units to convert from and to.',
      'Tap the swap button to reverse the conversion.',
      'See the answer, plus the same value in every other unit.',
    ],
    faqs: [
      { q: 'How many centimetres are in an inch?', a: 'Exactly 2.54 cm. To turn centimetres into inches, divide by 2.54.' },
      { q: 'How do I convert kg to pounds?', a: 'Multiply by 2.2046. For example, 70 kg is about 154.3 lb.' },
      { q: 'How do I convert Celsius to Fahrenheit?', a: 'Multiply by 9, divide by 5, then add 32. So 20 °C is 68 °F.' },
      { q: 'Which cup size does this use?', a: 'US cups (236.6 ml) by default, and there is a metric cup (250 ml) option, which is used in Canada, Australia and the UK.' },
    ],
    related: ['percentage-calculator', 'paint-calculator', 'currency-converter'],
  },
  {
    slug: 'timer',
    name: 'Online Timer',
    category: 'time-dates',
    icon: 'AlarmClock',
    popular: true,
    added: '2026-12-10',
    short: 'A simple countdown timer with an alarm.',
    title: 'Online Timer – Free Countdown Timer with Alarm',
    description:
      'Free online timer. Set minutes or hours, start, pause and get an alarm when time is up. Quick buttons for 1, 5, 10, 25 and 60 minutes. Works on phone and computer.',
    keywords: ['timer', 'online timer', 'countdown timer', 'set a timer', 'alarm', '5 minute timer', '10 minute timer', '1 minute timer', 'kitchen timer', 'study timer', 'pomodoro', 'minutes', 'countdown'],
    intro:
      'Set a timer in one tap. Pick a quick time or type your own, start it, and an alarm sounds when time is up. The time also shows in the browser tab so you can keep working in another tab.',
    howTo: [
      'Tap a quick time, or type hours, minutes and seconds.',
      'Press Start.',
      'Pause or reset whenever you like.',
      'An alarm sounds and the screen says "Time’s up!" when it ends.',
    ],
    faqs: [
      { q: 'Will the alarm work if I switch tabs?', a: 'Yes. The timer keeps counting in the background and the remaining time shows in the tab title. Keep the tab open and your sound on.' },
      { q: 'Can I use it for the Pomodoro technique?', a: 'Yes. Use the 25 minute button for focus time and the 5 minute button for breaks.' },
      { q: 'What is the longest timer I can set?', a: 'Up to 99 hours, 59 minutes and 59 seconds.' },
    ],
    related: ['stopwatch', 'countdown-calculator', 'working-hours-calculator'],
  },
  {
    slug: 'stopwatch',
    name: 'Stopwatch',
    category: 'time-dates',
    icon: 'Timer',
    popular: false,
    added: '2026-12-10',
    short: 'Start, stop and time laps to the hundredth.',
    title: 'Online Stopwatch – Free Stopwatch with Laps',
    description:
      'Free online stopwatch with lap times. Start, stop and resume, record laps, and see your fastest and slowest lap. Accurate to a hundredth of a second.',
    keywords: ['stopwatch', 'stop watch', 'online stopwatch', 'lap timer', 'laps', 'time', 'running', 'chronometer', 'seconds', 'count up'],
    intro:
      'A clean, accurate stopwatch for workouts, races, cooking or games. Record laps to compare splits, with your fastest and slowest lap highlighted.',
    howTo: [
      'Press Start.',
      'Press Lap to record a split while it runs.',
      'Press Stop to pause, then Resume or Reset.',
      'Copy your times to share or keep them.',
    ],
    faqs: [
      { q: 'How accurate is it?', a: 'It uses your device’s clock and shows hundredths of a second. It stays accurate even if you switch tabs, because it measures real elapsed time.' },
      { q: 'Are my lap times saved?', a: 'No. They disappear when you reset or close the page. Use Copy times to keep them.' },
    ],
    related: ['timer', 'working-hours-calculator', 'countdown-calculator'],
  },
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    category: 'files-images',
    icon: 'QrCode',
    popular: true,
    added: '2026-12-10',
    short: 'Free QR codes for links, Wi-Fi and more. No sign-up.',
    title: 'QR Code Generator – Free, No Sign-up, Never Expires',
    description:
      'Free QR code generator for website links, Wi-Fi, text, email and phone numbers. Download as PNG or SVG. No sign-up, no watermark, and the codes never expire.',
    keywords: ['qr code', 'qr code generator', 'qr', 'make a qr code', 'create qr code', 'wifi qr code', 'qr generator', 'free qr code', 'barcode', 'link to qr'],
    intro:
      'Make a QR code for a link, your Wi-Fi, a message, an email or a phone number. It is made right in your browser, so there is no sign-up, no tracking link in between, and it never expires.',
    howTo: [
      'Choose what the QR code is for, such as a website link or Wi-Fi.',
      'Fill in the details.',
      'Pick a colour if you like.',
      'Download it as PNG for sharing or SVG for printing.',
    ],
    faqs: [
      { q: 'Do these QR codes expire?', a: 'No. The link or text is stored inside the code itself, not on a server, so it works forever.' },
      { q: 'Can people scan my Wi-Fi QR code to join?', a: 'Yes. Most phone cameras offer to join the network straight away. Anyone who can see the code can join, so only show it to people you trust.' },
      { q: 'PNG or SVG?', a: 'PNG works everywhere for sharing. SVG stays sharp at any size, so it is best for print and design.' },
    ],
    related: ['password-generator', 'image-compressor', 'unit-converter'],
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    category: 'work-productivity',
    icon: 'KeyRound',
    popular: false,
    added: '2026-12-10',
    short: 'Strong random passwords, made on your device.',
    title: 'Password Generator – Strong, Random & Secure Passwords',
    description:
      'Free strong password generator. Choose the length and characters and get a secure random password made on your own device. Nothing is sent or saved.',
    keywords: ['password', 'password generator', 'strong password', 'random password', 'secure password', 'generate password', 'passphrase', 'security'],
    intro:
      'Get a strong, random password in one click. It is created by your browser’s secure random generator and never leaves your device.',
    howTo: [
      'Choose the length with the slider.',
      'Tick the kinds of characters you want.',
      'Copy the password, or click New password for another.',
    ],
    faqs: [
      { q: 'Is it safe to use an online password generator?', a: 'This one makes passwords on your own device with the browser’s cryptographic random generator. Nothing is sent over the internet or stored.' },
      { q: 'How long should my password be?', a: 'At least 12 characters, and 16 or more for important accounts like email and banking. Length matters more than symbols.' },
      { q: 'How do I remember all these passwords?', a: 'Use a password manager, such as the one built into your phone or browser. It remembers them for you, so every account can have its own strong password.' },
    ],
    related: ['qr-code-generator', 'working-hours-calculator', 'unit-converter'],
  },
];

// How many people search Google for each tool every month: the average of the last 12 months, worldwide.
// Source: Google Ads keyword data as shown on rankhero.com (Nov 2025 to Oct 2026), checked Dec 2026.
// Tools are listed most-searched first everywhere on the site.
// "US" means only a US figure was available (Semrush, Oct 2026), so the worldwide number is likely higher.
// "est." means there is no public number yet and this is our best estimate. Update them any time.
export const MONTHLY_SEARCHES = {
  timer: 10700000, // "timer"
  'bmi-calculator': 7600000,
  stopwatch: 4500000,
  'mortgage-calculator': 3800000,
  'currency-converter': 3350000, // US
  'image-compressor': 2750000, // "image compressor" + "compress image"
  'qr-code-generator': 2740000, // US
  'calorie-calculator': 2200000,
  'compound-interest-calculator': 1850000,
  'percentage-calculator': 1850000,
  'loan-calculator': 1650000,
  'age-calculator': 1450000, // US "age calculator" + worldwide "age calculator by date of birth"
  'unit-converter': 1500000, // US, "cm to inches" alone
  'countdown-calculator': 1500000, // US, "how many days until christmas" (peaks Nov and Dec)
  'working-hours-calculator': 1400000, // "time calculator"
  'password-generator': 1130000,
  'tip-calculator': 720000,
  'date-difference-calculator': 450000, // est.
  'protein-calculator': 220000,
  'discount-calculator': 100000,
  'water-intake-calculator': 100000, // est.
  'bill-splitter': 100000, // est.
  'paint-calculator': 66000,
  'unit-price-comparison': 60000, // est.
  'weight-loss-tracker': 50000, // est.
  'moving-checklist': 40000, // est.
  'trip-budget-calculator': 20000, // est.
  'electricity-cost-calculator': 10500,
  'return-deadline-calculator': 10000, // est.
  'expiry-date-tracker': 10000, // est.
};
export const searches = (slug) => MONTHLY_SEARCHES[slug] || 0;

// Tools people search for more than usual in each month (0 = January), from the same
// month-by-month Google data plus well-known seasons (New Year goals, spring home buying,
// holiday shopping and travel). Shown as "Trending this month" on the homepage.
export const TRENDING_BY_MONTH = [
  ['calorie-calculator', 'weight-loss-tracker', 'bmi-calculator', 'protein-calculator'], // Jan: New Year goals
  ['paint-calculator', 'calorie-calculator', 'mortgage-calculator', 'tip-calculator'], // Feb
  ['mortgage-calculator', 'paint-calculator', 'loan-calculator', 'qr-code-generator'], // Mar: home buying starts
  ['compound-interest-calculator', 'mortgage-calculator', 'calorie-calculator', 'protein-calculator'], // Apr
  ['percentage-calculator', 'loan-calculator', 'compound-interest-calculator', 'protein-calculator'], // May
  ['protein-calculator', 'image-compressor', 'trip-budget-calculator', 'currency-converter'], // Jun: summer travel
  ['currency-converter', 'trip-budget-calculator', 'protein-calculator', 'image-compressor'], // Jul
  ['currency-converter', 'percentage-calculator', 'age-calculator', 'trip-budget-calculator'], // Aug: back to school
  ['password-generator', 'age-calculator', 'tip-calculator', 'compound-interest-calculator'], // Sep
  ['age-calculator', 'countdown-calculator', 'password-generator', 'percentage-calculator'], // Oct
  ['discount-calculator', 'countdown-calculator', 'tip-calculator', 'bill-splitter'], // Nov: Black Friday, Thanksgiving
  ['countdown-calculator', 'currency-converter', 'discount-calculator', 'image-compressor'], // Dec: holidays
];
export const trendingTools = (month) => (TRENDING_BY_MONTH[month] || []).map((s) => getTool(s)).filter(Boolean);

// Only tools that have a working component are shown on the site, most-searched first.
export const tools = allTools
  .filter((t) => toolComponents[t.slug])
  .sort((a, b) => searches(b.slug) - searches(a.slug));

export const getTool = (slug) => tools.find((t) => t.slug === slug);
export const toolsInCategory = (categorySlug) => tools.filter((t) => t.category === categorySlug);
export const popularTools = () => tools.slice(0, 8);
export const recentTools = (n = 6) =>
  [...tools].sort((a, b) => b.added.localeCompare(a.added) || tools.indexOf(b) - tools.indexOf(a)).slice(0, n);

// Categories ordered by how many people search for their tools. Empty categories go last.
export const rankedCategories = () =>
  [...categories].sort(
    (a, b) =>
      toolsInCategory(b.slug).reduce((n, t) => n + searches(t.slug), 0) - toolsInCategory(a.slug).reduce((n, t) => n + searches(t.slug), 0),
  );
