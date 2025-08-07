import React, { useEffect, useRef, useState } from 'react';

function App() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let stickman = { x: 50, y: 230, width: 30, height: 50, dy: 0, jumping: false };
    let ground = 280;
    let gravity = 1.5;
    let obstacles = [];
    let frame = 0;
    let running = true;

    const jump = () => {
      if (!stickman.jumping) {
        stickman.dy = -20;
        stickman.jumping = true;
      }
    };

    const handleKeyDown = (e) => {
      if (e.code === 'Space') jump();
    };

    const spawnObstacle = () => {
      const width = 20 + Math.random() * 30;
      const height = 30 + Math.random() * 40;
      obstacles.push({ x: canvas.width, y: ground - height, width, height });
    };

    const detectCollision = (rect1, rect2) => {
      return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
      );
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ground
      ctx.fillStyle = '#444';
      ctx.fillRect(0, ground, canvas.width, canvas.height - ground);

      // stickman
      ctx.fillStyle = '#000';
      ctx.fillRect(stickman.x, stickman.y, stickman.width, stickman.height);

      // obstacles
      ctx.fillStyle = 'red';
      for (let obs of obstacles) {
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      }

      // score
      ctx.fillStyle = 'black';
      ctx.font = '20px Arial';
      ctx.fillText('Score: ' + score, 10, 25);
    };

    const update = () => {
      stickman.y += stickman.dy;
      stickman.dy += gravity;

      if (stickman.y > ground - stickman.height) {
        stickman.y = ground - stickman.height;
        stickman.dy = 0;
        stickman.jumping = false;
      }

      for (let obs of obstacles) {
        obs.x -= 5;
      }

      if (frame % 100 === 0) spawnObstacle();
      if (frame % 10 === 0) setScore((s) => s + 1);

      obstacles = obstacles.filter((obs) => obs.x + obs.width > 0);

      for (let obs of obstacles) {
        if (detectCollision(stickman, obs)) {
          running = false;
          alert('Game Over! Final Score: ' + score);
          window.location.reload();
        }
      }

      draw();
      frame++;
      if (running) requestAnimationFrame(update);
    };

    window.addEventListener('keydown', handleKeyDown);
    update();

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Stickman Jump Game</h1>
      <canvas ref={canvasRef} width={600} height={300} style={{ border: '1px solid black' }} />
    </div>
  );
}

export default App;
