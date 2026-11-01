// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

document.addEventListener('DOMContentLoaded', () => {
  // Global Application State
  const state = {
    lang: 'tr', // Default: Turkish per user instruction
    activeTab: 'story',
    soundEnabled: true,
    autopilotEnabled: true,
    currentPlatform: 'instagram',
    currentMood: 'flirty', // 'alpha', 'flirty', 'intellectual', 'mysterious', 'warm'
    customInstruction: '',
    selectedStoryId: 's1',
    selectedProfileId: 'c1'
  };

  // Dual-Language Localization Dictionary
  const i18n = {
    tr: {
      appName: 'Çöpçatan AI',
      appSubtitle: 'Otonom Flört & Sosyal Zeka Ajanı · Story Analizi · WP & DM Autopilot',
      tabStory: '📸 Story Analizi',
      tabStorySub: 'İlk Mesaj Avcısı',
      tabAutopilot: '🤖 Otonom Chat Ajanı',
      tabAutopilotSub: 'WP · Insta · Bumble · Tinder',
      tabMood: '🎭 Ruh Hali & Komut',
      tabMoodSub: 'Persona Yöneticisi',
      tabCharacter: '🧬 Karakter Çıkartıcı',
      tabCharacterSub: 'Geçmiş Sohbet Analizi',
      engineOnline: 'Ajan Aktif',
      autopilotActive: 'Otonom Autopilot Açık',
      autopilotDesc: 'Gelen mesajları karaktere göre otomatik yanıtlar.',
      moodTitle: 'Aktif Ruh Hali & Persona',
      customPromptPlaceholder: 'Özel talimat ver (Örn: "Biraz soğuk yap", "Haftasonu Kadıköy\'de kahveye bağla")...',
      applyBtn: 'Uygula',
      sendBtn: 'Gönder',
      typingStatus: 'Yapay zeka yanıtı hesaplıyor ve yazıyor...',
      copyBtn: 'Mesajı Kopyala',
      copiedToast: 'Panoya kopyalandı!'
    },
    en: {
      appName: 'Copcatan AI',
      appSubtitle: 'Autonomous Flirt & Social Intelligence Agent · Story Analysis · Autopilot',
      tabStory: '📸 Story Radar',
      tabStorySub: 'First Message Engine',
      tabAutopilot: '🤖 Chat Autopilot',
      tabAutopilotSub: 'WP · Insta · Bumble · Tinder',
      tabMood: '🎭 Mood & Persona',
      tabMoodSub: 'Dynamic Director',
      tabCharacter: '🧬 Character Profiler',
      tabCharacterSub: 'Chat DNA Extractor',
      engineOnline: 'Agent Online',
      autopilotActive: 'Autonomous Autopilot ON',
      autopilotDesc: 'Automatically replies to incoming messages based on target persona.',
      moodTitle: 'Active Mood & Persona',
      customPromptPlaceholder: 'Inject instruction (e.g. "Act a bit distant", "Ask out for coffee this weekend")...',
      applyBtn: 'Apply',
      sendBtn: 'Send',
      typingStatus: 'AI is analyzing tone and composing reply...',
      copyBtn: 'Copy Message',
      copiedToast: 'Copied to clipboard!'
    }
  };

  // Preset Story Datasets (Realistic High-Conversion Dating Stories)
  const stories = [
    {
      id: 's1',
      title: 'Karaköy 3. Nesil Kahve & Kitap',
      author: 'defne_ozkan',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      context: 'Masa üzerinde V60 pour-over kahve fincanı, açık Milan Kundera "Varolmanın Dayanılmaz Hafifliği" kitabı ve vintage Seiko saat.',
      detectedDetails: ['V60 Chemex Filtre', 'Milan Kundera Kitabı', 'Karaköy Tarihi Mekan', 'Gözlük & Günlük'],
      hooks: {
        tr: [
          {
            text: "Milan Kundera ve V60 kombinasyonu... Masadaki estetik seviyesi tehlikeli derecede yüksek. Kitapta kaçıncı sayfadasın?",
            rationale: "Gereksiz 'Çok güzelsin' iltifatından kaçınıp masadaki entelektüel detay üzerinden doğrudan sohbet açar."
          },
          {
            text: "Karaköy'ün en iyi flat white'ını yapan yeri bulmuşsun gibi duruyor. Yanılıyor muyum?",
            rationale: "Mekan bilgisine saygı gösterip fikir sorarak karşılık alma olasılığını %85'in üzerine çıkarır."
          },
          {
            text: "Büyük ikilem: Kundera'nın ağırlığı mı yoksa o kahvenin kafein oranı mı günü kurtarıyor?",
            rationale: "Esprili ve zeki bir tezatlık kurarak merak uyandırır."
          }
        ],
        en: [
          {
            text: "Milan Kundera and a pour-over brew... The aesthetic curation on that table is dangerously high. Which chapter are you on?",
            rationale: "Targets intellectual hobbies without generic physical compliments."
          },
          {
            text: "Looks like you found the premier hidden specialty spot in town. Was the brew as good as the framing?",
            rationale: "Respects taste while prompting a casual opinion."
          }
        ]
      }
    },
    {
      id: 's2',
      title: 'Ege / Cunda Gün Batımı & Kokteyl',
      author: 'selin.k',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      context: 'Taş sokak manzarası, masada Negroni kadehi, arkada deniz üzerinde batmakta olan altın sarısı güneş.',
      detectedDetails: ['Cunda Taş Evleri', 'Altın Saat (Golden Hour)', 'Klasik Negroni', 'Akdeniz Havası'],
      hooks: {
        tr: [
          {
            text: "O Negroni ve gün batımı manzarası şu an İstanbul trafiğindeki herkese haksızlık yalnız haha. Taş sokaklar Cunda mı?",
            rationale: "Hafif kıskançlık ve mizah dozuyla sıcak bir tatil muhabbeti başlatır."
          },
          {
            text: "Kareye 10 üzerinden 10 verdim. Sırada deniz ürünleri mi var yoksa gece yürüyüşü mü?",
            rationale: "Planı tahmin ederek karşı tarafa akıcı bir pas atar."
          }
        ],
        en: [
          {
            text: "That sunset frame and cocktail is officially unfair to the rest of the working world haha. Where is that hidden gem?",
            rationale: "Playful light jealousy creates immediate rapport."
          }
        ]
      }
    },
    {
      id: 's3',
      title: 'Indie Konseri / Akustik Sahne',
      author: 'melis_kaya',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
      context: 'Loş neon ışıklı akustik kulüp, sahnede elektro gitar ve vintage Fender amfi, arkada çalan şarkı etiketi.',
      detectedDetails: ['Canlı Akustik Sahne', 'Fender Stratocaster', 'Loş Neon Atmosfer', 'Indie Rock'],
      hooks: {
        tr: [
          {
            text: "Sahnedeki vintage Fender'ı görünce çalınan parçayı sormak zorunda kaldım. Setlist nasıl gidiyor?",
            rationale: "Müzik ekipmanı detayı vererek diğer 50 kişinin attığı 'İyi eğlenceler' mesajından anında ayrışır."
          },
          {
            text: "Canlı performans enerjisi buradan bile geçti. Grup kimdi?",
            rationale: "Kısa, net ve yapmacıksız merak sorusu."
          }
        ],
        en: [
          {
            text: "Spotted that vintage Fender on stage. How is the setlist treating you tonight?",
            rationale: "Distinguishes from 50 generic 'have fun' DMs by noting real equipment."
          }
        ]
      }
    }
  ];

  // Character Profiles Extracted from Chat History
  const characterProfiles = [
    {
      id: 'c1',
      name: 'Defne',
      age: 26,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      dna: {
        attachment: 'Kaçınan & Bağımsız (Dismissive Avoidant)',
        mbti: 'INTJ / Mimar',
        vulnerability: 'Aşırı ilgi gösterildiğinde geri çekiliyor; meydan okuyan ve entelektüel laf sokmalara yanıt veriyor.',
        interests: 'Mimarlık, Sanat Galerileri, Nitelikli Kahve, Caz',
        recommendedTactic: 'Asla peş peşe mesaj atma. Mesaj boyunu onunkinden 1-2 kelime kısa tut. Rahat ve kendinden emin takıl.',
        donots: 'Sürekli iltifat etme, "Nerelerdesin" diye hesap sorma, klasik aşk sözleri kullanma.'
      },
      chatLog: [
        { sender: 'them', text: "Hafta sonu Moda'daki yeni çağdaş sergiyi gezdim, fena değildi.", time: "14:20" },
        { sender: 'me', text: "Hangi küratörün işiydi? Genelde o galeri kavramsal işlerde biraz abartıyor.", time: "14:24" },
        { sender: 'them', text: "Aynen öyle! Tam olarak düşündüğümü söyledin haha. Ses yerleştirmesi hariç çoğu içi boştu.", time: "14:25" }
      ]
    },
    {
      id: 'c2',
      name: 'Selin',
      age: 25,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      dna: {
        attachment: 'Kaygılı-Flörtöz (Anxious-Preoccupied)',
        mbti: 'ENFP / Şampiyon',
        vulnerability: 'Geç cevap verildiğinde merakı katlanıyor; esprili dalga geçildiğinde kahkahalarla sohbete bağlanıyor.',
        interests: 'Elektronik Müzik, Ege Tatilleri, Gastronomi, Pilates',
        recommendedTactic: 'Cevap verme süreni biraz uzat. Tatlı sert takıl ("Sen hep böyle sabırsız mısın?"). Hemen buluşma teklif et.',
        donots: 'Sıkıcı günlük soru sorma ("Günün nasıl geçti"), monoton olma.'
      },
      chatLog: [
        { sender: 'them', text: "Selam! Bugün toplantıdan toplantıya koştum bittim resmen 😴", time: "19:10" },
        { sender: 'me', text: "Büyük bir şirket draması kokusu alıyorum. Kahve molası bile vermedin mi?", time: "19:35" },
        { sender: 'them', text: "Veremedim ki! Anlatsam şok olursun o derece.", time: "19:36" }
      ]
    }
  ];

  // Dynamic Mood Response Generator Engine
  const moodStrategies = {
    alpha: {
      label: '🔥 Alfa & Özgüvenli',
      modifier: 'Kovalayan değil, kendine güvenen, net ve peşinden koşturmayan ton.',
      generateReply: (context, userGoal) => {
        if (userGoal === 'coffee') {
          return "Bu hafta yoğunum ama Perşembe 18:30 gibi Moda tarafında iyi bir espresso için 45 dakikam var. Uyarsa bana katıl.";
        }
        return "Fazla diplomatik cevap verdin. Samimi fikrini duymak isterim.";
      }
    },
    flirty: {
      label: '😏 Flörtöz & İğneleyici',
      modifier: 'Hafif dalga geçen, merak uyandıran, tatlı rekabet yaratan ton.',
      generateReply: (context, userGoal) => {
        if (userGoal === 'coffee') {
          return "Bu kadar ortak zevk tesadüf olamaz. Bir kahve borcun var, Perşembe mi Cuma mı kapatıyorsun hesabı?";
        }
        return "Sen hep böyle iddialı mısın yoksa bana mı denk geldi?";
      }
    },
    intellectual: {
      label: '🧠 Zeki & Entelektüel',
      modifier: 'Kültürlü, sanatsal referanslı, yüzeysellikten uzak derin ton.',
      generateReply: (context, userGoal) => {
        if (userGoal === 'coffee') {
          return "Bu konuyu mesajla tartışırsak sabaha kadar yazarız. Kadıköy'deki o sessiz plakçının yanındaki kafede yüzyüze tartışalım?";
        }
        return "Çok doğru bir açıdan yakaladın. Çoğu insan o detayı fark etmeden geçerdi.";
      }
    },
    mysterious: {
      label: '❄️ Gizemli & Mesafeli',
      modifier: 'Az konuşan, aynalama taktiği uygulayan, karşı tarafı konuşturan ton.',
      generateReply: (context, userGoal) => {
        return "İlginç bir yaklaşım. Detayını merak ettim doğrusu.";
      }
    },
    warm: {
      label: '☕ Rahat & Samimi',
      modifier: 'Dinleyen, içten, samimi ve pozitif iletişim dili.',
      generateReply: (context, userGoal) => {
        return "Bunu duymak çok keyifli. Birlikte bir kahve içip uzun uzun konuşmalıyız mutlaka!";
      }
    }
  };

  // Synthesized Web Audio
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  function playBeep(type) {
    if (!state.soundEnabled || !audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (type === 'click') {
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.05);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'msg') {
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.setValueAtTime(600, now + 0.08);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    }
  }

  // Toast
  function showToast(msg) {
    let t = document.getElementById('globalToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'globalToast';
      t.className = 'toast-notification';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    playBeep('msg');
    setTimeout(() => t.classList.remove('show'), 2200);
  }

  // Language Switcher
  const langBtn = document.getElementById('langToggleBtn');
  function updateLanguage() {
    const textDict = i18n[state.lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (textDict[key]) el.textContent = textDict[key];
    });
    if (langBtn) langBtn.textContent = state.lang === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN';
    renderStoryView();
    renderChatMessages();
    renderCharacterView();
  }

  langBtn?.addEventListener('click', () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    updateLanguage();
    showToast(state.lang === 'tr' ? 'Türkçe Dili Aktif' : 'English Mode Activated');
  });

  // Tab Navigation
  const tabBtns = document.querySelectorAll('.nav-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-content-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      state.activeTab = target;
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      tabPanels.forEach(p => p.classList.toggle('active', p.id === `tab-${target}`));
      playBeep('click');
    });
  });

  // Sound Toggle
  document.getElementById('soundToggleBtn')?.addEventListener('click', function() {
    state.soundEnabled = !state.soundEnabled;
    this.textContent = state.soundEnabled ? '🔊' : '🔇';
    showToast(state.soundEnabled ? 'Sesler Açık' : 'Sesler Kapatıldı');
  });

  // Autopilot Toggle
  const autopilotCheckbox = document.getElementById('autopilotToggle');
  autopilotCheckbox?.addEventListener('change', (e) => {
    state.autopilotEnabled = e.target.checked;
    showToast(state.autopilotEnabled ? 'Otonom Autopilot Açıldı' : 'Manuel Moda Geçildi');
  });

  // RENDER: STORY ANALYZER
  function renderStoryView() {
    const story = stories.find(s => s.id === state.selectedStoryId) || stories[0];
    const imgEl = document.getElementById('storyMockupImg');
    const avatarEl = document.getElementById('storyAuthorAvatar');
    const authorEl = document.getElementById('storyAuthorName');
    const tagsEl = document.getElementById('storyDetectedTags');
    const hooksContainer = document.getElementById('storyGeneratedHooks');

    if (imgEl) imgEl.src = story.image;
    if (avatarEl) avatarEl.src = story.avatar;
    if (authorEl) authorEl.textContent = `@${story.author}`;

    if (tagsEl) {
      tagsEl.innerHTML = story.detectedDetails.map(d => `<span class="tag-badge">🔍 ${d}</span>`).join('');
    }

    const currentHooks = story.hooks[state.lang] || story.hooks.tr;
    if (hooksContainer) {
      hooksContainer.innerHTML = currentHooks.map(h => `
        <div class="opener-card">
          <div class="opener-text-group">
            <p class="opener-quote">"${h.text}"</p>
            <p class="opener-rationale">💡 Taktik: ${h.rationale}</p>
          </div>
          <button class="copy-pill-btn" data-copy="${h.text}">${i18n[state.lang].copyBtn}</button>
        </div>
      `).join('');
    }
  }

  // Story Preset Selection
  document.querySelectorAll('.preset-story-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-story-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedStoryId = btn.dataset.storyId;
      renderStoryView();
      playBeep('click');
    });
  });

  // RENDER: CHAT AUTOPILOT
  function renderChatMessages() {
    const char = characterProfiles.find(c => c.id === state.selectedProfileId) || characterProfiles[0];
    const bodyEl = document.getElementById('agentMessagesBody');
    const nameEl = document.getElementById('agentContactName');
    const avatarEl = document.getElementById('agentContactAvatar');

    if (nameEl) nameEl.textContent = `${char.name} (${char.dna.attachment.split(' ')[0]})`;
    if (avatarEl) avatarEl.src = char.avatar;

    if (bodyEl) {
      bodyEl.innerHTML = char.chatLog.map(m => `
        <div class="msg-bubble ${m.sender}">
          ${m.text}
          <span class="msg-time">${m.time}</span>
        </div>
      `).join('');
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }
  }

  // Trigger Autonomous AI Reply in Chat
  function triggerAutonomousReply() {
    if (!state.autopilotEnabled) return;

    const bodyEl = document.getElementById('agentMessagesBody');
    if (!bodyEl) return;

    // Show typing status indicator
    const typingBubble = document.createElement('div');
    typingBubble.className = 'msg-bubble typing';
    typingBubble.id = 'aiTypingIndicator';
    typingBubble.textContent = i18n[state.lang].typingStatus;
    bodyEl.appendChild(typingBubble);
    bodyEl.scrollTop = bodyEl.scrollHeight;

    setTimeout(() => {
      typingBubble.remove();
      const moodConfig = moodStrategies[state.currentMood] || moodStrategies.flirty;
      
      let replyText = moodConfig.generateReply(state.customInstruction, 'coffee');
      if (state.customInstruction) {
        replyText = `(Özel Talimat Uygulandı): ${replyText}`;
      }

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      bodyEl.innerHTML += `
        <div class="msg-bubble me">
          ${replyText}
          <span class="msg-time">${timeStr}</span>
        </div>
      `;
      bodyEl.scrollTop = bodyEl.scrollHeight;
      playBeep('msg');
      showToast('Otonom yanıt gönderildi!');
    }, 1800);
  }

  // User Manual Message Input
  const phoneInput = document.getElementById('agentMockupInput');
  const phoneSendBtn = document.getElementById('agentMockupSendBtn');

  function handleUserMessageSubmit() {
    const text = phoneInput?.value?.trim();
    if (!text) return;

    const bodyEl = document.getElementById('agentMessagesBody');
    if (bodyEl) {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      bodyEl.innerHTML += `
        <div class="msg-bubble them">
          ${text}
          <span class="msg-time">${timeStr}</span>
        </div>
      `;
      bodyEl.scrollTop = bodyEl.scrollHeight;
      phoneInput.value = '';
      playBeep('click');

      // Trigger automatic AI reply based on mood
      triggerAutonomousReply();
    }
  }

  phoneSendBtn?.addEventListener('click', handleUserMessageSubmit);
  phoneInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleUserMessageSubmit();
  });

  // Mood Chip Controls
  document.querySelectorAll('.mood-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-chip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentMood = btn.dataset.mood;
      const moodConfig = moodStrategies[state.currentMood];
      showToast(`Ruh Hali Değişti: ${moodConfig.label}`);
      playBeep('click');
    });
  });

  // Custom Prompt Instruction Apply
  const customInput = document.getElementById('customInstructionInput');
  const applyPromptBtn = document.getElementById('applyInstructionBtn');

  applyPromptBtn?.addEventListener('click', () => {
    const val = customInput?.value?.trim() || '';
    state.customInstruction = val;
    showToast(`Yeni Talimat Kilitlendi: "${val.substring(0, 30)}..."`);
    playBeep('click');
  });

  // RENDER: CHARACTER PROFILER
  function renderCharacterView() {
    const char = characterProfiles.find(c => c.id === state.selectedProfileId) || characterProfiles[0];
    const nameEl = document.getElementById('dnaProfileName');
    const attachmentEl = document.getElementById('dnaAttachment');
    const mbtiEl = document.getElementById('dnaMbti');
    const vulnEl = document.getElementById('dnaVulnerability');
    const tacticEl = document.getElementById('dnaTactic');
    const donotsEl = document.getElementById('dnaDoNots');

    if (nameEl) nameEl.textContent = `${char.name}, ${char.age}`;
    if (attachmentEl) attachmentEl.textContent = char.dna.attachment;
    if (mbtiEl) mbtiEl.textContent = char.dna.mbti;
    if (vulnEl) vulnEl.textContent = char.dna.vulnerability;
    if (tacticEl) tacticEl.textContent = char.dna.recommendedTactic;
    if (donotsEl) donotsEl.textContent = char.dna.donots;
  }

  // Profile Selector
  document.querySelectorAll('.profile-select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.profile-select-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedProfileId = btn.dataset.profileId;
      renderCharacterView();
      renderChatMessages();
      playBeep('click');
    });
  });

  // Global Clipboard Event
  document.addEventListener('click', (e) => {
    const copyTarget = e.target.closest('[data-copy]');
    if (copyTarget) {
      const text = copyTarget.getAttribute('data-copy');
      navigator.clipboard.writeText(text).then(() => {
        const orig = copyTarget.textContent;
        copyTarget.textContent = 'Kopyalandı!';
        showToast(i18n[state.lang].copiedToast);
        setTimeout(() => { copyTarget.textContent = orig; }, 1500);
      });
    }
  });

  // Initialize
  updateLanguage();
});
