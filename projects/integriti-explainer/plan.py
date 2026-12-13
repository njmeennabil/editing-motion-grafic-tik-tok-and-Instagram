"""Scene plan for the integrity explainer.

Reads words.json (forced-aligned words) and writes:
  render/data.js   - scene/word data for the HTML renderer
  sfx_cues.json    - sound-effect cues for the mixer
  ILLUSTRATIONS.md - list of every illustration (uniqueness check)
"""
import json, re, sys, os, collections

HERE = os.path.dirname(os.path.abspath(__file__))
WORDS = json.load(open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "words.json")))
FPS = 30
DURATION = 215.766

SPEAKERS = [
    dict(name="Suria", n=1, start=0.0, crop=(400, 60, 440)),
    dict(name="Kuhen", n=2, start=48.47, crop=(440, 70, 480)),
    dict(name="Syamil", n=3, start=88.83, crop=(400, 40, 440)),
    dict(name="Haqeemi", n=4, start=141.6, crop=(340, 40, 460)),
    dict(name="Alia", n=5, start=181.13, crop=(440, 90, 460)),
]

# (first word, last word, illustration id, layout)
SCENES = [
    # --- Penyampai 1: Suria
    (0, 6, "face1", "FACE"),
    (7, 12, "thinker", "L"),
    (13, 14, "calendar_cycle", "C"),
    (15, 18, "gov_money", "R"),
    (19, 27, "icons_facilities", "ICONS"),
    (28, 34, "seesaw", "L"),
    (35, 38, "bribe_hands", "R"),
    (39, 44, "graph_down", "L"),
    (45, 47, "map_my", "R"),
    (48, 51, "video_player", "L"),
    (52, 55, "discussion", "C"),
    (56, 60, "shield", "R"),
    (61, 66, "bulb_youth", "L"),
    (67, 69, "greedy_man", "R"),
    (70, 73, "leak_pipe", "L"),
    # --- Penyampai 2: Kuhen
    (74, 82, "face2", "FACE"),
    (83, 86, "stamp", "L"),
    (87, 93, "puzzle_two", "C"),
    (94, 98, "scroll_plan", "R"),
    (99, 101, "gears", "L"),
    (102, 105, "calendar_2004", "R"),
    (106, 111, "flag_my", "L"),
    (112, 116, "community", "C"),
    (117, 122, "stop_hand", "R"),
    (123, 125, "bird_cage", "L"),
    (126, 129, "gov_building", "R"),
    (130, 135, "office_team", "C"),
    (136, 140, "glass_jar", "L"),
    (141, 147, "receipt", "R"),
    (148, 150, "target", "L"),
    (151, 156, "signpost", "R"),
    # --- Penyampai 3: Syamil
    (157, 166, "face3", "FACE"),
    (167, 170, "piggy_crack", "L"),
    (171, 175, "money_mountain", "C"),
    (176, 180, "power_chair", "R"),
    (181, 186, "briefcase_x", "L"),
    (187, 191, "bars_up", "R"),
    (192, 195, "envelope_table", "L"),
    (196, 199, "contract_sign", "R"),
    (200, 203, "spotlight", "C"),
    (204, 209, "sack_hole", "L"),
    (210, 216, "money_wings", "R"),
    (217, 222, "broken_bridge", "C"),
    (223, 228, "coin_stacks", "L"),
    (229, 232, "school_build", "R"),
    (233, 237, "abandoned_site", "L"),
    (238, 240, "gantt_stuck", "R"),
    (241, 246, "heavy_load", "C"),
    # --- Penyampai 4: Haqeemi
    (247, 255, "face4", "FACE"),
    (256, 261, "rocket_stall", "L"),
    (262, 269, "broken_busstop", "R"),
    (270, 277, "protest", "L"),
    (278, 280, "police", "R"),
    (281, 284, "youth_selfie", "C"),
    (285, 291, "magnifier_guy", "L"),
    (292, 297, "graduates", "R"),
    (298, 302, "newspaper", "L"),
    (303, 305, "no_bribe", "R"),
    (306, 310, "megaphone", "L"),
    (311, 313, "phone_check", "R"),
    (314, 317, "books", "C"),
    (318, 325, "clock", "L"),
    # --- Penyampai 5: Alia
    (326, 335, "face5", "FACE"),
    (336, 342, "teacher", "L"),
    (343, 347, "school_desk", "R"),
    (348, 352, "sprout", "C"),
    (353, 361, "kids", "L"),
    (362, 370, "brave_citizen", "R"),
    (371, 378, "scales", "L"),
    (379, 384, "checklist", "R"),
    (385, 390, "hands_stack", "C"),
    (391, 398, "finale", "FINAL"),
]

