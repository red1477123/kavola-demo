(function(){
  'use strict';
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
      '<p class="small">Job fee 6% + $0.30. Plans $79 / $199 / $499.</p>' +
      '<div class="row"><a class="btn" href="#/opportunities">See open jobs</a><a class="btn ghost" href="#/prices">See prices</a></div>' +
      '</div><div class="hero-card"><div class="phone"><div class="phone-top"><span>KAVOLA</span><span>LIVE</span></div>' +
      '<div class="phone-job"><span class="badge good">Store visit</span><b>Northstar Coffee</b><span class="money">$6.00</span><div class="small muted">0.4 km · 20 min</div></div>' +
      '<div class="phone-job"><span class="badge warn">Live event</span><b>City Lights</b><span class="money">$12.00</span><div class="small muted">0.8 km · 1 hour</div></div>' +
      '<a class="btn block" href="#/campaign?id=c1">Open the job card</a></div></div></div></section>' +
      '<section class="wrap" style="padding:28px 0"><div class="between"><div><h2>This is the app, not a mock-up.</h2><p class="sub">Real phone captures are PNG files. This offline file uses clean cream blocks with the same words.</p></div><a class="btn ghost sm" href="#/feed">Open the feed</a></div>' +
      '<div style="margin-top:16px">' + captureBlocks() + '</div></section>' +
      '<section class="wrap" style="padding:0 0 40px"><div class="grid g3">' +
      '<div class="card"><h3>14 days free</h3><p class="small muted">You keep 100% of each fee. Then you keep 90%.</p></div>' +
      '<div class="card"><h3>Job fee 6% + $0.30</h3><p class="small muted">The brand pays this on each job. The creator sees the fee before applying.</p></div>' +
      '<div class="card"><h3>Plans $79 / $199 / $499</h3><p class="small muted">Starter, Growth and Scale. Yearly is 10 months for 12.</p></div>' +
      '</div></section>';
  }

  function feed(){
    return head('Home feed','Posts, proof and updates from creators and brands.','<a class="btn sm" href="#/proof">Send proof</a>') +
      '<div class="split"><div class="stack">' +
      '<div class="card"><div class="between"><div class="row"><span class="badge good">Creator</span><strong>Maya Chen</strong></div><span class="small muted">2h</span></div><p style="margin-top:10px">Morning route for Northstar Coffee. Cold brew, one photo, no filter.</p><div class="capture" style="min-height:120px"><span class="cap-label">Real capture</span><strong>Home feed</strong><span class="cap-size">780 × 1054</span></div><div class="row" style="margin-top:10px"><span class="chip">Like 24</span><span class="chip">Comment 6</span><span class="chip">Save</span></div></div>' +
      '<div class="card"><div class="between"><div class="row"><span class="badge warn">Brand</span><strong>Glow Lab</strong></div><span class="small muted">Yesterday</span></div><p style="margin-top:10px">Trail vest photo walk in Denver. Three spots left.</p><a class="link" href="#/campaign?id=c3">Open the job</a></div>' +
      '</div><div class="stack"><div class="card"><h3>Your hub</h3><p class="small muted">Approved campaigns, proof and money.</p><a class="btn block" href="#/dashboard">Open my hub</a></div><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%. Job fee 6% + $0.30.</p></div></div></div>';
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
      '<div class="stack"><div class="card"><h3>What you do</h3><p class="small">Visit the shop, take one clear photo and post it. Send the link and the photo in the app.</p></div><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%. Job fee 6% + $0.30.</p></div></div></div>';
  }

  function mapPage(){
    return head('Job map','Jobs, events and places near you. The map is drawn in this file, so no tiles load.','<a class="btn sm" href="#/opportunities">List view</a>') + drawnMap() +
      '<div class="grid g3" style="margin-top:14px"><div class="card"><h3>Open jobs</h3><p class="money">$6.00</p><p class="small muted">Store visit · 0.4 km</p></div><div class="card"><h3>Live event</h3><p class="money">$12.00</p><p class="small muted">City Lights · 0.8 km</p></div><div class="card"><h3>Photo walk</h3><p class="money">$9.60</p><p class="small muted">Glow Lab · 1.4 km</p></div></div>';
  }

  function events(){
    return head('Events','Live events and local jobs with a fixed fee.','<a class="btn sm" href="#/map">Open map</a>') +
      '<div class="grid g2">' + EVENTS.map(function(e){
        return '<div class="card"><div class="between"><span class="badge ' + (e.live ? 'good' : 'warn') + '">' + (e.live ? 'Live now' : 'Later') + '</span><span class="money">' + esc(e.fee) + '</span></div><h3 style="margin-top:10px">' + esc(e.name) + '</h3><p class="small muted">' + esc(e.brand) + ' · ' + esc(e.place) + ' · ' + esc(e.when) + '</p><a class="btn sm" href="#/campaign?id=c2">Open job</a></div>';
      }).join('') + '</div>';
  }

  function dashboard(){
    return head('My hub','Approved campaigns, proof and money in one place.','<a class="btn sm" href="#/wallet">Open wallet</a>') +
      '<div class="grid g4"><div class="stat"><b class="money">$53.88</b><span>Available</span></div><div class="stat"><b class="money">$88.88</b><span>Total earned</span></div><div class="stat"><b>2</b><span>Approved</span></div><div class="stat"><b>1</b><span>Waiting</span></div></div>' +
      '<div style="margin-top:16px">' + table(['Job','Fee','Status','When'], TASKS.map(function(t){ return [esc(t.title), money(t.fee), badge(t.status, t.status === 'Approved' ? 'good' : t.status === 'Open' ? '' : 'warn'), esc(t.when)]; })) + '</div>';
  }

  function wallet(){
    return head('Wallet','Commissions and task fees from approved work. Withdraw from $10.','<a class="btn sm" href="#/dashboard">My hub</a>') +
      '<div class="notice">Your first 14 days are free. After that you keep 90% of every fee. Job fee 6% + $0.30. Paid one day after approval.</div>' +
      '<div class="grid g4" style="margin-top:14px"><div class="stat"><b class="money">$53.88</b><span>Available</span></div><div class="stat"><b class="money">$88.88</b><span>Total earned</span></div><div class="stat"><b class="money">$35.00</b><span>Paid out</span></div><div class="stat"><b>Not ready</b><span>Payout account</span></div></div>' +
      '<div class="split" style="margin-top:16px"><div class="card"><h3>Withdraw</h3><p class="small muted">Connect a payout account first. Kavola never stores your bank numbers.</p><button class="btn" data-action="payout">Request payout</button></div><div class="card"><h3>Payouts</h3><p class="small">No payouts yet. Ask for a payout when you have $10 or more.</p></div></div>';
  }

  function proof(){
    return head('Send proof','Add the link to your live post. The brand checks it, then your commission is added.','<a class="btn sm" href="#/dashboard">My hub</a>') +
      '<div class="split"><div class="card pad"><div class="field"><label>Campaign</label><select><option>Store visit · Northstar Coffee</option><option>Photo walk · Glow Lab</option></select></div><div class="field"><label>Link to your live post</label><input placeholder="https://instagram.com/p/…"></div><div class="field"><label>Photo or video</label><div class="capture" style="min-height:120px"><span class="cap-label">Real capture</span><strong>Send proof</strong><span class="cap-size">780 × 1688</span></div></div><div class="field"><label>Note for the brand</label><textarea placeholder="I walked the full route and posted two stories."></textarea></div><button class="btn" data-action="proof">Send proof</button><div id="notice"></div></div>' +
      '<div class="stack"><div class="card"><h3>What happens next</h3><ol class="small"><li>The brand reads it.</li><li>If the brand does nothing, it auto-approves and pays.</li><li>The money shows in your wallet one day later.</li></ol></div><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%. Job fee 6% + $0.30.</p></div></div></div>';
  }

  function brand(){
    return head('Brand dashboard','Campaigns, creators, proof and billing.','<a class="btn sm" href="#/studio">Open Studio</a>') +
      '<div class="notice">Plan active. All campaign and review tools are open. Plans $79 / $199 / $499. Job fee 6% + $0.30.</div>' +
      '<div class="grid g4" style="margin-top:14px"><div class="stat"><b class="money">$113.10</b><span>Commission paid</span></div><div class="stat"><b class="money">$450.00</b><span>Budget left</span></div><div class="stat"><b>3</b><span>Live campaigns</span></div><div class="stat"><b>2</b><span>Proofs waiting</span></div></div>' +
      '<div style="margin-top:16px">' + table(['Campaign','Budget','Spent','Status'], CAMPAIGNS.map(function(c){ return [esc(c.title), money(c.budget), money(c.left), badge(c.status, 'good')]; })) + '</div>' +
      '<div class="grid g3" style="margin-top:16px"><a class="card" href="#/brand-setup"><h3>Brand profile</h3><p class="small muted">Logo, colours, tone and public page.</p></a><a class="card" href="#/studio"><h3>Studio</h3><p class="small muted">Brand kit, photos, products and ads.</p></a><a class="card" href="#/order"><h3>Buyer order</h3><p class="small muted">Tracking page with scans.</p></a></div>';
  }

  function brandSetup(){
    return head('Brand setup','The public page a creator sees before applying.','<a class="btn sm" href="#/brand">Brand dashboard</a>') +
      '<div class="split"><div class="card pad"><div class="field"><label>Company</label><input value="Northstar Coffee"></div><div class="field"><label>Website</label><input value="https://northstar-coffee.example.test"></div><div class="field"><label>Tone</label><textarea>Plain, warm and direct. No hype.</textarea></div><div class="field"><label>Area</label><input value="Austin, TX · 12 km"></div><button class="btn" data-action="save">Save profile</button></div><div class="card"><h3>Preview</h3><p class="small muted">Northstar Coffee · Austin, TX</p><p class="small">A neighbourhood coffee shop. We pay creators to show the morning route and the cold brew.</p><span class="badge good">Plan active</span></div></div>';
  }

  function brandProfile(){
    return head('Northstar Coffee','Campaigns, creators, proof and billing.','<a class="btn sm" href="#/campaign?id=c1">Open a job</a>') +
      '<div class="split"><div class="card pad"><div class="row"><div class="logo-mark" style="width:54px;height:54px;font-size:1.2rem">N</div><div><h2 style="margin:0">Northstar Coffee</h2><p class="small muted">Coffee &amp; bakery · Austin, TX</p></div></div><p style="margin-top:14px">A neighbourhood coffee shop. We pay creators to show the morning route and the cold brew.</p><div class="row"><span class="badge good">4.4 · 7 reviews</span><span class="badge">12 km area</span></div></div><div class="stack"><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%. Job fee 6% + $0.30.</p></div><div class="card"><h3>Open jobs</h3><p class="small">Store visit · <span class="money">$6.00</span></p><p class="small">Live event · <span class="money">$12.00</span></p></div></div></div>';
  }

  function creatorProfile(){
    return head('Maya Chen','Coffee &amp; cafes · Austin, TX','<a class="btn sm" href="#/messages">Message</a>') +
      '<div class="split"><div class="card pad"><div class="row"><div class="logo-mark" style="width:54px;height:54px;font-size:1.2rem">MC</div><div><h2 style="margin:0">Maya Chen</h2><p class="small muted">Coffee &amp; cafes · Based in Austin</p></div></div><p style="margin-top:14px">Short reviews of local places, filmed on a phone. I post two or three times a week.</p><div class="grid g3"><div class="stat"><b>900</b><span>Followers</span></div><div class="stat"><b>4.4</b><span>Rating</span></div><div class="stat"><b>18</b><span>Jobs done</span></div></div></div><div class="stack"><div class="card"><h3>Recent work</h3><p class="small">Northstar Coffee · Store visit</p><p class="small">Glow Lab · Photo walk</p></div><div class="card"><h3>Money rule</h3><p class="small">14 days free. Then the creator keeps 90%.</p></div></div></div>';
  }

  function studio(q){
    var tab = q.get('tab') || state.studio;
    state.studio = tab;
    var body = '';
    if (tab === 'kit') body = '<div class="split"><div class="card pad"><h2>Brand kit</h2><p class="sub">One set of colours, one font and one tone. Every screen uses it.</p><div class="grid g2"><div class="field"><label>Primary</label><input value="#0F5C4B"></div><div class="field"><label>Secondary</label><input value="#C98B3E"></div></div><div class="field"><label>Font</label><select><option>Sora</option><option>Inter</option></select></div><div class="field"><label>Tone</label><textarea>Plain, warm and direct.</textarea></div><button class="btn" data-action="save">Save brand kit</button></div><div class="card"><h3>Preview</h3><div class="ad-art"><strong>Northstar Coffee</strong><span class="money">$6.00</span><span class="small">Store visit · Austin</span></div></div></div>';
    if (tab === 'photo') body = '<div class="split"><div class="card pad"><h2>Photo fix</h2><div class="capture" style="min-height:220px"><span class="cap-label">Photo preview</span><strong>Product photo</strong><span class="cap-size">Cream block · no image</span></div><div class="field"><label>Zoom</label><input type="range" min="1" max="3" value="1"></div><div class="field"><label>Brighten</label><input type="range" min="50" max="150" value="100"></div><button class="btn" data-action="save">Save this photo</button></div><div class="card"><h3>Phone check</h3><p class="small">The strip is 320 px wide. If the product is hard to see there, it is hard to see in the feed.</p></div></div>';
    if (tab === 'product') body = '<div class="split"><div class="card pad"><h2>Product maker</h2><div class="field"><label>Name</label><input value="Linen apron"></div><div class="field"><label>Price</label><input value="48.00"></div><div class="field"><label>Commission</label><input value="20"></div><div class="field"><label>Stock</label><input value="5"></div><button class="btn" data-action="save">Save product</button></div><div class="card"><h3>What the creator sees</h3><p class="money">$48.00</p><p class="small">20% commission · 5 in stock</p><p class="small muted">Job fee 6% + $0.30 is paid by the brand.</p></div></div>';
    if (tab === 'ads') body = '<div class="split"><div class="card pad"><h2>Ad picture maker</h2><p class="sub">One product photo becomes a shop card, a story and a square post.</p><div class="capture" style="min-height:150px"><span class="cap-label">Product photo</span><strong>Choose a product photo</strong><span class="cap-size">Cream block · no image</span></div><div class="field"><label>Headline</label><input value="Cold brew, made this morning"></div><div class="field"><label>Price</label><input value="$24.00"></div><button class="btn" data-action="save">Save ad set</button></div><div class="grid g2"><div class="ad-card"><div class="ad-art"><strong>Cold brew</strong><span class="money">$24.00</span><span class="small">Shop card · 4:5</span></div></div><div class="ad-card"><div class="ad-art"><strong>Cold brew</strong><span class="money">$24.00</span><span class="small">Story · 9:16</span></div></div></div></div>';
    if (tab === 'campaign') body = '<div class="split"><div class="card pad"><h2>Campaign words</h2><div class="field"><label>Product</label><input value="Cold brew 6-pack"></div><div class="field"><label>Budget</label><input value="200.00"></div><div class="field"><label>Area</label><input value="Austin, TX"></div><div class="field"><label>Fee</label><input value="6.00"></div><button class="btn" data-action="save">Write the words</button></div><div class="card"><h3>Draft</h3><p class="small">Cold brew for the morning walk. Visit Northstar Coffee, take one clear photo and post it. The fee is $6.00. Job fee 6% + $0.30.</p></div></div>';
    if (tab === 'text') body = '<div class="split"><div class="card pad"><h2>Text on picture</h2><div class="safe-box"><div class="safe"></div><div class="safe-text">Cold brew, made this morning</div></div><div class="field"><label>Words</label><input value="Cold brew, made this morning"></div><div class="field"><label>Size</label><input type="range" min="20" max="80" value="42"></div><div class="notice">Pass. The words fit inside the safe area and read at phone size.</div></div><div class="card"><h3>Safe area</h3><p class="small">Keep words inside the dashed box. The phone strip is 320 px wide.</p></div></div>';
    if (tab === 'versions') body = '<div class="card"><h2>Versions</h2><p class="sub">Every save makes a version. Restore puts an old version back as a new version.</p>' + table(['Version','What changed','When','Action'], [['3','Text moved left','Today','<button class="btn ghost sm" data-action="save">Restore</button>'],['2','New price','Yesterday','<button class="btn ghost sm" data-action="save">Restore</button>'],['1','First save','Mon','<button class="btn ghost sm" data-action="save">Restore</button>']]) + '</div>';
    if (tab === 'exports') body = '<div class="card"><h2>Exports</h2><p class="sub">PNG, JPG, one-page PDF and ZIP. This demo does not make files.</p><div class="grid g2"><div class="card"><h3>PNG</h3><p class="small muted">Square, shop card or story.</p><button class="btn ghost" data-action="save">Export PNG</button></div><div class="card"><h3>PDF</h3><p class="small muted">One page with the brand kit.</p><button class="btn ghost" data-action="save">Export PDF</button></div></div></div>';
    return head('Kavola Studio','Make the brand, the photos, the product words and the ad pictures in one place.','<a class="btn sm" href="#/brand">Brand dashboard</a>') + studioTabs(tab) + body;
  }

  function admin(){
    return head('Owner panel','Accounts, payouts, mail, reports and search.','<a class="btn sm" href="#/ops">Operations map</a>') +
      '<div class="grid g4"><div class="stat"><b>30</b><span>Creators</span></div><div class="stat"><b>14</b><span>Brands</span></div><div class="stat"><b class="money">$1,240.00</b><span>Verified sales</span></div><div class="stat"><b>2</b><span>Open payouts</span></div></div>' +
      '<div style="margin-top:16px">' + table(['Name','Email','Type','Joined'], [['Maya Chen','maya.chen1@example.test','creator','Nov 2'],['Northstar Coffee','northstar@example.test','brand','Oct 28'],['Glow Lab','glowlab@example.test','brand','Nov 4']]) + '</div>';
  }

  function ops(){
    return head('Operations map','Everything in one view. Only the owner sees exact positions.','<a class="btn sm" href="#/admin">Owner panel</a>') + drawnMap() +
      '<div class="grid g4" style="margin-top:14px"><div class="stat"><b>3</b><span>Events</span></div><div class="stat"><b>14</b><span>Businesses</span></div><div class="stat"><b>2</b><span>Live tasks</span></div><div class="stat"><b>0</b><span>Flagged</span></div></div>';
  }

  function order(){
    return head('Your order','Cold brew 6-pack','<a class="btn sm" href="#/brand">Brand view</a>') +
      '<div class="card pad"><div class="between"><div><span class="badge good">USPS</span><h3 style="margin:8px 0 2px">9400 1000 0000 0000 0000 00</h3></div><span class="badge good">Out for delivery</span></div><div class="stack" style="margin-top:14px"><div class="card"><div class="between"><strong>Out for delivery</strong><span class="small muted">Nov 19, 6:00 PM</span></div><p class="small muted">Local hub · out for delivery</p></div><div class="card"><div class="between"><strong>In transit</strong><span class="small muted">Nov 18, 6:00 PM</span></div><p class="small muted">Local hub · in transit</p></div><div class="card"><div class="between"><strong>Label created</strong><span class="small muted">Nov 17, 6:00 PM</span></div><p class="small muted">Austin, TX · label created</p></div></div><p class="small muted" style="margin-top:12px">Last update Nov 19, 2026, 6:00 PM</p></div>' +
      '<div class="card" style="margin-top:14px"><h3>Is there a problem with this order?</h3><button class="btn ghost" data-action="report">Report a problem</button><div id="notice"></div></div>';
  }

  function help(){
    return head('Help','Plain answers. No account needed.','<a class="btn sm" href="#/messages">Message support</a>') +
      '<div class="grid g2"><div class="card"><h3>When do I get paid?</h3><p class="small">One day after the brand approves your proof. A flagged task is paid only after a person decides it.</p></div><div class="card"><h3>What does Kavola take?</h3><p class="small">Your first 14 days are free, so you keep 100% of each fee. After that Kavola takes 10% and you keep 90%.</p></div><div class="card"><h3>Do I need an audience?</h3><p class="small">No. There is no follower minimum. A brand checks your pitch and your proof, not your follower count.</p></div><div class="card"><h3>What if my proof is rejected?</h3><p class="small">You can send proof again while revisions are left, or ask the owner to look at it. The brand must give a reason.</p></div></div>';
  }

  function legal(title, body){
    return '<div class="legal"><h1>' + esc(title) + '</h1><p class="sub">Demo text. No real money. No real contract.</p>' + body + '</div>';
  }

  function prices(){
    return head('Prices','Every price on one page.','<a class="btn sm" href="#/signup">Start free</a>') +
      '<div class="grid g3"><div class="card"><h3>Starter</h3><p class="money" style="font-size:2rem">$79</p><p class="small muted">One campaign · 3 live campaigns · 50 AI credits</p></div><div class="card" style="border:2px solid var(--accent)"><span class="badge good">Most chosen</span><h3>Growth</h3><p class="money" style="font-size:2rem">$199</p><p class="small muted">Five campaigns · 10 live campaigns · 200 AI credits</p></div><div class="card"><h3>Scale</h3><p class="money" style="font-size:2rem">$499</p><p class="small muted">Unlimited · 50 live campaigns · 1,000 AI credits</p></div></div>' +
      '<div class="card" style="margin-top:16px"><h3>The money rule</h3><p>14 days free. Then the creator keeps 90%. Job fee 6% + $0.30. Plans $79 / $199 / $499.</p></div>';
  }

  function forBrands(){
    return head('For brands','Put real people on your street.','<a class="btn sm" href="#/signup">Start a 14-day trial</a>') +
      '<div class="grid g2"><div class="card"><h3>Post a campaign</h3><p class="small">One product, one area, one budget and one set of proof rules. Smallest budget $100.</p></div><div class="card"><h3>Money rule</h3><p class="small">Plans $79 / $199 / $499. Job fee 6% + $0.30. 14 days free for the creator, then they keep 90%.</p></div></div>';
  }

  function product(){
    return head('Linen apron','Northstar Coffee · $48.00','<a class="btn sm" href="#/brand">Brand dashboard</a>') +
      '<div class="split"><div class="card pad"><div class="capture" style="min-height:220px"><span class="cap-label">Product photo</span><strong>Linen apron</strong><span class="cap-size">Cream block · no image</span></div><p style="margin-top:12px">A linen apron for weeknight cooks. Ships in a small box with a paper insert.</p><p class="money" style="font-size:1.4rem">$48.00</p><p class="small muted">20% commission · 5 in stock</p></div><div class="card"><h3>Buyer rules</h3><p class="small">30-day returns. Buyer pays return postage. Refund to the original card within 5 days.</p><a class="btn" href="#/order">Open buyer order</a></div></div>';
  }

  function messages(){
    return head('Messages','Talk to a brand or the owner.','<a class="btn sm" href="#/help">Help</a>') +
      '<div class="split"><div class="stack">' + MESSAGES.map(function(m){ return '<div class="card"><div class="between"><strong>' + esc(m.from) + '</strong><span class="small muted">' + esc(m.when) + '</span></div><p class="small" style="margin-top:6px">' + esc(m.text) + '</p></div>'; }).join('') + '</div><div class="card"><h3>New message</h3><div class="field"><label>To</label><select><option>Northstar Coffee</option><option>Glow Lab</option></select></div><div class="field"><label>Message</label><textarea placeholder="Write a short message."></textarea></div><button class="btn" data-action="save">Send</button></div></div>';
  }

  function settings(){
    return head('Account settings','Your name, email and phone.','<a class="btn sm" href="#/dashboard">My hub</a>') +
      '<div class="split"><div class="card pad"><div class="field"><label>Name</label><input value="Maya Chen"></div><div class="field"><label>Email</label><input value="maya.chen1@example.test"></div><div class="field"><label>Phone</label><input value="+1 512 555 0101"></div><button class="btn" data-action="save">Save</button></div><div class="card"><h3>Role</h3><p class="small">Creator</p><h3>Plan</h3><p class="small">Free for 14 days. Then you keep 90%.</p></div></div>';
  }

  function tasks(){
    return head('Tasks','Walking, running, driving and store visits near you.','<a class="btn sm" href="#/map">Open map</a>') +
      '<div class="grid g2">' + TASKS.map(function(t){ return '<div class="card"><div class="between"><span class="badge ' + (t.status === 'Approved' ? 'good' : t.status === 'Open' ? '' : 'warn') + '">' + esc(t.status) + '</span><span class="money">' + esc(t.fee) + '</span></div><h3 style="margin-top:10px">' + esc(t.title) + '</h3><p class="small muted">' + esc(t.when) + '</p><a class="btn sm" href="#/proof">Send proof</a></div>'; }).join('') + '</div>';
  }

  function nearby(){
    return head('Near me','Events and businesses near you.','<a class="btn sm" href="#/map">Open map</a>') + drawnMap() +
      '<div class="grid g3" style="margin-top:14px"><div class="card"><h3>Northstar Coffee</h3><p class="small muted">0.4 km · Store visit</p></div><div class="card"><h3>City Lights</h3><p class="small muted">0.8 km · Live event</p></div><div class="card"><h3>Glow Lab</h3><p class="small muted">1.4 km · Photo walk</p></div></div>';
  }

  function auth(title, sub, fields, action){
    return '<div class="card pad" style="max-width:520px;margin:0 auto"><h1>' + esc(title) + '</h1><p class="sub">' + esc(sub) + '</p>' + fields + '<button class="btn block" data-action="save">' + esc(action) + '</button><p class="small muted" style="margin-top:12px">Demo only. No account is made.</p></div>';
  }

  function login(){ return auth('Log in','Use the demo role switch. No password is needed.', '<div class="field"><label>Email</label><input value="maya.chen1@example.test"></div><div class="field"><label>Password</label><input type="password" value="demo">', 'Log in'); }
  function signup(){ return auth('Sign up','Pick a role and start. No real account is made.', '<div class="field"><label>Name</label><input value="Maya Chen"></div><div class="field"><label>Email</label><input value="maya.chen1@example.test"></div><div class="field"><label>Role</label><select><option>Creator</option><option>Brand</option></select></div>', 'Create account'); }
  function forgot(){ return auth('Forgot password','We would send a link. This demo does not send mail.', '<div class="field"><label>Email</label><input value="maya.chen1@example.test"></div>', 'Send link'); }
  function reset(){ return auth('Reset password','Choose a new password. This demo does not save it.', '<div class="field"><label>New password</label><input type="password" value="demo"></div>', 'Save password'); }
  function confirm(){ return auth('Confirm email','This demo has no mail. The account is already ready.', '<div class="field"><label>Email</label><input value="maya.chen1@example.test"></div>', 'Continue'); }

  var PAGES = {
    '/': home, '/feed': feed, '/opportunities': opportunities, '/map': mapPage, '/events': events,
    '/dashboard': dashboard, '/wallet': wallet, '/proof': proof, '/brand': brand, '/brand-setup': brandSetup,
    '/brand-profile': brandProfile, '/creator-profile': creatorProfile, '/studio': studio, '/admin': admin,
    '/ops': ops, '/order': order, '/help': help, '/prices': prices, '/for-brands': forBrands,
    '/product': product, '/messages': messages, '/settings': settings, '/tasks': tasks, '/nearby': nearby,
    '/login': login, '/signup': signup, '/forgot': forgot, '/reset': reset, '/confirm-email': confirm
  };

  function legalPage(title, body){ return function(){ return legal(title, body); }; }
  PAGES['/terms'] = legalPage('Terms of use','<h2>1. The service</h2><p>Kavola connects brands with creators. A brand posts a campaign. A creator does the work and sends proof. The brand approves. Money moves after approval.</p><h2>2. Money</h2><p>Your first 14 days are free. After that the creator keeps 90% of each job fee. The brand pays a job fee of 6% + $0.30. Plans are $79 / $199 / $499.</p><h2>3. Proof</h2><p>Proof must be true. A false proof can be rejected. A rejected proof needs a reason.</p>');
  PAGES['/privacy'] = legalPage('Privacy','<h2>What we keep</h2><p>Account details, job records, proof and payout records. We do not sell personal data.</p><h2>Location</h2><p>A creator can turn sharing off. A brand sees a blurred area, never an exact live spot.</p>');
  PAGES['/cookies'] = legalPage('Cookies','<h2>What cookies do</h2><p>One cookie keeps you signed in. No ad cookies. No tracking pixels.</p>');
  PAGES['/fees'] = legalPage('Fees','<h2>Creator</h2><p>14 days free. Then the creator keeps 90%. Kavola takes 10% of each job fee.</p><h2>Brand</h2><p>Job fee 6% + $0.30. Card deposit fee 1.5%. Plans $79 / $199 / $499.</p><h2>Payout</h2><p>No Kavola fee. The smallest payout is $10.</p>');
  PAGES['/returns'] = legalPage('Returns and refunds','<h2>Return window</h2><p>Each product page shows its own window. The demo product uses 30 days.</p><h2>Refund</h2><p>Refund to the original card within 5 days after the return arrives.</p>');
  PAGES['/shipping'] = legalPage('Shipping','<h2>Carriers</h2><p>USPS, UPS, FedEx and DHL. The buyer page shows every scan.</p><h2>Tracking</h2><p>A number is checked before it saves. A fake number is refused.</p>');
  PAGES['/acceptable-use'] = legalPage('Acceptable use','<h2>Do not</h2><p>Do not fake proof, spam, harass, or sell illegal goods. Do not share another person’s private data.</p>');
  PAGES['/dmca'] = legalPage('DMCA','<h2>Copyright</h2><p>Send a notice with the work, the link and your contact details. We remove clear cases and tell the other side.</p>');
  PAGES['/creator-agreement'] = legalPage('Creator agreement','<h2>Your work</h2><p>You do the job, send true proof and keep your account safe. You keep 90% after the 14-day trial.</p>');
  PAGES['/brand-agreement'] = legalPage('Brand agreement','<h2>Your campaign</h2><p>You set a real budget and a clear proof rule. You approve or reject with a reason. You pay the job fee 6% + $0.30.</p>');

  function route(){
    var raw = location.hash || '#/';
    var parts = raw.replace(/^#/, '').split('?');
    var path = parts[0] || '/';
    var q = new URLSearchParams(parts[1] || '');
    if (path.indexOf('/campaign') === 0) return campaign(q);
    if (path.indexOf('/order') === 0) return order(q);
    var fn = PAGES[path];
    if (!fn) return '<div class="card pad"><h1>Page not found</h1><p class="sub">The link may be old.</p><a class="btn" href="#/">Go home</a></div>';
    return fn(q);
  }

  function navFor(role){
    var base = [['#/','Home'],['#/opportunities','Jobs'],['#/map','Map'],['#/events','Events'],['#/help','Help']];
    if (role === 'creator') base = [['#/feed','Feed'],['#/opportunities','Jobs'],['#/map','Map'],['#/dashboard','My hub'],['#/wallet','Wallet'],['#/proof','Send proof']];
    if (role === 'brand') base = [['#/brand','Brand'],['#/studio','Studio'],['#/opportunities','Jobs'],['#/map','Map'],['#/messages','Messages']];
    if (role === 'owner') base = [['#/admin','Owner'],['#/ops','Ops map'],['#/opportunities','Jobs'],['#/map','Map'],['#/help','Help']];
    return base;
  }

  function render(){
    var path = (location.hash || '#/').replace(/^#/, '').split('?')[0] || '/';
    app.innerHTML = route();
    nav.innerHTML = navFor(state.role).map(function(n){
      var on = path === n[0].replace(/^#/, '') || (n[0] === '#/' && path === '/');
      return '<a href="' + n[0] + '" class="' + (on ? 'on' : '') + '">' + esc(n[1]) + '</a>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.role-btn'), function(b){
      b.classList.toggle('on', b.getAttribute('data-role') === state.role);
    });
    menu.innerHTML = ['Start','Creator','Brand','Owner','Help','Account'].map(function(group){
      var items = ALL.filter(function(x){ return x[0] === group; });
      return '<div><h4>' + group + '</h4>' + items.map(function(x){ return '<a href="' + x[1] + '">' + esc(x[2]) + '</a>'; }).join('') + '</div>';
    }).join('') + '<div class="wide"><a href="#/studio?tab=kit">Studio · Brand kit</a><a href="#/studio?tab=photo">Photo fix</a><a href="#/studio?tab=product">Product maker</a><a href="#/studio?tab=ads">Ad pictures</a><a href="#/studio?tab=campaign">Campaign words</a><a href="#/studio?tab=text">Text on picture</a><a href="#/studio?tab=versions">Versions</a><a href="#/studio?tab=exports">Exports</a></div>';
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', function(e){
    var role = e.target.closest('[data-role]');
    if (role) { state.role = role.getAttribute('data-role'); render(); return; }
    var action = e.target.closest('[data-action]');
    if (action) {
      var n = document.getElementById('notice');
      if (n) n.innerHTML = '<div class="notice" style="margin-top:12px">Saved in this demo. No real money moved.</div>';
      return;
    }
    var link = e.target.closest('a[href^="#"]');
    if (link) {
      var d = link.closest('details');
      if (d) d.removeAttribute('open');
    }
  });
  window.addEventListener('hashchange', render);
  render();
})();