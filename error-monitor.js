# 错误追踪
window.onerror = function(msg, url, line, col, error) {
    console.error('❌ 错误:', { msg, url, line, col, error });
    navigator.sendBeacon('/count-api/error', JSON.stringify({
        msg, url, line, col,
        stack: error ? error.stack : '',
        ua: navigator.userAgent,
        time: Date.now()
    }));
    return false;
};

# 资源加载失败监控
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG' || e.target.tagName === 'SCRIPT') {
        console.error('资源加载失败:', e.target.src || e.target.href);
    }
}, true);
