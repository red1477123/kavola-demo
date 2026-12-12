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
      '<div class="card" style="margin-top:14px"><h3>Shipping and returns</h3><p class="small"><strong>Shipping:</strong> The brand ships this product.</p><p class="small"><strong>Returns:</strong> Returns within 30 days.</p></div>' +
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
      '<div class="grid g3"><div class="card"><h3>Starter</h3><p class="money" style="font-size:2rem">$29</p><p class="small muted">5 campaigns open · Job fee 6% + $0.30 · 1 seat · 50 AI credits</p></div><div class="card" style="border:2px solid var(--accent)"><span class="badge good">Most chosen</span><h3>Growth</h3><p class="money" style="font-size:2rem">$99</p><p class="small muted">25 campaigns open · Job fee 4% + $0.30 · 3 seats · 200 AI credits</p></div><div class="card"><h3>Scale</h3><p class="money" style="font-size:2rem">$249</p><p class="small muted">100 campaigns open · Job fee 3% + $0.30 · 10 seats · 1,000 AI credits</p></div></div>' +
      '<div class="card" style="margin-top:16px"><h3>Pay as you go</h3><p>$9 per campaign, plus a job fee of 8% + $0.30. No plan and no subscription.</p><p class="small muted">Yearly is 10 months for 12.</p></div>' +
      '<div class="card" style="margin-top:16px"><h3>The money rule</h3><p>14 days free, up to 3 campaigns, no card. Then the creator keeps 90% of each job fee. Card fee 3% + $0.30, taken by the card company.</p><p>A job must pay $11.12 gross to reach the $10 net payout floor.</p></div>';
  }

  function forBrands(){
    return head('For brands','Put real people on your street.','<a class="btn sm" href="#/signup">Start a 14-day trial</a>') +
      '<div class="grid g2"><div class="card"><h3>Post a campaign</h3><p class="small">One product, one area, one budget and one set of proof rules. Smallest budget $100.</p></div><div class="card"><h3>Money rule</h3><p class="small">Plans $29 / $99 / $249. Job fee 3% to 6% + $0.30, by plan. 14 days free for the creator, then they keep 90%.</p></div></div>';
  }

  function product(){
    return head('Linen apron','Northstar Coffee · $48.00','<a class="btn sm" href="#/brand">Brand dashboard</a>') +
      '<div class="split"><div class="card pad"><div class="capture" style="min-height:220px"><span class="cap-label">Product photo</span><strong>Linen apron</strong><span class="cap-size">Cream block · no image</span></div><p style="margin-top:12px">A linen apron for weeknight cooks. Ships in a small box with a paper insert.</p><p class="money" style="font-size:1.4rem">$48.00</p><p class="small"><strong>Shipping:</strong> The brand ships this product.</p><p class="small"><strong>Returns:</strong> Returns within 30 days.</p><p class="small muted">20% commission · 5 in stock</p></div><div class="card"><h3>Buyer rules</h3><p class="small">The brand ships this product. Returns within 30 days. Buyer pays return postage. Refund to the original card within 5 days.</p><a class="btn" href="#/order">Open buyer order</a></div></div>';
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
  PAGES['/terms'] = legalPage('Terms of use','<h2>1. The service</h2><p>Kavola connects brands with creators. A brand posts a campaign. A creator does the work and sends proof. The brand approves. Money moves after approval.</p><h2>2. Money</h2><p>Your first 14 days are free. After that the creator keeps 90% of each job fee. The brand pays a job fee of 3% to 6% + $0.30, by plan. Plans are $29 / $99 / $249.</p><h2>3. Proof</h2><p>Proof must be true. A false proof can be rejected. A rejected proof needs a reason.</p>');
  PAGES['/privacy'] = legalPage('Privacy','<h2>What we keep</h2><p>Account details, job records, proof and payout records. We do not sell personal data.</p><h2>Location</h2><p>A creator can turn sharing off. A brand sees a blurred area, never an exact live spot.</p>');
  PAGES['/cookies'] = legalPage('Cookies','<h2>What cookies do</h2><p>One cookie keeps you signed in. No ad cookies. No tracking pixels.</p>');
  PAGES['/fees'] = legalPage('Fees','<h2>Creator</h2><p>14 days free. Then the creator keeps 90%. Kavola takes 10% of each job fee.</p><h2>Brand</h2><p>Job fee 3% to 6% + $0.30, by plan. Card deposit fee 3% + $0.30. Plans $29 / $99 / $249.</p><h2>Payout</h2><p>No Kavola fee. The smallest payout is $10.</p>');
  PAGES['/returns'] = legalPage('Returns and refunds','<h2>Return window</h2><p>Each product page shows its own window. The demo product uses 30 days.</p><h2>Refund</h2><p>Refund to the original card within 5 days after the return arrives.</p>');
  PAGES['/shipping'] = legalPage('Shipping','<h2>Carriers</h2><p>USPS, UPS, FedEx and DHL. The buyer page shows every scan.</p><h2>Tracking</h2><p>A number is checked before it saves. A fake number is refused.</p>');
  PAGES['/acceptable-use'] = legalPage('Acceptable use','<h2>Do not</h2><p>Do not fake proof, spam, harass, or sell illegal goods. Do not share another person’s private data.</p>');
  PAGES['/dmca'] = legalPage('DMCA','<h2>Copyright</h2><p>Send a notice with the work, the link and your contact details. We remove clear cases and tell the other side.</p>');
  PAGES['/creator-agreement'] = legalPage('Creator agreement','<h2>Your work</h2><p>You do the job, send true proof and keep your account safe. You keep 90% after the 14-day trial.</p>');
  PAGES['/brand-agreement'] = legalPage('Brand agreement','<h2>Your campaign</h2><p>You set a real budget and a clear proof rule. You approve or reject with a reason. You pay the job fee 3% to 6% + $0.30, by plan.</p>');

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
      if (action.getAttribute('data-action') === 'hide-comment') {
        var box = action.closest('[data-comment]');
        if (box) box.innerHTML = '<span class="small muted">Comment hidden by the post owner.</span>';
        return;
      }
      var n = document.getElementById('notice');
      if (action.getAttribute('data-action') === 'proof') {
        var tick = document.getElementById('ad-tick');
        if (tick && !tick.checked) {
          if (n) n.innerHTML = '<div class="notice" style="margin-top:12px">Tick the ad label line before you send proof.</div>';
          return;
        }
        if (n) n.innerHTML = '<div class="notice" style="margin-top:12px">Proof sent with the ad label ticked. The brand sees the tick. Saved in this demo. No real money moved.</div>';
        return;
      }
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