# Icon slots for the ICONS scene: words shown as labels under round icons
ICONS = {"icons_facilities": [([21], "ic_school"), ([22], "ic_hospital"), ([23, 24], "ic_road"), ([25, 26, 27], "ic_park")]}

ILL_DESC = {
    "thinker": "Pelajar perempuan berhijab berfikir, tanda soal timbul, syiling terapung",
    "calendar_cycle": "Kalendar meja dengan anak panah kitaran tahunan berputar",
    "gov_money": "Bangunan kerajaan bertiang mencurahkan wang dari pintu",
    "ic_school": "Ikon bulat: sekolah", "ic_hospital": "Ikon bulat: hospital",
    "ic_road": "Ikon bulat: jalan raya", "ic_park": "Ikon bulat: taman awam / bangku",
    "seesaw": "Jongkang-jongket dengan timbunan syiling vs beg duit, bergoyang",
    "bribe_hands": "Tangan menghulur sekepal wang kertas ke tangan lain",
    "graph_down": "Graf garis menurun dengan anak panah merah jatuh",
    "map_my": "Peta Malaysia (Semenanjung + Borneo) dengan pin berdenyut",
    "video_player": "Skrin pemain video dengan butang main dan bar kemajuan",
    "discussion": "Tiga anak muda berbincang di meja bulat, belon kata",
    "shield": "Perisai integriti biru dengan tanda betul dan kilauan",
    "bulb_youth": "Dua anak muda dengan mentol lampu menyala di atas",
    "greedy_man": "Lelaki berkaca mata hitam memeluk beg duit (tamak)",
    "leak_pipe": "Paip bocor menitiskan syiling ke lantai",
    "stamp": "Cop getah besar menghentak dokumen",
    "puzzle_two": "Dua kepingan puzzle bercantum",
    "scroll_plan": "Gulungan pelan induk dengan lambang bulan bintang",
    "gears": "Gear berputar lancar dengan tanda betul hijau",
    "calendar_2004": "Kalendar dinding tahun 2004 dengan bulatan merah",
    "flag_my": "Jalur Gemilang berkibar di tiang",
    "community": "Masyarakat pelbagai kaum berpegangan tangan",
    "stop_hand": "Tangan isyarat BERHENTI menolak beg duit",
    "bird_cage": "Burung terbang keluar dari sangkar terbuka",
    "gov_building": "Bangunan kerajaan berkubah dengan bendera",
    "office_team": "Penjawat awam di meja pejabat dengan komputer",
    "glass_jar": "Balang kaca lut sinar berisi syiling dan dokumen",
    "receipt": "Mesin mencetak resit panjang",
    "target": "Papan sasaran dengan anak panah tepat ke tengah",
    "signpost": "Papan tanda arah dan van membawa wang ke destinasi",
    "piggy_crack": "Tabung ayam retak, syiling tercicir",
    "money_mountain": "Gunung wang kertas dan beg duit besar",
    "power_chair": "Pegawai di kerusi kuasa besar dengan tanda nama kosong",
    "briefcase_x": "Beg bimbit penuh wang dengan pangkah merah",
    "bars_up": "Carta bar meninggi dengan bar terakhir sangat besar",
    "envelope_table": "Sampul coklat berisi wang disorong bawah meja",
    "contract_sign": "Tangan menandatangani kontrak projek dengan pen",
    "spotlight": "Lampu sorot memilih seorang dalam kumpulan",
    "sack_hole": "Guni wang berlubang, syiling tercicir sepanjang jalan",
    "money_wings": "Wang kertas bersayap terbang pergi",
    "broken_bridge": "Lori wang terhenti di jambatan putus",
    "coin_stacks": "Timbunan syiling meninggi satu demi satu",
    "school_build": "Bangunan sekolah dibina bata demi bata",
    "abandoned_site": "Tapak pembinaan terbengkalai, kren dan rumput liar",
    "gantt_stuck": "Bar kemajuan projek tersekat dengan tanda amaran",
    "heavy_load": "Orang tua memikul beban berat di belakang",
    "rocket_stall": "Roket pembangunan tersangkut berasap",
    "broken_busstop": "Perhentian bas rosak dan lampu jalan berkelip",
    "protest": "Rakyat memegang plakad tanda pangkah dan hati retak",
    "police": "Anggota polis wanita memberi tabik",
    "youth_selfie": "Kumpulan anak muda berswafoto",
    "magnifier_guy": "Pemuda menyiasat dengan kaca pembesar",
    "graduates": "Mahasiswa berjubah dan topi graduasi",
    "newspaper": "Surat khabar dan skrin berita",
    "no_bribe": "Tanda larangan atas sampul wang",
    "megaphone": "Pembesar suara menyebarkan gelombang dan ikon",
    "phone_check": "Telefon pintar dengan tanda betul hijau",
    "books": "Timbunan buku dengan lampu meja",
    "clock": "Jam loceng berdetik",
    "teacher": "Cikgu di papan putih mengajar",
    "school_desk": "Bangku dan meja sekolah dengan beg sekolah",
    "sprout": "Anak pokok disiram tumbuh membesar",
    "kids": "Kanak-kanak pelbagai kaum ke sekolah",
    "brave_citizen": "Wanita berani berjubah adiwira menolak sampul wang",
    "scales": "Timbangan keadilan bergoyang",
    "checklist": "Papan klip dengan senarai semak ditanda",
    "hands_stack": "Tangan pelbagai warna kulit bertindih (kerjasama)",
    "finale": "Kumpulan rakyat bersorak dengan bendera di kanan, konfeti",
}

