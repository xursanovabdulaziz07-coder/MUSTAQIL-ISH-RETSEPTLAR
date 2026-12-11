const kategoriyalar = [
    ["Hammasi", "✨"], ["Shirinliklar", "🧁"], ["Nonushta", "🥞"],
    ["Ichimliklar", "🍓"], ["Salatlar", "🥗"], ["Asosiy taomlar", "🍲"]
];

const retseptlar = [
    [1, "Qulupnayli cheesecake", "Shirinliklar", "🍰", "Mayin kremli, ustiga qulupnay va pushti glazur quyilgan cheesecake.", "1 soat 30 daq", 340, 4.9],
    [2, "Malinali makaronlar", "Shirinliklar", "🍬", "Tashqarisi qarsildoq, ichi yumshoq fransuz makaronlari.", "2 soat", 95, 4.7],
    [3, "Pushti smoothie bowl", "Nonushta", "🍧", "Pitaya va muzlatilgan mevalardan yorqin pushti nonushta.", "10 daq", 280, 4.8],
    [4, "Qulupnayli pancakelar", "Nonushta", "🥞", "Bulutdek yumshoq pancakelar qulupnay va asal bilan.", "25 daq", 310, 4.9],
    [5, "Pushti sousli pasta", "Asosiy taomlar", "🍝", "Pomidor va qaymoqli 'rosé' sous, parmezan bilan.", "30 daq", 520, 4.8],
    [6, "Qizil baxmal kapkeyklar", "Shirinliklar", "🧁", "Red velvet kapkeyklar krem-pishloqli oq krem bilan.", "50 daq", 290, 5.0],
    [7, "Qulupnayli milkshake", "Ichimliklar", "🥤", "Muzqaymoq, sut va qulupnaydan 5 daqiqalik kokteyl.", "5 daq", 260, 4.6],
    [8, "Atirgul limonadi", "Ichimliklar", "🌸", "Limon, malina va atirgul siropidan nafis limonad.", "15 daq", 90, 4.6],
    [9, "Mevali salat yogurt bilan", "Salatlar", "🍇", "Mavsumiy mevalar, grek yogurti va asal.", "15 daq", 180, 4.7]
];

let tanlangan = "Hammasi";
let faqatSevimli = false;
let sevimlilar = [1, 6];
const kartalarJoyi = document.getElementById("kartalar");
const qidiruv = document.getElementById("qidiruv");

function kategoriyalarniChiz() {
    document.getElementById("kategoriyalar").innerHTML = kategoriyalar.map(function (k) {
        const aktiv = k[0] === tanlangan && !faqatSevimli ? " aktiv" : "";
        return <button class="kategoriya${aktiv}" data-kategoriya="${k[0]}"><span>${k[1]}</span>${k[0]}</button>;
    }).join("");
}

function kartalarniChiz() {
    const soz = qidiruv.value.trim().toLowerCase();
    const royxat = retseptlar.filter(function (r) {
        const mos = tanlangan === "Hammasi" || r[2] === tanlangan;
        const sevimli = !faqatSevimli || sevimlilar.includes(r[0]);
        return mos && sevimli && r[1].toLowerCase().includes(soz);
    });
    kartalarJoyi.innerHTML = royxat.map(function (r) {
        const bor = sevimlilar.includes(r[0]);
        return `
            <article class="karta">
                <div class="karta-rasm">${r[3]}
                    <button class="yurak${bor ? " tanlangan" : ""}" data-id="${r[0]}">${bor ? "♥️" : "♡"}</button>
                    <span class="teg">${r[2]}</span>
                </div>
                <div class="karta-tana">
                    <h3>${r[1]}</h3>
                    <p>${r[4]}</p>
                    <div class="meta"><span>⏱️ ${r[5]}</span><span>🔥 ${r[6]} kkal</span><b>★ ${r[7].toFixed(1)}</b></div>
                </div>
            </article>`;
    }).join("");
    document.getElementById("bosh").style.display = royxat.length ? "none" : "block";
    document.getElementById("sevimli-son").textContent = sevimlilar.length;
    document.getElementById("sarlavha").innerHTML = faqatSevimli ? "Mening <em>sevimlilarim</em>" : "Mashhur <em>retseptlar</em>";
    kategoriyalarniChiz();
}

function xabar(matn) {
    const toast = document.getElementById("toast");
    toast.textContent = matn;
    toast.classList.add("korinadi");
    setTimeout(function () { toast.classList.remove("korinadi"); }, 2200);
}

document.addEventListener("click", function (e) {
    const yurak = e.target.closest(".yurak");
    const kategoriya = e.target.closest(".kategoriya");
    if (yurak) {
        const id = Number(yurak.dataset.id);
        const bor = sevimlilar.includes(id);
        sevimlilar = bor ? sevimlilar.filter(function (x) { return x !== id; }) : sevimlilar.concat(id);
        xabar(bor ? "💔 Sevimlilardan olib tashlandi" : "💗 Sevimlilarga qo'shildi");
        kartalarniChiz();
    }
    if (kategoriya) {
        tanlangan = kategoriya.dataset.kategoriya;
        faqatSevimli = false;
        kartalarniChiz();
    }
});
document.getElementById("sevimli-tugma").addEventListener("click", function () {
    faqatSevimli = true;
    tanlangan = "Hammasi";
    kartalarniChiz();
});

qidiruv.addEventListener("input", function () {
    document.getElementById("retseptlar").scrollIntoView({ behavior: "smooth" });
    kartalarniChiz();
});

document.getElementById("obuna").addEventListener("submit", function (e) {
    e.preventDefault();
    this.reset();
    xabar("💌 Rahmat! Siz obuna bo'ldingiz");
});

kartalarniChiz();