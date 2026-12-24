document.addEventListener("DOMContentLoaded", () => {
  const VARSAYILAN = {
    usd: "51,51",
    eur: "55,03",
    gram: "6.030",
    ceyrek: "9.984",
    yarim: "19.956",
    tam: "39.686",
    cumhuriyet: "39.766",
    benzin: "78,57",
    mazot: "90,50",
    lpg: "46,60",
    tarih: "24.12.2026"
  };

  function veriYukle() {
    try {
      return { ...VARSAYILAN, ...JSON.parse(localStorage.getItem("piyasa_verileri") || "{}") };
    } catch {
      return { ...VARSAYILAN };
    }
  }

  let piyasa = veriYukle();

  const topBar = document.createElement("div");
  topBar.id = "sabit-bilgi-seridi";
  topBar.innerHTML = `
    <div class="ticker-wrap">
      <div class="ticker-item" id="tk-doviz"></div>
      <div class="ticker-item" id="tk-altin"></div>
      <div class="ticker-item" id="tk-yakit"></div>
      <div class="ticker-item" id="tk-hava">🌤️ İzmir Hava: Yükleniyor...</div>
      <button type="button" id="tk-guncelle-btn" class="ticker-btn">🔄 Güncelle</button>
    </div>
    <div id="tk-duzenle-panel" class="ticker-panel" style="display:none;">
      <div class="ticker-panel-grid">
        <label>USD <input id="inp-usd" type="text"></label>
        <label>EUR <input id="inp-eur" type="text"></label>
        <label>Gram <input id="inp-gram" type="text"></label>
        <label>Çeyrek <input id="inp-ceyrek" type="text"></label>
        <label>Yarım <input id="inp-yarim" type="text"></label>
        <label>Tam <input id="inp-tam" type="text"></label>
        <label>Cumhuriyet <input id="inp-cumhuriyet" type="text"></label>
        <label>İzmir Benzin <input id="inp-benzin" type="text"></label>
        <label>İzmir Mazot <input id="inp-mazot" type="text"></label>
      </div>
      <div class="ticker-panel-actions">
        <button type="button" id="tk-kaydet-btn">Kaydet</button>
        <button type="button" id="tk-sifirla-btn" class="secondary">24.12.2026 Varsayılanı</button>
      </div>
    </div>
  `;
  document.body.prepend(topBar);

  function ekranaYaz() {
    document.getElementById("tk-doviz").innerHTML =
      `💱 <b>USD:</b> ${piyasa.usd} TL | <b>EUR:</b> ${piyasa.eur} TL <small>(${piyasa.tarih})</small>`;
    document.getElementById("tk-altin").innerHTML =
      `🥇 <b>Gram:</b> ${piyasa.gram} | <b>Çeyrek:</b> ${piyasa.ceyrek} | <b>Yarım:</b> ${piyasa.yarim} | <b>Tam:</b> ${piyasa.tam} | <b>Cumhuriyet:</b> ${piyasa.cumhuriyet} TL`;
    document.getElementById("tk-yakit").innerHTML =
      `⛽ <b>İzmir Benzin:</b> ${piyasa.benzin} TL | <b>Mazot:</b> ${piyasa.mazot} TL | <b>LPG:</b> ${piyasa.lpg} TL`;
  }

  function formDoldur() {
    ["usd","eur","gram","ceyrek","yarim","tam","cumhuriyet","benzin","mazot"].forEach(k => {
      const el = document.getElementById("inp-" + k);
      if (el) el.value = piyasa[k];
    });
  }

  ekranaYaz();

  document.getElementById("tk-guncelle-btn").addEventListener("click", () => {
    const panel = document.getElementById("tk-duzenle-panel");
    const aciliyor = panel.style.display === "none";
    panel.style.display = aciliyor ? "block" : "none";
    if (aciliyor) formDoldur();
    canliKurVeHavaCek(true);
  });

  document.getElementById("tk-kaydet-btn").addEventListener("click", () => {
    ["usd","eur","gram","ceyrek","yarim","tam","cumhuriyet","benzin","mazot"].forEach(k => {
      const val = document.getElementById("inp-" + k).value.trim();
      if (val) piyasa[k] = val;
    });
    piyasa.tarih = new Date().toLocaleDateString("tr-TR");
    localStorage.setItem("piyasa_verileri", JSON.stringify(piyasa));
    ekranaYaz();
    document.getElementById("tk-duzenle-panel").style.display = "none";
  });

  document.getElementById("tk-sifirla-btn").addEventListener("click", () => {
    localStorage.removeItem("piyasa_verileri");
    piyasa = { ...VARSAYILAN };
    ekranaYaz();
    formDoldur();
  });

  function canliKurVeHavaCek(manuel = false) {
    const btn = document.getElementById("tk-guncelle-btn");
    if (manuel) btn.textContent = "⏳ Güncelleniyor...";

    fetch("https://open.er-api.com/v6/latest/USD")
      .then(r => r.json())
      .then(d => {
        if (d && d.rates && d.rates.TRY && d.rates.EUR) {
          const usdTry = d.rates.TRY;
          const eurTry = usdTry / d.rates.EUR;
          if (!localStorage.getItem("piyasa_verileri")) {
            piyasa.usd = usdTry.toFixed(2).replace(".", ",");
            piyasa.eur = eurTry.toFixed(2).replace(".", ",");
            ekranaYaz();
          }
        }
      })
      .catch(() => {});

    fetch("https://api.open-meteo.com/v1/forecast?latitude=38.39&longitude=27.13&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FIstanbul")
      .then(r => r.json())
      .then(w => {
        const anlik = Math.round(w.current_weather.temperature);
        const maxT = Math.round(w.daily.temperature_2m_max[0]);
        const minT = Math.round(w.daily.temperature_2m_min[0]);
        document.getElementById("tk-hava").innerHTML =
          `🌤️ <b>İzmir (Karabağlar):</b> ${anlik}°C (${minT}°C / ${maxT}°C)`;
      })
      .catch(() => {
        document.getElementById("tk-hava").innerHTML = `🌤️ <b>İzmir Hava:</b> Bağlantı bekleniyor`;
      })
      .finally(() => {
        btn.textContent = "🔄 Güncelle";
      });
  }

  canliKurVeHavaCek(false);

  const hakkimda = document.createElement("div");
  hakkimda.className = "hakkimda-kutu";
  hakkimda.innerHTML = `
    <h3>ℹ️ Hakkımda</h3>
    <p>"Hayatın İçinden" portalı; günlük ihtiyaç duyabileceğiniz pratik bilgileri, canlı döviz/altın verilerini, spor gelişmelerini, edebiyat eserlerini ve eğlenceli modülleri tek bir çatı altında sunan bağımsız bir dijital platformdur.</p>
    <p class="hakkimda-veda">Hoşça kalın, dostça kalın, mutlu kalın 😉</p>
    <div class="hakkimda-iletisim">
      <strong>Adı Soyadı:</strong> Osman BELEN<br>
      <strong>Telefon numarası:</strong> <a href="tel:5362187770">5362187770</a><br>
      <strong>Lokasyon:</strong> İzmir Karabağlar<br>
      <strong>E-posta:</strong> <a href="mailto:belen26esk35izm@gmail.com">belen26esk35izm@gmail.com</a>
    </div>
  `;
  document.body.appendChild(hakkimda);
});