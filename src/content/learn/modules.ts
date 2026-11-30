import { taxSources, type SourceReference } from "@/content/sources";
export type Category = "Security" | "Crypto 101" | "Trading" | "Tax";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Lesson {
  id: string;
  title: string;
  estimatedTime: number; // minutes
}

export interface Module {
  slug: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  estimatedTime: number;
  lessons: Lesson[];
  contentHTML: string;
  relatedModules: string[];
  publishedAt: Date;
  updatedAt?: Date;
  sources?: SourceReference[];
}

export const modules: Module[] = [
  {
    slug:"crypto-transfer-networks",title:"Check the Network Before Sending Crypto",description:"Coffee × Crypto: why the coin, network and receiving platform must match before a transfer.",category:"Security",difficulty:"beginner",estimatedTime:4,
    lessons:[{id:"lesson-1",title:"A ticker is not a network",estimatedTime:2},{id:"lesson-2",title:"Before you send",estimatedTime:2}],
    contentHTML:`<h3>A ticker is not a network</h3><p>A crypto transfer needs a supported asset, the correct blockchain network and the recipient’s destination details. Matching an address format alone does not establish that a platform will credit the transfer.</p><p>For example, a token can exist on multiple networks. The receiving platform may accept only some of them. Check its current deposit instructions for that exact asset before choosing a withdrawal network.</p><h3>Before you send</h3><ol><li>Open the recipient platform’s deposit instructions yourself.</li><li>Match the asset and the full network name at both ends.</li><li>Check whether a memo or destination tag is required, along with minimum deposits and fees.</li><li>Check the copied destination carefully, including after pasting.</li><li>Where supported, send a small test above the minimum deposit and confirm receipt before sending more.</li></ol><p>Transfers can be difficult or impossible to recover. Never enter a seed phrase to receive funds or trust a stranger offering recovery. A test transfer reduces some operational risks; it does not guarantee safety.</p><h2>Keep a record</h2><p>Save the transaction hash, network, amount, date and fees. These records help you trace a transfer and reconcile your crypto activity.</p><p><a href="/series/coffee-x-crypto">Continue Coffee × Crypto</a> or read <a href="/learn/wallet-security">Wallet Security</a>.</p>`,
    relatedModules:["wallet-security","bitcoin-basics"],publishedAt:new Date("2026-10-02"),updatedAt:new Date("2026-10-02"),sources:[{title:"Ethereum documentation: networks and separate transaction histories",url:"https://ethereum.org/developers/docs/networks/"}],
  },

  // ─── SECURITY (First) ───────────────────────────────────────────────────────
  {
    slug: "wallet-security",
    title: "Wallet Security",
    description: "Learn how to secure your crypto wallets and protect your private keys from theft.",
    category: "Security",
    difficulty: "beginner",
    estimatedTime: 10,
    lessons: [
      { id: "lesson-1", title: "Types of Wallets", estimatedTime: 3 },
      { id: "lesson-2", title: "Private Keys vs Seed Phrases", estimatedTime: 4 },
      { id: "lesson-3", title: "Best Practices for Storage", estimatedTime: 3 },
    ],
    contentHTML: `
      <h2>Wallet Security: Protecting Your Crypto</h2>
      <p>Your wallet is your responsibility. Unlike traditional banks, there's no insurance or recovery if your keys are compromised.</p>

      <h3>Types of Wallets</h3>
      <p><strong>Hot Wallets:</strong> Internet-connected (mobile, desktop, web). Convenient but higher risk.</p>
      <p><strong>Cold Wallets:</strong> Offline storage (hardware, paper). Maximum security, slower to use.</p>

      <h3>Private Keys & Seed Phrases</h3>
      <p>Your seed phrase (12-24 words) is the master key to all your funds. Anyone with it can access everything.</p>
      <ul>
        <li>Never share your seed phrase with anyone</li>
        <li>Store it offline in a safe place</li>
        <li>Use a hardware wallet for large holdings</li>
        <li>Test your recovery phrase before relying on it</li>
      </ul>

      <h3>Storage Best Practices</h3>
      <p>Keep your seed phrase written down on paper or stored in a safe. Never take screenshots or store it in email/cloud.</p>
    `,
    relatedModules: ["avoiding-scams"],
    publishedAt: new Date("2026-03-28"),
  },
  {
    slug: "avoiding-scams",
    title: "Avoiding Scams",
    description: "Recognize common crypto scams and protect yourself from fraud, phishing, and rug pulls.",
    category: "Security",
    difficulty: "beginner",
    estimatedTime: 12,
    lessons: [
      { id: "lesson-1", title: "Common Scam Types", estimatedTime: 4 },
      { id: "lesson-2", title: "Red Flags & Warning Signs", estimatedTime: 4 },
      { id: "lesson-3", title: "How to Verify Legitimacy", estimatedTime: 4 },
    ],
    contentHTML: `
      <h2>Avoiding Crypto Scams</h2>
      <p>The crypto space attracts scammers. Learn to spot and avoid the most common schemes.</p>

      <h3>Common Scam Types</h3>
      <p><strong>Phishing:</strong> Fake websites that look real, stealing login credentials or seed phrases.</p>
      <p><strong>Rug Pulls:</strong> New tokens/projects that suddenly disappear after collecting funds.</p>
      <p><strong>Pump & Dump:</strong> Coordinated price inflation followed by mass selling.</p>
      <p><strong>Fake Giveaways:</strong> Promises to double your crypto if you send funds first.</p>

      <h3>Red Flags</h3>
      <ul>
        <li>Unsolicited DMs or emails promising returns</li>
        <li>Celebrity endorsements (often fake accounts)</li>
        <li>Guaranteed returns or "get rich quick" claims</li>
        <li>Pressure to act immediately</li>
        <li>Misspelled domain names</li>
        <li>Projects with anonymous teams (for large funds)</li>
      </ul>

      <h3>Verification Checklist</h3>
      <ul>
        <li>Check official social media (blue checkmark)</li>
        <li>Verify URLs character-by-character</li>
        <li>Research team members independently</li>
        <li>Look for security audits (for protocols/contracts)</li>
        <li>Check community forums for complaints</li>
      </ul>
    `,
    relatedModules: ["wallet-security"],
    publishedAt: new Date("2026-03-28"),
  },

  {
    slug:"two-factor-and-sim-swap",title:"Two-Factor Login and SIM Swap Protection",description:"Why a password alone is not enough for your exchange account, how a SIM swap works, and what to do about it.",category:"Security",difficulty:"beginner",estimatedTime:5,
    lessons:[{id:"lesson-1",title:"Why a second factor helps",estimatedTime:2},{id:"lesson-2",title:"What a SIM swap is",estimatedTime:2},{id:"lesson-3",title:"A short protection routine",estimatedTime:1}],
    contentHTML:`<h2>Two-Factor Login and SIM Swap Protection</h2><p>Many crypto losses on exchanges start with a stolen login, not a broken blockchain. A second factor makes a stolen password much less useful, and a SIM swap is one way criminals try to get around it.</p><h3>Why a second factor helps</h3><p>Two-factor login (also called multifactor authentication, or MFA) asks for something besides your password, such as a code or an approval on a device you hold. The US cyber agency CISA says users who enable MFA are significantly less likely to get hacked, and that any MFA is better than none.</p><p>Not every second factor is equally strong. CISA describes FIDO/WebAuthn, such as a hardware security key, as the only widely available phishing-resistant option. A code sent by SMS is weaker, because a SIM swap can redirect it to someone else. Many platforms offer an authenticator app or a security key as an alternative to SMS. Use the strongest option your platform supports.</p><h3>What a SIM swap is</h3><p>A SIM swap happens when a criminal takes control of your mobile number using your stolen personal information. The South African Banking Risk Information Centre (SABRIC) explains that this is used so that the one-time password (OTP) a bank sends to authorise a transaction goes to a SIM card under the criminal&rsquo;s control. The same idea applies to any account that sends codes by SMS or lets you reset a password by text.</p><p>SABRIC lists these warning signs and rules:</p><ul><li>If you lose mobile signal where you normally have it, check whether you may have been the victim of a SIM swap, and contact your mobile network operator as soon as possible.</li><li>If you receive an OTP you did not ask for, contact your bank immediately.</li><li>Do not read an OTP out to anyone over the phone, whoever they say they are.</li><li>Never give your online ID, password or PIN to anyone.</li></ul><h3>A short protection routine</h3><ol><li>Turn on two-factor login on every exchange and email account you use for crypto.</li><li>Prefer an authenticator app or a security key over SMS where the platform offers it.</li><li>Use a long, unique password for each account, kept in a password manager.</li><li>Protect the email account that can reset your exchange password with the same care.</li><li>If your phone suddenly loses signal, treat it as urgent and call your network operator and your bank.</li></ol><p>None of this makes an account impossible to attack, and it will not recover funds already lost. It lowers the odds. This lesson is education, not security or financial advice.</p><p>Next, read <a href="/learn/wallet-security">Wallet Security</a> and <a href="/learn/avoiding-scams">Avoiding Scams</a>.</p>`,
    relatedModules:["wallet-security","avoiding-scams"],publishedAt:new Date("2026-11-29"),updatedAt:new Date("2026-11-29"),sources:[{title:"CISA: Multifactor authentication",url:"https://www.cisa.gov/MFA"},{title:"SABRIC: How to stay safe",url:"https://www.sabric.co.za/how-to-stay-safe/"}],
  },
  {
    slug:"spot-a-fake-exchange-or-app",title:"Spot a Fake Crypto Exchange or App",description:"How impersonation works, where to get a genuine app, and how to check a platform before you deposit.",category:"Security",difficulty:"beginner",estimatedTime:5,
    lessons:[{id:"lesson-1",title:"How fake platforms work",estimatedTime:2},{id:"lesson-2",title:"Checks before you deposit",estimatedTime:3}],
    contentHTML:`<h2>Spot a Fake Crypto Exchange or App</h2><p>A fake platform copies the name, logo and look of a real one, or invents a new one, so that you deposit money or type in your login. The money goes to the operator of the fake, not to a trading account.</p><h3>How fake platforms work</h3><p>The FSCA, South Africa&rsquo;s financial sector regulator, regularly publishes public warnings about firms that are impersonated and about entities that may be conducting unauthorised financial services business. Impersonation is a recurring pattern, not a rare one.</p><p>Common signs include a link sent to you by message or ad instead of one you typed yourself, an app installed from outside the official app store, pressure to deposit quickly, and a promise of returns. SABRIC advises never giving your online ID, password or PIN to anyone, and never reading an OTP back to a caller.</p><h3>Checks before you deposit</h3><ol><li>Type the website address yourself, or use the link on the company&rsquo;s own verified channels. Do not follow links from ads, DMs or unexpected messages.</li><li>Install the app from the official Apple App Store or Google Play listing that the company&rsquo;s own website links to. Check the publisher name.</li><li>Check that the firm is authorised in South Africa. The FSCA offers a search to confirm the registration status of financial services providers, and publishes warnings. See <a href="/learn/buy-crypto-safely-in-south-africa">Buying Crypto Safely in South Africa</a>.</li><li>Be wary of anyone who messages you first, offers guaranteed returns, or asks for your seed phrase. A genuine platform never needs your seed phrase.</li><li>Start with a small amount and confirm you can withdraw it before depositing more.</li></ol><p>A professional-looking site or app proves nothing, because these are easy to copy. If something feels rushed, stop and verify through a channel you found yourself. This lesson is education, not financial advice.</p><p>Related: <a href="/learn/avoiding-scams">Avoiding Scams</a> and <a href="/learn/two-factor-and-sim-swap">Two-Factor Login and SIM Swap Protection</a>.</p>`,
    relatedModules:["avoiding-scams","buy-crypto-safely-in-south-africa"],publishedAt:new Date("2026-11-29"),updatedAt:new Date("2026-11-29"),sources:[{title:"FSCA: Latest news, warnings and alerts",url:"https://www.fsca.co.za/Latest-News/"},{title:"FSCA: Search and confirm the registration status of financial services providers",url:"https://www.fsca.co.za/FSB-Search/"},{title:"SABRIC: How to stay safe",url:"https://www.sabric.co.za/how-to-stay-safe/"}],
  },
  {
    slug:"buy-crypto-safely-in-south-africa",title:"Buying Crypto Safely in South Africa",description:"What an FSCA crypto asset service provider licence is and how to check a platform before you use it.",category:"Security",difficulty:"beginner",estimatedTime:5,
    lessons:[{id:"lesson-1",title:"What the licence means",estimatedTime:2},{id:"lesson-2",title:"How to check a provider",estimatedTime:3}],
    contentHTML:`<h2>Buying Crypto Safely in South Africa</h2><p>Before you hand money to a platform, find out whether it is allowed to operate in South Africa. This lesson explains the licence that applies and where to check it.</p><h3>What the licence means</h3><p>On 19 October 2022 the FSCA declared crypto assets to be a financial product under the Financial Advisory and Intermediary Services (FAIS) Act. Since 1 June 2023, businesses offering crypto-related services such as trading platforms, wallet providers or advisers must be licensed as crypto asset service providers (CASPs). The FSCA states that people and entities need to apply for and obtain a licence before providing financial services, and that CASPs must also obtain one.</p><p>Some activities are not currently required to apply, including miners and node operators and NFT-related providers, according to a January 2026 legal update. Rules can change, so confirm with the FSCA.</p><h3>How to check a provider</h3><ol><li>Find the provider&rsquo;s full registered name and FSP number. A licensed firm should show these on its website.</li><li>Use the FSCA search to confirm the registration status of the provider, by FSP number or name.</li><li>Check the FSCA&rsquo;s published list of approved CASPs, which the FSCA has released with its media releases on its website.</li><li>Check the FSCA warnings and alerts page for the firm&rsquo;s name.</li><li>If you cannot confirm the firm, do not deposit.</li></ol><h3>What a licence does and does not tell you</h3><p>A licence is a basic check that the firm is known to the regulator. It is not a guarantee that a platform will perform well, that its products suit you, or that you cannot lose money. Prices can fall as well as rise. Decide what to buy and how much on your own research or with a licensed adviser.</p><p>Remember your records too. Keep statements of purchases and transfers, because they matter for your return. See the <a href="/learn/sa-crypto-tax-overview">SA Crypto Tax Overview</a>.</p><p>Related: <a href="/learn/spot-a-fake-exchange-or-app">Spot a Fake Crypto Exchange or App</a>. This lesson is education, not financial advice.</p>`,
    relatedModules:["spot-a-fake-exchange-or-app","wallet-security"],publishedAt:new Date("2026-11-29"),updatedAt:new Date("2026-11-29"),sources:[{title:"FSCA: New financial service provider and licensing",url:"https://www.fsca.co.za/New-Financial-Service-Provider/"},{title:"FSCA: Search and confirm the registration status of financial services providers",url:"https://www.fsca.co.za/FSB-Search/"},{title:"FSCA: Latest news, media releases and warnings",url:"https://www.fsca.co.za/Latest-News/"},{title:"DLA Piper: FSCA update on licensing and supervision of crypto asset service providers (January 2026)",url:"https://www.dlapiper.com/insights/publications/2026/01/fsca-update-on-licensing-and-supervision-of-crypto-asset-service-providers"}],
  },

  // ─── CRYPTO 101 (Second) ─────────────────────────────────────────────────────
  {
    slug: "bitcoin-basics",
    title: "Bitcoin Basics",
    description: "Understand what Bitcoin is, how it works, and why it matters for the crypto ecosystem.",
    category: "Crypto 101",
    difficulty: "beginner",
    estimatedTime: 15,
    lessons: [
      { id: "lesson-1", title: "What is Bitcoin?", estimatedTime: 4 },
      { id: "lesson-2", title: "How Does It Work?", estimatedTime: 5 },
      { id: "lesson-3", title: "Supply & Scarcity", estimatedTime: 3 },
      { id: "lesson-4", title: "Bitcoin vs Money", estimatedTime: 3 },
    ],
    contentHTML: `
      <h2>Bitcoin Basics: Digital Gold</h2>
      <p>Bitcoin is the first cryptocurrency and the largest by market cap. It introduced blockchain technology to the world.</p>

      <h3>What is Bitcoin?</h3>
      <p>Bitcoin is a decentralized digital currency created in 2009 by an anonymous person (or group) under the pseudonym Satoshi Nakamoto. It runs on a peer-to-peer network without a central authority.</p>

      <h3>How Does It Work?</h3>
      <p>Bitcoin uses blockchain technology: a distributed ledger that records every transaction across a network of computers (nodes). Miners validate transactions and secure the network by solving complex mathematical puzzles.</p>

      <h3>Supply & Scarcity</h3>
      <ul>
        <li>Only 21 million Bitcoin will ever exist</li>
        <li>As of 2026, over 19 million have been mined</li>
        <li>New Bitcoin are created through mining (halving every 4 years)</li>
        <li>Scarcity is a key feature, not a bug</li>
      </ul>

      <h3>Bitcoin vs Traditional Money</h3>
      <p><strong>Bitcoin:</strong> Decentralized, pseudonymous, global, immutable, no intermediaries</p>
      <p><strong>Fiat Currency:</strong> Controlled by central banks, regulated, reversible transactions, geographic constraints</p>

      <p>Many view Bitcoin as "digital gold": a store of value and hedge against inflation.</p>
    `,
    relatedModules: ["ethereum-tokens"],
    publishedAt: new Date("2026-03-28"),
  },
  {
    slug: "ethereum-tokens",
    title: "Ethereum & Tokens",
    description: "Learn about smart contracts, ERC-20 tokens, and how Ethereum enables decentralized applications.",
    category: "Crypto 101",
    difficulty: "beginner",
    estimatedTime: 18,
    lessons: [
      { id: "lesson-1", title: "What is Ethereum?", estimatedTime: 4 },
      { id: "lesson-2", title: "Smart Contracts", estimatedTime: 5 },
      { id: "lesson-3", title: "ERC-20 Tokens", estimatedTime: 5 },
      { id: "lesson-4", title: "dApps & Defi", estimatedTime: 4 },
    ],
    contentHTML: `
      <h2>Ethereum & Tokens: Programmable Money</h2>
      <p>Ethereum went beyond Bitcoin by adding smart contracts: programmable code that runs automatically.</p>

      <h3>What is Ethereum?</h3>
      <p>Ethereum is a blockchain that lets developers build applications on top of it. Instead of just storing transaction data like Bitcoin, Ethereum can execute complex programs.</p>

      <h3>Smart Contracts</h3>
      <p>Smart contracts are self-executing programs on the blockchain. When conditions are met, they execute automatically without needing intermediaries.</p>
      <p>Example: An insurance contract that auto-pays if a flight is delayed (using flight data feeds).</p>

      <h3>ERC-20 Tokens</h3>
      <p>ERC-20 is a standard for creating tokens on Ethereum. Think of it as the "format" that all tokens follow so wallets and exchanges can recognize them.</p>
      <ul>
        <li>Each token has supply, decimals, and an owner</li>
        <li>Can represent anything: stablecoins, governance, utility, art</li>
        <li>Easy to create, which is why there are thousands</li>
      </ul>

      <h3>dApps & DeFi</h3>
      <p><strong>dApps:</strong> Decentralized applications running on Ethereum (no single company controls them).</p>
      <p><strong>DeFi:</strong> Decentralized Finance: lending, borrowing, swaps without banks. Usually built on Ethereum.</p>
    `,
    relatedModules: ["bitcoin-basics"],
    publishedAt: new Date("2026-03-28"),
  },
  {
    slug: "ai-agent-payments",
    title: "AI Agents & Machine Payments",
    description: "AI agents are starting to pay for things by themselves, in stablecoins. What x402 is, why we built a live SA example, and what SARS says about it.",
    category: "Crypto 101",
    difficulty: "beginner",
    estimatedTime: 15,
    lessons: [
      { id: "lesson-1", title: "Why We Built This", estimatedTime: 3 },
      { id: "lesson-2", title: "The 30-Year-Old Error Code", estimatedTime: 4 },
      { id: "lesson-3", title: "Why a SARS Tax Calculation?", estimatedTime: 4 },
      { id: "lesson-4", title: "The Tax Reality", estimatedTime: 4 },
    ],
    contentHTML: `
      <h2>AI Agents & Machine Payments</h2>
      <p>An AI agent paid for a South African tax calculation by itself, in stablecoins, on-chain, for half a US cent. This module explains why we built that demo, how the payment rail works, and why SARS still cares about every move a machine makes for you.</p>

      <h3>Why We Built This</h3>
      <p>We don't just write about crypto. We also build software for South African businesses. In 2026, AI agents crossed a line: they stopped just answering questions and started <em>doing</em> things: reading invoices, watching tender feeds, filing reports.</p>
      <p>Then they hit a wall: <strong>an agent can't pay for anything.</strong> It has no bank card, can't pass a 3-D Secure prompt on your phone, and can't fill in a signup form for a subscription it needs for exactly one request.</p>
      <p>Every useful service an agent might call (data, calculations, documents) sits behind payments built for humans. So we built a small payment gateway of our own and put two paid services behind it, to test the new machine-payment rail with a real, working example instead of a slide deck. What we learned became this lesson.</p>

      <h3>The 30-Year-Old Error Code</h3>
      <p>When the web's HTTP standard was written in 1997, its authors reserved a status code for a future that didn't exist yet: <strong>HTTP 402: "Payment Required."</strong> For almost 30 years it sat unused, because there was no money the web could move natively.</p>
      <p>Stablecoins finally filled it. A new open standard called <strong>x402</strong> turns that error code into a payment flow:</p>
      <ul>
        <li>The agent calls a paid service</li>
        <li>The service answers <strong>402: Payment Required</strong>, with the price, the token, and the address</li>
        <li>The agent signs a stablecoin payment from its own wallet (no card, no login)</li>
        <li>Payment settles on-chain in seconds, and the service returns the data</li>
      </ul>
      <p>No signup. No subscription. No human in the loop. And because the amounts can be tiny (fractions of a cent), services can charge per call instead of per month.</p>
      <p>For a machine, rands and dollars are the same friction: the cross-border payment a bank quotes R50 and three days for, an agent settles for a fraction of a cent, instantly.</p>

      <h3>Why a SARS Tax Calculation?</h3>
      <p>If you've seen our posts on this, you'll notice we keep using the same demo: an agent paying <strong>$0.005 USDC on Polygon</strong> for a <strong>SARS crypto-tax estimate</strong>: capital vs revenue, the R50,000 annual exclusion, the 40% inclusion rate. That choice is deliberate, for three reasons:</p>
      <ul>
        <li><strong>It's real.</strong> It's a live endpoint we run, not a mock-up. The agent asks, pays, and gets the answer back. You can watch the payment land on-chain.</li>
        <li><strong>It's South African.</strong> Most agent-payment demos are American. We wanted the first one you see to speak SARS, rands, and our tax rules.</li>
        <li><strong>It teaches the punchline.</strong> The service the machine paid for is itself a tax calculation, because the biggest thing SA crypto users miss about automation is what it does to their tax position. The demo and the lesson are the same thing.</li>
      </ul>
      <p>The estimate is educational, not tax advice, but the numbers it uses are the real SARS parameters.</p>

      <h3>The Tax Reality</h3>
      <p>Here's the part that doesn't change with the technology: <strong>Automating crypto payments does not remove the need to account for disposals and determine their tax treatment.</strong></p>
      <ul>
        <li>An agent spending USDC from your wallet is <em>you</em> disposing of an asset</li>
        <li>Record each disposal and its gain or loss against substantiated costs; tax due depends on treatment and the annual position.</li>
        <li>Capital vs revenue treatment follows your conduct, not your software</li>
        <li>"My agent did it" is not a defence: the wallet is yours, and so is the liability</li>
      </ul>
      <p>If agents start making hundreds of micro-payments on your behalf, that's hundreds of disposals to account for. The tech is new. The tax rules aren't.</p>
      <p>Start with our <a href="/learn/sa-crypto-tax-overview">SA Crypto Tax Overview</a> to understand the fundamentals, and keep records from day one. Machines are excellent at creating taxable events and terrible at keeping your SARS file.</p>

      <h3>See the live example and sources</h3>
      <p>Our live South African demo catalogue is available at <a href="https://agents.tunelo.co.za" target="_blank" rel="noreferrer">agents.tunelo.co.za</a>. It shows the paid endpoints used to test the flow.</p>
      <ul>
        <li><a href="https://www.rfc-editor.org/rfc/rfc9110#status.402" target="_blank" rel="noreferrer">HTTP 402 in RFC 9110</a>: the original “Payment Required” status definition.</li>
        <li><a href="https://docs.x402.org/introduction" target="_blank" rel="noreferrer">x402 documentation</a>: the protocol overview and documented API, content, and microservice use cases.</li>
        <li><a href="https://docs.x402.org/core-concepts/client-server" target="_blank" rel="noreferrer">x402 client/server flow</a>: request, payment requirement, signed payment, and response.</li>
      </ul>
    `,
    relatedModules: ["sa-crypto-tax-overview", "ethereum-tokens"],
    updatedAt: new Date("2026-10-02"),
    sources: [taxSources["crypto"]],
    publishedAt: new Date("2026-07-10"),
  },

  {
    slug:"what-is-a-blockchain",title:"What a Blockchain Is",description:"A plain-words explanation of the shared record behind Bitcoin and Ethereum, and why it is hard to alter.",category:"Crypto 101",difficulty:"beginner",estimatedTime:5,
    lessons:[{id:"lesson-1",title:"A shared record",estimatedTime:2},{id:"lesson-2",title:"Why blocks are chained",estimatedTime:3}],
    contentHTML:`<h2>What a Blockchain Is</h2><p>Crypto does not live in an app or a bank. It lives on a blockchain, so it helps to know what that is.</p><h3>A shared record</h3><p>Ethereum&rsquo;s documentation defines a blockchain as a public database that is updated and shared across many computers in a network. Bitcoin&rsquo;s developer documentation calls its block chain an ordered and timestamped record of transactions. Each full node, which is a computer running the Bitcoin software, keeps its own copy of the blocks it has validated.</p><h3>Why blocks are chained</h3><p>Transactions are grouped into blocks. Each block stores the hash of the previous block&rsquo;s header, which chains the blocks together. A hash is a short fingerprint made from data: change the data and the fingerprint changes. Because of this chaining, a transaction cannot be modified without modifying the block that records it and all the blocks after it.</p><p>On Bitcoin, adding a block requires computational work, called proof of work, so rewriting history would take a huge amount of effort. See <a href="/learn/bitcoin-halving-and-mining">Bitcoin Mining and the Halving</a>.</p><h3>What it means for you</h3><ul><li>Transactions are recorded publicly. Addresses are not names, but the history is visible.</li><li>Confirmed transactions are highly unlikely to be reversed, which is why you check details before sending.</li><li>A blockchain records transactions; it does not hold your login or protect you from a bad exchange.</li></ul><p>Different blockchains work differently. Start with <a href="/learn/bitcoin-basics">Bitcoin Basics</a>. This lesson is education, not financial advice.</p>`,
    relatedModules:["bitcoin-basics","bitcoin-halving-and-mining"],publishedAt:new Date("2026-11-29"),updatedAt:new Date("2026-11-29"),sources:[{title:"Bitcoin developer documentation: block chain",url:"https://developer.bitcoin.org/devguide/block_chain.html"},{title:"Ethereum.org: Intro to Ethereum",url:"https://ethereum.org/en/developers/docs/intro-to-ethereum/"},{title:"Bitcoin.org: Vocabulary",url:"https://bitcoin.org/en/vocabulary"}],
  },
  {
    slug:"bitcoin-halving-and-mining",title:"Bitcoin Mining and the Halving",description:"What miners do, how they are paid, and what the halving changes and does not change.",category:"Crypto 101",difficulty:"beginner",estimatedTime:5,
    lessons:[{id:"lesson-1",title:"What miners do",estimatedTime:2},{id:"lesson-2",title:"What the halving is",estimatedTime:3}],
    contentHTML:`<h2>Bitcoin Mining and the Halving</h2><p>You will hear about the halving in crypto news. Here is what it is in plain words.</p><h3>What miners do</h3><p>Bitcoin.org describes mining as making computer hardware do mathematical calculations for the Bitcoin network to confirm transactions. To add a block, a miner must produce a hash of the block header that does not exceed a certain value, which shows that work was done. The network adjusts this difficulty every 2,016 blocks, aiming for about two weeks per adjustment.</p><h3>How miners are paid</h3><p>The first transaction in each block collects the block reward. That reward is a block subsidy of newly created bitcoin plus the transaction fees from that block&rsquo;s transactions.</p><h3>What the halving is</h3><p>The halving is a scheduled reduction by half of the block subsidy. It happens after every 210,000 blocks, which is roughly every four years. The subsidy started at 50 BTC per block. According to the Bitcoin Wiki, it dropped to 3.125 BTC at block 840,000, on 20 April 2024. The next halving falls 210,000 blocks later, at block 1,050,000. The subsidy keeps halving until new issuance ends, and the total approaches 21 million.</p><h3>What it does not tell you</h3><p>The halving changes how many new coins miners receive. It does not tell you what the price will do, and nothing here is a forecast. Fees remain part of miner income either way.</p><p>Related: <a href="/learn/what-is-a-blockchain">What a Blockchain Is</a> and <a href="/learn/bitcoin-basics">Bitcoin Basics</a>. This lesson is education, not financial advice.</p>`,
    relatedModules:["what-is-a-blockchain","bitcoin-basics"],publishedAt:new Date("2026-11-29"),updatedAt:new Date("2026-11-29"),sources:[{title:"Bitcoin.org: Vocabulary (mining, halving)",url:"https://bitcoin.org/en/vocabulary"},{title:"Bitcoin developer documentation: block chain",url:"https://developer.bitcoin.org/devguide/block_chain.html"},{title:"Bitcoin Wiki: Controlled supply",url:"https://en.bitcoin.it/wiki/Controlled_supply"}],
  },
  {
    slug:"lightning-network-basics",title:"Lightning Network Basics",description:"What the Lightning Network is, how payment channels work, and its limits, in plain words.",category:"Crypto 101",difficulty:"beginner",estimatedTime:5,
    lessons:[{id:"lesson-1",title:"Why Lightning exists",estimatedTime:2},{id:"lesson-2",title:"Channels and routing",estimatedTime:3}],
    contentHTML:`<h2>Lightning Network Basics</h2><p>Bitcoin records every transaction on its blockchain. The Lightning Network is a way to make smaller, faster payments on top of it.</p><h3>Why Lightning exists</h3><p>Lightning Labs describes the Lightning Network as a peer-to-peer payment network that uses payment channels anchored on the Bitcoin blockchain. It aims for near instant, low-cost settlement of bitcoin between participants.</p><h3>Channels and routing</h3><ul><li>Two participants open a payment channel anchored on Bitcoin.</li><li>Many channels together form the network. Payments can be passed along a chain of channels, so you can pay someone you have no channel with.</li><li>Each payment either completes in full or fails. If a participant on the route stops responding, the payment can be settled on the Bitcoin blockchain.</li></ul><h3>Limits to know</h3><ul><li>Liquidity limits what each node and channel can carry.</li><li>Whether a given node is online and has enough liquidity to forward a payment is not known in advance, so a payment may be tried over several routes.</li></ul><p>Before you use any Lightning wallet or service, check who holds the keys and confirm the details of what you are paying. Read <a href="/learn/wallet-security">Wallet Security</a> and <a href="/learn/what-is-a-blockchain">What a Blockchain Is</a>. This lesson is education, not financial advice.</p>`,
    relatedModules:["what-is-a-blockchain","bitcoin-basics"],publishedAt:new Date("2026-11-29"),updatedAt:new Date("2026-11-29"),sources:[{title:"Lightning Labs documentation: The Lightning Network overview",url:"https://docs.lightning.engineering/the-lightning-network/overview"}],
  },

  // ─── TRADING (Third) ─────────────────────────────────────────────────────────
  {
    slug: "dca-investing",
    title: "DCA Investing",
    description: "Master dollar-cost averaging: invest fixed amounts regularly to reduce timing risk.",
    category: "Trading",
    difficulty: "beginner",
    estimatedTime: 12,
    lessons: [
      { id: "lesson-1", title: "What is DCA?", estimatedTime: 3 },
      { id: "lesson-2", title: "Advantages & Disadvantages", estimatedTime: 4 },
      { id: "lesson-3", title: "DCA vs Lump Sum", estimatedTime: 3 },
      { id: "lesson-4", title: "Tax Implications (SA)", estimatedTime: 2 },
    ],
    contentHTML: `
      <h2>Dollar-Cost Averaging (DCA)</h2>
      <p>DCA is a simple strategy: invest the same amount regularly, regardless of price. Over time, this reduces the impact of volatility.</p>

      <h3>How DCA Works</h3>
      <p>Example: Invest R1,000 every month into Bitcoin.</p>
      <ul>
        <li>Month 1: BTC at R200k → You buy 0.005 BTC</li>
        <li>Month 2: BTC at R180k → You buy 0.0056 BTC (more at lower price)</li>
        <li>Month 3: BTC at R220k → You buy 0.0045 BTC (less at higher price)</li>
      </ul>
      <p>In this example the regular purchases give a slightly lower average cost before fees. In a rising market, buying earlier can give a lower cost instead.</p>

      <h3>Advantages</h3>
      <ul>
        <li>Removes emotion from investing</li>
        <li>Reduces timing risk (no need to predict the bottom)</li>
        <li>Builds discipline</li>
        <li>Works in both bull and bear markets</li>
      </ul>

      <h3>Disadvantages</h3>
      <ul>
        <li>In a strong bull market, lump-sum investing beats DCA</li>
        <li>Small investments may have high fees</li>
        <li>Requires consistency (easy to skip months)</li>
      </ul>

      <h3>Tax in South Africa</h3>
      <p>Keep the acquisition costs and fees for each purchase. On disposal, substantiate the applicable base cost and determine capital or revenue treatment from the facts; weighted average is not a universal crypto rule.</p>
    `,
    relatedModules: ["grid-trading"],
    updatedAt: new Date("2026-10-02"),
    sources: [taxSources["crypto"]],
    publishedAt: new Date("2026-03-28"),
  },
  {
    slug: "grid-trading",
    title: "Grid Trading 101",
    description: "Understand grid trading, its risks, fees and recordkeeping requirements.",
    category: "Trading",
    difficulty: "intermediate",
    estimatedTime: 20,
    lessons: [
      { id: "lesson-1", title: "Grid Trading Basics", estimatedTime: 5 },
      { id: "lesson-2", title: "Grid Setup & Parameters", estimatedTime: 6 },
      { id: "lesson-3", title: "Risks & Edge Cases", estimatedTime: 5 },
      { id: "lesson-4", title: "Backtesting & Optimization", estimatedTime: 4 },
    ],
    contentHTML: `
      <h2>Grid Trading 101: Systematic Volatility Capture</h2>
      <p>Grid trading is a bot strategy that places buy and sell orders at fixed price intervals, aiming to capture price swings within a range. Losses remain possible.</p>

      <h3>How Grid Trading Works</h3>
      <p>Example: BTC range R200k to R220k, 10 grids</p>
      <ul>
        <li>Place 10 buy orders: R200k, R202k, R204k... R218k</li>
        <li>Place 10 sell orders: R202k, R204k, R206k... R220k</li>
        <li>When price drops to R202k, bot buys. A higher sell order can realise a gross gain, which fees may reduce or eliminate</li>
        <li>Repeat continuously within the range</li>
      </ul>

      <h3>Key Parameters</h3>
      <p><strong>Upper/Lower Bounds:</strong> Define your trading range based on technical analysis or recent support/resistance.</p>
      <p><strong>Grid Levels:</strong> More grids reduce spacing and can increase transaction frequency and fees.</p>
      <p><strong>Profit Margin:</strong> Spread between buy and sell orders (usually 0.5% to 2%).</p>

      <h3>Advantages</h3>
      <ul>
        <li>Works in sideways/ranging markets</li>
        <li>Automates profit-taking</li>
        <li>Removes emotion</li>
        <li>24/7 trading with bots</li>
      </ul>

      <h3>Risks</h3>
      <ul>
        <li>Breakout above/below range: grid runs out of capital or gets stuck</li>
        <li>Fees add up with frequent trades</li>
        <li>Requires initial capital for grid coverage</li>
        <li>Recordkeeping complexity: reconcile each disposal and determine applicable tax treatment.</li>
      </ul>
    `,
    relatedModules: ["dca-investing"],
    updatedAt: new Date("2026-10-02"),
    sources: [taxSources["crypto"]],
    publishedAt: new Date("2026-03-28"),
  },

  // ─── TAX (Fourth) ────────────────────────────────────────────────────────────
  {
    slug: "sa-crypto-tax-overview",
    title: "SA Crypto Tax Overview",
    description: "Understand South Africa's tax rules for cryptocurrency: CGT, income, and SARS reporting.",
    category: "Tax",
    difficulty: "beginner",
    estimatedTime: 25,
    lessons: [
      { id: "lesson-1", title: "Income or capital?", estimatedTime: 6 },
      { id: "lesson-2", title: "SARS Reporting Requirements", estimatedTime: 7 },
      { id: "lesson-3", title: "Record-Keeping & Documentation", estimatedTime: 6 },
      { id: "lesson-4", title: "Common Mistakes to Avoid", estimatedTime: 6 },
    ],
    contentHTML: "<p>Crypto can produce revenue income or capital gains. Use the correct assessment year and analyse the actual activity.</p><h3>Income or capital?</h3><p>Trading profits and rewards can have different treatment from capital disposals. There is no blanket 8% crypto staking withholding rate in this guide. A short quiz cannot decide your tax position.</p><h3>Preparing your return</h3><p>Reconcile receipts, sales, swaps and your own wallet transfers. Use the current return instructions. Read the <a href=\"/blog/declare-crypto-on-itr12\">ITR12 preparation guide</a>; choose 2025/26 or 2026/27 in the <a href=\"/tax-tools/cgt\">calculator</a>.</p><h3>Keeping evidence</h3><p>Keep exchange exports, acquisition proof, ZAR valuations and fees. Retain documents needed for open audits or disputes and to support later disposals.</p><h3>Common mistakes</h3><p>Do not apply an annual exclusion separately to every sale, assume holding periods settle classification, or treat foreign platforms as tax-free. Seek advice on complex DeFi and historical errors.</p>",
    updatedAt: new Date("2026-10-02"),
    sources: [taxSources["crypto"], taxSources["records"]],
    relatedModules: ["capital-gains-calculation", "ai-agent-payments"],
    publishedAt: new Date("2026-03-28"),
  },
  {
    slug: "capital-gains-calculation",
    title: "Capital Gains Calculation",
    description: "Learn how substantiated costs, annual aggregation and capital losses affect a tax estimate.",
    category: "Tax",
    difficulty: "intermediate",
    estimatedTime: 18,
    lessons: [
      { id: "lesson-1", title: "Substantiating base cost", estimatedTime: 5 },
      { id: "lesson-2", title: "Calculating Gains", estimatedTime: 5 },
      { id: "lesson-3", title: "Tax Liability in SA", estimatedTime: 4 },
      { id: "lesson-4", title: "Using the CGT Calculator", estimatedTime: 4 },
    ],
    contentHTML: "<p>Reconcile each capital disposal before calculating the annual position.</p><h3>Substantiating base cost</h3><p>Keep acquisition evidence and establish the allowable base-cost method. The calculator takes the substantiated total for the units sold; it does not automatically choose or calculate a weighted-average acquisition ledger.</p><h3>Calculating a disposal</h3><p>Proceeds minus base cost and allowable selling costs gives the gain or loss. Example: R60,000 proceeds minus R35,000 cost and R1,000 fees gives R24,000.</p><h3>Annual aggregation</h3><p>Combine applicable capital gains and losses across the year. Apply the year\u2019s exclusion once and account for an assessed capital loss brought forward before applying the inclusion rate. A net annual loss also has its annual exclusion applied. Read the <a href=\"/blog/crypto-losses-tax-south-africa\">loss example</a>.</p><h3>Using the calculator</h3><p>Add all relevant disposals or enter other annual capital totals. The tool compares income tax before and after the included gain, with the chosen year and age rebates. Read its assumptions before using an estimate for filing.</p>",
    updatedAt: new Date("2026-10-02"),
    sources: [taxSources["cgt"], taxSources["budget"], taxSources["rates"]],
    relatedModules: ["sa-crypto-tax-overview"],
    publishedAt: new Date("2026-03-28"),
  },
];

export const getModuleBySlug = (slug: string): Module | undefined => {
  return modules.find((m) => m.slug === slug);
};

export const getModulesByCategory = (category: Category): Module[] => {
  return modules.filter((m) => m.category === category);
};

export const getCategories = (): Category[] => {
  const cats = new Set(modules.map((m) => m.category));
  return Array.from(cats);
};

export const getRelatedModules = (slug: string): Module[] => {
  const learningModule = getModuleBySlug(slug);
  if (!learningModule) return [];
  return learningModule.relatedModules
    .map((s) => getModuleBySlug(s))
    .filter((m): m is Module => m !== undefined);
};