CONNECT = set("""ini itu bukan tetapi tapi kerana sebagai dan atau yang untuk dengan kepada di ke dari pada dalam serta pula
juga ialah iaitu ataupun apabila akan kita tak tentang terhadap setiap sejak lagi boleh perlu nak sudah tentu mana apa
seperti secara satu demi manakala antaranya selain sebab walaupun masih jadi macam tersebut biasanya sebuah sesebuah
sesuatu sebarang semuanya pernah cara contoh contohnya sebenarnya mari kalau dapat""".split())

KEY = {}
def kc(color, words):
    for w in words.split(): KEY[w] = color
kc("red", "rasuah disalahgunakan menyalahgunakan ketirisan bocor suapan penyelewengan merugikan terganggu hilang salah guna "
          "terpaksa menanggung sah tertentu")
kc("green", "wang duit ringgit dana berjuta-juta jujur betul baik berkesan tepat pendidikan memupuk keuntungan transaksi")
kc("blue", "rakyat integriti nasional pin pelan negara masyarakat mahasiswa anak muda kanak-kanak perubahan maklumat berita "
           "sekolah hospital telus induk video belajar diri")
kc("maroon", "kerajaan kuasa jawatan berkuasa tatakelola tata kelola governance good organisasi projek kepercayaan kesan "
             "kesannya pihak besar")
kc("orange", "amanah bertanggungjawab berani sekarang kebebasan kesedaran faham pertama kedua ketiga dua 2004 ingat "
             "kesimpulannya tahun bermula")

