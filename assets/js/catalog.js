// Render product catalog from data/products.json
function formatPrice(n){
  return 'Rp' + n.toLocaleString('id-ID');
}

fetch('data/products.json')
  .then(function(res){
    if(!res.ok) throw new Error('Gagal memuat data produk');
    return res.json();
  })
  .then(function(products){
    var grid = document.getElementById('product-grid');
    if(!products.length){
      grid.innerHTML = '<p class="muted">Belum ada produk.</p>';
      return;
    }
    grid.innerHTML = products.map(function(p){
      return '' +
        '<a class="card product-card" href="produk.html?id=' + encodeURIComponent(p.slug) + '">' +
          '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" />' +
          '<div class="body">' +
            '<div class="cat">' + p.category + '</div>' +
            '<h3>' + p.name + '</h3>' +
            '<p class="muted">' + p.shortDesc + '</p>' +
            '<div class="price">' + formatPrice(p.price) + '</div>' +
            '<span class="btn btn-primary btn-block">Lihat Detail</span>' +
          '</div>' +
        '</a>';
    }).join('');
  })
  .catch(function(err){
    document.getElementById('product-grid').innerHTML =
      '<p class="muted">' + err.message + '.</p>';
  });
