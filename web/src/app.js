// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

document.addEventListener('DOMContentLoaded', () => {
  let selectedPlatform = 'tinder';

  const platformBtns = document.querySelectorAll('.platform-btn');
  platformBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      platformBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPlatform = btn.dataset.platform;
      updateActivePlatformState();
    });
  });

  const analyzeBtn = document.getElementById('analyzeBioBtn');
  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', handleBioAnalysis);
  }

  const generateIcebreakerBtn = document.getElementById('generateIcebreakerBtn');
  if (generateIcebreakerBtn) {
    generateIcebreakerBtn.addEventListener('click', handleIcebreakerGeneration);
  }

  const analyzeChatBtn = document.getElementById('analyzeChatBtn');
  if (analyzeChatBtn) {
    analyzeChatBtn.addEventListener('click', handleChatAnalysis);
  }

  document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('copy-mini-btn')) {
      const text = e.target.dataset.copyText;
      if (text) {
        navigator.clipboard.writeText(text).then(() => {
          const original = e.target.textContent;
          e.target.textContent = 'Copied!';
          setTimeout(() => {
            e.target.textContent = original;
          }, 1500);
        });
      }
    }
  });

  function updateActivePlatformState() {
    const bioInput = document.getElementById('bioInput');
    const prompts = {
      tinder: "Coffee fanatic, alpine hiker, and weekend gallery explorer. Looking for someone who knows the best flat white in the city.",
      bumble: "Ambitious designer with a weak spot for Italian cuisine, vinyl records, and spontaneous weekend road trips.",
      instagram: "Curating moments, design systems, and espresso shots. DM for secret cocktail bar recs.",
      whatsapp: "Active chat with ongoing conversation — analyzing sentiment, response latency, and mutual engagement."
    };
    if (bioInput) {
      bioInput.value = prompts[selectedPlatform] || prompts.tinder;
    }
  }

  function handleBioAnalysis() {
    const bioText = document.getElementById('bioInput')?.value || "";
    const scoreVal = document.getElementById('scoreValue');
    const archetypeVal = document.getElementById('archetypeValue');
    const strengthsList = document.getElementById('strengthsList');
    const openingsList = document.getElementById('openingsList');

    let score = 75;
    if (bioText.length > 50) score += 15;
    if (bioText.toLowerCase().includes('coffee') || bioText.toLowerCase().includes('vinyl')) score += 6;
    score = Math.min(98, score);

    if (scoreVal) scoreVal.textContent = score;
    if (archetypeVal) {
      const archetypes = {
        tinder: "High-Energy Adventurer",
        bumble: "Thoughtful Conversationalist",
        instagram: "Aesthetic Storyteller",
        whatsapp: "Attentive Communicator"
      };
      archetypeVal.textContent = archetypes[selectedPlatform] || "Magnetic Explorer";
    }

    if (strengthsList) {
      strengthsList.innerHTML = `
        <div class="list-item-clean"><div class="list-dot"></div>Clear conversational hooks with tangible interests</div>
        <div class="list-item-clean"><div class="list-dot"></div>Optimized length with balanced intrigue and warmth</div>
        <div class="list-item-clean"><div class="list-dot"></div>Platform-aligned pacing and relatable tone</div>
      `;
    }

    if (openingsList) {
      openingsList.innerHTML = `
        <div class="icebreaker-card">
          <span class="icebreaker-text">"If our first weekend had a highlight reel, what would lead the montage?"</span>
          <button class="copy-mini-btn" data-copy-text="If our first weekend had a highlight reel, what would lead the montage?">Copy</button>
        </div>
        <div class="icebreaker-card">
          <span class="icebreaker-text">"Big question: are you team spontaneous coffee or meticulously planned dinner?"</span>
          <button class="copy-mini-btn" data-copy-text="Big question: are you team spontaneous coffee or meticulously planned dinner?">Copy</button>
        </div>
      `;
    }
  }

  function handleIcebreakerGeneration() {
    const tone = document.getElementById('toneSelector')?.value || 'witty';
    const container = document.getElementById('icebreakerContainer');
    if (!container) return;

    const samples = {
      witty: [
        "Your move: two truths and a wildly improbable travel tale?",
        "I must admit, your bio set a dangerously high standard for our first exchange.",
        "Rate this dilemma: 10/10 itinerary or 10/10 company?"
      ],
      flirty: [
        "Not sure what caught my eye first, the smile or the impeccable taste in weekend plans.",
        "I had a witty opening line ready, but your profile honestly left me intrigued instead.",
        "Quick prediction: our coffee debate will either last 10 minutes or 3 hours."
      ],
      direct: [
        "Your taste in music and travel is top-tier. Drinks this week to compare notes?",
        "Let's skip the small talk: what's the one passion project you can talk about for hours?",
        "Saw your travel photo — hidden gem or well-worth the hype?"
      ]
    };

    const lines = samples[tone] || samples.witty;
    container.innerHTML = lines.map(line => `
      <div class="icebreaker-card">
        <span class="icebreaker-text">"${line}"</span>
        <button class="copy-mini-btn" data-copy-text="${line}">Copy</button>
      </div>
    `).join('');
  }

  function handleChatAnalysis() {
    const interestMeter = document.getElementById('chatInterestMeter');
    const sentimentTag = document.getElementById('chatSentimentTag');
    const nextActionTag = document.getElementById('chatNextActionTag');

    if (interestMeter) interestMeter.textContent = "88%";
    if (sentimentTag) sentimentTag.textContent = "High Warmth & Fast Latency";
    if (nextActionTag) nextActionTag.textContent = "High engagement detected. Propose a specific coffee or evening plan.";
  }
});
