// ── DATA STORE ──
const AppData = {
  baby: { name: 'Aarav', age: '3 months', emoji: '👶' },
  checkin: { sleep: null, feeding: null }, // 'good','warn','bad'
  products: {
    sleep: [
      { id:'p1', name:'Organic Cotton Swaddle Wrap', brand:'LittleDreams', price:649, mrp:999, discount:35, img:'assets/sleep_product.png', tags:['BPA Free','Organic','Newborn+'], desc:'Ultra-soft GOTS-certified organic cotton swaddle for deep, comfortable sleep. The 2-way stretch design keeps baby cozy while allowing natural hip movement.' },
      { id:'p2', name:'White Noise Sound Machine', brand:'SleepyNights', price:1299, mrp:1799, discount:28, img:'assets/noise_machine.png', tags:['Portable','Timer','15 Sounds'], desc:'15 soothing sounds including rain, ocean waves, and white noise. Helps establish healthy sleep routines from day one. Includes a gentle nightlight projector.' },
      { id:'p3', name:'Comfort Plush Elephant', brand:'Snuggle & Co', price:449, mrp:699, discount:36, img:'assets/comfort_toy.png', tags:['Safe Stuffing','Machine Wash','0m+'], desc:'OEKO-TEX certified ultra-plush companion toy. Helps self-soothing through tactile stimulation. Completely safe for newborns.' },
    ],
    feeding: [
      { id:'p4', name:'Anti-Colic Feeding Bottle', brand:'NanoNurse', price:549, mrp:799, discount:31, img:'assets/feeding_product.png', tags:['Anti-Colic','Slow Flow','BPA Free'], desc:'Clinically-tested anti-colic venting system reduces gas and fussiness by 80%. Slow-flow nipple mimics natural breastfeeding. Safe, BPA-free materials.' },
      { id:'p5', name:'Infant Probiotic Drops', brand:'TummyTroops', price:699, mrp:899, discount:22, img:'assets/probiotic_drops.png', tags:['Clinically Tested','No Sugar','Pediatrician OK'], desc:'Pediatrician-recommended probiotic formula supports healthy gut flora, reducing feeding discomfort. Each drop contains 5 billion CFU of Lactobacillus reuteri.' },
      { id:'p6', name:'Feeding Pillow with Cover', brand:'NestEase', price:899, mrp:1299, discount:31, img:'assets/sleep_product.png', tags:['Ergonomic','Washable Cover','Multi-Use'], desc:'Ergonomic C-shaped pillow supports comfortable feeding positions, reducing strain on mum\'s arms and back. Also great for tummy time and sitting support.' },
    ],
    general: [
      { id:'p7', name:'Organic Cotton Swaddle Wrap', brand:'LittleDreams', price:649, mrp:999, discount:35, img:'assets/sleep_product.png', tags:['BPA Free','Organic','Newborn+'], desc:'Ultra-soft GOTS-certified organic cotton swaddle for deep, comfortable sleep.' },
      { id:'p8', name:'Anti-Colic Feeding Bottle', brand:'NanoNurse', price:549, mrp:799, discount:31, img:'assets/feeding_product.png', tags:['Anti-Colic','Slow Flow','BPA Free'], desc:'Clinically-tested anti-colic system reduces gas and fussiness.' },
      { id:'p9', name:'Comfort Plush Elephant', brand:'Snuggle & Co', price:449, mrp:699, discount:36, img:'assets/comfort_toy.png', tags:['Safe','Machine Wash','0m+'], desc:'OEKO-TEX certified ultra-plush companion toy.' },
    ]
  },
  insights: {
    'sleep-bad': {
      type: 'sleep-bad',
      tag: '😴 Sleep Insight', tagClass: 'purple',
      emoji: '🌙', heroClass: '',
      title: 'Aarav had a bit of a restless night',
      shortDesc: 'It happens to the best of us! A few gentle tweaks can help soothe him back to a routine.',
      longDesc: 'At 3 months, babies are still figuring out their sleep rhythms. A restless night is completely normal and often just means they need a little extra comfort or a slight shift in their environment.\n\nMost little ones this age thrive on a soothing wind-down routine. Try a warm bath or a gentle massage to gently signal that it\'s time to rest.',
      patterns: [
        { icon: '🌡️', text: 'Room temperature', sub: 'Ideal: 18°C – 22°C' },
        { icon: '💡', text: 'Light exposure', sub: 'Dim lights 30 min before sleep' },
        { icon: '🧸', text: 'Comfort layer', sub: 'A cozy swaddle can help' },
      ],
      tip: { title: '💡 Quick Tip', text: 'A 3-step wind-down (bath → massage → lullaby) works wonders. Don\'t worry if it takes a few days to see a difference!' },
      products: 'sleep'
    },
    'feed-warn': {
      type: 'feed-warn',
      tag: '🍼 Feeding Insight', tagClass: 'amber',
      emoji: '🍼', heroClass: 'feed-hero',
      title: 'Aarav\'s appetite shifted today',
      shortDesc: 'Every baby has their off days. Let\'s look at some gentle ways to make feeding more comfortable.',
      longDesc: 'It\'s entirely normal for a 3-month-old\'s feeding patterns to fluctuate. Sometimes a little extra trapped air, a slight change in position, or simply being distracted by the world can cause them to eat differently.\n\nDon\'t stress! Small adjustments to their feeding posture or taking a tiny break to burp mid-feed can often make them feel much more relaxed and comfortable.',
      patterns: [
        { icon: '💨', text: 'Gas & air', sub: 'Mid-feed burps can help' },
        { icon: '🤲', text: 'Feeding position', sub: 'Keep head slightly elevated' },
        { icon: '⏱️', text: 'Pacing', sub: 'Try a gentle, slower flow' },
      ],
      tip: { title: '💡 Gentle Tip', text: 'Try burping Aarav gently mid-feed and again at the end. It can make a huge difference in how comfortable he feels!' },
      products: 'feeding'
    },
    'all-good': {
      type: 'all-good',
      tag: '🌟 Looking Great!', tagClass: 'green',
      emoji: '🌈', heroClass: 'good-hero',
      title: 'Aarav is doing wonderfully!',
      shortDesc: 'Everything is looking wonderfully on track. You\'re doing an incredible job! 💛',
      longDesc: 'Aarav\'s sleep and feeding patterns are exactly where they should be at 3 months. Consistent routines at this stage build a beautiful foundation for healthy development.\n\nTake a moment to celebrate! At this age, your baby is soaking in every interaction. Simply smiling, talking, and singing together is the best thing you can do.',
      patterns: [
        { icon: '✅', text: 'Restful sleep', sub: 'Right on track' },
        { icon: '✅', text: 'Happy tummy', sub: 'Feeding beautifully' },
        { icon: '🥰', text: 'Content baby', sub: 'You\'re doing great!' },
      ],
      tip: { title: '🌟 Keep it up!', text: 'When Aarav is awake and happy, try 3–5 minutes of tummy time to help build neck strength. Keep it fun and gentle!' },
      products: 'general'
    }
  },

  getInsight() {
    const s = this.checkin.sleep;
    const f = this.checkin.feeding;
    if (s === 'bad') return this.insights['sleep-bad'];
    if (f === 'warn' || f === 'bad') return this.insights['feed-warn'];
    if (s === 'good' && (f === 'good' || f === null)) return this.insights['all-good'];
    return null;
  },

  getProducts() {
    const insight = this.getInsight();
    if (!insight) return this.products.general;
    return this.products[insight.products] || this.products.general;
  }
};
