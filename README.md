# 真善美眼鏡 JSM Optical · 品牌形象網站

> 桃園八德 · Since 1990

## 技術棧
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- lucide-react
- Formspree（表單後端，免部署）

## 開始使用

### 1. 安裝 Node.js
此專案需要 **Node.js 18+**。請至 https://nodejs.org/ 下載並安裝 LTS 版本。

安裝後重開 PowerShell 確認：
```powershell
node --version
npm --version
```

### 2. 安裝相依套件
```powershell
npm install
```

### 3. 設定表單（Formspree）
1. 前往 https://formspree.io/ 註冊（使用 a9864277@gmail.com）
2. 建立新表單，取得 endpoint ID（例如 `xzzabcde`）
3. 複製 `.env.local.example` 為 `.env.local`，填入 ID：
   ```
   NEXT_PUBLIC_FORMSPREE_ID=xzzabcde
   ```

### 4. 放入素材圖片
將素材放入 `public/`：
```
public/
├── logo.png              （水墨圓圈 logo，可選，目前使用 SVG 備用）
└── products/
    ├── transitions.jpg   （Transitions GEN S 鏡片照片）
    ├── sunglasses.jpg    （odbo 圓框太陽眼鏡）
    └── rosegold.jpg      （玫瑰金橢圓框）
```
> 建議尺寸：4:5 比例，寬度至少 800px

### 5. 啟動開發伺服器
```powershell
npm run dev
```
打開 http://localhost:3000 即可預覽。

### 6. 部署
推薦使用 [Vercel](https://vercel.com/)：直接匯入此 GitHub Repo，環境變數設定 `NEXT_PUBLIC_FORMSPREE_ID` 即可一鍵部署。

## 店家資訊
- 地址：桃園市八德區介壽路一段 895 號
- 電話：03-361-5195
- 營業時間：週一至週六 11:00 – 21:00（週日公休）
- Instagram：[@j.s.m_optical](https://www.instagram.com/j.s.m_optical)