# ---- SFX vocab (sfx-kit ids) -------------------------------------------------
SFX_SEM = [
    ("money", "wang duit ringgit dana berjuta-juta keuntungan", ["money-coin-drop", "money-register", "money-notes", "money-coins-pour", "money-coin-stack"]),
    ("bad", "rasuah suapan disalahgunakan menyalahgunakan penyelewengan ketirisan bocor merugikan terganggu salah",
     ["notification-alert-soft", "notification-failure-pluck", "notification-failure-knock", "notification-failure-minor", "notification-failure-wobble", "notification-failure-low"]),
    ("reject", "menolak sah", ["notification-error-soft", "digital-denied", "notification-error-clear"]),
    ("good", "betul jujur amanah telus integriti baik tepat berkesan bertanggungjawab berani",
     ["notification-success-soft", "tone-ding-high", "notification-success-bubble", "shimmer-short-soft", "notification-success-pluck", "tone-ding-mid", "notification-success-clear"]),
    ("build", "pembangunan sekolah hospital membina jalan kemudahan projek",
     ["pop-large-bubble", "transform-grow", "pop-medium-bubble", "impact-light-soft", "mechanical-ratchet-light"]),
    ("power", "kuasa jawatan berkuasa polis kerajaan", ["impact-heavy-firm", "mechanical-latch-heavy", "impact-medium-hard", "impact-heavy-soft"]),
    ("time", "tahun 2004 sekarang", ["time-timer", "data-number-land", "time-stopwatch"]),
]
SFX_KEY = ["pop-small-in", "whoosh-fast-soft", "pop-medium-in", "swish-soft", "pop-small-bubble", "zip-in-soft"]
SFX_TRANS = ["whoosh-fast-medium", "swish-medium", "swipe-fast-soft", "whoosh-fast-soft", "swipe-medium-soft", "swish-hard"]
SFX_Q = ["move-bounce", "move-spring"]

BG_CYCLE = ["yellow", "blue", "white"]
TRANS = ["wipeL", "slideL", "zoom", "wipeUp", "circle", "slideUp", "wipeR"]
BIG_ANIMS = ["pop", "slide", "glitch", "reveal", "drop"]


def norm(w):
    return re.sub(r"[^\w\-]", "", w.lower())


def build():
    words = WORDS
    scenes = []
    seen_ill = collections.Counter()
    for k, (a, b, ill, layout) in enumerate(SCENES):
        first, last = words[a], words[b]
        spk = first["spk"]
        if layout == "FACE":
            start = SPEAKERS[spk]["start"]
        elif k == 0:
            start = 0.0
        else:
            prev_last = words[SCENES[k - 1][1]]
            start = max(prev_last["e"] - 0.08, prev_last["s"] + 0.55, first["s"] - 0.34)
            start = min(start, first["s"] - 0.04)
        scenes.append(dict(k=k, a=a, b=b, ill=ill, layout=layout, start=round(start, 3), spk=spk))
        seen_ill[ill] += 1
    for k, sc in enumerate(scenes):
        sc["end"] = scenes[k + 1]["start"] if k + 1 < len(scenes) else DURATION
    dup = [i for i, c in seen_ill.items() if c > 1]
    assert not dup, dup

    # backgrounds: cycle, never same twice in a row
    bgi = 0
    for k, sc in enumerate(scenes):
        sc["bg"] = BG_CYCLE[bgi % 3]; bgi += 1
        sc["trans"] = "cut" if k == 0 else TRANS[(k * 3) % len(TRANS)]
    scenes[-1]["bg"] = "yellow" if scenes[-2]["bg"] != "yellow" else "blue"

    # words
    big_i = 0
    out_words = []
    for sc in scenes:
        ws = []
        has_big = False
        for i in range(sc["a"], sc["b"] + 1):
            w = words[i]; n = norm(w["w"])
            if n in KEY:
                tier, color = "big", KEY[n]
            elif n in CONNECT:
                tier, color = "small", "ink"
            else:
                tier, color = "mid", "navy"
            ws.append(dict(i=i, w=w["w"], s=round(w["s"], 3), e=round(w["e"], 3), tier=tier, color=color))
            has_big |= tier == "big"
        if not has_big:  # promote the longest mid word
            cand = max([x for x in ws if x["tier"] == "mid"] or ws, key=lambda x: len(x["w"]))
            cand["tier"], cand["color"] = "big", "blue"
        for x in ws:
            if x["tier"] == "big":
                x["anim"] = BIG_ANIMS[big_i % len(BIG_ANIMS)]; big_i += 1
        sc["words"] = ws
        sc["question"] = ws[-1]["w"].endswith("?")
        if sc["ill"] in ICONS:
            sc["icons"] = [dict(words=wi, ill=il) for wi, il in ICONS[sc["ill"]]]
        out_words += ws
    return scenes


