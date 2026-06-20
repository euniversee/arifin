// Render single product detail from data/products.json based on ?id=slug
function formatPrice(n){
  return 'Rp' + n.toLocaleString('id-ID');
}

function getParam(name){
  return new URLSearchParams(window.location.search).get(name);
}

var container = document.getElementById('product-detail');
var slug = getParam('id');

if(!slug){
  container.innerHTML = '<p class="muted">Produk tidak ditemukan. <a href="katalog.html">Kembali ke katalog</a>.</p>';
} else {
  fetch('data/products.json')
    .then(function(res){
      if(!res.ok) throw new Error('Gagal memuat data produk');
      return res.json();
    })
    .then(function(products){
      var p = products.find(function(item){ return item.slug === slug; });
      if(!p){
        container.innerHTML = '<p class="muted">Produk tidak ditemukan. <a href="katalog.html">Kembali ke katalog</a>.</p>';
        return;
      }
      document.title = p.name + ' | KeuanganRapi';
      var features = (p.features || []).map(function(f){ return '<li>' + f + '</li>'; }).join('');
      container.innerHTML = '' +
        '<div class="detail">' +
          '<img src="' + p.image + '" alt="' + p.name + '" />' +
          '<div>' +
            '<div class="cat">' + p.category + '</div>' +
            '<h1>' + p.name + '</h1>' +
            '<p>' + p.description + '</p>' +
            (features ? '<ul>' + features + '</ul>' : '') +
            '<div class="price">' + formatPrice(p.price) + '</div>' +
            '<a class="btn btn-primary btn-block" href="' + p.lynkUrl + '" target="_blank" rel="noopener">Beli Sekarang</a>' +
            '<p class="muted" style="margin-top:10px;font-size:.85rem">Pembayaran &amp; pengiriman produk diproses aman via Lynk.id.</p>' +
          '</div>' +
        '</div>';
    })
    .catch(function(err){
      container.innerHTML = '<p class="muted">' + err.message + '.</p>';
    });
}
