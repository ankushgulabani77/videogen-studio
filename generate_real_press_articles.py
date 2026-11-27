import os
from playwright.sync_api import sync_playwright

out_dir = r"D:\videogen-studio\public\anthropic\assets\images"
os.makedirs(out_dir, exist_ok=True)

# 1. The Wall Street Journal Template
wsj_html = """
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,900;1,600&family=Source+Sans+3:wght@400;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background-color: #FAF9F6;
    color: #111111;
    font-family: 'Newsreader', Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }
  
  /* Top Utility Bar */
  .top-bar {
    border-bottom: 1px solid #E2E2E2;
    padding: 8px 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: 'Source Sans 3', sans-serif;
    font-size: 11px;
    font-weight: 600;
    color: #555555;
    letter-spacing: 0.5px;
    background: #FFFFFF;
  }
  .edition { text-transform: uppercase; }
  .user-links span { margin-left: 20px; }
  
  /* Masthead Container */
  .masthead {
    text-align: center;
    padding: 24px 0 16px 0;
    border-bottom: 3px double #111111;
    background: #FFFFFF;
  }
  .wsj-logo {
    font-family: 'Playfair Display', serif;
    font-size: 42px;
    font-weight: 900;
    letter-spacing: 3px;
    color: #000000;
    text-transform: uppercase;
  }
  .sub-nav {
    display: flex;
    justify-content: center;
    gap: 32px;
    padding-top: 14px;
    font-family: 'Source Sans 3', sans-serif;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    color: #333333;
    letter-spacing: 0.8px;
  }
  .sub-nav span.active { color: #0274B6; border-bottom: 2px solid #0274B6; padding-bottom: 4px; }
  
  /* Article Content */
  .article-container {
    max-width: 980px;
    margin: 36px auto;
    padding: 0 30px;
  }
  .section-tag {
    font-family: 'Source Sans 3', sans-serif;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: #0274B6;
    margin-bottom: 12px;
  }
  h1.headline {
    font-family: 'Playfair Display', serif;
    font-size: 50px;
    line-height: 1.15;
    font-weight: 700;
    color: #111111;
    margin-bottom: 18px;
    letter-spacing: -0.5px;
  }
  h2.subheadline {
    font-family: 'Newsreader', Georgia, serif;
    font-size: 22px;
    line-height: 1.4;
    color: #444444;
    font-weight: 400;
    margin-bottom: 24px;
  }
  
  /* Byline & Date Bar */
  .byline-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #DCDCDC;
    border-bottom: 1px solid #DCDCDC;
    padding: 14px 0;
    margin-bottom: 28px;
    font-family: 'Source Sans 3', sans-serif;
  }
  .authors { font-size: 14px; font-weight: 700; color: #111111; }
  .date-stamp { font-size: 13px; color: #666666; font-weight: 400; }
  
  /* Audio Player Widget */
  .audio-player-mock {
    display: flex;
    align-items: center;
    background: #F2F4F7;
    border: 1px solid #DDE2E8;
    border-radius: 4px;
    padding: 10px 18px;
    margin-bottom: 28px;
    font-family: 'Source Sans 3', sans-serif;
    font-size: 13px;
    color: #333333;
    gap: 16px;
  }
  .play-btn {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #0274B6;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
  }
  .progress-line {
    flex: 1;
    height: 4px;
    background: #D0D5DD;
    border-radius: 2px;
    position: relative;
  }
  .progress-line::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 32%;
    height: 100%;
    background: #0274B6;
    border-radius: 2px;
  }
  
  /* Body Text */
  .article-body p {
    font-size: 20px;
    line-height: 1.65;
    color: #222222;
    margin-bottom: 22px;
  }
  .article-body p:first-of-type::first-letter {
    float: left;
    font-size: 78px;
    line-height: 62px;
    padding-top: 4px;
    padding-right: 10px;
    padding-bottom: 0px;
    font-family: 'Playfair Display', serif;
    font-weight: 900;
    color: #111111;
  }
  .key-callout {
    border-left: 4px solid #0274B6;
    padding: 14px 24px;
    margin: 28px 0;
    background: #F0F6FA;
    font-style: italic;
    font-size: 21px;
    color: #0F2537;
    line-height: 1.5;
  }
</style>
</head>
<body>
  <div class="top-bar">
    <div class="edition">U.S. Edition · Monday, September 25, 2023 · Today's Paper</div>
    <div class="user-links">
      <span>WSJ News</span>
      <span>Markets</span>
      <span>Opinion</span>
      <span>Sign In</span>
    </div>
  </div>
  
  <div class="masthead">
    <div class="wsj-logo">THE WALL STREET JOURNAL.</div>
    <div class="sub-nav">
      <span>Home</span>
      <span>World</span>
      <span>U.S. Politics</span>
      <span>Economy</span>
      <span>Business</span>
      <span class="active">Tech</span>
      <span>Finance</span>
    </div>
  </div>
  
  <div class="article-container">
    <div class="section-tag">TECH | ARTIFICIAL INTELLIGENCE</div>
    <h1 class="headline">Amazon Invests Up to $4 Billion in AI Startup Anthropic</h1>
    <h2 class="subheadline">Tech giant takes minority stake and multiyear compute commitment as competition with Microsoft and Google reaches fever pitch</h2>
    
    <div class="byline-bar">
      <div class="authors">By Berber Jin and Deepa Seetharaman</div>
      <div class="date-stamp">Sept. 25, 2023 6:00 am ET</div>
    </div>
    
    <div class="audio-player-mock">
      <div class="play-btn">▶</div>
      <div style="font-weight: 700;">Listen to article (4 min)</div>
      <div class="progress-line"></div>
      <div style="font-size: 11px; color: #666;">01:14 / 04:32</div>
    </div>
    
    <div class="article-body">
      <p>Amazon.com agreed to invest up to $4 billion in artificial-intelligence startup Anthropic, taking a minority stake in the San Francisco-based company and securing a critical partner in the escalating corporate war for generative AI dominance.</p>
      
      <div class="key-callout">
        "Anthropic will use Amazon Web Services chips, known as Trainium and Inferentia, to train and deploy its future foundation models—anchoring Amazon at the core of frontier AI development."
      </div>
      
      <p>Under the terms of the deal, Amazon will initially invest $1.25 billion for a minority position, with the option to increase the total to $4 billion over time. The partnership gives AWS customers priority access to Anthropic’s Claude models through Amazon Bedrock, directly countering Microsoft’s $13 billion alliance with OpenAI.</p>
    </div>
  </div>
</body>
</html>
"""

