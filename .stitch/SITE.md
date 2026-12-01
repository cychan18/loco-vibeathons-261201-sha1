# Project Vision & Constitution

> **AGENT INSTRUCTION:** Read this file before every iteration. It is the long-term memory for drawing LocoSpot. The contest build does not read this file. Contest rules live in `GLOSSARY.md`, `docs/spec.md`, `docs/adr`, and `docs/day-of-runbook.md`. Screen content lives in `docs/full-system-spec.md`. Visual rules live in `.stitch/DESIGN.md`.

## 1. Core Identity

* **Project Name:** LocoSpot（現場即泊）
* **Stitch Project ID:** `16941638573092750889`
* **Mission:** 畫兩套同一產品嘅界面。演示切片係外勤睇位同內勤交接。完整系統係同一條泊位鏈加上登入、合作方簽署、圍欄寫入、物業 IoT、WhatsApp 紀錄、場地費、單車券、視覺點算。
* **Target Audience:** 外勤、內勤、五個部門、以及持簽署連結嘅合作方。乘客唔係呢個產品嘅使用者。
* **Voice:** 現場、直接、繁體中文。用詞跟 `docs/full-system-spec.md` 同根目錄 `GLOSSARY.md`。

## 2. Visual Language

*Reference `.stitch/DESIGN.md` when prompting Stitch. Do not invent a second palette inside a screen prompt.*

* **The "Vibe" (Adjectives):**
    * *Primary:* **Operational**（工地同辦公室看板，一睇就知道邊張卡受阻）
    * *Secondary:* **Daylight**（紙色底、炭灰字、日間戶外都讀到）
    * *Tertiary:* **Exact**（編號、容量、金額用等寬數字，演示數據只用來自規格）

## 3. Architecture & File Structure

* **Root:** `.stitch/screens/`
* **Asset Flow:** Stitch 生成之後先對 `docs/full-system-spec.md` 嘅完成條件，先算入網站地圖。
* **Navigation Strategy:**
    * 演示切片無登入。內勤 `/office`，外勤 `/field`。寬屏上下分，窄屏「地圖」「交接」。
    * 完整系統先經過登入。身份決定去 `/field` 定 `/office`。合作方頁 `/sign/<token>` 無帳號。
    * 兩套畫面唔共用一個導覽列。演示畫面唔可以出現登入、簽署、點算、場地費、單車券、寫入、配對、WhatsApp。

## 4. Live Sitemap (Current State)

*Update this when a screen has been generated and checked against the spec.*

* [x] `demo-office-wide.html` — D1 內勤寬屏
* [x] `demo-office-map.html` — D2 內勤窄屏地圖
* [x] `demo-office-board.html` — D3 內勤窄屏交接
* [x] `demo-file-candidate.html` — D4 荃灣候選檔案
* [x] `demo-file-preparing.html` — D5 籌備中，上線未過
* [x] `demo-field-new.html` — D6 外勤清單同新增睇位
* [x] `demo-field-spot.html` — D7 外勤泊位同品牌框
* [x] `demo-proposal.html` — D8 提案三頁，未簽署
* [x] `full-sign-in.html` — F1 登入
* [x] `full-sign.html` — F2 合作方簽署
* [x] `full-field-count.html` — F3 容量同點算
* [x] `full-file-pending.html` — F4 已簽署待確認
* [x] `full-fence.html` — F5 圍欄
* [x] `full-iot.html` — F6 物業 IoT
* [x] `full-board-sourcing.html` — F7 Sourcing 身份嘅交接板
* [x] `full-proposal-states.html` — F8 第三頁兩態
* [x] `full-file-live.html` — F9 沙田運作中檔案

## 5. The Roadmap (Backlog)

*Draw the demo set first so the full set can reuse the same frames. Prompts are in `.stitch/prompts/`.*

### High Priority

- [x] D1–D8，提示喺 `.stitch/prompts/demo.md`
- [x] F1–F9，提示喺 `.stitch/prompts/full.md`

### Medium Priority

- [ ] 同一版面嘅失敗狀態：空白簽名、圍欄寫入失敗、WhatsApp 送唔到

### Low Priority

- [ ] 外勤清單係空嘅時候，一句「未有候選或籌備中嘅泊位」同「新增睇位」

## 6. Creative Freedom Guidelines

1. **Stay on the spot chain.** 新畫面只可以係已有物件嘅另一個狀態。
2. **Keep the contest slice clean.** 演示八張唔加完整系統先有嘅控制。
3. **Naming Convention:** 檔名用上面網站地圖，小寫，以 `demo-` 或 `full-` 開頭。

### Ideas to Explore

*Pick one only after Section 5 is empty. Then remove it.*

- [ ] `full-fence-failed.html` — 寫入失敗，原因「Loco App 無回應」，`fence` 仍然未完成
- [ ] `full-message-failed.html` — 簽署連結送唔到，泊位仍然係已簽署待確認

## 7. Rules of Engagement

1. Do not recreate a page already marked done in Section 4.
2. Do not edit `GLOSSARY.md`, `docs/spec.md`, `docs/adr`, or `docs/day-of-runbook.md`.
3. Do not draw the rider app: no checkout, no wallet, no trust score, no fine.
4. Visible copy is Traditional Chinese. Numbers and names come from `docs/full-system-spec.md`.
5. Apply `.stitch/DESIGN.md` at the project level. Screen prompts describe layout and content.
