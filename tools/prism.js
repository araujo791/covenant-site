// Run in a browser console to regenerate the transparent WebP used in the hero.
(() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1400;
  const ctx = canvas.getContext("2d");
  ctx.scale(2,2);
  ctx.translate(350,350);
  ctx.rotate(-.12);
  const {cos,sin,PI} = Math;
  function plate(t) {
    const a = .65 + t * (2 * PI - 1.3);
    const tilt = 1.2*a + .6;
    const path = new Path2D();
    const cx=204*cos(a), cy=204*sin(a);
    for (let i=0;i<=96;i++) {
      const k=i*2*PI/96;
      const u=104*Math.sign(cos(k))*Math.pow(Math.abs(cos(k)),.52);
      const v=104*Math.sign(sin(k))*Math.pow(Math.abs(sin(k)),.52);
      const r=u*cos(tilt)-v*sin(tilt);
      const z=v*cos(tilt)+u*sin(tilt);
      const x=(cx+r*cos(a))*.92 + z*.38;
      const y=(cy+r*sin(a))*.94 - z*.35;
      path.lineTo(x,y);
    }
    path.closePath();
    const hue = 218+32*sin(a*1.65+.1);
    const light = 8*sin(a*4)+6*cos(a*8);
    const g=ctx.createLinearGradient(cx*.92-110*cos(tilt),cy*.94-110*sin(tilt),cx*.92+110*cos(tilt),cy*.94+110*sin(tilt));
    for (const [p,h,l] of [[0,18,28],[.12,6,46],[.24,-8,76],[.3,-13,96],[.39,0,67],[.58,8,43],[.72,19,31],[.86,6,57],[1,-10,89]]) {
      g.addColorStop(p,'hsl('+(hue+h)+' 95% '+(l+light)+'%)');
    }
    ctx.fillStyle=g;
    ctx.fill(path);
    ctx.lineWidth=2.5;
    ctx.strokeStyle='rgba(22,38,115,.35)';
    ctx.stroke(path);
    ctx.lineWidth=1.15;
    ctx.strokeStyle='rgba(245,255,255,.88)';
    ctx.stroke(path);
  }
  for (let i=0;i<=180;i++) plate(i/180);
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/webp", .97);
  link.download = "prism.webp";
  link.click();
})();
