/* 简单交互：搜索、分类筛选、加入购物车、详情渲染、表单提交 */
(function () {
    function $(id) { return document.getElementById(id); }
    function param(name) {
        var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
        return m ? decodeURIComponent(m[1]) : '';
    }
    function toast(msg) {
        var t = $('toast');
        if (!t) return;
        t.textContent = msg;
        t.style.display = 'block';
        clearTimeout(window._toastTimer);
        window._toastTimer = setTimeout(function () { t.style.display = 'none'; }, 1800);
    }
    function cartCount() {
        var n = 0;
        try { n = parseInt(localStorage.getItem('cart_' + SITE_DATA.key) || '0', 10) || 0; } catch (e) {}
        return n;
    }
    function setCart(n) {
        try { localStorage.setItem('cart_' + SITE_DATA.key, String(n)); } catch (e) {}
        var badge = $('cartCount');
        if (badge) badge.textContent = n;
    }
    setCart(cartCount());

    var searchBtn = $('searchBtn');
    if (searchBtn) {
        searchBtn.onclick = function () {
            var kw = $('keyword') ? $('keyword').value.trim() : '';
            location.href = 'list.html' + (kw ? '?kw=' + encodeURIComponent(kw) : '');
        };
    }

    var cards = document.querySelectorAll('.product-card');
    if (cards.length) {
        var cat = param('cat'), kw = param('kw');
        if (cat) {
            var btns = document.querySelectorAll('.toolbar button');
            for (var i = 0; i < btns.length; i++) {
                if (btns[i].getAttribute('data-cat') === cat) btns[i].className = 'active';
            }
        }
        for (var j = 0; j < cards.length; j++) {
            var okCat = !cat || cards[j].getAttribute('data-cat') === cat;
            var okKw = !kw || cards[j].getAttribute('data-name').indexOf(kw) >= 0;
            cards[j].style.display = (okCat && okKw) ? 'block' : 'none';
        }
        var tb = document.querySelectorAll('.toolbar button');
        for (var k = 0; k < tb.length; k++) {
            tb[k].onclick = function () {
                var c = this.getAttribute('data-cat');
                location.href = 'list.html' + (c ? '?cat=' + encodeURIComponent(c) : '');
            };
        }
    }

    var adds = document.querySelectorAll('.add-cart');
    for (var a = 0; a < adds.length; a++) {
        adds[a].onclick = function () {
            setCart(cartCount() + 1);
            toast('已加入购物车');
        };
    }

    if ($('detail-root')) {
        var id = parseInt(param('id') || '1', 10);
        var p = null;
        for (var d = 0; d < SITE_DATA.products.length; d++) {
            if (SITE_DATA.products[d].id === id) { p = SITE_DATA.products[d]; break; }
        }
        if (!p) p = SITE_DATA.products[0];
        var root = $('detail-root');
        root.innerHTML =
            '<div class="detail-thumb" style="background:' + p.color + '">' + p.cat.charAt(0) + '</div>' +
            '<div class="detail-info">' +
            '<h2>' + p.name + '</h2>' +
            '<div class="price">￥' + p.price + '</div>' +
            '<p>' + p.desc + '</p>' +
            '<ul class="meta"><li>商品分类：' + p.cat + '</li>' +
            '<li>库存状态：现货供应</li>' +
            '<li>' + SITE_DATA.detail_extra + '</li></ul>' +
            '<p style="margin-top:16px"><button class="btn add-cart">加入购物车</button> ' +
            '<a class="btn btn-light" href="list.html">返回列表</a></p>' +
            '</div><div class="clear"></div>';
        var newAdd = root.querySelector('.add-cart');
        if (newAdd) {
            newAdd.onclick = function () { setCart(cartCount() + 1); toast('已加入购物车'); };
        }
    }

    var form = $('publishForm');
    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            toast('提交成功，信息将在审核后展示');
            form.reset();
        };
    }
})();
