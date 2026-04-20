let capture;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 擷取攝影機影像
  capture = createCapture(VIDEO);
  
  // 隱藏預設在畫布下方的 HTML 影片元件，我們只需要在畫布中繪製它
  capture.hide();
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
  
  // 將攝影機影像繪製到畫布上
  image(capture, x, y, videoW, videoH);
}

// 當視窗大小改變時，自動調整畫布大小，維持全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
