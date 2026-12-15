// server.js — мини-сервер на чистом Node.js, без единой зависимости.
// Нужен только для локального запуска проекта (npm start).
// На GitHub Pages и при простом открытии index.html этот файл не используется.

var http = require('http');
var fs = require('fs');
var path = require('path');

var PORT = 3000;

// Какой файл отдавать для какого адреса
var MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

var server = http.createServer(function (req, res) {
  // Адрес запроса, например "/catalog.html" или "/"
  var urlPath = decodeURIComponent(req.url.split('?')[0]);

  // Если открыли корень — показываем index.html
  if (urlPath === '/') urlPath = '/index.html';

  var filePath = path.join(__dirname, urlPath);

  // Защита: нельзя выйти за пределы папки проекта
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, function (err, data) {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404: файл не найден');
      return;
    }

    var ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, function () {
  // Ссылка печатается ЗДЕСЬ — в терминале
  console.log('');
  console.log('  Сайт запущен. Открой в браузере:');
  console.log('  http://localhost:' + PORT);
  console.log('');
  console.log('  Остановка: Ctrl + C');
  console.log('');
});
