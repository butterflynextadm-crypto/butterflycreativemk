/* ==========================================================================
   Butterfly Creative Marketing — Scripts Modulares
   Zero dependências externas · Escopo isolado · Acessibilidade & Performance
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WHATSAPP_NUMBER = "5564992081180";

  /* 1. Ano dinâmico no rodapé */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Barra de progresso, estado do header e visibilidade inteligente do WhatsApp */
  const progressBar = document.getElementById("scroll-progress");
  const contactSection = document.getElementById("contato");
  const footerSection = document.getElementById("site-footer");

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    if (progressBar) {
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    document.body.classList.toggle("is-scrolled", scrollTop > 24);
    document.body.classList.toggle("show-wa", scrollTop > window.innerHeight * 0.45);

    let nearBottomArea = false;
    if (contactSection) {
      const rect = contactSection.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        nearBottomArea = true;
      }
    }
    if (!nearBottomArea && footerSection) {
      const fRect = footerSection.getBoundingClientRect();
      if (fRect.top < window.innerHeight) {
        nearBottomArea = true;
      }
    }
    document.body.classList.toggle("hide-wa", nearBottomArea);
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  /* 3. Menu Mobile Drawer (Acessível com teclado e foco) */
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setDrawerState(open) {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;

    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");

    if (open) {
      drawerBackdrop.hidden = false;
      requestAnimationFrame(function () {
        drawerBackdrop.classList.add("is-open");
      });
      document.body.style.overflow = "hidden";
      if (menuClose) menuClose.focus();
    } else {
      drawerBackdrop.classList.remove("is-open");
      document.body.style.overflow = "";
      window.setTimeout(function () {
        if (!mobileDrawer.classList.contains("is-open")) {
          drawerBackdrop.hidden = true;
        }
      }, 250);
    }
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.contains("is-open");
      setDrawerState(!isOpen);
    });

    if (menuClose) {
      menuClose.addEventListener("click", function () {
        setDrawerState(false);
        menuToggle.focus();
      });
    }

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", function () {
        setDrawerState(false);
        menuToggle.focus();
      });
    }

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerState(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerState(false);
        menuToggle.focus();
      }
    });
  }

  /* 4. Revelação suave de seções (sem travar conteúdo invisível) */
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if (!reducedMotion && "IntersectionObserver" in window && revealTargets.length > 0) {
    document.documentElement.classList.add("js-ready");
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 5. Vídeo de abertura sob demanda na Hero (preserva LCP e evita sobreposição) */
  const heroPlayTrigger = document.querySelector("[data-hero-video]");
  const heroFrame = document.getElementById("hero-media-frame");
  if (heroPlayTrigger && heroFrame) {
    heroPlayTrigger.addEventListener("click", function () {
      const videoSrc = heroPlayTrigger.getAttribute("data-hero-video");
      if (!videoSrc) return;

      const video = document.createElement("video");
      video.src = videoSrc;
      video.poster = "hero-fundo.webp";
      video.controls = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.preload = "metadata";
      video.autoplay = true;

      heroFrame.replaceChildren(video);
      video.play().catch(function () {
        /* Navegador aguarda interação nos controles nativos */
      });
    });
  }

  /* 6. Simulador Interativo Ilustrativo de IA */
  const aiScenarios = {
    clinica: {
      messages: [
        {
          from: "client",
          sender: "Paciente",
          text: "Olá! Vocês fazem avaliação nesta semana? Queria saber como funciona."
        },
        {
          from: "ai",
          sender: "Assistente Virtual",
          text: "Olá! Fazemos sim. Para agilizar seu atendimento, você prefere período da manhã ou da tarde?"
        },
        {
          from: "client",
          sender: "Paciente",
          text: "Prefiro na quinta à tarde."
        },
        {
          from: "ai",
          sender: "Assistente Virtual",
          text: "Perfeito! Registrei sua preferência para quinta à tarde e já direcionei para nossa recepção confirmar o melhor horário com você."
        }
      ],
      flow: [
        "1. Acolhimento imediato",
        "2. Triagem de horário",
        "3. Repasse organizado à equipe"
      ]
    },
    servicos: {
      messages: [
        {
          from: "client",
          sender: "Cliente",
          text: "Boa noite! Vocês atendem projetos comerciais ou só residenciais?"
        },
        {
          from: "ai",
          sender: "Assistente Virtual",
          text: "Boa noite! Atendemos os dois formatos. Para montarmos uma estimativa inicial, em qual cidade está o projeto e qual serviço você busca?"
        },
        {
          from: "client",
          sender: "Cliente",
          text: "É para um escritório comercial em Goiânia, queremos começar no próximo mês."
        },
        {
          from: "ai",
          sender: "Assistente Virtual",
          text: "Excelente! Anotei os detalhes do seu projeto e encaminhei ao responsável técnico para retornar com as opções de atendimento."
        }
      ],
      flow: [
        "1. Resposta fora do horário",
        "2. Qualificação de escopo",
        "3. Lead pronto para orçamento"
      ]
    },
    pme: {
      messages: [
        {
          from: "client",
          sender: "Lead",
          text: "Oi! Vi o anúncio de vocês e queria entender como funciona o atendimento para empresas."
        },
        {
          from: "ai",
          sender: "Assistente Virtual",
          text: "Olá! Obrigado pelo contato. Você já tem uma demanda específica ou gostaria de uma conversa de diagnóstico com nosso consultor?"
        },
        {
          from: "client",
          sender: "Lead",
          text: "Quero organizar nossos leads do WhatsApp e melhorar nossas vendas online."
        },
        {
          from: "ai",
          sender: "Assistente Virtual",
          text: "Perfeito! Registrei seu interesse no nosso CRM com prioridade comercial. Um especialista vai continuar sua conversa agora."
        }
      ],
      flow: [
        "1. Origem do anúncio identificada",
        "2. Registro automático no CRM",
        "3. Transbordo humano contextual"
      ]
    }
  };

  const simTabs = document.querySelectorAll("[data-scenario]");
  const chatStage = document.getElementById("ai-chat-stage");
  const simFlow = document.getElementById("ai-sim-flow");

  function renderScenario(key) {
    const data = aiScenarios[key];
    if (!data || !chatStage || !simFlow) return;

    const fragment = document.createDocumentFragment();
    data.messages.forEach(function (msg, idx) {
      const bubble = document.createElement("div");
      bubble.className = "chat-msg " + (msg.from === "ai" ? "from-ai" : "from-client");
      bubble.style.animationDelay = idx * 80 + "ms";

      const sender = document.createElement("span");
      sender.className = "chat-sender";
      sender.textContent = msg.sender;

      const textNode = document.createTextNode(msg.text);
      bubble.appendChild(sender);
      bubble.appendChild(textNode);
      fragment.appendChild(bubble);
    });
    chatStage.replaceChildren(fragment);

    const flowFragment = document.createDocumentFragment();
    data.flow.forEach(function (stepText) {
      const pill = document.createElement("span");
      pill.textContent = stepText;
      flowFragment.appendChild(pill);
    });
    simFlow.replaceChildren(flowFragment);
  }

  simTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const key = tab.getAttribute("data-scenario");
      simTabs.forEach(function (btn) {
        btn.setAttribute("aria-selected", btn === tab ? "true" : "false");
      });
      renderScenario(key);
    });
  });

  /* 7. Filtro de Soluções e Serviços + Pré-seleção no formulário */
  const filterBtns = document.querySelectorAll("[data-filter]");
  const serviceCards = document.querySelectorAll(".service-card[data-category]");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (item) {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", active ? "true" : "false");
      });

      serviceCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.hidden = !visible;
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  const serviceSelect = document.getElementById("servico");
  document.querySelectorAll("[data-select-service]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const targetService = trigger.getAttribute("data-select-service");
      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
    });
  });

  /* 8. Carrossel Editorial de Portfólio (100% corrigido — sem conflito de variável) */
  const carouselTrack = document.getElementById("carousel-track");
  const carouselPrev = document.getElementById("carousel-prev");
  const carouselNext = document.getElementById("carousel-next");
  const carouselCounter = document.getElementById("carousel-counter");
  const carouselDotsWrap = document.getElementById("carousel-dots");

  if (carouselTrack) {
    const slides = carouselTrack.querySelectorAll(".carousel-slide");
    const totalSlides = slides.length;
    let activeSlideIndex = 0;

    if (carouselDotsWrap && totalSlides > 0) {
      const dotsFrag = document.createDocumentFragment();
      for (let i = 0; i < totalSlides; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot" + (i === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Ir para o slide " + (i + 1));
        dot.addEventListener("click", function () {
          scrollToSlide(i);
        });
        dotsFrag.appendChild(dot);
      }
      carouselDotsWrap.replaceChildren(dotsFrag);
    }

    function updateCarouselIndicators(index) {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      activeSlideIndex = clamped;

      if (carouselCounter) {
        carouselCounter.textContent = clamped + 1 + " / " + totalSlides;
      }

      if (carouselDotsWrap) {
        const dots = carouselDotsWrap.querySelectorAll(".carousel-dot");
        dots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === clamped);
        });
      }
    }

    function scrollToSlide(index) {
      const targetIndex = (index + totalSlides) % totalSlides;
      const targetSlide = slides[targetIndex];
      const targetLeft = targetSlide ? targetSlide.offsetLeft : targetIndex * carouselTrack.clientWidth;
      carouselTrack.scrollTo({
        left: targetLeft,
        behavior: reducedMotion ? "auto" : "smooth"
      });
      updateCarouselIndicators(targetIndex);
    }

    if (carouselPrev) {
      carouselPrev.addEventListener("click", function () {
        scrollToSlide(activeSlideIndex - 1);
      });
    }

    if (carouselNext) {
      carouselNext.addEventListener("click", function () {
        scrollToSlide(activeSlideIndex + 1);
      });
    }

    carouselTrack.addEventListener(
      "scroll",
      function () {
        const width = carouselTrack.clientWidth || 1;
        const current = Math.round(carouselTrack.scrollLeft / width);
        if (current !== activeSlideIndex) {
          updateCarouselIndicators(current);
        }
      },
      { passive: true }
    );

    carouselTrack.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollToSlide(activeSlideIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollToSlide(activeSlideIndex - 1);
      }
    });
  }

  /* 9. Abas de Vídeo & Facade Sob Demanda (carrega MP4 apenas ao clicar) */
  function pauseAllLoadedVideos(exceptVideo) {
    document.querySelectorAll("video").forEach(function (vid) {
      if (vid !== exceptVideo && !vid.paused) {
        vid.pause();
      }
    });
  }

  document.querySelectorAll(".video-facade[data-video-src]").forEach(function (facade) {
    const playBtn = facade.querySelector(".video-play-btn");
    if (!playBtn) return;

    playBtn.addEventListener("click", function () {
      const src = facade.getAttribute("data-video-src");
      const img = facade.querySelector("img");
      if (!src) return;

      const video = document.createElement("video");
      video.src = src;
      if (img && img.getAttribute("src")) {
        video.poster = img.getAttribute("src");
      }
      video.controls = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.preload = "metadata";
      video.autoplay = true;

      pauseAllLoadedVideos(video);
      facade.replaceChildren(video);
      video.play().catch(function () {
        /* Usuário controla via controles nativos */
      });
    });
  });

  const videoTabs = document.querySelectorAll("[data-video-tab]");
  const videoPanels = document.querySelectorAll("[data-video-panel]");
  videoTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetKey = tab.getAttribute("data-video-tab");
      videoTabs.forEach(function (btn) {
        btn.setAttribute("aria-selected", btn === tab ? "true" : "false");
      });

      videoPanels.forEach(function (panel) {
        const isMatch = panel.getAttribute("data-video-panel") === targetKey;
        panel.hidden = !isMatch;
        if (!isMatch) {
          const loadedVid = panel.querySelector("video");
          if (loadedVid && !loadedVid.paused) {
            loadedVid.pause();
          }
        }
      });
    });
  });

  /* 10. Carregamento dinâmico de artigos publicados em conteudos.json */
  const contentGrid = document.getElementById("content-grid");
  if (contentGrid && window.location.protocol !== "file:") {
    const isSubdir = window.location.pathname.indexOf("/conteudos") !== -1;
    const jsonPath = isSubdir ? "../conteudos.json" : "conteudos.json";

    fetch(jsonPath)
      .then(function (res) {
        if (!res.ok) throw new Error("Conteudos JSON unavailable");
        return res.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.artigos) || data.artigos.length === 0) {
          return;
        }
        const frag = document.createDocumentFragment();
        const items = isSubdir ? data.artigos : data.artigos.slice(0, 3);
        items.forEach(function (post) {
          const card = document.createElement("article");
          card.className = "trail-card";

          const tag = document.createElement("span");
          tag.className = "trail-tag";
          tag.textContent = (post.categoria || "Artigo") + (post.data ? " · " + post.data : "");

          const title = document.createElement("h3");
          title.textContent = post.titulo || "";

          const summary = document.createElement("p");
          summary.textContent = post.resumo || "";

          card.appendChild(tag);
          card.appendChild(title);
          card.appendChild(summary);

          if (post.url) {
            const link = document.createElement("a");
            link.className = "btn btn-soft btn-sm";
            link.href = post.url;
            link.textContent = "Ler artigo";
            card.appendChild(link);
          }

          frag.appendChild(card);
        });
        contentGrid.replaceChildren(frag);
      })
      .catch(function () {
        /* Mantém a renderização estática das trilhas editoriais */
      });
  }

  /* 11. Formulário de Solicitação de Avaliação (Máscara, Validação & Netlify Forms) */
  const contactForm = document.getElementById("contact-form");
  const phoneInput = document.getElementById("whatsapp");
  const formFeedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("form-submit-btn");

  function formatBrazilPhone(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) {
      return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    }
    if (digits.length <= 10) {
      return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    }
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      phoneInput.value = formatBrazilPhone(phoneInput.value);
    });
  }

  function setFieldError(fieldId, errorId, message) {
    const wrapper = document.getElementById(fieldId);
    const errEl = document.getElementById(errorId);
    if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
    if (errEl) errEl.textContent = message || "";
  }

  function buildWhatsAppSummaryUrl(formData) {
    const nome = formData.get("nome") || "";
    const empresa = formData.get("empresa") || "";
    const servico = formData.get("servico") || "";
    const msg = formData.get("mensagem") || "";

    const parts = [
      "Olá! Vim pelo site da Butterfly e solicitei uma avaliação.",
      nome ? "Nome: " + nome : "",
      empresa ? "Empresa/Área: " + empresa : "",
      servico ? "Interesse: " + servico : "",
      msg ? "Objetivo: " + msg : ""
    ].filter(Boolean);

    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(parts.join(" | "));
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nomeVal = (document.getElementById("nome").value || "").trim();
      const phoneVal = (document.getElementById("whatsapp").value || "").trim();
      const phoneDigits = phoneVal.replace(/\D/g, "");
      const emailVal = (document.getElementById("email").value || "").trim();

      let valid = true;

      if (nomeVal.length < 2) {
        setFieldError("field-nome", "err-nome", "Informe seu nome para continuarmos.");
        valid = false;
      } else {
        setFieldError("field-nome", "err-nome", "");
      }

      if (phoneDigits.length < 10) {
        setFieldError("field-whatsapp", "err-whatsapp", "Informe um WhatsApp válido com DDD.");
        valid = false;
      } else {
        setFieldError("field-whatsapp", "err-whatsapp", "");
      }

      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError("field-email", "err-email", "Digite um e-mail válido ou deixe em branco.");
        valid = false;
      } else {
        setFieldError("field-email", "err-email", "");
      }

      if (!valid) {
        const firstError = contactForm.querySelector(".has-error input");
        if (firstError) firstError.focus();
        return;
      }

      const formData = new FormData(contactForm);
      const waHandoffUrl = buildWhatsAppSummaryUrl(formData);
      const encodedBody = new URLSearchParams(formData).toString();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando solicitação...";
      }

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodedBody
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Form post failed");

          formFeedback.hidden = false;
          formFeedback.className = "form-feedback is-success";
          formFeedback.replaceChildren();

          const msgText = document.createTextNode(
            "Solicitação recebida com sucesso! Em breve retornaremos seu contato. Se preferir agilizar agora mesmo: "
          );
          const waLink = document.createElement("a");
          waLink.href = waHandoffUrl;
          waLink.target = "_blank";
          waLink.rel = "noopener noreferrer";
          waLink.style.textDecoration = "underline";
          waLink.style.fontWeight = "700";
          waLink.textContent = "continuar no WhatsApp →";

          formFeedback.appendChild(msgText);
          formFeedback.appendChild(waLink);
          contactForm.reset();
        })
        .catch(function () {
          formFeedback.hidden = false;
          formFeedback.className = "form-feedback is-error";
          formFeedback.replaceChildren();

          const errText = document.createTextNode(
            "Não foi possível enviar o formulário neste ambiente. Você pode enviar seus dados diretamente pelo nosso "
          );
          const waLink = document.createElement("a");
          waLink.href = waHandoffUrl;
          waLink.target = "_blank";
          waLink.rel = "noopener noreferrer";
          waLink.style.textDecoration = "underline";
          waLink.style.fontWeight = "700";
          waLink.textContent = "WhatsApp oficial →";

          formFeedback.appendChild(errText);
          formFeedback.appendChild(waLink);
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Enviar solicitação de avaliação";
          }
        });
    });
  }
})();
