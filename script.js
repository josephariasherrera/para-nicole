function activateLove(event) {
  const overlay = document.getElementById('overlayMessage');
  const letter = document.getElementById('loveLetter');
  const music = document.getElementById('bgMusic');

  music.currentTime = 90;
  music.play();

  overlay.classList.add('show');
  letter.classList.add('show');
for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.innerHTML = '💖';
    heart.style.left = (event.clientX + (Math.random() * 150 - 75)) + 'px';
    heart.style.top = (event.clientY + (Math.random() * 150 - 75)) + 'px';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
  }
}