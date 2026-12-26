(function () {
  const DEPO_KEY = "yasamin_icinden_veri_v1";

  const VARSAYILAN_VERI = {
    tarih: "24.12.2026",
    usd: "51,58 TL",
    eur: "55,08 TL",
    gramAltin: "6.030",
    ceyrekAltin: "9.984",
    yarimAltin: "19.956",
    tamAltin: "39.686",
    cumhuriyetAltin: "39.766 TL",
    benzin: "78,57 TL",
    motorin: "90,50 TL",
    lpg: "46,60 TL",
    hava: "13°C (11°C / 18°C)"
  };

  function veriOku() {
    try {
      const kayit = JSON.parse(localStorage.getItem(DEPO_KEY) || "null");
      return Object.assign({}, VARSAYILAN_VERI, kayit || {});
    } catch (e) {
      return Object.assign({}, VARSAYILAN_VERI);
    }
  }

  function veriYaz(yeni) {
    try {
      localStorage.setItem(DEPO_KEY, JSON.stringify(yeni));
    } catch (e) {
      // Depolama kısıtlıysa sessizce geç
    }
  }

  function seritOlustur() {
    if (document.getElementById("sabit-bilgi-seridi")) return;

    const v = veriOku();
    const serit = document.createElement("div");
    serit.id = "sabit-bilgi-seridi";
    serit.style.cssText = [
      "position:relative",
      "top:auto",
      "z-index:1",
      "background:#020617",
      "border-bottom:2px solid #38bdf8",
      "padding:10px 12px",
      "color:#f8fafc",
      "font-size:0.86rem",
      "line-height:1.55",
      "text-align:center"
    ].join(";");

    serit.innerHTML = `
      <div id="serit-icerik">
        <div>💱 <strong>USD:</strong> <span data-k="usd">${v.usd}</span> | <strong>EUR:</strong> <span data-k="eur">${v.eur}</span> (<span data-k="tarih">${v.tarih}</span>)</div>
        <div>🥇 <strong>Gram:</strong> <span data-k="gramAltin">${v.gramAltin}</span> | <strong>Çeyrek:</strong> <span data-k="ceyrekAltin">${v.ceyrekAltin}</span> | <strong>Yarım:</strong> <span data-k="yarimAltin">${v.yarimAltin}</span> | <strong>Tam:</strong> <span data-k="tamAltin">${v.tamAltin}</span> | <strong>Cumhuriyet:</strong> <span data-k="cumhuriyetAltin">${v.cumhuriyetAltin}</span></div>
        <div>⛽ <strong>İzmir Benzin:</strong> <span data-k="benzin">${v.benzin}</span> | <strong>Mazot:</strong> <span data-k="motorin">${v.motorin}</span> | <strong>LPG:</strong> <span data-k="lpg">${v.lpg}</span></div>
        <div style="margin-top:4px;">
          ☀️ <strong>İzmir (Karabağlar):</strong> <span data-k="hava">${v.hava}</span>
          <button type="button" id="serit-guncelle-btn" style="margin-left:8px;padding:4px 10px;border:none;border-radius:6px;background:#0284c7;color:#fff;font-weight:600;cursor:pointer;width:auto;">↻ Güncelle</button>
        </div>
      </div>
    `;

    document.body.insertBefore(serit, document.body.firstChild);

    const btn = document.getElementById("serit-guncelle-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        const guncel = veriOku();
        guncel.tarih = new Date().toLocaleDateString("tr-TR");
        veriYaz(guncel);
        serit.querySelectorAll("[data-k]").forEach(function (el) {
          const anahtar = el.getAttribute("data-k");
          if (guncel[anahtar]) el.textContent = guncel[anahtar];
        });
        btn.textContent = "✓ Güncellendi";
        setTimeout(function () {
          btn.textContent = "↻ Güncelle";
        }, 1500);
      });
    }
  }

  function hakkimdaOlustur() {
    if (document.querySelector(".hakkimda-kutu")) return;

    const kutu = document.createElement("section");
    kutu.className = "hakkimda-kutu";
    kutu.style.cssText = [
      "max-width:720px",
      "margin:24px auto",
      "padding:22px 20px",
      "border-radius:16px",
      "background:linear-gradient(135deg,#1d4ed8,#2563eb)",
      "border:1px solid #60a5fa",
      "box-shadow:0 10px 24px rgba(15,23,42,0.35)",
      "color:#bae6fd",
      "font-weight:700",
      "font-style:italic"
    ].join(";");

    kutu.innerHTML = `
      <h3 style="margin:0 0 12px;color:#bae6fd;font-weight:700;font-style:italic;font-size:1.25rem;">ℹ️ Hakkımda</h3>
      <p style="margin:0 0 12px;color:#bae6fd;font-weight:700;font-style:italic;line-height:1.65;">
        "Hayatın İçinden" portalı; günlük ihtiyaç duyabileceğiniz pratik bilgileri, canlı döviz/altın verilerini, spor gelişmelerini, edebiyat eserlerini ve eğlenceli modülleri tek bir çatı altında sunan bağımsız bir dijital platformdur.
      </p>
      <p class="hakkimda-veda" style="margin:0 0 14px;color:#bae6fd;font-weight:700;font-style:italic;">
        Hoşça kalın, dostça kalın, mutlu kalın 😉
      </p>
      <div class="hakkimda-iletisim" style="border-top:1px solid rgba(186,230,253,0.35);padding-top:12px;display:grid;gap:6px;color:#bae6fd;font-weight:700;font-style:italic;">
        <div style="color:#bae6fd;font-weight:700;font-style:italic;"><strong>Adı Soyadı:</strong> Osman BELEN</div>
        <div class="iletisim-krem" style="color:#bae6fd;font-weight:700;font-style:italic;">
          <strong>Telefon numarası:</strong>
          <a href="tel:5362187770" style="color:#bae6fd;font-weight:700;font-style:italic;text-decoration:underline;">5362187770</a>
        </div>
        <div style="color:#bae6fd;font-weight:700;font-style:italic;"><strong>Lokasyon:</strong> İzmir Karabağlar</div>
        <div class="iletisim-krem" style="color:#bae6fd;font-weight:700;font-style:italic;">
          <strong>E-posta:</strong>
          <a href="mailto:belen26esk35izm@gmail.com" style="color:#bae6fd;font-weight:700;font-style:italic;text-decoration:underline;">belen26esk35izm@gmail.com</a>
        </div>
      </div>
    `;

    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(kutu, footer.nextSibling);
    } else {
      document.body.appendChild(kutu);
    }
  }

  function baslat() {
    seritOlustur();
    hakkimdaOlustur();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();