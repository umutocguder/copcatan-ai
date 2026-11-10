// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

document.addEventListener('DOMContentLoaded', () => {
  const state = {
    lang: 'tr',
    activeTab: 'swipe',
    soundEnabled: true,
    deckIndex: 0,
    isCardFlipped: false,
    selectedStoryId: 's1',
    autopilotEnabled: true,
    currentMood: 'flirty',
    customInstruction: '',
    chatPartner: 'c1',
    chatGoal: 'coffee',
    chatScenario: 'momentum'
  };

  const i18n = {
    tr: {
      appName: 'Çöpçatan AI',
      appSubtitle: "Otonom Flört & Sosyal Zeka Hub'ı · Tinder · Bumble · Instagram · WhatsApp",
      tabSwipe: '🂡 Tinder Swipe',
      tabBumble: '🐝 Bumble Studio',
      tabStory: '📸 Story Radarı',
      tabAutopilot: '🤖 Otonom Chat',
      tabMood: '🎭 Ruh Hali & DNA',
      engineOnline: 'Ajan Aktif',
      copiedToast: 'Panoya kopyalandı!',
      instructionApplied: 'Özel komut hafızaya alındı!',
      dnaUpdated: 'Sohbet analiz edildi: Karakter DNA Haritası güncellendi!'
    },
    en: {
      appName: 'Copcatan AI',
      appSubtitle: "Autonomous Flirt & Social Intelligence Hub · Tinder · Bumble · Instagram · WhatsApp",
      tabSwipe: '🂡 Tinder Swipe',
      tabBumble: '🐝 Bumble Studio',
      tabStory: '📸 Story Radar',
      tabAutopilot: '🤖 Chat Autopilot',
      tabMood: '🎭 Mood & DNA',
      engineOnline: 'Agent Active',
      copiedToast: 'Copied to clipboard!',
      instructionApplied: 'Custom instruction injected!',
      dnaUpdated: 'Chat parsed: Character DNA Map calibrated!'
    }
  };

  const profileDeck = [
    {
      id: 'p1',
      name: 'Elena',
      age: 26,
      verified: true,
      role: 'Mimari Tasarımcı',
      distance: '3 km uzakta',
      anthem: 'Cigarettes After Sex - Apocalypse',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      tags: ['Mimarlık', 'Brütalizm', 'Nitelikli Kahve', 'Plak'],
      bio: 'Hafta içi çağdaş sanat galerileri tasarlıyor, hafta sonları ikinci el lambader ve Kadıköy sokaklarında kusursuz V60 peşinde koşuyorum. Şu sıralar Calvino okuyorum.',
      ai: {
        score: 94,
        archetype: 'Estetik Küratör',
        greenFlags: [
          'Geniş sohbet yüzeyi: Belirgin estetik zevkler ve somut tutkular.',
          'Klişe biyografi yerine spesifik ilgi alanları tanımlanmış.',
          'Kitap ve mimari referansları kültürel merakı gösteriyor.'
        ],
        redFlags: [
          'Buluşulacak mekanın estetik standartlarına fazlasıyla önem verebilir.',
          'Klişe ve hazır mesajlara kesinlikle geri dönmez.'
        ],
        openers: [
          {
            text: "Calvino ve brütalizm kombinasyonu... Masandaki estetik standartları tehlikeli derecede yüksek. Son dönemde keşfettiğin en özgün tasarım parçası neydi?",
            rationale: "Fiziksel iltifat yerine doğrudan entelektüel merakına hitap eder."
          },
          {
            text: "Büyük ikilem: Brütalist beton yapılar mı yoksa ahşap İskandinav avluları mı?",
            rationale: "Uzmanlık alanında şakacı bir ikili seçim sunarak anında yanıt almayı hedefler."
          },
          {
            text: "Önemli tartışma: Yıkanmış Etiyopya çekirdeği mi yoksa gövdeli Kolombiya mı?",
            rationale: "Nitelikli kahve bilgisini göstererek samimi bir fikir alışverişi başlatır."
          }
        ]
      }
    },
    {
      id: 'p2',
      name: 'Maya',
      age: 27,
      verified: true,
      role: 'Belgesel Yönetmeni',
      distance: '5 km uzakta',
      anthem: 'Khruangbin - Texas Sun',
      photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      tags: ['Analog Fotoğraf', 'Belgesel', 'Bouldering', 'Bağımsız Sinema'],
      bio: 'Kısa bağımsız belgeseller çekiyorum. Ya karanlık odada ya da tırmanış duvarında bulursun. 90lar sineması hakkında güçlü fikirleri olan ve ani yolculuklara açık birini arıyorum.',
      ai: {
        score: 89,
        archetype: 'Sinematik Maceracı',
        greenFlags: [
          'Fiziksel ve yaratıcı enerji dengesi çok yüksek.',
          'Güçlü sinema fikirleri ile tatlı bir tartışmaya kapı aralamış.',
          'Aktif ve dinamik ilk buluşmalara çok yatkın.'
        ],
        redFlags: [
          'Yoğun çekim dönemlerinde asenkron mesajlaşabilir.',
          'Kurgu sezonlarında ekran yorgunluğu yaşayabilir.'
        ],
        openers: [
          {
            text: "Şu iddiaya puan ver: Sahaf turu + analog kamera meydan okuması; kaybeden matchaları ısmarlar?",
            rationale: "Klasik akşam yemeği yerine hareketli ve unutulmaz bir buluşma konsepti önerir."
          },
          {
            text: "Tartışmalı sinema sorusu: Herkesin bayıldığı ama senin tamamen abartı bulduğun o film hangisi?",
            rationale: "Biyografisindeki 'güçlü fikirler' çağrısını doğrudan oyuna çevirir."
          },
          {
            text: "Belgesel yönetmenliği ve bouldering: Hangisi daha çok sabır istiyor, doğru kareyi beklemek mi rotayı çözmek mi?",
            rationale: "İki ana tutkusunu tek ve zeki bir soruda sentezler."
          }
        ]
      }
    },
    {
      id: 'p3',
      name: 'Sofia',
      age: 25,
      verified: false,
      role: 'Pastacı & Kurucu',
      distance: '7 km uzakta',
      anthem: 'Leon Bridges - Texas Sun',
      photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      tags: ['Gastronomi', 'Kruvasan', 'Seramik', 'Doğa Yürüyüşü'],
      bio: 'Sabah 5te kruvasan katlamak benim meditasyonum. Esprili zekama ayak uydurabilirsen ülkenin en iyi fıstıklı tatlısını sana yapabilirim.',
      ai: {
        score: 91,
        archetype: 'Tutkulu Zanaatkar',
        greenFlags: [
          'Sıcak, somut ve üretken bir tutku.',
          'Zekice meydan okuma barındırıyor ("esprili zekama ayak uydurabilirsen").',
          'Erken kalkan disiplinli ve hayat enerjisi yüksek profil.'
        ],
        redFlags: [
          'Hafta sonları erken sabah vardiyası nedeniyle geç saat etkinlikleri uymayabilir.',
          'Tatlı konusunda tavizsiz yüksek standartlar.'
        ],
        openers: [
          {
            text: "Fransız tereyağlı kruvasan katlamayı meditasyon sayan birine asla laf anlatılmaz; saygı duyulur. Peki en iyi eşlikçi filtre kahve mi çay mı?",
            rationale: "Sabah rutini emeğini över ve hemen keyifli bir tercihe yönlendirir."
          },
          {
            text: "Esprili zekaya ayak uydurma meydan okumanı kabul ediyorum. İlk test sorusu senden mi benden mi?",
            rationale: "Meydan okumayı özgüvenle karşılayıp topu ona atar."
          }
        ]
      }
    }
  ];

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
            rationale: "Gereksiz iltifatlardan kaçınıp masadaki entelektüel detay üzerinden doğrudan sohbet açar."
          },
          {
            text: "Karaköy'ün en iyi flat white'ını yapan yeri bulmuşsun gibi duruyor. Yanılıyor muyum?",
            rationale: "Mekan bilgisine saygı gösterip fikir sorarak geri dönüş oranını artırır."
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
            text: "Looks like you found the premier specialty coffee corner in town. Was the brew as good as the framing?",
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
            text: "That sunset and Negroni combination is deeply unfair to anyone stuck in traffic right now. Is that Cunda or Alaçatı?",
            rationale: "Playful tease inviting travel stories."
          }
        ]
      }
    },
    {
      id: 's3',
      title: 'İndie Müzik Konseri & Sahne Işıkları',
      author: 'maya_doc',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
      context: 'Kırmızı neon ışıklar, vintage Fender amplifikatör ve sahne önünde toplanmış canlı kalabalık.',
      detectedDetails: ['Fender Twin Reverb Amfi', 'Canlı Indie Sahnesi', 'Kırmızı Neon Atmosfer', 'Konser Bilekliği'],
      hooks: {
        tr: [
          {
            text: "O sahnedeki amfi Fender miydi? Sahne önü çekimi olduğuna göre en az bir saat önceden sıra beklenmiş.",
            rationale: "Müzisyen/odiyofil detayını yakalayarak sıradan 'konser nasıl geçti' sorusundan ayrışır."
          },
          {
            text: "Setlist'teki en iyi parçayı merak ettim. Canlı performansı albümden daha iyi miydi?",
            rationale: "Müzik zevkine ortak olarak doğrudan derinleşir."
          }
        ],
        en: [
          {
            text: "Spotting that vintage Fender amp from the front row... Clearly you were there before doors opened. How was the sound?",
            rationale: "Audiophile-grounded conversation starter."
          }
        ]
      }
    }
  ];

  const chatProfiles = {
    c1: {
      name: 'Defne Özkan',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      history: [
        { sender: 'them', text: 'Selam! Story\'deki kitap Kundera mıydı gerçekten?', time: '21:12' },
        { sender: 'me', text: 'Aynen öyle, Varolmanın Dayanılmaz Hafifliği. O V60 kahveyle beraber harika gidiyor.', time: '21:14' },
        { sender: 'them', text: 'Harika seçim! Ben de geçen ay bitirdim, Sabina karakterine bayılmıştım.', time: '21:16' }
      ],
      metrics: {
        interest: 94,
        momentum: 'Kusursuz Pencere',
        advice: "Karşı taraf edebiyat zevkini onayladı ve ortak nokta yakaladı. Artık mesajlaşmayı uzatmadan doğrudan Kadıköy veya Moda'da bir kahve randevusuna davet etme aşamasına geçmelisin."
      },
      repliesByMood: {
        alpha: "Sabina'nın bağımsızlığı kesinlikle ilham verici. Bu konuyu mesajla tüketmeyelim; perşembe akşamı Moda'da kahve içerken tartışalım. Uygun musun?",
        flirty: "Sabina'yı sevdiysen seninle anlaşmamız ya çok kolay olacak ya da bolca tatlı tartışma çıkacak. Bu hafta sonu bir kahve ısmarlayıp iddiayı görelim mi?",
        intellectual: "Sabina'nın kitch kavramına karşı tavrı bence Kundera'nın en vurucu tespitiydi. Yakınlarda çok iyi pour-over yapan bir yer biliyorum, yüz yüze konuşalım mı?",
        mysterious: "Sabina tercihi senin hakkında düşündüğümden daha çok ipucu veriyor. Belki bir gün kahve içerken anlatırsın.",
        warm: "Gerçekten mi? Sabina benim de favorimdi. Eğer bu aralar müsaitsen Kadıköy tarafında sakin bir kahve içip kitaplardan konuşmak çok isterim :)"
      }
    },
    c2: {
      name: 'Elena',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      history: [
        { sender: 'them', text: 'Hey, mimari sergisi fena değildi ama ışıklandırmayı hiç beğenmedim.', time: '19:40' },
        { sender: 'me', text: 'Küratör galiba loş atmosferle mistik bir hava yaratmaya çalışırken eserleri görünmez kılmış haha.', time: '19:42' },
        { sender: 'them', text: 'Haha tam olarak bu! Sonunda beni anlayan biri çıktı.', time: '19:45' }
      ],
      metrics: {
        interest: 91,
        momentum: 'Yüksek Enerji',
        advice: 'Eleştirel mizah ortaklığı kuruldu. Doğal bir şekilde bir sonraki sergiye beraber gitmeyi teklif et.'
      },
      repliesByMood: {
        alpha: "Cuma günü Karaköy'deki yeni galeriye gidiyorum. Işıklandırmayı beraber teftiş edelim, 18:30da hazır ol.",
        flirty: "Seni anlayan biri çıkması iyi olmuş, yoksa o küratöre tek başına söylenmek zorunda kalacaktın haha. Hafta sonu kahveler benden, katılmak ister misin?",
        intellectual: "Modern galerilerde aydınlatma mimarinin yarısıdır. Santral'deki yeni bienal alanı çok daha başarılı, beraber bakalım mı?",
        mysterious: "Daha fark etmediğin çok ortak noktamız olabilir. Görmek için bir kahveye bakar.",
        warm: "Buna çok sevindim! Eğer vaktin olursa gelecek hafta açılacak sergiye beraber uğrayabiliriz."
      }
    },
    c3: {
      name: 'Maya',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
      history: [
        { sender: 'them', text: 'Bugün tırmanış duvarında omzumu fena zorladım ama rotayı tamamladım!', time: '18:10' },
        { sender: 'me', text: 'V5 rotasını mı bitirdin? İnatçı tarafın yine devrede anlaşılan.', time: '18:15' },
        { sender: 'them', text: 'Evet aynen öyle! Pes etmek yok :)', time: '18:18' }
      ],
      metrics: {
        interest: 88,
        momentum: 'Dinamik',
        advice: 'Sportif başarısını takdir ettin. Enerjisi yüksek bir smoothie veya dinlenme kahvesi teklif et.'
      },
      repliesByMood: {
        alpha: "Tebrikler şampiyon. Omuz dinlensin, bu akşam kutlama kahveleri benden. 20:00 uygun mu?",
        flirty: "Tırmanışta bu kadar inatçıysan tavlada veya sohbette seni alt etmek zevkli olacak desene :)",
        intellectual: "Sporcularda fiziksel sınırları zorlama psikolojisi üzerine güzel bir makale okumuştum. Bir ara konuşalım.",
        mysterious: "Rotayı çözmek başlangıç. Asıl mücadele sonraki buluşmada.",
        warm: "Harikasın valla tebrik ederim! Kendine çok yüklenme, dinlendirici bir bitki çayı veya kahve iyi gelir."
      }
    }
  };

  let audioCtx = null;
  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === 'swipe') {
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'flip') {
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.15);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
      } else {
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch (_) {}
  }

  function showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, 2800);
  }

  // TAB SWITCHER
  const navTabs = document.querySelectorAll('.nav-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-content-panel');

  navTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      state.activeTab = target;

      navTabs.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById(`tab-${target}`);
      if (panel) panel.classList.add('active');

      playSound('click');
    });
  });

  // TINDER SWIPE DECK RENDERING
  function renderTinderDeck() {
    const profile = profileDeck[state.deckIndex % profileDeck.length];
    if (!profile) return;

    const card = document.getElementById('currentActiveCard');
    const photo = document.getElementById('cardPhoto');
    const name = document.getElementById('cardName');
    const age = document.getElementById('cardAge');
    const role = document.getElementById('cardRole');
    const dist = document.getElementById('cardDist');
    const bio = document.getElementById('cardBio');
    const tagsContainer = document.getElementById('cardTags');

    const scoreVal = document.getElementById('aiScoreVal');
    const archetypeVal = document.getElementById('aiArchetypeVal');
    const greenList = document.getElementById('greenFlagsList');
    const redList = document.getElementById('redFlagsList');
    const openersBox = document.getElementById('openersList');

    if (card) card.classList.remove('flipped');
    if (photo) photo.src = profile.photo;
    if (name) name.textContent = profile.name;
    if (age) age.textContent = `, ${profile.age}`;
    if (role) role.textContent = profile.role;
    if (dist) dist.textContent = profile.distance;
    if (bio) bio.textContent = profile.bio;

    if (tagsContainer) {
      tagsContainer.innerHTML = profile.tags.map(t => `<span class="tag-badge">${t}</span>`).join('');
    }

    if (scoreVal) scoreVal.textContent = `${profile.ai.score}%`;
    if (archetypeVal) archetypeVal.textContent = profile.ai.archetype;

    if (greenList) {
      greenList.innerHTML = profile.ai.greenFlags.map(f => `
        <div class="flag-item">
          <div class="flag-dot green"></div>
          <span>${f}</span>
        </div>
      `).join('');
    }

    if (redList) {
      redList.innerHTML = profile.ai.redFlags.map(f => `
        <div class="flag-item">
          <div class="flag-dot amber"></div>
          <span>${f}</span>
        </div>
      `).join('');
    }

    if (openersBox) {
      openersBox.innerHTML = profile.ai.openers.map(o => `
        <div class="opener-card">
          <div class="opener-text-group">
            <p class="opener-quote">"${o.text}"</p>
            <p class="opener-rationale">${o.rationale}</p>
          </div>
          <button class="copy-pill-btn" data-copy="${o.text}">Kopyala</button>
        </div>
      `).join('');
    }
  }

  function triggerSwipe(action) {
    const card = document.getElementById('currentActiveCard');
    if (!card) return;

    playSound('swipe');
    let xOffset = 0;
    let rotate = 0;

    if (action === 'like') { xOffset = 500; rotate = 20; }
    else if (action === 'pass') { xOffset = -500; rotate = -20; }
    else if (action === 'superlike') { xOffset = 0; rotate = 0; card.style.transform = 'translateY(-600px)'; }

    if (action !== 'superlike') {
      card.style.transform = `translate(${xOffset}px, 40px) rotate(${rotate}deg)`;
    }
    card.style.opacity = '0';

    setTimeout(() => {
      state.deckIndex++;
      card.style.transition = 'none';
      card.style.transform = 'none';
      card.style.opacity = '1';
      renderTinderDeck();
      setTimeout(() => {
        card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease';
      }, 50);
    }, 320);
  }

  function toggleFlip() {
    const card = document.getElementById('currentActiveCard');
    if (card) {
      card.classList.toggle('flipped');
      playSound('flip');
    }
  }

  document.getElementById('btnLike')?.addEventListener('click', () => triggerSwipe('like'));
  document.getElementById('btnPass')?.addEventListener('click', () => triggerSwipe('pass'));
  document.getElementById('btnSuperlike')?.addEventListener('click', () => triggerSwipe('superlike'));
  document.getElementById('btnRewind')?.addEventListener('click', () => {
    if (state.deckIndex > 0) {
      state.deckIndex--;
      renderTinderDeck();
      playSound('click');
      showToast('Önceki profile geri dönüldü.');
    }
  });
  document.getElementById('btnFlipCard')?.addEventListener('click', toggleFlip);

  // KEYBOARD NAVIGATION
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (state.activeTab !== 'swipe') return;

    if (e.key === 'ArrowLeft') triggerSwipe('pass');
    else if (e.key === 'ArrowRight') triggerSwipe('like');
    else if (e.key === 'ArrowUp') triggerSwipe('superlike');
    else if (e.code === 'Space') { e.preventDefault(); toggleFlip(); }
    else if (e.key === 'r' || e.key === 'R') {
      if (state.deckIndex > 0) {
        state.deckIndex--;
        renderTinderDeck();
      }
    }
  });

  // BUMBLE 24H TIMER SIMULATOR
  let bumbleSeconds = 23 * 3600 + 44 * 60 + 18;
  const bumbleTimerEl = document.getElementById('bumbleTimerVal');
  setInterval(() => {
    if (bumbleSeconds > 0) {
      bumbleSeconds--;
      const hours = Math.floor(bumbleSeconds / 3600);
      const mins = Math.floor((bumbleSeconds % 3600) / 60);
      const secs = bumbleSeconds % 60;
      if (bumbleTimerEl) {
        bumbleTimerEl.textContent = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }
  }, 1000);

  // STORY RADAR LOGIC
  function renderStory() {
    const currentStory = stories.find(s => s.id === state.selectedStoryId) || stories[0];
    const imgEl = document.getElementById('storyMockupImg');
    const avatarEl = document.getElementById('storyAuthorAvatar');
    const nameEl = document.getElementById('storyAuthorName');
    const detectedList = document.getElementById('storyDetectedList');
    const contextText = document.getElementById('storyContextText');
    const hooksList = document.getElementById('storyHooksList');

    if (imgEl) imgEl.src = currentStory.image;
    if (avatarEl) avatarEl.src = currentStory.avatar;
    if (nameEl) nameEl.textContent = `@${currentStory.author}`;
    if (contextText) contextText.textContent = currentStory.context;

    if (detectedList) {
      detectedList.innerHTML = currentStory.detectedDetails.map(d => `
        <span class="detected-tag">📍 ${d}</span>
      `).join('');
    }

    if (hooksList) {
      const hookItems = currentStory.hooks[state.lang] || currentStory.hooks.tr;
      hooksList.innerHTML = hookItems.map(h => `
        <div class="opener-card" style="margin-bottom: 12px;">
          <div class="opener-text-group">
            <p class="opener-quote">"${h.text}"</p>
            <p class="opener-rationale">🎯 ${h.rationale}</p>
          </div>
          <button class="copy-pill-btn" data-copy="${h.text}">Kopyala</button>
        </div>
      `).join('');
    }
  }

  document.querySelectorAll('.preset-story-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-story-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedStoryId = btn.dataset.storyId;
      renderStory();
      playSound('click');
    });
  });

  document.getElementById('btnGenerateCustomHook')?.addEventListener('click', () => {
    const customPrompt = document.getElementById('customStoryPrompt')?.value?.trim();
    if (!customPrompt) return;

    showToast('Story kompozisyonu analiz edildi, kancalar türetildi!');
    const hooksList = document.getElementById('storyHooksList');
    if (hooksList) {
      const customHook = `Görseldeki o detay gözümden kaçmadı: "${customPrompt.substring(0, 32)}...". Nitelikli bir zevk, mekan neresiydi?`;
      hooksList.innerHTML = `
        <div class="opener-card" style="margin-bottom: 12px; border-color: var(--accent-whatsapp);">
          <div class="opener-text-group">
            <span class="tag-badge" style="color: var(--accent-whatsapp); margin-bottom: 4px;">Özel Üretilen Kanca</span>
            <p class="opener-quote">"${customHook}"</p>
            <p class="opener-rationale">Kullanıcı tarifine göre anında nöral kalibrasyon yapıldı.</p>
          </div>
          <button class="copy-pill-btn" data-copy="${customHook}">Kopyala</button>
        </div>
      ` + hooksList.innerHTML;
    }
  });

  // AUTOPILOT & CHAT LOGIC
  function renderChat() {
    const profile = chatProfiles[state.chatPartner] || chatProfiles.c1;
    const avatarEl = document.getElementById('chatContactAvatar');
    const nameEl = document.getElementById('chatContactName');
    const bodyEl = document.getElementById('chatMessagesBody');
    const interestEl = document.getElementById('chatInterestScore');
    const momentumEl = document.getElementById('chatMomentumText');
    const adviceEl = document.getElementById('chatAdviceParagraph');
    const suggestionsBox = document.getElementById('chatSuggestionsContainer');

    if (avatarEl) avatarEl.src = profile.avatar;
    if (nameEl) nameEl.textContent = profile.name;
    if (interestEl) interestEl.textContent = `${profile.metrics.interest}%`;
    if (momentumEl) momentumEl.textContent = profile.metrics.momentum;
    if (adviceEl) adviceEl.textContent = profile.metrics.advice;

    if (bodyEl) {
      bodyEl.innerHTML = profile.history.map(m => `
        <div class="msg-bubble ${m.sender === 'me' ? 'outgoing' : 'incoming'}">
          ${m.text}
          <span class="msg-time">${m.time}</span>
        </div>
      `).join('');
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }

    if (suggestionsBox) {
      const reply = profile.repliesByMood[state.currentMood] || profile.repliesByMood.flirty;
      suggestionsBox.innerHTML = `
        <div class="opener-card">
          <div class="opener-text-group">
            <span class="tag-badge" style="color: var(--accent-tinder); margin-bottom: 4px;">Aktif Ruh Hali: ${state.currentMood.toUpperCase()}</span>
            <p class="opener-quote">"${reply}"</p>
            <p class="opener-rationale">Hedef karaktere ve seçili ruh haline göre özel olarak formüle edildi.</p>
          </div>
          <button class="copy-pill-btn" data-copy="${reply}">Mesaja Taşı</button>
        </div>
      `;
    }
  }

  document.querySelectorAll('.target-profile-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.target-profile-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chatPartner = btn.dataset.profileId;
      renderChat();
      playSound('click');
    });
  });

  const autopilotToggle = document.getElementById('autopilotToggle');
  autopilotToggle?.addEventListener('change', (e) => {
    state.autopilotEnabled = e.target.checked;
    showToast(state.autopilotEnabled ? 'Otonom Autopilot Açık: Mesajlar otomatik yanıtlanacak.' : 'Autopilot Devre Dışı: Manuel mod aktif.');
  });

  function sendUserMessage() {
    const input = document.getElementById('phoneMockupInput');
    const text = input?.value?.trim();
    if (!text) return;

    const bodyEl = document.getElementById('chatMessagesBody');
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    if (bodyEl) {
      bodyEl.innerHTML += `
        <div class="msg-bubble outgoing">
          ${text}
          <span class="msg-time">${timeStr}</span>
        </div>
      `;
      bodyEl.scrollTop = bodyEl.scrollHeight;
      input.value = '';
      playSound('click');

      // Trigger Autopilot Response if enabled
      if (state.autopilotEnabled) {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) typingIndicator.style.display = 'flex';

        setTimeout(() => {
          if (typingIndicator) typingIndicator.style.display = 'none';
          const profile = chatProfiles[state.chatPartner] || chatProfiles.c1;
          const autoReply = profile.repliesByMood[state.currentMood] || "Kulağa harika geliyor, ne zaman buluşuyoruz?";
          const replyTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes() + 1).padStart(2, '0')}`;

          bodyEl.innerHTML += `
            <div class="msg-bubble incoming">
              ${autoReply}
              <span class="msg-time">${replyTime}</span>
            </div>
          `;
          bodyEl.scrollTop = bodyEl.scrollHeight;
          playSound('click');
        }, 1600);
      }
    }
  }

  document.getElementById('phoneMockupSendBtn')?.addEventListener('click', sendUserMessage);
  document.getElementById('phoneMockupInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendUserMessage();
  });

  // MOOD & PERSONA CONTROLLER
  const moodChips = document.querySelectorAll('.mood-chip-btn');
  moodChips.forEach(chip => {
    chip.addEventListener('click', () => {
      moodChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.currentMood = chip.dataset.mood;
      renderChat();
      playSound('click');
      showToast(`Ajan Ruh Hali Güncellendi: ${chip.querySelector('.mood-chip-title')?.textContent}`);
    });
  });

  document.getElementById('applyInstructionBtn')?.addEventListener('click', () => {
    const val = document.getElementById('customMoodInstructionInput')?.value?.trim();
    if (val) {
      state.customInstruction = val;
      showToast(`Özel Komut Devrede: "${val}"`);
      playSound('click');
    }
  });

  // CHARACTER DNA INITIALIZATION & LOG ANALYZER
  function updateDnaDisplay(data) {
    const attachmentEl = document.getElementById('dnaAttachment');
    const rhythmEl = document.getElementById('dnaRhythm');
    const interestsEl = document.getElementById('dnaInterests');
    const tacticEl = document.getElementById('dnaTactic');
    const doNotsEl = document.getElementById('dnaDoNots');

    if (attachmentEl) attachmentEl.textContent = data.attachment;
    if (rhythmEl) rhythmEl.textContent = data.rhythm;
    if (interestsEl) interestsEl.textContent = data.interests;
    if (tacticEl) tacticEl.textContent = data.tactic;
    if (doNotsEl) doNotsEl.textContent = data.doNots;
  }

  updateDnaDisplay({
    attachment: 'Güvenli - Seçici Entelektüel (Autonomous Secure)',
    rhythm: 'Günde 2-3 tur, derinlikli ve akıcı mesajlaşma (Spam mesajdan kaçın)',
    interests: 'Çağdaş Sanat, Nitelikli Kahve, Milan Kundera, V60 Filtre, Mimarlık',
    tactic: 'Klişe övgüler yerine masadaki ya da arkasındaki somut detayları fark edip doğrudan entelektüel merakına hitap et.',
    doNots: 'Sürekli "Ne yapıyorsun / günün nasıl geçti" gibi genel sorular sorma. Tekrarlayan emoji bombardımanı yapma.'
  });

  document.getElementById('btnAnalyzeChatLog')?.addEventListener('click', () => {
    const logText = document.getElementById('chatLogInput')?.value?.trim();
    if (!logText) return;

    showToast('Sohbet Analiz Edildi: Karakter DNA Haritası Güncellendi!');
    playSound('flip');

    updateDnaDisplay({
      attachment: 'Hafif Kaçıngan - Zeki Mizah Beklentisi',
      rhythm: 'Hızlı ping-pong yanıtlar, samimi takılmalar',
      interests: 'Sergiler, Çağdaş Ses Enstalasyonları, Moda Semti',
      tactic: 'Sergideki sıkıcı detayları hafifçe tiye alarak ortak zevk üzerinden Kadıköyde kahveye davet et.',
      doNots: 'Sanat tarihi dersi verir gibi konuşma, ukala durma; esprili hafifliği koru.'
    });
  });

  // COPY BUTTON GLOBAL LISTENER
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-pill-btn');
    if (btn && btn.dataset.copy) {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Kopyalandı!';
        showToast(`Panoya Kopyalandı: "${btn.dataset.copy.substring(0, 32)}..."`);
        setTimeout(() => { btn.textContent = orig; }, 1600);
      });
    }
  });

  // SOUND TOGGLE
  const soundBtn = document.getElementById('soundToggleBtn');
  soundBtn?.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
    showToast(state.soundEnabled ? 'Ses efektleri açıldı.' : 'Ses efektleri kapatıldı.');
  });

  // LANGUAGE TOGGLE
  const langBtn = document.getElementById('langToggleBtn');
  langBtn?.addEventListener('click', () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    langBtn.textContent = state.lang === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN';
    showToast(state.lang === 'tr' ? 'Dil: Türkçe' : 'Language: English');

    // Update i18n Elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (i18n[state.lang] && i18n[state.lang][key]) {
        el.textContent = i18n[state.lang][key];
      }
    });

    renderStory();
    renderChat();
  });

  // INITIAL RENDERS
  renderTinderDeck();
  renderStory();
  renderChat();
});
