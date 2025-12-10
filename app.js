fetch('products.json')
  .then(r => r.json())
  .then(data => {
    document.getElementById('app').innerHTML =
      '読み込んだ香水数: ' + data.length + ' 種';
  });
