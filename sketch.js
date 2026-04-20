let capture;
let pg;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 擷取攝影機影像
  capture = createCapture(VIDEO);
  
  // 隱藏預設在畫布下方的 HTML 影片元件，我們只需要在畫布中繪製它
  capture.hide();

  // 初始化繪圖層，初始大小暫定為 100x100
  pg = createGraphics(100, 100);
}

function draw() {
  // 設定背景顏色為 e7c6ff
  background('#e7c6ff');
  
  // 計算影像顯示的寬高（全螢幕寬高的 60%）
  let videoW = width * 0.6;
  let videoH = height * 0.6;
  
  // 計算置中座標
  let x = (width - videoW) / 2;
  let y = (height - videoH) / 2;
  
  // 修正攝影機左右顛倒問題 (鏡像處理)
  push();
  // 將原點移動到影像右側邊界，並在 X 軸套用 -1 的縮放
  translate(x + videoW, y);
  scale(-1, 1);
  
  // 繪製攝影機影像，此時座標為 (0, 0)
  image(capture, 0, 0, videoW, videoH);

  // 檢查並確保繪圖層的大小與攝影機影像解析度一致
  if (capture.width > 0 && (pg.width !== capture.width || pg.height !== capture.height)) {
    pg = createGraphics(capture.width, capture.height);
  }

  // 在繪圖層 (pg) 上繪製內容
  if (capture.width > 0) {
    capture.loadPixels(); // 載入攝影機像素資料
    pg.clear(); // 保持透明背景
    pg.noStroke();
    pg.fill(255, 255, 0); // 使用黃色文字以利辨識
    pg.textSize(10);
    pg.textAlign(CENTER, CENTER);

    // 以 20x20 像素為單位進行取樣
    for (let y = 0; y < capture.height; y += 20) {
      for (let x = 0; x < capture.width; x += 20) {
        let index = (x + y * capture.width) * 4;
        let r = capture.pixels[index];
        let g = capture.pixels[index + 1];
        let b = capture.pixels[index + 2];
        let avg = floor((r + g + b) / 3); // 計算 RGB 平均值

        // 在該單位位置顯示數值
        pg.text(avg, x + 10, y + 10);
      }
    }
  }

  // 將繪圖層顯示在視訊畫面上方，使用與視訊相同的座標與縮放比例
  image(pg, 0, 0, videoW, videoH);
  
  pop(); // 恢復原始畫布狀態
}

// 當視窗大小改變時，自動調整畫布大小，維持全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
