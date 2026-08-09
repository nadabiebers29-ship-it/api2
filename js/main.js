(async function getapi() {

    var element = await fetch('https://dummyjson.com/products');

    var nada = await element.json();
   var data = nada.products;

    var mytext = "";
   for (var i=0; i< data.length; i++) {
        var box = `
                  <div class="col-md-4 mb-4 text-center">
                   <img src="${data[i].images[0]}" style="height: 300px;" class="img-fluid">
                   <h2>${data[i].title}</h2>
                   <h5>${data[i].category}</h5>
                   <h5>${data[i].price}$</h5>
    
                </div>
    
                ` ;
        mytext = mytext + box;
    }

    document.querySelector(".test").innerHTML = mytext;
})(); 