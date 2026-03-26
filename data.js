// ── DATA STORE ──
const AppData = {
  baby: { name: 'Aarav', age: '3 months', emoji: '👶' },
  checkin: { sleep: null, feeding: null }, 
  history: [
    {date: new Date(Date.now()-86400000*3), sleep: 'good', feeding: 'good', mood: 'happy'},
    {date: new Date(Date.now()-86400000*2), sleep: 'good', feeding: 'good', mood: 'happy'},
    {date: new Date(Date.now()-86400000*1), sleep: 'good', feeding: 'good', mood: 'happy'}
  ], 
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
    },
    'serious-sleep': {
      type: 'serious-sleep', tag: '🚨 Clinical Insight', tagClass: 'red',
      emoji: '🩺', heroClass: 'serious-hero',
      title: 'Persistent sleep disruption detected',
      shortDesc: 'Aarav has had several restless nights this week. It might be time to chat with a professional.',
      longDesc: 'Our engine has noticed a pattern of disrupted sleep over the last few days. While babies often go through phases, persistent sleep issues can sometimes be linked to underlying discomfort, ear infections, or silent reflux.\n\nProviding this log to your pediatrician can help them give you more targeted advice. Consistency in your routine is key, but professional peace of mind is even better.',
      patterns: [
        { icon: '📅', text: 'Duration', sub: '4 out of last 7 days' },
        { icon: '🩺', text: 'Clinical Note', sub: 'Mention this pattern to your doctor' },
        { icon: '📝', text: 'Activity Log', sub: 'Ready to export for your visit' },
      ],
      tip: { title: '🩺 Pro Tip', text: 'Export the 7-day report below to show your pediatrician exactly when the disruptions occur. It makes the visit much more productive!' },
      products: 'sleep', urgent: true
    },
    'growth-spurt': {
      type: 'growth-spurt', tag: '📈 Growth Leap', tagClass: 'blue',
      emoji: '🚀', heroClass: 'spurt-hero',
      title: 'Aarav is likely hitting a Growth Spurt!',
      shortDesc: 'Uneven feeding and sleep often signal a "leap". Aarav is just busy growing!',
      longDesc: 'When feeding becomes frequent/uneven and sleep dips at the same time, it is the classic signature of a growth spurt or a "Developmental Leap." \n\nAarav is working hard on new skills and his body needs more fuel. This phase usually lasts 3–5 days. You\'re doing everything right—just keep offering comfort.',
      patterns: [
        { icon: '📏', text: 'Length/Weight', sub: 'Expect a growth leap now' },
        { icon: '🍼', text: 'Cluster feeding', sub: 'He might want to eat more often' },
        { icon: '🧠', text: 'New Skills', sub: 'Brain development is peaking' },
      ],
      tip: { title: '🚀 Quick Tip', text: 'Follow Aarav\'s lead for the next few days. If he wants to eat more, he definitely needs the energy for his growth leap!' },
      products: 'general'
    },
    'milestone-4m': {
      type: 'milestone-4m', tag: '📅 Milestone Prep', tagClass: 'purple',
      emoji: '🧠', heroClass: 'milestone-hero',
      title: 'The "4-Month Regression" is coming',
      shortDesc: 'Aarav is 3 months old! Here is how to prepare for the upcoming developmental shift.',
      longDesc: 'Around 4 months, a baby\'s sleep architecture permanently changes to be more like an adult\'s. This "regression" is actually a sign of massive brain progress!\n\nBuilding strong sleep associations now (white noise, dark room, swaddle) will make this transition much smoother when it arrives in a few weeks.',
      patterns: [
        { icon: '👶', text: 'Age Context', sub: 'Approaching 4 months' },
        { icon: '⚡', text: 'Brain Shift', sub: 'Sleep cycles are maturing' },
        { icon: '🛌', text: 'Sleep Hygiene', sub: 'Stay consistent with routines' },
      ],
      tip: { title: '📅 Prep Tip', text: 'Start introducing a very consistent "pre-sleep" cue now. A specific book or a specific lullaby will help him navigate the 4-month shift.' },
      products: 'sleep'
    }
  },

  getTrendInsight() {
    if (this.history.length < 3) return null;
    
    const last7 = this.history.slice(-7);
    const badSleepCount = last7.filter(h => h.sleep === 'bad').length;
    const unevenFeedCount = last7.filter(h => h.feeding === 'warn' || h.feeding === 'bad').length;

    // 1. Serious Trend
    if (badSleepCount >= 4) return this.insights['serious-sleep'];

    // 2. Growth Spurt Detection (Feeding + Sleep issues together)
    if (this.checkin.sleep === 'bad' && (this.checkin.feeding === 'warn' || this.checkin.feeding === 'bad')) {
       return this.insights['growth-spurt'];
    }

    // 3. Milestone Proactive Advice (Aarav is 3 months)
    if (this.baby.age.includes('3 months') && this.checkin.sleep === 'good') {
        // Only show prep if they are doing well
        return this.insights['milestone-4m'];
    }

    return null;
  },

  getInsight() {
    // 1. Check trends/serious issues first
    const trend = this.getTrendInsight();
    if (trend) return trend;

    // 2. Fall back to simple daily logic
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