def sfx(scenes):
    cues = []
    rot = collections.defaultdict(int)
    last_id = [None]

    def pick(pool, key):
        for _ in range(len(pool)):
            sid = pool[rot[key] % len(pool)]; rot[key] += 1
            if sid != last_id[0]:
                return sid
        return pool[0]

    def add(t, sid, kind, prio, gain=0.0):
        cues.append(dict(t=round(t, 3), id=sid, kind=kind, prio=prio, gain=gain))
        last_id[0] = sid

    for k, sc in enumerate(scenes):
        if k > 0:
            add(sc["start"] + 0.12, pick(SFX_TRANS, "trans"), "transition", 1, -3)
        for x in sc["words"]:
            n = norm(x["w"])
            sem = next((s for s in SFX_SEM if n in s[1].split()), None)
            if sem:
                add(x["s"], pick(sem[2], sem[0]), sem[0], 3)
            elif x["tier"] == "big":
                add(x["s"], pick(SFX_KEY, "key"), "keyword", 2, -2)
        if sc["question"]:
            add(sc["words"][-1]["s"] + 0.05, pick(SFX_Q, "q"), "question", 4)
        if sc["ill"] == "clock":
            add(sc["start"] + 0.35, "time-clock", "clock", 3, -4)
        if sc["layout"] == "FINAL":
            add(sc["words"][1]["s"], "notification-success-fanfare", "tada", 5)
            add(sc["words"][-1]["e"] + 0.05, "celebration-applause-small", "applause", 5, -2)
            add(sc["words"][-1]["e"] + 0.05, "celebration-confetti", "confetti", 5, -4)
    # thin: keep min spacing 0.22 s, higher prio wins; never same id twice in a row
    cues.sort(key=lambda c: c["t"])
    kept = []
    for c in cues:
        if kept and c["t"] - kept[-1]["t"] < 0.22 and c["kind"] not in ("applause", "confetti"):
            if c["prio"] > kept[-1]["prio"]:
                kept[-1] = c
            continue
        kept.append(c)
    for a, b in zip(kept, kept[1:]):
        assert a["id"] != b["id"] or b["kind"] in ("applause", "confetti"), (a, b)
    return kept


if __name__ == "__main__":
    scenes = build()
    cues = sfx(scenes)
    data = dict(fps=FPS, duration=DURATION, speakers=SPEAKERS, scenes=scenes)
    with open(os.path.join(HERE, "render", "data.js"), "w") as f:
        f.write("window.DATA = " + json.dumps(data, ensure_ascii=False) + ";\n")
    json.dump(cues, open(os.path.join(HERE, "sfx_cues.json"), "w"), indent=0)
    # illustration register
    lines = ["# Senarai ilustrasi (setiap satu digunakan sekali sahaja)\n", "| # | Masa | Ayat | Ilustrasi |", "|---|---|---|---|"]
    n = 0
    for sc in scenes:
        text = " ".join(w["w"] for w in sc["words"])
        ills = [i["ill"] for i in sc.get("icons", [])] or [sc["ill"]]
        for il in ills:
            n += 1
            desc = ILL_DESC.get(il, f"Kad muka penyampai {sc['spk'] + 1} ({SPEAKERS[sc['spk']]['name']})")
            lines.append(f"| {n} | {sc['start']:.1f}s | {text} | {desc} |")
    open(os.path.join(HERE, "ILLUSTRATIONS.md"), "w").write("\n".join(lines) + "\n")
    durs = [s["end"] - s["start"] for s in scenes]
    print(f"{len(scenes)} scenes, {n} visuals, scene dur min {min(durs):.2f} max {max(durs):.2f}; {len(cues)} sfx cues")
    for s in scenes:
        if s["end"] - s["start"] > 4.6 or s["end"] - s["start"] < 1.0:
            print("  check", s["k"], s["ill"], round(s["end"] - s["start"], 2))
