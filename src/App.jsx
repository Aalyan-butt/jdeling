import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = [
  {
    label: "브랜드소개",
    sub: ["제이델링", "경쟁력", "오시는길"],
  },
  {
    label: "메뉴",
    sub: ["메뉴"],
  },
  {
    label: "가맹안내",
    sub: ["가맹개설안내", "가맹지원접수", "가맹FAQ"],
  },
  {
    label: "매장안내",
    sub: ["매장찾기", "인테리어"],
  },
  {
    label: "커뮤니티",
    sub: ["제이델링 소식", "인스타그램"],
  },
];

const CAKE_TYPES = [
  "시그니처 케이크",
  "디자인 케이크",
  "볼링공 케이크",
  "반전 케이크",
  "풍선 케이크",
  "포토 케이크",
  "반지케이크",
  "글자케이크",
  "하트케이크",
  "숫자 케이크",
];

// Fake cake images using gradient placeholders
const CAKE_COLORS = [
  ["#f9c5d1", "#fce4ec"],
  ["#c8e6c9", "#e8f5e9"],
  ["#bbdefb", "#e3f2fd"],
  ["#ffe0b2", "#fff3e0"],
  ["#e1bee7", "#f3e5f5"],
  ["#b2dfdb", "#e0f2f1"],
  ["#ffccbc", "#fbe9e7"],
  ["#f8bbd0", "#fce4ec"],
  ["#d1c4e9", "#ede7f6"],
  ["#dcedc8", "#f1f8e9"],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.95)",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.1)" : "0 1px 4px rgba(0,0,0,0.06)",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 70,
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#c17b5a",
              letterSpacing: 1,
            }}
          >
            J·DELING
          </span>
          <span
            style={{
              fontSize: 9,
              color: "#aaa",
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Jump Cafe
          </span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", gap: 0 }} className="desktop-nav">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{ position: "relative" }}
              onMouseEnter={() => setActiveMenu(item.label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <a
                href="#"
                style={{
                  display: "block",
                  padding: "24px 18px",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 600,
                  color: activeMenu === item.label ? "#c17b5a" : "#333",
                  fontFamily: "'Noto Sans KR', sans-serif",
                  letterSpacing: 0.5,
                  transition: "color 0.2s",
                  borderBottom: activeMenu === item.label ? "2px solid #c17b5a" : "2px solid transparent",
                }}
              >
                {item.label}
              </a>
              {activeMenu === item.label && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    background: "#fff",
                    minWidth: 140,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    borderTop: "2px solid #c17b5a",
                    zIndex: 100,
                    animation: "fadeDown 0.2s ease",
                  }}
                >
                  {item.sub.map((s) => (
                    <a
                      key={s}
                      href="#"
                      style={{
                        display: "block",
                        padding: "10px 16px",
                        fontSize: 13,
                        color: "#555",
                        textDecoration: "none",
                        fontFamily: "'Noto Sans KR', sans-serif",
                        borderBottom: "1px solid #f5f5f5",
                        transition: "background 0.15s, color 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#fdf6f2";
                        e.currentTarget.style.color = "#c17b5a";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "";
                        e.currentTarget.style.color = "#555";
                      }}
                    >
                      {s}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="tel:050713689462"
            style={{
              fontSize: 13,
              color: "#c17b5a",
              fontWeight: 700,
              textDecoration: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
            }}
          >
            0507.1368.9462
          </a>
          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 6,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
            className="mobile-menu-btn"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  background: "#333",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "#fff",
            borderTop: "1px solid #eee",
            padding: "12px 20px 20px",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <div key={item.label} style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#333",
                  padding: "8px 0",
                  borderBottom: "1px solid #f0f0f0",
                  fontFamily: "'Noto Sans KR', sans-serif",
                }}
              >
                {item.label}
              </div>
              {item.sub.map((s) => (
                <a
                  key={s}
                  href="#"
                  style={{
                    display: "block",
                    padding: "6px 12px",
                    fontSize: 13,
                    color: "#777",
                    textDecoration: "none",
                    fontFamily: "'Noto Sans KR', sans-serif",
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      bg: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #f48fb1 100%)",
      title: "대한민국 최초\n주문제작케이크 브랜드",
      subtitle: "전국 매장 오픈 후 폐점률 0%\n점주님 만족도 100%",
      emoji: "🎂",
    },
    {
      bg: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 50%, #a5d6a7 100%)",
      title: "케이크 창업,\n꼭 제이델링이어야 하는 이유",
      subtitle: "국내 유일한 수제 케이크 프랜차이즈\n안정적인 운영 시스템",
      emoji: "🍰",
    },
    {
      bg: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 50%, #90caf9 100%)",
      title: "PREMIUM\nHANDMADE CAKE",
      subtitle: "다년간의 노하우로 만들어진\n최고 품질의 수제 케이크",
      emoji: "✨",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section
      style={{
        marginTop: 70,
        background: slide.bg,
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.8s ease",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.2)",
          top: -100,
          right: -80,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          bottom: -50,
          left: 100,
        }}
      />

      <div style={{ textAlign: "center", zIndex: 1, padding: "40px 20px" }}>
        <div style={{ fontSize: 80, marginBottom: 20, animation: "float 3s ease-in-out infinite" }}>
          {slide.emoji}
        </div>
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 700,
            color: "#5a3e36",
            lineHeight: 1.3,
            whiteSpace: "pre-line",
            marginBottom: 20,
            textShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          {slide.title}
        </h1>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: "clamp(14px, 2vw, 18px)",
            color: "#7a5c52",
            whiteSpace: "pre-line",
            lineHeight: 1.8,
            marginBottom: 36,
          }}
        >
          {slide.subtitle}
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#franchise"
            style={{
              padding: "14px 32px",
              background: "#c17b5a",
              color: "#fff",
              textDecoration: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              borderRadius: 2,
              transition: "all 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#a86845")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#c17b5a")}
          >
            가맹지원 문의
          </a>
          <a
            href="#menu"
            style={{
              padding: "14px 32px",
              background: "transparent",
              color: "#5a3e36",
              textDecoration: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              border: "2px solid #c17b5a",
              borderRadius: 2,
              transition: "all 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#c17b5a";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#5a3e36";
            }}
          >
            메뉴 보기
          </a>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 40 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === current ? "#c17b5a" : "rgba(90,62,54,0.3)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function NoticeSection() {
  return (
    <section
      style={{
        background: "#5a3e36",
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            background: "#c17b5a",
            color: "#fff",
            padding: "4px 12px",
            fontSize: 12,
            fontWeight: 700,
            fontFamily: "'Noto Sans KR', sans-serif",
            letterSpacing: 1,
            flexShrink: 0,
          }}
        >
          NOTICE
        </span>
        <a
          href="#"
          style={{
            color: "#f9e8e0",
            textDecoration: "none",
            fontSize: 13,
            fontFamily: "'Noto Sans KR', sans-serif",
            flex: 1,
          }}
        >
          가맹현황은 사이트 팝업통하여 확인 가능합니다.
        </a>
        <a
          href="#"
          style={{
            color: "#c17b5a",
            fontSize: 12,
            textDecoration: "none",
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 600,
            flexShrink: 0,
          }}
        >
          more →
        </a>
      </div>
    </section>
  );
}

function SectionLabel({ children }) {
  return (
    <div
      style={{
        fontSize: 11,
        letterSpacing: 4,
        textTransform: "uppercase",
        color: "#c17b5a",
        fontFamily: "Georgia, serif",
        marginBottom: 16,
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  );
}

function WhySection() {
  const reasons = [
    {
      num: "이유1",
      title: "짧은 제작시간",
      desc: "제이델링만의 노하우로 적게 일하고 투자비 대비 높은 수익률을 낼 수 있는 아이템입니다.",
      icon: "⏱",
      color: "#fce4ec",
    },
    {
      num: "이유2",
      title: "대한민국 베이킹 1등기업과의 제휴 물류",
      desc: "매일우유본사 엠즈푸드와 물류업무제휴로 안정적인 전국 물류망을 구축합니다.",
      icon: "🚚",
      color: "#e8f5e9",
    },
    {
      num: "이유3",
      title: "5km 반경 넓은 영업상권 보장",
      desc: "타 프랜차이즈처럼 좁은 반경거리로 동종 브랜드 간의 과도한 경쟁이 없도록 영업지역을 보호해줍니다.",
      icon: "🗺",
      color: "#e3f2fd",
    },
  ];

  return (
    <section style={{ padding: "80px 20px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel>Why J·Deling</SectionLabel>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(24px, 4vw, 38px)",
            color: "#3a2e2a",
            marginBottom: 50,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          케이크창업, 꼭 <strong style={{ color: "#c17b5a" }}>제이델링</strong>이어야 하는 이유?!
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
          }}
        >
          {reasons.map((r) => (
            <div
              key={r.num}
              style={{
                background: r.color,
                borderRadius: 4,
                padding: 36,
                position: "relative",
                overflow: "hidden",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <div style={{ fontSize: 48, marginBottom: 16 }}>{r.icon}</div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#c17b5a",
                  letterSpacing: 2,
                  marginBottom: 8,
                  fontFamily: "'Noto Sans KR', sans-serif",
                }}
              >
                {r.num}
              </div>
              <h3
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#3a2e2a",
                  marginBottom: 12,
                  lineHeight: 1.4,
                }}
              >
                {r.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 13,
                  color: "#6a5a54",
                  lineHeight: 1.8,
                }}
              >
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section style={{ padding: "80px 20px", background: "#fdf8f6" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel>PREMIUM HANDMADE CAKE 01</SectionLabel>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 34px)",
            color: "#3a2e2a",
            marginBottom: 20,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          <strong style={{ color: "#c17b5a" }}>국내 유일한 수제 케이크 프랜차이즈</strong> 제이델링입니다.
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 14,
            color: "#7a6a64",
            lineHeight: 2,
            maxWidth: 800,
          }}
        >
          케이크 창업은 유행을 타지 않고 급성장했다가 거품처럼 꺼질 걱정없으며 다년간의 노하우를 바탕으로
          초보자들도 쉽게 할 수 있는 제작방법과 차별화된 메뉴, 공격적인 마케팅, 체계화된 주문 방법 등
          전반적인 운영시스템을 교육하고 있으며 지속적인 관리와 적극적인 서포트를 제공합니다.
        </p>
      </div>
    </section>
  );
}

function PartnerSection() {
  return (
    <section style={{ padding: "80px 20px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel>PREMIUM HANDMADE CAKE 02</SectionLabel>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 34px)",
            color: "#3a2e2a",
            marginBottom: 20,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          사계절내내 공급받는 품질 좋고{" "}
          <strong style={{ color: "#c17b5a" }}>안전한 협력업체</strong>
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 14,
            color: "#7a6a64",
            lineHeight: 2,
            marginBottom: 40,
          }}
        >
          성수기, 비수기에 저항 받지않고 사계절 동일한 저렴한 가격에 구매가능한 제이델링만의 협력업체로
          사장님들의 납품수급 문제로 걱정없게 해드립니다.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {[
            {
              label: "제이델링 전용 화훼업체",
              bg: "linear-gradient(135deg, #fce4ec, #f48fb1)",
              emoji: "🌸",
            },
            {
              label: "제이델링 협력 딸기업체",
              bg: "linear-gradient(135deg, #ffebee, #ef9a9a)",
              emoji: "🍓",
            },
          ].map((p) => (
            <div
              key={p.label}
              style={{
                background: p.bg,
                borderRadius: 4,
                height: 220,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 60 }}>{p.emoji}</div>
              <div
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#5a3e36",
                }}
              >
                {p.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="menu" style={{ padding: "80px 20px", background: "#fdf8f6" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel>PREMIUM HANDMADE CAKE 03</SectionLabel>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 34px)",
            color: "#3a2e2a",
            marginBottom: 16,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          <strong style={{ color: "#c17b5a" }}>아이디어</strong>가 넘치는 제이델링만의{" "}
          <strong style={{ color: "#c17b5a" }}>디자인</strong>으로{" "}
          <strong style={{ color: "#c17b5a" }}>좋은 재료</strong>만 <strong style={{ color: "#c17b5a" }}>엄선</strong>
          하여 만듭니다.
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 13,
            color: "#7a6a64",
            lineHeight: 2,
            marginBottom: 40,
          }}
        >
          다년간 쌓아온 노하우를 바탕으로 모든 점주님들과 함께 상생하는 브랜드로써 본사에서는 항상 독창적인
          신메뉴개발과 유행에 뒤쳐지지 않는 마케팅등등 독보적으로 앞서나가는 브랜드로 성장되도록 끊임없는
          연구와 노력을 하고있습니다.
        </p>

        {/* Category Tabs */}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >
          {CAKE_TYPES.map((type, i) => (
            <button
              key={type}
              onClick={() => setActive(i)}
              style={{
                padding: "8px 16px",
                border: "1px solid",
                borderColor: active === i ? "#c17b5a" : "#ddd",
                background: active === i ? "#c17b5a" : "#fff",
                color: active === i ? "#fff" : "#666",
                fontFamily: "'Noto Sans KR', sans-serif",
                fontSize: 13,
                cursor: "pointer",
                borderRadius: 2,
                fontWeight: active === i ? 600 : 400,
                transition: "all 0.2s",
              }}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Cake Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 20,
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const idx = (active + i) % CAKE_COLORS.length;
            return (
              <div
                key={i}
                style={{
                  borderRadius: 4,
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.14)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
                }}
              >
                <div
                  style={{
                    height: 200,
                    background: `linear-gradient(135deg, ${CAKE_COLORS[idx][0]}, ${CAKE_COLORS[idx][1]})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 56,
                  }}
                >
                  🎂
                </div>
                <div
                  style={{
                    padding: "12px 14px",
                    background: "#fff",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Noto Sans KR', sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#3a2e2a",
                    }}
                  >
                    {CAKE_TYPES[idx]}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#aaa",
                      marginTop: 4,
                      fontFamily: "'Noto Sans KR', sans-serif",
                    }}
                  >
                    J·Deling Premium
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section style={{ padding: "80px 20px", background: "#5a3e36" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel>
          <span style={{ color: "#f9c5a0" }}>PREMIUM HANDMADE CAKE 04</span>
        </SectionLabel>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 34px)",
            color: "#fff",
            marginBottom: 20,
            fontWeight: 700,
            lineHeight: 1.4,
          }}
        >
          <strong style={{ color: "#f9c5a0" }}>임대료</strong>가{" "}
          <strong style={{ color: "#f9c5a0" }}>부담</strong>되는 상권은{" "}
          <strong style={{ color: "#f9c5a0" }}>중요하지 않습니다.</strong>
        </h2>
        <p
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontSize: 14,
            color: "#d4b8a8",
            lineHeight: 2,
            maxWidth: 700,
            margin: "0 auto",
          }}
        >
          고객이 직접 찾아오는 픽업 전문 매장으로 비싼 권리금이 있는 인기 상권이 아니어도 되는 상권의 영향을
          받지 않는 브랜드이며 상권 위협이 없도록 영업지역을 보호해줍니다.
        </p>
      </div>
    </section>
  );
}

function FranchiseSection() {
  return (
    <section id="franchise" style={{ padding: "80px 20px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel>Franchise</SectionLabel>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 40,
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(24px, 4vw, 40px)",
              color: "#3a2e2a",
              fontWeight: 700,
            }}
          >
            Franchise
          </h2>
          <a
            href="#"
            style={{
              padding: "10px 24px",
              background: "#3a2e2a",
              color: "#fff",
              textDecoration: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              borderRadius: 2,
            }}
          >
            Read More →
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {[
            {
              title: "가맹개설안내",
              desc: "가맹 창업 절차와 필요 조건에 대해 안내해 드립니다.",
              color: "#fce4ec",
              emoji: "📋",
            },
            {
              title: "가맹지원접수",
              desc: "지금 바로 가맹 창업 지원서를 접수하세요.",
              color: "#e8f5e9",
              emoji: "📝",
            },
            {
              title: "가맹FAQ",
              desc: "가맹 창업에 관한 자주 묻는 질문을 확인하세요.",
              color: "#e3f2fd",
              emoji: "❓",
            },
          ].map((item) => (
            <a
              key={item.title}
              href="#"
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  background: item.color,
                  borderRadius: 4,
                  padding: 36,
                  height: "100%",
                  minHeight: 200,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <div style={{ fontSize: 44 }}>{item.emoji}</div>
                <h3
                  style={{
                    fontFamily: "'Noto Sans KR', sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#3a2e2a",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Noto Sans KR', sans-serif",
                    fontSize: 13,
                    color: "#7a6a64",
                    lineHeight: 1.7,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramSection() {
  const posts = Array(6).fill(null).map((_, i) => ({
    color: CAKE_COLORS[i % CAKE_COLORS.length],
    emoji: ["🎂", "🍰", "🧁", "🍓", "🌸", "✨"][i % 6],
  }));

  return (
    <section style={{ padding: "80px 20px", background: "#fdf8f6" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel>Instagram</SectionLabel>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(22px, 3.5vw, 32px)",
              color: "#3a2e2a",
              fontWeight: 700,
            }}
          >
            Instagram
          </h2>
          <a
            href="https://www.instagram.com/jdeling_official/"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#c17b5a",
              fontSize: 14,
              textDecoration: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 600,
            }}
          >
            @jdeling_official →
          </a>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: 12,
          }}
        >
          {posts.map((p, i) => (
            <div
              key={i}
              style={{
                aspectRatio: "1",
                background: `linear-gradient(135deg, ${p.color[0]}, ${p.color[1]})`,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                cursor: "pointer",
                transition: "transform 0.2s, opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(0.97)";
                e.currentTarget.style.opacity = "0.85";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.opacity = "";
              }}
            >
              {p.emoji}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [region, setRegion] = useState("");
  const [agreed, setAgreed] = useState(false);

  const regions = [
    "강원도","경기도","경상남도","경상북도","광주광역시","대구광역시","대전광역시",
    "부산광역시","서울특별시","세종특별자치시","울산광역시","인천광역시","전라남도",
    "전라북도","제주특별자치도","충청남도","충청북도",
  ];

  return (
    <section style={{ padding: "80px 20px", background: "#3a2e2a" }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <SectionLabel>
          <span style={{ color: "#f9c5a0" }}>가맹지원 / 문의</span>
        </SectionLabel>
        <h2
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 28,
            color: "#fff",
            marginBottom: 32,
            fontWeight: 700,
          }}
        >
          가맹지원 / 문의
        </h2>

        <a
          href="tel:050713689462"
          style={{
            display: "block",
            fontSize: 22,
            fontWeight: 700,
            color: "#f9c5a0",
            textDecoration: "none",
            fontFamily: "Georgia, serif",
            marginBottom: 8,
          }}
        >
          0507.1368.9462
        </a>

        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 14 }}>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            style={{
              padding: "12px 14px",
              border: "1px solid #6a5a54",
              background: "transparent",
              color: region ? "#fff" : "#aaa",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 14,
              outline: "none",
              borderRadius: 2,
            }}
          >
            <option value="" style={{ color: "#333" }}>희망지역 선택</option>
            {regions.map((r) => (
              <option key={r} value={r} style={{ color: "#333" }}>
                {r}
              </option>
            ))}
          </select>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              color: "#ccc",
              fontSize: 13,
              fontFamily: "'Noto Sans KR', sans-serif",
            }}
          >
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              style={{ accentColor: "#c17b5a", width: 16, height: 16 }}
            />
            개인정보 처리방침 동의
          </label>

          <button
            style={{
              padding: "14px",
              background: "#c17b5a",
              color: "#fff",
              border: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              borderRadius: 2,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#a86845")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#c17b5a")}
          >
            가맹지원하기
          </button>

          <a
            href="http://pf.kakao.com/_sWmxmxb/chat"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "14px",
              background: "#FEE500",
              color: "#3a1d1d",
              textDecoration: "none",
              fontFamily: "'Noto Sans KR', sans-serif",
              fontSize: 15,
              fontWeight: 700,
              textAlign: "center",
              borderRadius: 2,
              display: "block",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            카카오톡 상담
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#2a1e1a", padding: "40px 20px 24px", color: "#999" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
            marginBottom: 32,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 20,
                color: "#f9c5a0",
                marginBottom: 16,
                fontWeight: 700,
              }}
            >
              J·DELING
            </div>
            <div style={{ fontSize: 12, lineHeight: 2, fontFamily: "'Noto Sans KR', sans-serif" }}>
              <div>회사명 : LJScompany</div>
              <div>대표자 : 이재성</div>
              <div>사업자등록번호 : 256-11-01156</div>
              <div>충청북도 청주시 흥덕구 서부로 1123</div>
              <div>
                <a href="mailto:ljscompany@jdeling.com" style={{ color: "#c17b5a", textDecoration: "none" }}>
                  ljscompany@jdeling.com
                </a>
              </div>
              <div>영업관리 : 010-9392-9462</div>
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Noto Sans KR', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: "#e0c8b8",
                marginBottom: 12,
                letterSpacing: 1,
              }}
            >
              CS CENTER
            </div>
            <a
              href="tel:050713689462"
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#f9c5a0",
                textDecoration: "none",
                fontFamily: "Georgia, serif",
                display: "block",
                marginBottom: 6,
              }}
            >
              0507.1368.9462
            </a>
            <div style={{ fontSize: 12, fontFamily: "'Noto Sans KR', sans-serif" }}>
              평일 09:00~18:00
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #3a2e2a",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#" style={{ fontSize: 12, color: "#888", textDecoration: "none", fontFamily: "'Noto Sans KR', sans-serif" }}>
              개인정보처리방침
            </a>
            <a href="#" style={{ fontSize: 12, color: "#888", textDecoration: "none", fontFamily: "'Noto Sans KR', sans-serif" }}>
              오시는길
            </a>
          </div>
          <div style={{ fontSize: 11, fontFamily: "'Noto Sans KR', sans-serif" }}>
            Copyright © jdeling All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        width: 44,
        height: 44,
        background: "#c17b5a",
        color: "#fff",
        border: "none",
        borderRadius: "50%",
        cursor: "pointer",
        fontSize: 18,
        zIndex: 999,
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        transition: "opacity 0.3s",
      }}
      title="TOP"
    >
      ↑
    </button>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Noto+Sans+KR:wght@400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Noto Sans KR', sans-serif; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
      <Header />
      <HeroSection />
      <NoticeSection />
      <WhySection />
      <AboutSection />
      <PartnerSection />
      <MenuSection />
      <LocationSection />
      <FranchiseSection />
      <InstagramSection />
      <ContactForm />
      <Footer />
      <ScrollToTop />
    </>
  );
}
