# LocoSpot 演示切片

Apply the project design system in `.stitch/DESIGN.md` before generating. Do not add colors, fonts, or theme instructions in these prompts. Every visible string is Traditional Chinese. Use only the spots, numbers, and sentences below. This set has no sign-in, no signature pad, no vision count, no geofence write, no IoT pairing, no WhatsApp, no site fee, and no ride coupons.

---

## D1 `demo-office-wide.html`

Desktop operations console for an internal staff member opening bike-parking spots. Wide screen. Map and handoff board are one page.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Top bar:** Wordmark 「LocoSpot」. Text button 「外勤」. No account, no avatar.
2. **Map, top 46%:** OpenStreetMap of Hong Kong with attribution. Four pins:
   - 沙田第一城, LocoBike pin, 22.3826, 114.2034, 運作中
   - 中環海濱活動空間, Harbour Go pin, 22.2849, 114.1588, 運作中
   - 將軍澳海濱長廊, LocoBike pin, 22.3074, 114.2600, 籌備中
   - 大圍站公共運輸交匯處, split shared pin, 22.3726, 114.1786, 籌備中
   Filter row: 品牌（全部、LocoBike、Harbour Go、共享區）, 地區, 狀態（全部、候選、籌備中、運作中）. All set to 全部.
3. **Handoff board, bottom:** Five columns, headers  Sourcing, IT, Ops, Patrol, 海濱巡邏大使.
   - Ops card, alert border: `LS-2403` 將軍澳海濱長廊, LocoBike, 「市區車隊進駐，確認首批單車到位」, 截止日係當日減 1 日, 待辦.
   - Sourcing card, alert border: `LS-2404` 大圍站公共運輸交匯處, 共享區, 「訂造泊架或站牌，上傳標籤相」, 受阻, reason 「站牌尺寸未覆實」.
   - Other preparing tasks as quiet cards: `LS-2403` IT 已完成, Patrol 待辦; `LS-2404` IT、Ops、Patrol、海濱巡邏大使 待辦.
   - Live spots have no open cards.
4. **No file sheet** on this screen. The board is the subject.

---

## D2 `demo-office-map.html`

Same office product on a phone-width browser, map tab selected.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Header:** 「LocoSpot」. Segmented control 「地圖」 selected, 「交接」 unselected.
2. **Filters:** 品牌 Harbour Go, 狀態 全部. 地區 全部.
3. **Map:** Pins for 中環海濱活動空間 and 荃灣海濱公園 only. No 沙田 pin, no 大圍 pin.
4. **File sheet, open:** 中環海濱活動空間, `LS-2402`, Harbour Go, 運作中. Photo placeholder, coordinates 22.2849, 114.1588, 容量 27, 合作方 海濱場地管理, 巡查頻次 每日兩班, 目標上線日係當日減 45 日. QR labeled `/field/LS-2402`. No launch button, because the spot is already 運作中. No confirm-contract button.

---

## D3 `demo-office-board.html`

Phone-width office, handoff tab selected.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Header:** Segmented control 「交接」 selected.
2. **Horizontal column scroller:** Same five headers as D1. First visible column is Sourcing.
3. **Sourcing card:** `LS-2404`, alert border, 「訂造泊架或站牌，上傳標籤相」, 受阻, 「站牌尺寸未覆實」.
4. **Ops card after scroll:** `LS-2403`, alert border, 待辦, overdue due date.
5. Status on a card is text: 待辦, 進行中, 受阻, 已完成. No launch button on the card.

---

## D4 `demo-file-candidate.html`

Office file for a candidate spot before contract confirmation.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Back:** 「返回地圖」.
2. **Title:** 荃灣海濱公園, `LS-2405`, Harbour Go, 候選.
3. **Facts:** 荃灣. 荃灣海濱公園近單車徑. 22.3662, 114.1105. 長 10 米, 闊 3 米, 容量 17. 合作方 荃灣海濱場地, 電話 9000 0000. 頻次 每日兩班. 目標上線日係當日加 21 日. Photo placeholder with a Harbour Go frame.
4. **Contract row:** 合約狀態 「未簽署」. Primary button 「確認合約」.
5. **Absence:** No task list, no launch button, no fee, no coupon, no signature image.

---

## D5 `demo-file-preparing.html`

Office file after confirmation, launch gate closed.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Title:** 荃灣海濱公園, Harbour Go, 籌備中.
2. **Facts:** Same place and 容量 17. 合約 「已確認」 with a confirmation timestamp today 10:40.
3. **Launch block:** Button 「上線」 disabled. Two lines: 「欠標籤相」. 「欠首批單車確認」.
4. **Related tasks, read only:** Sourcing 訂造泊架或站牌, IT 海濱系統同物業 IoT 配對, Ops 確認首批單車到位, 海濱巡邏大使 排班. All 待辦. No photo on the Sourcing row.
5. **Note under the button:** 「圍欄、IoT、排班未完成都唔會擋住上線。」 IT and roster stay 待辦 without being listed as missing evidence.

---

## D6 `demo-field-new.html`

Field staff creating a survey. Phone.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Header:** 「睇位」. Secondary text button 「清單」.
2. **List peek:** Two rows, 將軍澳海濱長廊 籌備中, and the form is the focus. List shows 候選 and 籌備中 only.
3. **Form:** 名稱 荃灣海濱公園. 地區 荃灣. 地址 荃灣海濱公園近單車徑. 品牌 segmented, Harbour Go selected. 緯度 22.3662. 經度 114.1105. 長 10. 闊 3. 現場相, a harbour path photo. 合作方 荃灣海濱場地. 電話 9000 0000. 巡查頻次 每日兩班. 目標上線日, date.
4. **Live result:** Label 「容量」. Mono number 17. Helper 「可用面積 = 長 × 闊 × 0.8，再除 1.4 向下取整」.
5. **Bottom button:** 「儲存為候選」.
6. **Absence:** No signature control.

---

## D7 `demo-field-spot.html`

Field page for one Harbour Go spot, photo overlay visible.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Header:** 荃灣海濱公園, `LS-2405`, 候選.
2. **Photo:** Harbour path. Green frame and a plate reading 「Harbour Go」. The frame sits on the photo and does not change the number below.
3. **Capacity block:** 長 10 米, 闊 3 米, 容量 17.
4. **Actions:** Primary 「匯出提案」. No button named 簽署, no canvas, no 確認合約.

---

## D8 `demo-proposal.html`

Three A4 pages stacked, for 荃灣海濱公園. Print layout, no app navigation inside the page.

**PLATFORM:** Web, desktop-first, print sheets

**PAGE STRUCTURE:**

1. **Page 1 場地合適性:** `LS-2405`, 荃灣海濱公園, 荃灣, 荃灣海濱公園近單車徑, Harbour Go, site photo. Two sentences: 「海濱位置有行人流，適合專用泊架，站牌向住單車徑。」 「海濱巡邏大使按檔案頻次排班；站牌若要電源，由合作方提供。」
2. **Page 2 長度與預計泊數:** 長 10 米, 闊 3 米, 安全緩衝兩成, 單車佔地 2 米 × 0.7 米, 容量 17. Show the arithmetic 可用面積 24，17 部.
3. **Page 3 合作價值:** 荃灣海濱場地, 9000 0000. Clause: 「營運方安裝泊架或站牌，並安排海濱巡邏大使。合作方提供海濱位置。若果站牌需要電源，由合作方提供。」 Status line 「未簽署」. Footer 「比賽演示文本」.