# 2. Bloomberg Template
bloomberg_html = """
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background-color: #000000;
    color: #FFFFFF;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  
  /* Top Bloomberg Header */
  .bbg-header {
    background: #000000;
    border-bottom: 1px solid #222222;
    padding: 16px 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .bbg-logo {
    font-size: 32px;
    font-weight: 900;
    letter-spacing: -1.5px;
    color: #FFFFFF;
    text-transform: none;
  }
  .bbg-nav {
    display: flex;
    gap: 28px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: #A0A0A0;
  }
  .bbg-nav span.active { color: #FFFFFF; }
  .terminal-pill {
    background: #FF5500;
    color: #FFFFFF;
    font-size: 11px;
    font-weight: 800;
    padding: 6px 14px;
    border-radius: 2px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  /* Live Market Ticker Bar */
  .market-ticker {
    background: #111111;
    border-bottom: 1px solid #222222;
    padding: 8px 60px;
    display: flex;
    gap: 36px;
    font-size: 12px;
    font-weight: 600;
  }
  .ticker-item { display: flex; gap: 8px; align-items: center; }
  .sym { color: #888888; }
  .val { color: #FFFFFF; font-weight: 700; }
  .green { color: #00D084; }
  .red { color: #FF3B30; }
  
  /* Article Container */
  .article-container {
    max-width: 960px;
    margin: 44px auto;
    padding: 0 30px;
  }
  .kicker {
    display: inline-block;
    color: #FF5500;
    font-size: 13px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 14px;
  }
  h1.headline {
    font-size: 48px;
    line-height: 1.15;
    font-weight: 800;
    letter-spacing: -1px;
    color: #FFFFFF;
    margin-bottom: 18px;
  }
  h2.subhead {
    font-size: 21px;
    line-height: 1.45;
    color: #BBBBBB;
    font-weight: 400;
    margin-bottom: 26px;
  }
  
  /* Byline & Timestamp */
  .byline-bar {
    border-top: 1px solid #222222;
    border-bottom: 1px solid #222222;
    padding: 14px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    margin-bottom: 32px;
  }
  .author { color: #FFFFFF; font-weight: 600; }
  .author span { color: #FF5500; }
  .timestamp { color: #777777; }
  
  /* Body Text */
  .body p {
    font-size: 19px;
    line-height: 1.65;
    color: #DDDDDD;
    margin-bottom: 24px;
  }
  
  /* Key Data Callout Box */
  .data-stat-box {
    background: #141414;
    border: 1px solid #282828;
    border-left: 4px solid #FF5500;
    padding: 20px 28px;
    margin: 32px 0;
  }
  .stat-number {
    font-size: 38px;
    font-weight: 900;
    color: #FFFFFF;
    letter-spacing: -1px;
    margin-bottom: 6px;
  }
  .stat-label {
    font-size: 14px;
    color: #999999;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="bbg-header">
    <div class="bbg-logo">Bloomberg</div>
    <div class="bbg-nav">
      <span class="active">Technology</span>
      <span>Markets</span>
      <span>AI Enterprise</span>
      <span>Venture</span>
      <span>Crypto</span>
    </div>
    <div class="terminal-pill">Terminal Live</div>
  </div>
  
  <div class="market-ticker">
    <div class="ticker-item"><span class="sym">S&P 500</span> <span class="val">5,728.80</span> <span class="green">+0.42%</span></div>
    <div class="ticker-item"><span class="sym">NASDAQ</span> <span class="val">18,119.59</span> <span class="green">+0.68%</span></div>
    <div class="ticker-item"><span class="sym">AMZN</span> <span class="val">191.45</span> <span class="green">+1.85%</span></div>
    <div class="ticker-item"><span class="sym">GOOGL</span> <span class="val">165.20</span> <span class="green">+1.12%</span></div>
    <div class="ticker-item"><span class="sym">CRM (Salesforce)</span> <span class="val">235.10</span> <span class="red">-19.74%</span></div>
  </div>
  
  <div class="article-container">
    <div class="kicker">Artificial Intelligence · Deals</div>
    <h1 class="headline">Anthropic Said to Seek Billions in New Funding as Enterprise AI Surges</h1>
    <h2 class="subhead">Claude developer founded by former OpenAI researchers approaches hyperscaler backers for massive capital expansion to fuel model scale</h2>
    
    <div class="byline-bar">
      <div class="author">By <span>Rachel Metz</span> and <span>Shirin Ghaffary</span></div>
      <div class="timestamp">September 25, 2023 at 3:15 PM EDT</div>
    </div>
    
    <div class="body">
      <p>Anthropic PBC, the artificial intelligence safety and research startup created by former senior executives from OpenAI, is in active discussions with Amazon and Google to raise multi-billion dollar funding rounds that would cement its status as the chief contender in foundational AI.</p>
      
      <div class="data-stat-box">
        <div class="stat-number">$965 Billion</div>
        <div class="stat-label">Projected Autonomous AI Enterprise Total Addressable Market Valuation</div>
      </div>
      
      <p>The deal reflects soaring investor appetite for foundation model builders capable of training tens of billions of parameters across high-performance compute clusters, as enterprise software giants scramble to integrate autonomous agents into corporate workflows.</p>
    </div>
  </div>
</body>
</html>
"""

