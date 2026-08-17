const form = document.getElementById("form");
const tbody = document.querySelector("#table tbody");

let products = JSON.parse(localStorage.getItem("products")) || [];

displayProducts();


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newProduct = {
  name: form.elements["name"].value.trim(),
  category: form.elements["category"].value,
  price: form.elements["price"].value,
  quantity: form.elements["quantity"].value,
};

  products.push(newProduct);

  localStorage.setItem("products", JSON.stringify(products));

  displayProducts();

  form.reset();
});


function displayProducts() {
  tbody.innerHTML = "";

  products.forEach((product, index) => {
    let row = document.createElement("tr");

    row.innerHTML = `
     <td>${index + 1}</td>
     <td>${product.name}</td>
     <td>${product.category}</td>
     <td>${product.price}</td>
     <td>${product.quantity}</td>
     <td> <button type="submit" id="btn">Delete</button></td>
    `;
    
    tbody.appendChild(row);

    row.querySelector("#btn").addEventListener("click",(e)=>{
        deleteRow(index);
    });
  });

}

function deleteRow( index){
  products.splice(index,1);
  localStorage.setItem("products",JSON.stringify(products));
  displayProducts();
}
