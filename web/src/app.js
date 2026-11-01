// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

document.addEventListener('DOMContentLoaded', () => {
  // Global App State
  const state = {
    activeTab: 'swipe',
    soundEnabled: true,
    deckIndex: 0,
    isCardFlipped: false,
    chatScenario: 'momentum',
    chatGoal: 'coffee',
    savedItems: []
  };

  // Curated Profile Deck
  const profileDeck = [
    {
      id: 'p1',
      name: 'Elena',
      age: 26,
      verified: true,
      role: 'Architectural Designer',
      distance: '3 km away',
      anthem: 'Cigarettes After Sex - Apocalypse',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      tags: ['Architecture', 'Brutalism', 'Specialty Coffee', 'Vinyl'],
      bio: 'Spending weekdays designing gallery spaces and weekends hunting for mid-century modern lamps or the perfect pour-over. Probably reading Calvino or planning a trip to Kyoto.',
      ai: {
        score: 94,
        archetype: 'The Curated Aesthetician',
        greenFlags: [
          'High conversational surface: distinct aesthetic tastes and tangible passions.',
          'Articulates specific hobbies rather than generic filler.',
          'Demonstrates cultural curiosity with gallery and book references.'
        ],
        redFlags: [
          'Might expect high aesthetic calibration on date locations.',
          'Potential selective responder if opener feels generic.'
        ],
        openers: [
          {
            text: "Calvino and mid-century lamps? That is an elite combination. What's the rarest design piece you've stumbled upon lately?",
            rationale: "Validates her specific intellectual niche without standard small talk."
          },
          {
            text: "Big dilemma: brutalist concrete pavilions or minimalist timber courtyards?",
            rationale: "Presents a playful binary choice in her exact domain of expertise."
          },
          {
            text: "Let's settle the pour-over debate: natural Ethiopian or washed Colombian?",
            rationale: "Shows coffee fluency and prompts an immediate opinion."
          }
        ]
      }
    },
    {
      id: 'p2',
      name: 'Maya',
      age: 27,
      verified: true,
      role: 'Documentary Filmmaker',
      distance: '5 km away',
      anthem: 'Khruangbin - Texas Sun',
      photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      tags: ['Film Photography', 'Documentaries', 'Bouldering', 'Indie Cinema'],
      bio: 'Director of independent shorts. Usually found in darkrooms or hanging off bouldering walls. Looking for someone with strong opinions on 90s cinema and spontaneous road trip stamina.',
      ai: {
        score: 89,
        archetype: 'The Cinematic Adventurer',
        greenFlags: [
          'High physical and creative energy balance.',
          'Invites debate with "strong opinions on cinema".',
          'High potential for dynamic, active first dates.'
        ],
        redFlags: [
          'Frequent production shoots might require asynchronous pacing.',
          'High screen-fatigue during edit seasons.'
        ],
        openers: [
          {
            text: "Rate this proposal: 35mm film camera challenge at an indie bookstore, loser buys the matchas?",
            rationale: "Proposes an active, memorable first date framework."
          },
          {
            text: "Controversial cinema question to start us off: what movie does everyone love that you think is completely overrated?",
            rationale: "Directly plays into her bio's invitation for strong opinions."
          },
          {
            text: "Documentary filmmaker and boulderer: which sport requires more patience, framing shots or solving V5 problems?",
            rationale: "Synthesizes both of her bio points into a sharp question."
          }
        ]
      }
    },
    {
      id: 'p3',
      name: 'Sofia',
      age: 25,
      verified: false,
      role: 'Pastry Chef & Founder',
      distance: '7 km away',
      anthem: 'Leon Bridges - Texas Sun',
      photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      tags: ['Culinary Arts', 'Sourdough', 'Farmers Markets', 'Ceramics'],
      bio: 'Waking up at 5am to laminate croissants is my idea of meditation. I can bake you the best pistachio financier in the country if you can keep up with my witty banter.',
      ai: {
        score: 91,
        archetype: 'The Passionate Artisan',
        greenFlags: [
          'Warm, grounded sensory passion with high dedication.',
          'Playful challenge embedded ("if you can keep up with my banter").',
          'Clear morning lifestyle rhythm.'
        ],
        redFlags: [
          'Early sleep schedule makes late-night cocktail dates difficult.',
          'High weekend work commitments.'
        ],
        openers: [
          {
            text: "A pistachio financier challenge? That is a bold promise. What's the secret: browned butter or quality of the nuts?",
            rationale: "Acknowledge the challenge playfully while proving you know pastry nuance."
          },
          {
            text: "I accept the banter challenge. First round: what pastry is genuinely overrated?",
            rationale: "Leans into her competitive hook immediately."
          },
          {
            text: "5 AM bakery hours earn immense respect. What's your survival playlist when the ovens fire up?",
            rationale: "Empathetic curiosity about her daily reality."
          }
        ]
      }
    }
  ];

  // Pre-loaded Chat Scenarios for Copilot
  const chatScenarios = {
    momentum: {
      name: 'High Momentum (Ready for Date)',
      partner: 'Elena',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      messages: [
        { sender: 'them', text: "Honestly loved that gallery exhibition you mentioned. I stayed for almost two hours!", time: "18:42" },
        { sender: 'me', text: "Right? The light installation in the back pavilion blew my mind.", time: "18:44" },
        { sender: 'them', text: "Yes! And the sound design was hypnotic. We clearly have the exact same taste in design haha", time: "18:46" }
      ],
      metrics: {
        interest: 92,
        momentum: 'Optimal Escalation Window',
        sentiment: 'High Warmth & Alignment',
        advice: 'Mutual interest is proven. Do not prolong small talk. Transition naturally into a coffee or drink proposal.'
      },
      suggestions: {
        coffee: [
          {
            text: "Since our taste is proven to align: there is a quiet coffee bar right next to the design museum. Drinks there this Thursday?",
            reason: "Capitalizes on shared taste with a specific, low-friction invitation."
          },
          {
            text: "We should definitely compare notes in person. Are you free for an espresso after work tomorrow or Thursday?",
            reason: "Gives two clear options, making a 'yes' simple."
          }
        ],
        instagram: [
          {
            text: "I have to send you the sketch of the new pavilion. What's your Instagram?",
            reason: "Natural context-based bridge to social media."
          }
        ],
        banter: [
          {
            text: "Careful now, having the exact same taste means we might end up bidding on the same vintage furniture.",
            reason: "Playful teasing that maintains tension."
          }
        ]
      }
    },
    cold: {
      name: 'Stalled / Slow Responder',
      partner: 'Chloe',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      messages: [
        { sender: 'me', text: "How was your weekend hiking trip? Did the weather hold up?", time: "Saturday" },
        { sender: 'them', text: "It was nice thanks! Pretty tired though.", time: "Sunday" }
      ],
      metrics: {
        interest: 54,
        momentum: 'Declining / Low Effort',
        sentiment: 'Polite but Guarded',
        advice: 'Do not ask another interview question. Break the pattern with an intriguing statement or playfully call out the energy.'
      },
      suggestions: {
        coffee: [
          {
            text: "Sounds like a weekend recovery is in order. Let's grab a low-key coffee later in the week once you've recharged.",
            reason: "Acknowledges fatigue without pressure."
          }
        ],
        banter: [
          {
            text: "That was the most diplomatic answer I've ever read haha. What was the real disaster on the trail?",
            reason: "Humorously teases the guarded response to provoke a genuine story."
          },
          {
            text: "I sense a survival story behind that 'pretty tired'. Tell me you didn't run into a bear.",
            reason: "Exaggerated playfulness prompts elaboration."
          }
        ]
      }
    }
  };

  // Synthesized Web Audio Sound Effects
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  function playSound(type) {
    if (!state.soundEnabled || !audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'like') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'pass') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.1);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'copy') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.07);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  }

  // Toast Notification
  function showToast(message) {
    let toast = document.getElementById('globalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'globalToast';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    playSound('copy');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // Tab Switching Logic
  const tabBtns = document.querySelectorAll('.nav-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-content-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      state.activeTab = target;

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabPanels.forEach(p => {
        if (p.id === `tab-${target}`) {
          p.classList.add('active');
        } else {
          p.classList.remove('active');
        }
      });
      playSound('click');
    });
  });

  // Sound Toggle Button
  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
      showToast(state.soundEnabled ? 'Sound Effects Enabled' : 'Sound Effects Muted');
    });
  }

  // RENDER TINDER DECK
  function renderTinderDeck() {
    const cardEl = document.getElementById('currentActiveCard');
    if (!cardEl) return;

    const profile = profileDeck[state.deckIndex % profileDeck.length];

    // Front Face
    const photoEl = document.getElementById('cardPhoto');
    const nameEl = document.getElementById('cardName');
    const ageEl = document.getElementById('cardAge');
    const roleEl = document.getElementById('cardRole');
    const distEl = document.getElementById('cardDist');
    const bioEl = document.getElementById('cardBio');
    const tagsContainer = document.getElementById('cardTags');

    if (photoEl) photoEl.src = profile.photo;
    if (nameEl) nameEl.textContent = profile.name;
    if (ageEl) ageEl.textContent = profile.age;
    if (roleEl) roleEl.textContent = profile.role;
    if (distEl) distEl.textContent = profile.distance;
    if (bioEl) bioEl.textContent = profile.bio;

    if (tagsContainer) {
      tagsContainer.innerHTML = profile.tags.map(t => `<span class="tag-badge">#${t}</span>`).join('');
    }

    // Back Face & AI Diagnostics Panel
    const scoreVal = document.getElementById('aiScoreVal');
    const archetypeVal = document.getElementById('aiArchetypeVal');
    const greenFlagsContainer = document.getElementById('greenFlagsList');
    const redFlagsContainer = document.getElementById('redFlagsList');
    const openersContainer = document.getElementById('openersList');

    if (scoreVal) scoreVal.textContent = `${profile.ai.score}%`;
    if (archetypeVal) archetypeVal.textContent = profile.ai.archetype;

    if (greenFlagsContainer) {
      greenFlagsContainer.innerHTML = profile.ai.greenFlags.map(f => `
        <div class="flag-item">
          <div class="flag-dot green"></div>
          <span>${f}</span>
        </div>
      `).join('');
    }

    if (redFlagsContainer) {
      redFlagsContainer.innerHTML = profile.ai.redFlags.map(f => `
        <div class="flag-item">
          <div class="flag-dot amber"></div>
          <span>${f}</span>
        </div>
      `).join('');
    }

    if (openersContainer) {
      openersContainer.innerHTML = profile.ai.openers.map((op, idx) => `
        <div class="opener-card">
          <div class="opener-text-group">
            <p class="opener-quote">"${op.text}"</p>
            <p class="opener-rationale">Tactical insight: ${op.rationale}</p>
          </div>
          <button class="copy-pill-btn" data-copy="${op.text}">Copy Hook</button>
        </div>
      `).join('');
    }

    // Reset card state
    cardEl.classList.remove('flipped');
    cardEl.style.transform = 'translate(0, 0) rotate(0deg)';
    state.isCardFlipped = false;
  }

  // SWIPE ACTIONS
  function triggerSwipe(direction) {
    const cardEl = document.getElementById('currentActiveCard');
    if (!cardEl) return;

    if (direction === 'like') {
      playSound('like');
      cardEl.style.transform = 'translate(120%, 40px) rotate(24deg)';
      showToast(`Liked ${profileDeck[state.deckIndex % profileDeck.length].name}!`);
    } else if (direction === 'pass') {
      playSound('pass');
      cardEl.style.transform = 'translate(-120%, 40px) rotate(-24deg)';
      showToast(`Passed profile.`);
    } else if (direction === 'superlike') {
      playSound('like');
      cardEl.style.transform = 'translate(0, -120%) scale(1.05)';
      showToast(`Superliked ${profileDeck[state.deckIndex % profileDeck.length].name}!`);
    }

    setTimeout(() => {
      state.deckIndex++;
      renderTinderDeck();
    }, 280);
  }

  function toggleFlip() {
    const cardEl = document.getElementById('currentActiveCard');
    if (!cardEl) return;
    state.isCardFlipped = !state.isCardFlipped;
    cardEl.classList.toggle('flipped', state.isCardFlipped);
    playSound('click');
  }

  // Bind Buttons
  document.getElementById('btnPass')?.addEventListener('click', () => triggerSwipe('pass'));
  document.getElementById('btnLike')?.addEventListener('click', () => triggerSwipe('like'));
  document.getElementById('btnSuperlike')?.addEventListener('click', () => triggerSwipe('superlike'));
  document.getElementById('btnFlipCard')?.addEventListener('click', toggleFlip);
  document.getElementById('btnRewind')?.addEventListener('click', () => {
    if (state.deckIndex > 0) {
      state.deckIndex--;
      renderTinderDeck();
      playSound('click');
      showToast('Restored previous card');
    }
  });

  // Global Clipboard Event Delegation
  document.addEventListener('click', (e) => {
    const copyTarget = e.target.closest('[data-copy]');
    if (copyTarget) {
      const text = copyTarget.getAttribute('data-copy');
      navigator.clipboard.writeText(text).then(() => {
        const orig = copyTarget.textContent;
        copyTarget.textContent = 'Copied!';
        showToast(`Copied to clipboard: "${text.substring(0, 36)}..."`);
        setTimeout(() => { copyTarget.textContent = orig; }, 1500);
      });
    }
  });

  // KEYBOARD NAVIGATION SHORTCUTS
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowLeft') {
      triggerSwipe('pass');
    } else if (e.key === 'ArrowRight') {
      triggerSwipe('like');
    } else if (e.key === 'ArrowUp') {
      triggerSwipe('superlike');
    } else if (e.code === 'Space') {
      e.preventDefault();
      toggleFlip();
    }
  });

  // BUMBLE 24H COUNTDOWN TIMER SIMULATOR
  let bumbleSeconds = 23 * 3600 + 44 * 60 + 18;
  const timerDisplay = document.getElementById('bumbleTimerVal');

  setInterval(() => {
    if (bumbleSeconds > 0) {
      bumbleSeconds--;
      const hours = Math.floor(bumbleSeconds / 3600);
      const mins = Math.floor((bumbleSeconds % 3600) / 60);
      const secs = bumbleSeconds % 60;
      if (timerDisplay) {
        timerDisplay.textContent = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }
  }, 1000);

  // CHAT COPILOT SCENARIO LOGIC
  function renderChatScenario() {
    const scenario = chatScenarios[state.chatScenario] || chatScenarios.momentum;
    const bodyEl = document.getElementById('chatMessagesBody');
    const avatarEl = document.getElementById('chatContactAvatar');
    const nameEl = document.getElementById('chatContactName');

    if (avatarEl) avatarEl.src = scenario.avatar;
    if (nameEl) nameEl.textContent = scenario.partner;

    if (bodyEl) {
      bodyEl.innerHTML = scenario.messages.map(m => `
        <div class="msg-bubble ${m.sender}">
          ${m.text}
          <span class="msg-time">${m.time}</span>
        </div>
      `).join('');
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }

    // Update Tactical Advice
    const interestMeter = document.getElementById('chatInterestScore');
    const momentumTag = document.getElementById('chatMomentumText');
    const adviceText = document.getElementById('chatAdviceParagraph');
    const suggestionsBox = document.getElementById('chatSuggestionsContainer');

    if (interestMeter) interestMeter.textContent = `${scenario.metrics.interest}%`;
    if (momentumTag) momentumTag.textContent = scenario.metrics.momentum;
    if (adviceText) adviceText.textContent = scenario.metrics.advice;

    const goalOptions = scenario.suggestions[state.chatGoal] || scenario.suggestions.coffee || [];
    if (suggestionsBox) {
      suggestionsBox.innerHTML = goalOptions.map(opt => `
        <div class="opener-card">
          <div class="opener-text-group">
            <p class="opener-quote">"${opt.text}"</p>
            <p class="opener-rationale">${opt.reason}</p>
          </div>
          <button class="copy-pill-btn" data-copy="${opt.text}">Use Reply</button>
        </div>
      `).join('');
    }
  }

  // Scenario Buttons
  document.querySelectorAll('.scenario-select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.scenario-select-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chatScenario = btn.dataset.scenario;
      renderChatScenario();
      playSound('click');
    });
  });

  // Goal Buttons
  document.querySelectorAll('.goal-pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.goal-pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chatGoal = btn.dataset.goal;
      renderChatScenario();
      playSound('click');
    });
  });

  // Interactive Message Send inside Phone Mockup
  const phoneInput = document.getElementById('phoneMockupInput');
  const phoneSendBtn = document.getElementById('phoneMockupSendBtn');

  function sendPhoneMessage() {
    const text = phoneInput?.value?.trim();
    if (!text) return;

    const bodyEl = document.getElementById('chatMessagesBody');
    if (bodyEl) {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      bodyEl.innerHTML += `
        <div class="msg-bubble me">
          ${text}
          <span class="msg-time">${timeStr}</span>
        </div>
      `;
      bodyEl.scrollTop = bodyEl.scrollHeight;
      phoneInput.value = '';
      playSound('click');
    }
  }

  phoneSendBtn?.addEventListener('click', sendPhoneMessage);
  phoneInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendPhoneMessage();
  });

  // INITIALIZE FIRST RENDER
  renderTinderDeck();
  renderChatScenario();
});