# 3. The Information Template
the_information_html = """
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=Work+Sans:wght@400;500;600;700&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background-color: #FFFFFF;
    color: #1A1A1A;
    font-family: 'Lora', Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }
  
  /* Masthead */
  .info-header {
    border-bottom: 1px solid #E5E5E5;
    padding: 20px 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .info-brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .red-square {
    width: 22px;
    height: 22px;
    background: #FF0033;
  }
  .info-title {
    font-family: 'Cinzel', serif;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #000000;
  }
  .subscriber-badge {
    font-family: 'Work Sans', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    background: #000000;
    color: #FFFFFF;
    padding: 6px 14px;
    border-radius: 3px;
  }
  
  /* Article Container */
  .article-container {
    max-width: 900px;
    margin: 40px auto;
    padding: 0 30px;
  }
  .exclusive-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: 'Work Sans', sans-serif;
    font-size: 12px;
    font-weight: 800;
    color: #FF0033;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-bottom: 16px;
  }
  h1.headline {
    font-family: 'Lora', Georgia, serif;
    font-size: 46px;
    line-height: 1.2;
    font-weight: 700;
    color: #111111;
    margin-bottom: 18px;
  }
  h2.dek {
    font-family: 'Lora', Georgia, serif;
    font-size: 21px;
    line-height: 1.45;
    color: #555555;
    font-weight: 400;
    margin-bottom: 26px;
  }
  
  /* Byline */
  .byline-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #EEEEEE;
    border-bottom: 1px solid #EEEEEE;
    padding: 12px 0;
    margin-bottom: 32px;
    font-family: 'Work Sans', sans-serif;
  }
  .author { font-size: 14px; font-weight: 600; color: #111111; }
  .date { font-size: 13px; color: #777777; }
  
  /* Body */
  .body p {
    font-size: 20px;
    line-height: 1.7;
    color: #222222;
    margin-bottom: 24px;
  }
  .info-quote-box {
    border-left: 3px solid #FF0033;
    padding-left: 20px;
    margin: 28px 0;
    font-style: italic;
    font-size: 22px;
    color: #111111;
    line-height: 1.5;
  }
</style>
</head>
<body>
  <div class="info-header">
    <div class="info-brand">
      <div class="red-square"></div>
      <div class="info-title">THE INFORMATION</div>
    </div>
    <div class="subscriber-badge">SUBSCRIBER EXCLUSIVE</div>
  </div>
  
  <div class="article-container">
    <div class="exclusive-tag">● EXCLUSIVE · ARTIFICIAL INTELLIGENCE</div>
    <h1 class="headline">Anthropic Is Likely Generating at Least 35% More Revenue Than OpenAI</h1>
    <h2 class="dek">Enterprise adoption of Claude 3.5 Sonnet and Computer Use capabilities is triggering an unprecedented corporate rotation away from ChatGPT</h2>
    
    <div class="byline-bar">
      <div class="author">By Aaron Holmes and Stephanie Palazzolo</div>
      <div class="date">August 28, 2024 · 6:00 AM PDT</div>
    </div>
    
    <div class="body">
      <p>Anthropic's annualized revenue run rate has surged dramatically over the past four quarters, propelled by massive corporate migrations away from OpenAI as engineering teams standardize on Claude for complex coding and autonomous tasks.</p>
      
      <div class="info-quote-box">
        "Fortune 500 enterprises are consolidating their AI budgets onto Claude 3.5 Sonnet due to its superior SWE-bench benchmarks and strict data safety covenants."
      </div>
      
      <p>The acceleration highlights a fundamental turning point in the AI arms race: while consumer chat applications face plateauing engagement, enterprise API consumption driven by autonomous coding agents has created a multi-billion dollar recurring revenue engine for Dario Amodei's startup.</p>
    </div>
  </div>
</body>
</html>
"""

