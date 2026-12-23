import { useEffect, useRef } from 'react';

export default function CursorBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer state with smooth trailing glow
    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      vx: 0,
      vy: 0,
      active: false,
      lastX: width * 0.5,
      lastY: height * 0.35,
    };

    // Ambient constellation nodes
    const nodeCount = Math.min(85, Math.max(40, Math.floor((width * height) / 18000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.9 + 0.9,
      hueShift: Math.random(),
      phase: Math.random() * Math.PI * 2,
    }));

    // Trail sparks spawned by cursor movement
    const sparks = [];
    // Expanding shockwave ripples on click
    const ripples = [];

    const spawnSpark = (x, y, vx, vy) => {
      if (sparks.length > 90) sparks.shift();
      sparks.push({
        x,
        y,
        vx: vx * 0.14 + (Math.random() - 0.5) * 1.2,
        vy: vy * 0.14 + (Math.random() - 0.5) * 1.2,
        life: 1,
        decay: Math.random() * 0.025 + 0.018,
        size: Math.random() * 2.8 + 1.2,
      });
    };

    const handleMove = (e) => {
      pointer.active = true;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      const dx = e.clientX - pointer.lastX;
      const dy = e.clientY - pointer.lastY;
      pointer.vx = dx;
      pointer.vy = dy;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;

      const speed = Math.hypot(dx, dy);
      if (!prefersReducedMotion && speed > 2) {
        const count = Math.min(3, Math.floor(speed / 10) + 1);
        for (let i = 0; i < count; i++) {
          spawnSpark(
            e.clientX + (Math.random() - 0.5) * 8,
            e.clientY + (Math.random() - 0.5) * 8,
            dx,
            dy
          );
        }
      }
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleClick = (e) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 190,
        alpha: 0.75,
      });
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
        const speed = Math.random() * 3.5 + 1.6;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: Math.random() * 0.02 + 0.016,
          size: Math.random() * 2.5 + 1.4,
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('click', handleClick);

    const draw = (time) => {
      // Smooth black-violet canvas clear
      ctx.clearRect(0, 0, width, height);

      // Ease spotlight position toward cursor
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;

      // 1. Subtle interactive violet cursor aura glow
      const auraRadius = pointer.active ? 320 : 260;
      const aura = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        auraRadius
      );
      aura.addColorStop(0, pointer.active ? 'rgba(139, 92, 246, 0.24)' : 'rgba(109, 40, 217, 0.11)');
      aura.addColorStop(0.45, pointer.active ? 'rgba(91, 33, 182, 0.1)' : 'rgba(76, 29, 149, 0.04)');
      aura.addColorStop(1, 'rgba(5, 3, 8, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // 2. Click ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.08 + 1.2;
        r.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(196, 181, 253, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139, 92, 246, ${(r.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (r.alpha < 0.015) ripples.splice(i, 1);
      }

      // 3. Update & draw constellation nodes
      const linkDist = 132;
      const pointerLinkDist = 185;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          // Wrap edges cleanly
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;

          // Gentle magnetic swirl/pull near cursor
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              const force = (1 - dist / 170) * 0.06;
              n.x += dx * force * 0.25;
              n.y += dy * force * 0.25;
            }
          }
        }

        const pulse = 0.65 + 0.35 * Math.sin(time * 0.002 + n.phase);
        const distToPointer = Math.hypot(pointer.x - n.x, pointer.y - n.y);
        const nearCursor = pointer.active && distToPointer < pointerLinkDist;
        const glowBoost = nearCursor ? 1 - distToPointer / pointerLinkDist : 0;

        // Node-to-node subtle violet links
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.19;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Luminous links to cursor
        if (nearCursor) {
          const alpha = glowBoost * 0.62;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(196, 181, 253, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Draw node dot
        const r = n.radius * (0.85 + pulse * 0.25 + glowBoost * 0.9);
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        const baseAlpha = 0.32 + pulse * 0.22 + glowBoost * 0.46;
        ctx.fillStyle =
          n.hueShift > 0.5
            ? `rgba(196, 181, 253, ${Math.min(1, baseAlpha).toFixed(3)})`
            : `rgba(139, 92, 246, ${Math.min(1, baseAlpha).toFixed(3)})`;
        ctx.fill();
      }

      // 4. Cursor movement sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const radius = s.size * s.life;
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius * 2.4);
        grad.addColorStop(0, `rgba(237, 233, 254, ${s.life.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(139, 92, 246, ${(s.life * 0.65).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(91, 33, 182, 0)');
        ctx.beginPath();
        ctx.arc(s.x, s.y, radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 5. Crisp cursor focal dot
      if (pointer.active) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(237, 233, 254, 0.72)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 14, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(167, 139, 250, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050308]">
      {/* Deep ambient violet nebula blobs */}
      <div
        className="aurora-orb absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.42) 0%, rgba(5,3,8,0) 72%)' }}
      />
      <div
        className="aurora-orb-delay absolute top-[35%] -right-40 h-[36rem] w-[36rem] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(5,3,8,0) 72%)' }}
      />
      <div
        className="aurora-orb absolute -bottom-44 left-[28%] h-[32rem] w-[32rem] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(76,29,149,0.42) 0%, rgba(5,3,8,0) 72%)' }}
      />

      {/* Subtle architectural dot matrix */}
      <div className="absolute inset-0 bg-grid-pattern opacity-35" />

      {/* Interactive cursor canvas */}
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
