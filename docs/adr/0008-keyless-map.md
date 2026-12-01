---
status: accepted
---

# 地圖用 Leaflet 同 OpenStreetMap，唔用要匙嘅圖磚

泊位地圖要按品牌、地區、狀態篩選，撳落去開泊位檔案。Mapbox 或 Google 要匙，匙一失效，第二高權重嘅模組就係空白。Leaflet 加 OpenStreetMap 圖磚，無匙都可以顯示同點選。

## 考慮過

- Mapbox。圖靚，但要環境變數同計費帳戶。
- 用一張靜態圖扮地圖。篩選同經緯度對唔上真正位置。

## 後果

- 地圖下方顯示 OpenStreetMap 署名。
- 針嘅位置用泊位經緯度。