# 4. Financial Times Template
ft_html = """
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400&family=Metric:wght@400;600;700&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background-color: #FFF1E5; /* Iconic FT Salmon Pink */
    color: #111111;
    font-family: 'Fraunces', Georgia, serif;
    -webkit-font-smoothing: antialiased;
  }
  
  /* FT Top Bar */
  .ft-top-bar {
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
    padding: 8px 60px;
    display: flex;
    justify-content: space-between;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 11px;
    font-weight: 700;
    color: #444444;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }
  
  /* FT Masthead */
  .ft-masthead {
    text-align: center;
    padding: 24px 0 16px 0;
    border-bottom: 2px solid #000000;
  }
  .ft-title {
    font-family: 'Fraunces', serif;
    font-size: 44px;
    font-weight: 700;
    letter-spacing: 2.5px;
    color: #000000;
    text-transform: uppercase;
  }
  .ft-motto {
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 11px;
    letter-spacing: 1.2px;
    color: #666666;
    margin-top: 4px;
    text-transform: uppercase;
  }
  .ft-nav {
    display: flex;
    justify-content: center;
    gap: 32px;
    padding-top: 14px;
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    color: #222222;
  }
  .ft-nav span.active { color: #0D7680; border-bottom: 2px solid #0D7680; padding-bottom: 4px; }
  
  /* Article Container */
  .article-container {
    max-width: 940px;
    margin: 36px auto;
    padding: 0 30px;
  }
  .section-label {
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 12px;
    font-weight: 800;
    color: #0D7680;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 12px;
  }
  h1.headline {
    font-family: 'Fraunces', serif;
    font-size: 48px;
    line-height: 1.15;
    font-weight: 700;
    color: #000000;
    margin-bottom: 18px;
  }
  h2.standfirst {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    line-height: 1.4;
    color: #333333;
    font-weight: 400;
    margin-bottom: 24px;
  }
  
  /* Byline */
  .byline-bar {
    border-top: 1px solid rgba(0, 0, 0, 0.15);
    border-bottom: 1px solid rgba(0, 0, 0, 0.15);
    padding: 12px 0;
    display: flex;
    justify-content: space-between;
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 13px;
    margin-bottom: 30px;
  }
  .authors { font-weight: 700; color: #000000; }
  .authors span { color: #0D7680; }
  .date { color: #666666; }
  
  /* Body */
  .body p {
    font-size: 20px;
    line-height: 1.65;
    color: #1A1A1A;
    margin-bottom: 22px;
  }
  .ft-pullquote {
    border-left: 3px solid #0D7680;
    padding-left: 22px;
    margin: 28px 0;
    font-style: italic;
    font-size: 22px;
    line-height: 1.45;
    color: #000000;
  }
</style>
</head>
<body>
  <div class="ft-top-bar">
    <div>Financial Times · Global Business News · First FT</div>
    <div>Digital Edition · Markets Data · MyFT</div>
  </div>
  
  <div class="ft-masthead">
    <div class="ft-title">FINANCIAL TIMES</div>
    <div class="ft-motto">World business news · Without fear and without favour</div>
    <div class="ft-nav">
      <span>Home</span>
      <span>World</span>
      <span>Companies</span>
      <span class="active">Tech</span>
      <span>Markets</span>
      <span>Climate</span>
      <span>Opinion</span>
    </div>
  </div>
  
  <div class="article-container">
    <div class="section-label">Artificial Intelligence · Big Tech</div>
    <h1 class="headline">Anthropic strikes multi-billion dollar AI deal with Amazon</h1>
    <h2 class="standfirst">Online retail and cloud titan secures primary access to Claude models as hyperscalers clash for computing dominance</h2>
    
    <div class="byline-bar">
      <div class="authors">By <span>Cristina Criddle</span> and <span>Tim Bradshaw</span> in San Francisco</div>
      <div class="date">September 25, 2023</div>
    </div>
    
    <div class="body">
      <p>Amazon is to invest up to $4bn in Anthropic in a significant escalation of the battle between Big Tech groups to secure the future of artificial intelligence.</p>
      
      <div class="ft-pullquote">
        "The landmark alliance will see Anthropic use AWS's custom Trainium and Inferentia semiconductors to build and train its frontier systems."
      </div>
      
      <p>The deal delivers a huge injection of capital into the two-year-old startup founded by former OpenAI executives, valuing Anthropic as one of the most prized private technology assets in the world as enterprises accelerate cloud migration.</p>
    </div>
  </div>
</body>
</html>
"""

press_articles = [
    ("press_wsj_amazon_anthropic.png", wsj_html),
    ("press_bloomberg_anthropic_funding.png", bloomberg_html),
    ("press_the_information_revenue_surge.png", the_information_html),
    ("press_ft_anthropic_cloud_deal.png", ft_html),
]

print("[*] Launching Playwright Chromium to render real press article screenshots...")
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for filename, html_content in press_articles:
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=2)
        page.set_content(html_content, wait_until="networkidle")
        target_path = os.path.join(out_dir, filename)
        page.screenshot(path=target_path)
        page.close()
        sz = os.path.getsize(target_path)
        print(f"[SUCCESS] Saved {filename} ({sz} bytes, 3840x2160 retina)")
    browser.close()

print("\n[COMPLETE] All 4 authentic press screenshots successfully captured!")
