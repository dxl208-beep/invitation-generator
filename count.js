const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3456;
const COUNT_FILE = path.join(__dirname, 'count.json');

// 读取计数
function readCount() {
    try {
        if (fs.existsSync(COUNT_FILE)) {
            const data = fs.readFileSync(COUNT_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (e) {
        console.error('读取计数失败:', e);
    }
    return { total: 0, records: [] };
}

// 保存计数
function saveCount(data) {
    fs.writeFileSync(COUNT_FILE, JSON.stringify(data, null, 2));
}

// 添加记录
function addRecord(name, title) {
    const data = readCount();
    data.total++;
    data.records.push({
        name: name,
        title: title,
        time: new Date().toISOString()
    });
    // 只保留最近 1000 条
    if (data.records.length > 1000) {
        data.records = data.records.slice(-1000);
    }
    saveCount(data);
    return data.total;
}

// 获取统计
function getStats() {
    const data = readCount();
    // 按名字统计
    const byName = {};
    data.records.forEach(r => {
        const key = r.name + r.title;
        byName[key] = (byName[key] || 0) + 1;
    });
    
    // 按日期统计
    const byDate = {};
    data.records.forEach(r => {
        const date = r.time.split('T')[0];
        byDate[date] = (byDate[date] || 0) + 1;
    });
    
    return {
        total: data.total,
        byName: Object.entries(byName).sort((a, b) => b[1] - a[1]).slice(0, 20),
        byDate: Object.entries(byDate).sort((a, b) => b[0].localeCompare(a[0])).slice(-30)
    };
}

const server = http.createServer((req, res) => {
    // 允许跨域
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    if (req.method === 'POST' && req.url === '/count') {
        // 增加计数
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const { name, title } = JSON.parse(body);
                const total = addRecord(name, title);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, total }));
            } catch (e) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: e.message }));
            }
        });
    } else if (req.method === 'GET' && req.url === '/stats') {
        // 获取统计
        const stats = getStats();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(stats));
    } else if (req.method === 'GET' && req.url === '/count') {
        // 获取总数
        const data = readCount();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ total: data.total }));
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`计数服务运行在 http://0.0.0.0:${PORT}`);
});
