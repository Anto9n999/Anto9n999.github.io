for (const c of CREACIONES) {
  const li = document.createElement('li');
  // Lo que no funciona se enseña, pero no se enlaza
  const a = document.createElement(c.parado ? 'div' : 'a');
  a.className = c.parado ? 'ficha parado' : 'ficha';
  if (!c.parado) a.href = c.url;
  const img = document.createElement('img');
  img.src = 'img/' + c.img; img.alt = ''; img.width = 960; img.height = 600;
  const h = document.createElement('h3'); h.textContent = c.nombre;
  const p = document.createElement('p'); p.textContent = c.texto;
  const d = document.createElement('div'); d.className = 'datos'; d.append(h, p);
  a.append(img, d);
  if (c.nota) { const n = document.createElement('p'); n.className = 'nota'; n.textContent = c.nota; d.append(n); }
  if (c.tipo === 'destacado') { const b = document.createElement('span'); b.className = 'jugar'; b.textContent = 'Jugar'; d.append(b); }
  li.append(a);
  document.getElementById(c.tipo).append(li);
}
// Las secciones vacías no se enseñan
for (const s of document.querySelectorAll('section')) s.hidden = !s.querySelector('li');
