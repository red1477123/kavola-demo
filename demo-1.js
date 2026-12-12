  var state = { role: 'creator', studio: 'kit' };
  var app = document.getElementById('app');
  var nav = document.getElementById('nav');
  var menu = document.getElementById('menu');

  var CAMPAIGNS = [
    { id:'c1', title:'Linen apron for weeknight cooks', brand:'Northstar Coffee', fee:'$6.00', type:'Store visit', area:'Austin, TX', status:'Open', budget:'$150.00', left:'$96.00' },
    { id:'c2', title:'Cold brew launch on the east side', brand:'Northstar Coffee', fee:'$12.00', type:'Live event', area:'Austin, TX', status:'Open', budget:'$300.00', left:'$240.00' },
    { id:'c3', title:'Trail vest photo walk', brand:'Glow Lab', fee:'$9.60', type:'Photo walk', area:'Denver, CO', status:'Open', budget:'$200.00', left:'$160.00' },
    { id:'c4', title:'Commute route for a new bakery', brand:'Marlow Bakehouse', fee:'$1.50', type:'Commute', area:'Austin, TX', status:'Open', budget:'$100.00', left:'$88.00' }
  ];
  var EVENTS = [
    { name:'Night market', brand:'City Lights', place:'East Austin', fee:'$12.00', when:'Fri 7:00 PM', live:true },
    { name:'Coffee crawl', brand:'Northstar Coffee', place:'Downtown', fee:'$6.00', when:'Sat 9:00 AM', live:false },
    { name:'Trail demo', brand:'Glow Lab', place:'Boulder', fee:'$10.00', when:'Sun 10:00 AM', live:false }
  ];
  var PRODUCTS = [
    { name:'Linen apron', price:'$48.00', commission:'20%', stock:'5', status:'Live' },
    { name:'Cold brew 6-pack', price:'$24.00', commission:'15%', stock:'12', status:'Live' },
    { name:'Trail vest', price:'$96.00', commission:'18%', stock:'3', status:'Draft' }
  ];
  var ORDERS = [
    { id:'o1', product:'Cold brew 6-pack', buyer:'Maya Chen', carrier:'USPS', number:'9400 1000 0000 0000 0000 00', status:'Out for delivery', when:'Nov 19, 2026' },
    { id:'o2', product:'Linen apron', buyer:'Sam Ortiz', carrier:'UPS', number:'1Z 999 AA1 01 2345 6784', status:'In transit', when:'Nov 18, 2026' }
  ];
  var TASKS = [
    { title:'Store visit · Northstar Coffee', fee:'$6.00', status:'Approved', when:'Today' },
    { title:'Photo walk · Glow Lab', fee:'$9.60', status:'Proof sent', when:'Yesterday' },
    { title:'Commute · Marlow Bakehouse', fee:'$1.50', status:'Open', when:'Tomorrow' }
  ];
  var MESSAGES = [
    { from:'Northstar Coffee', text:'The proof looks good. Thank you.', when:'9:12 AM' },
    { from:'Glow Lab', text:'Can you send the second photo?', when:'Yesterday' },
    { from:'Kavola', text:'Your payout is ready.', when:'Mon' }
  ];
  var CAPTURES = [
    ['Home feed','780 × 1054'],['Job map','780 × 862'],['Job card with fee','668 × 996'],
    ['Send proof','780 × 1688'],['Wallet with money','780 × 1688'],['Buyer order with scans','780 × 1688'],
    ['Studio ad picture','780 × 1688'],['Brand dashboard','780 × 1688'],['Creator page','780 × 1688'],
    ['Night map','780 × 1284'],['Admin table cards','780 × 1688']
  ];
  var STUDIO = [
    ['kit','Brand kit'],['photo','Photo fix'],['product','Product maker'],['ads','Ad pictures'],
    ['campaign','Campaign words'],['text','Text on picture'],['versions','Versions'],['exports','Exports']
  ];
  var ALL = [
    ['Start','#/','Front page'],['Start','#/prices','Prices'],['Start','#/for-brands','For brands'],
    ['Creator','#/feed','Home feed'],['Creator','#/opportunities','Job list'],['Creator','#/map','Job map'],
    ['Creator','#/events','Events'],['Creator','#/dashboard','My hub'],['Creator','#/wallet','Wallet'],
    ['Creator','#/proof','Send proof'],['Creator','#/tasks','Tasks'],['Creator','#/nearby','Near me'],
    ['Creator','#/creator-profile','Creator page'],['Creator','#/messages','Messages'],['Creator','#/settings','Settings'],
    ['Brand','#/brand','Brand dashboard'],['Brand','#/brand-setup','Brand setup'],['Brand','#/brand-profile','Brand page'],
    ['Brand','#/studio','Studio'],['Brand','#/product','Product page'],['Brand','#/order','Buyer order'],
    ['Owner','#/admin','Owner panel'],['Owner','#/ops','Operations map'],
    ['Help','#/help','Help'],['Help','#/terms','Terms'],['Help','#/privacy','Privacy'],
    ['Help','#/cookies','Cookies'],['Help','#/fees','Fees'],['Help','#/returns','Returns'],
    ['Help','#/shipping','Shipping'],['Help','#/acceptable-use','Acceptable use'],['Help','#/dmca','DMCA'],
    ['Help','#/creator-agreement','Creator agreement'],['Help','#/brand-agreement','Brand agreement'],
    ['Account','#/login','Log in'],['Account','#/signup','Sign up'],['Account','#/forgot','Forgot password'],
    ['Account','#/reset','Reset password'],['Account','#/confirm-email','Confirm email']
  ];

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function money(s){ return '<span class="money">' + esc(s) + '</span>'; }
  function badge(s, tone){ return '<span class="badge ' + (tone || '') + '">' + esc(s) + '</span>'; }
  function head(title, sub, actions){ return '<div class="page-head"><div><h1>' + esc(title) + '</h1>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '') + '</div>' + (actions ? '<div class="row">' + actions + '</div>' : '') + '</div>'; }
  function empty(title, text){ return '<div class="empty"><strong>' + esc(title) + '</strong>' + esc(text) + '</div>'; }
  function table(cols, rows){
    return '<div class="table-wrap"><table><thead><tr>' + cols.map(function(c){ return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function(r){
      return '<tr>' + r.map(function(c, i){ return '<td data-label="' + esc(cols[i]) + '">' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  function captureBlocks(){
    return '<div class="capture-grid">' + CAPTURES.map(function(c){
      return '<div class="capture"><span class="cap-label">Real capture</span><strong>' + esc(c[0]) + '</strong><span class="cap-size">' + esc(c[1]) + '</span></div>';
    }).join('') + '</div>';
  }
  function drawnMap(){
    return '<div class="drawn-map" role="img" aria-label="Drawn dark map with job pins and a range ring">' +
      '<div class="grid-lines"></div><div class="road h"></div><div class="road v"></div><div class="ring"></div>' +
      '<span class="pin" style="left:28%;top:34%"></span><span class="pin" style="left:64%;top:28%"></span><span class="pin" style="left:72%;top:62%"></span><span class="pin" style="left:38%;top:70%"></span>' +
      '<span class="pin-chip" style="left:50%;top:50%">$6.00 · Store visit</span>' +
      '<div class="zoom"><button type="button" aria-label="Zoom in">+</button><button type="button" aria-label="Zoom out">−</button></div>' +
      '<span class="map-tag">Drawn map · no tiles</span></div>';
  }
  function studioTabs(active){
    return '<div class="studio-tabs">' + STUDIO.map(function(s){
      return '<a href="#/studio?tab=' + s[0] + '" class="' + (active === s[0] ? 'on' : '') + '">' + esc(s[1]) + '</a>';
    }).join('') + '</div>';
  }

  function home(){
    return '<section class="hero"><div class="wrap hero-grid"><div>' +
      '<span class="eyebrow">PAID WORK, NEAR YOU</span>' +
      '<h1>Get paid to promote the shops around you.</h1>' +
      '<p>Take a paid job near you. Send proof from the app. Get paid one day after approval. Free for 14 days. Then you keep 90%.</p>' +
      '<p class="small">Job fee 3% to 6% + $0.30, by plan. Plans $29 / $99 / $249.</p>' +
      '<div class="row"><a class="btn" href="#/opportunities">See open jobs</a><a class="btn ghost" href="#/prices">See prices</a></div>' +
      '</div><div class="hero-card"><div class="phone"><div class="phone-top"><span>KAVOLA</span><span>LIVE</span></div>' +
      '<div class="phone-job"><span class="badge good">Store visit</span><b>Northstar Coffee</b><span class="money">$6.00</span><div class="small muted">0.4 km · 20 min</div></div>' +
      '<div class="phone-job"><span class="badge warn">Live event</span><b>City Lights</b><span class="money">$12.00</span><div class="small muted">0.8 km · 1 hour</div></div>' +
      '<a class="btn block" href="#/campaign?id=c1">Open the job card</a></div></div></div></section>' +
      '<section class="wrap" style="padding:28px 0"><div class="between"><div><h2>This is the app, not a mock-up.</h2><p class="sub">Real phone captures are PNG files. This offline file uses clean cream blocks with the same words.</p></div><a class="btn ghost sm" href="#/feed">Open the feed</a></div>' +
      '<div style="margin-top:16px">' + captureBlocks() + '</div></section>' +
      '<section class="wrap" style="padding:0 0 40px"><div class="grid g3">' +
      '<div class="card"><h3>14 days free</h3><p class="small muted">You keep 100% of each fee. Then you keep 90%.</p></div>' +
      '<div class="card"><h3>Job fee 3% to 6% + $0.30, by plan</h3><p class="small muted">The brand pays this on each job. The creator sees the fee before applying.</p></div>' +
      '<div class="card"><h3>Plans $29 / $99 / $249</h3><p class="small muted">Starter, Growth and Scale. Yearly is 10 months for 12.</p></div>' +
      '</div></section>';
  }

  function feed(){
    return head('Home feed','Posts, proof and updates from creators and brands.','<a class="btn sm" href="#/proof">Send proof</a>') +
      '<div class="split"><div class="stack">' +
      '<div class="card"><div class="between"><div class="row"><span class="badge good">Creator</span><strong>Maya Chen</strong></div><span class="small muted">2h</span></div><p style="margin-top:10px">Morning route for Northstar Coffee. Cold brew, one photo, no filter.</p><div class="capture" style="min-height:120px"><span class="cap-label">Real capture</span><strong>Home feed</strong><span class="cap-size">780 × 1054</span></div><div class="row" style="margin-top:10px"><span class="chip">Like 24</span><span class="chip">Comment 6</span><span class="chip">Save</span></div>' +
      '<div class="between" data-comment="1" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);gap:10px"><div><strong>Jonas Weber</strong> <span class="small muted">· 1h</span><p class="small" style="margin-top:4px">How long did the coffee stay cold?</p></div>' +
      ((state.role === 'creator' || state.role === 'owner') ? '<button class="link" data-action="hide-comment" style="background:none;border:0;cursor:pointer">Hide</button>' : '') + '</div>' +
      '<p class="small muted" style="margin-top:8px">Post owner tool: hide a comment. Only the post owner sees this button.</p></div>' +
      '<div class="card"><div class="between"><div class="row"><span class="badge warn">Brand</span><strong>Glow Lab</strong></div><span class="small muted">Yesterday</span></div><p style="margin-top:10px">Trail vest photo walk in Denver. Three spots left.</p><a class="link" href="#/campaign?id=c3">Open the job</a></div>' +
      '</div><div class="stack"><div class="card"><h3>Your hub</h3><p class="small muted">Approved campaigns, proof and money.</p><a class="btn block" href="#/dashboard">Open my hub</a></div><div class="card"><h3>Daily post limit</h3><p class="small">10 posts a day. After 10 the composer says: You posted 10 times today. Try again tomorrow.</p></div><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%. Job fee 3% to 6% + $0.30, by plan.</p></div></div></div>';
  }

  function opportunities(){
    return head('Campaigns','Every job card shows the fee and the area before you apply.','<a class="btn sm" href="#/map">Open the map</a>') +
      '<div class="grid g2">' + CAMPAIGNS.map(function(c){
        return '<div class="card"><div class="between"><span class="badge good">' + esc(c.type) + '</span><span class="money">' + esc(c.fee) + '</span></div><h3 style="margin-top:10px">' + esc(c.title) + '</h3><p class="small muted">' + esc(c.brand) + ' · ' + esc(c.area) + '</p><div class="between"><span class="small">Budget ' + money(c.budget) + ' · left ' + money(c.left) + '</span><a class="btn sm" href="#/campaign?id=' + c.id + '">Open job</a></div></div>';
      }).join('') + '</div>';
  }

  function campaign(q){
    var c = CAMPAIGNS.filter(function(x){ return x.id === (q.get('id') || 'c1'); })[0] || CAMPAIGNS[0];
    return head(c.title, c.brand + ' · ' + c.area, '<a class="btn sm" href="#/opportunities">Back to jobs</a>') +
      '<div class="split"><div class="card pad"><div class="between"><span class="badge good">' + esc(c.type) + '</span><span class="money" style="font-size:1.4rem">' + esc(c.fee) + '</span></div><h2 style="margin-top:12px">' + esc(c.title) + '</h2><p>' + esc(c.brand) + ' pays ' + money(c.fee) + ' for this job. The fee is fixed before you apply.</p><div class="grid g2"><div class="stat"><b>' + esc(c.area) + '</b><span>Area</span></div><div class="stat"><b>' + esc(c.type) + '</b><span>Job type</span></div><div class="stat"><b>' + money(c.budget) + '</b><span>Budget</span></div><div class="stat"><b>' + money(c.left) + '</b><span>Left</span></div></div><div class="row" style="margin-top:14px"><button class="btn" data-action="apply">Apply for this job</button><a class="btn ghost" href="#/messages">Message the brand</a></div><div id="notice"></div></div>' +
      '<div class="stack"><div class="card"><h3>What you do</h3><p class="small">Visit the shop, take one clear photo and post it. Send the link and the photo in the app.</p></div><div class="card"><h3>Shipping and returns</h3><p class="small">The brand ships this product.</p><p class="small">Returns within 30 days.</p></div><div class="card"><h3>Ad label</h3><p class="small"><strong>#ad at the start of the caption.</strong> You must tick this before you send proof.</p></div><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%. Job fee 3% to 6% + $0.30, by plan.</p></div></div></div>';
  }

  function mapPage(){
    return head('Job map','Jobs, events and places near you. The map is drawn in this file, so no tiles load.','<a class="btn sm" href="#/opportunities">List view</a>') + drawnMap() +
      '<div class="grid g3" style="margin-top:14px"><div class="card"><h3>Open jobs</h3><p class="money">$6.00</p><p class="small muted">Store visit · 0.4 km</p></div><div class="card"><h3>Live event</h3><p class="money">$12.00</p><p class="small muted">City Lights · 0.8 km</p></div><div class="card"><h3>Photo walk</h3><p class="money">$9.60</p><p class="small muted">Glow Lab · 1.4 km</p></div></div>';
  }
