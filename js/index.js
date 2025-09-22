var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");
var productSearchInput = document.getElementById("productSearch");

var productList = [];


if(localStorage.getItem("productContainer") !== null){
    productList = JSON.parse(localStorage.getItem("productContainer"));
    displayProducts();
}

function addProduct(){

    if(validationName()){
        var product = {
        name:productNameInput.value,
        price:productPriceInput.value,
        category:productCategoryInput.value,
        description:productDescriptionInput.value,
        image:productImageInput.files[0]?.name ? `images/${productImageInput.files[0]?.name}` : `images/post-3.jpg`,
    }
    productList.push(product);
    localStorage.setItem("productContainer",JSON.stringify(productList));
    displayProducts();

    clearForm();

    // console.log(productList);
    }

    
}
function clearForm(){
    productNameInput.value = null;
    productPriceInput.value = null;
    productCategoryInput.value = null;
    productDescriptionInput.value = null;
    productImageInput.value = null;
    productNameInput.classList.remove("is-valid")
}

function displayProducts(){
    var cartona = "";
    for(var i = 0; i < productList.length; i++){
        cartona += `<tr>
            <td>${i+1}</td>
            <td>${productList[i].name}</td>
            <td>${productList[i].price}</td>
            <td>${productList[i].category}</td>
            <td>${productList[i].description}</td>
            <td><img width="100px" src="${productList[i].image}" alt="post-1"></td>
            <td>
              <button onclick="updateItem(${i})" class="btn btn-outline-warning btn-sm">Update</button>
              <button onclick="deleteItem(${i})" class="btn btn-outline-danger btn-sm">Delete</button>
            </td>
          </tr>`
    }
    document.getElementById("bodyContent").innerHTML = cartona;
}


function deleteItem(index){
    productList.splice(index, 1);
    localStorage.setItem("productContainer",JSON.stringify(productList));
    displayProducts();
}

var updateIndex;
var addButton = document.getElementById("btnAdd");
var updateButton = document.getElementById("btnUpdate");

function updateItem(index){
    productNameInput.value = productList[index].name;
    productPriceInput.value = productList[index].price;
    productCategoryInput.value = productList[index].category;
    productDescriptionInput.value = productList[index].description;
    

    
    addButton.classList.add("d-none");
    updateButton.classList.remove("d-none");
    updateIndex = index
}
function updateProduct(){
    productList[updateIndex].name = productNameInput.value;
    productList[updateIndex].price = productPriceInput.value;
    productList[updateIndex].category = productCategoryInput.value;
    productList[updateIndex].description = productDescriptionInput.value;

    
    localStorage.setItem("productContainer",JSON.stringify(productList));
    
    displayProducts();
    addButton.classList.remove("d-none");
    updateButton.classList.add("d-none");
    clearForm();
}

function searchItem(){
    var term = productSearchInput.value;
    var cartona = "";
    for(var i = 0; i < productList.length; i++){
        if(productList[i].name.toLowerCase().includes(term.toLowerCase())){
        cartona += `<tr>
            <td>${i+1}</td>
            <td>${productList[i].name}</td>
            <td>${productList[i].price}</td>
            <td>${productList[i].category}</td>
            <td>${productList[i].description}</td>
            <td><img width="100px" src="${productList[i].image}" alt="post-1"></td>
            <td>
              <button onclick="updateItem()" class="btn btn-outline-warning btn-sm">Update</button>
              <button onclick="deleteItem(${i})" class="btn btn-outline-danger btn-sm">Delete</button>
            </td>
          </tr>`
    }
}
    document.getElementById("bodyContent").innerHTML = cartona;
    
}



function validationName(){
    var text = productNameInput.value;
    var regex = /^[A-Z][a-z]{3,8}$/;
    var msgValidationparag = document.getElementById("msgValidation");
    if(regex.test(text)){
        productNameInput.classList.add("is-valid");
        productNameInput.classList.remove("is-invalid");
        msgValidationparag.classList.add("d-none");
        return true;
    }
    else{
        productNameInput.classList.add("is-invalid");
        productNameInput.classList.remove("is-valid");
        msgValidationparag.classList.remove("d-none");
        return false;
    }

}







