# LocoSpot 完整系統

Apply the project design system in `.stitch/DESIGN.md` first. Do not add colors, fonts, or theme instructions here. Every visible string is Traditional Chinese. Spots, amounts, and names come from `docs/full-system-spec.md`. These screens extend the demo frames. They still do not show rider checkout, a wallet, a trust score, or a fine.

---

## F1 `full-sign-in.html`

Staff entrance. One quiet column. Not a campaign page.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Wordmark:** 「LocoSpot」. One line: 「員工進入」.
2. **Form:** 姓名, 密碼. Primary button 「進入」.
3. **Demo accounts, as a list of real people, each row tappable:** 陳嘉慧 外勤, 李詠詩 內勤, 張俊傑 IT, 黃家樂 Ops, 林曉晴 Patrol, 何志偉 Sourcing, 馬詠琳 海濱巡邏大使. Helper 「示範密碼 loco-demo」.
4. **Footer:** 「比賽演示文本」.
5. **Absence:** No rider registration, no social login, no 合作方 row.

---

## F2 `full-sign.html`

Page a property partner opens from a one-time link. Phone. No account.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Header:** 「簽署」. `LS-2405` 荃灣海濱公園. No login.
2. **Summary:** Harbour Go, 荃灣海濱公園近單車徑, 容量 17. Two sentences from the Harbour Go suitability copy. Clause about 泊架或站牌 and 海濱巡邏大使.
3. **Signer:** 姓名 prefilled 荃灣海濱場地. 電話 prefilled 9000 0000.
4. **Canvas:** 160px, hint 「喺呢度簽署」. A short ink stroke already drawn, so the screen shows a real signature rather than an empty box.
5. **Bottom button:** 「提交簽署」.
6. **Absence:** No password, no 確認合約, no task list.

---

## F3 `full-field-count.html`

Field spot page with the formula capacity and the vision count together.

**PLATFORM:** Web, mobile-first

**PAGE STRUCTURE:**

1. **Header:** 荃灣海濱公園, Harbour Go, 候選. Signed in as 陳嘉慧, 外勤. Small text button 「登出」.
2. **Photo:** Harbour path, Harbour Go frame and plate.
3. **Numbers, one row:** 「容量」 17. 「點算」 15. 「點算差異」 −2. Helper 「點算唔會改容量」.
4. **Actions:** 「重新點算」. 「匯出提案」. Primary 「請合作方簽署」.
5. **Absence:** The capacity label is never replaced by 點算.

---

## F4 `full-file-pending.html`

Office file while the partner has signed and the contract is not yet confirmed. Signed in as 李詠詩, 內勤.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Title:** 荃灣海濱公園, `LS-2405`, Harbour Go, 候選.
2. **Signature block:** The same ink stroke, 簽署人 荃灣海濱場地, 電話 9000 0000, time today 11:05. Status 「已簽署待確認」.
3. **Primary button:** 「確認合約」. Beside it, monthly amount field prefilled HK$8,000, label 「場地費」.
4. **Explicit gaps:** A line 「任務未開」. No Sourcing card, no IT card, no fee status 未付 or 已付, because confirmation has not happened. No launch button.
5. **Message row:** One WhatsApp record, 已送出, to 9000 0000, reason 提案連結.

---

## F5 `full-fence.html`

IT editor that writes a geofence into the Loco app. Spot is the shared-zone spot still preparing.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Identity:** 張俊傑, IT.
2. **Title:** `LS-2404` 大圍站公共運輸交匯處, 共享區, 籌備中. Task title 「繪製 App 電子圍欄」.
3. **Map:** OpenStreetMap around 22.3726, 114.1786. A four-vertex polygon over the interchange. Vertices have drag handles.
4. **Status:** 「未寫入」. Primary button 「寫入 Loco App」.
5. **Consequence line:** 「寫入成功之後，呢項任務先可以完成。上線唔使等呢一項。」
6. **Absence:** No rider map legend, no prohibited-zone layer.

---

## F6 `full-iot.html`

IT pairing screen for property devices at a live Harbour Go spot.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Identity:** 張俊傑, IT.
2. **Title:** `LS-2402` 中環海濱活動空間, Harbour Go, 運作中. Task 「海濱系統同物業 IoT 配對」 already 已完成.
3. **Device list:**
   - HG-2201, 泊架鎖, 已配對, 最後心跳 09:12
   - HG-2202, 站牌電源, 已配對, 最後心跳 09:14
4. **Add row:** 裝置編號 field, type select 泊架鎖 / 站牌電源 / 物業感測, button 「配對」.
5. **Note:** 「單車智能鎖唔係呢度嘅裝置。」

---

## F7 `full-board-sourcing.html`

Wide office board seen by Sourcing. The whole board is visible. Only Sourcing cards can change.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Identity:** 何志偉, Sourcing. Text states 「你只可以改 Sourcing」.
2. **Map strip:** Short, the four seed pins, so this is still the office shell.
3. **Five columns:** Sourcing, IT, Ops, Patrol, 海濱巡邏大使.
4. **Sourcing card, alert:** `LS-2404` 大圍站公共運輸交匯處, 共享區, 「訂造泊架或站牌，上傳標籤相」, 受阻, 「站牌尺寸未覆實」. This card has a status control and an upload for the label photo.
5. **Ops card, alert, inert:** `LS-2403`, overdue, 待辦, no control.
6. **Other cards** show title and due date without controls.

---

## F8 `full-proposal-states.html`

Two copies of proposal page 3 only, stacked, for 荃灣海濱公園.

**PLATFORM:** Web, desktop-first, print sheets

**PAGE STRUCTURE:**

1. **First sheet:** Partner 荃灣海濱場地, phone 9000 0000, Harbour Go clause, status 「已簽署待確認」, signed today 11:05, thumbnail of the ink stroke. Footer 「比賽演示文本」.
2. **Second sheet:** Same clause and partner. Status 「已確認」. Confirmation time today 11:20. Stroke marked locked. Same footer.
3. **Absence:** Do not redraw page 1 or page 2 here.

---

## F9 `full-file-live.html`

Live LocoBike file with the commercial and write-back records filled.

**PLATFORM:** Web, desktop-first

**PAGE STRUCTURE:**

1. **Identity:** 李詠詩, 內勤.
2. **Title:** 沙田第一城, `LS-2401`, LocoBike, 運作中. 容量 9. 巡查頻次 每日. 合作方 沙田第一城管理處.
3. **Rows:** 圍欄 已寫入. 場地費 每月 HK$6,000, 已付. 單車券 40 張, 每張 30 分鐘, 到期 2027-06-30, 已發放. 點算 9, 點算差異 0.
4. **Tasks:** 繪製 App 電子圍欄, 市區車隊進駐, 排入街頭巡查, all 已完成. Label photo present on the Patrol row.
5. **Absence:** No IoT devices. No launch button. No accuracy percentage.
