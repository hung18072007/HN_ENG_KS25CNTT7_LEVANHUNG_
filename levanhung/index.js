const productdata = [
    {
        stt: 1,
        name: "Laptop Dell XPS 13",
        price:"28.500.000 ₫",
        inventory : 12,
    },
    {
        stt: 2,
        name: "Chuột Logitech MX Master",
        price:"1.850.000 ₫",
        inventory : 34,
    },
    {
        stt: 3,
        name: "Bàn phím Keychron K2",
        price:"2.200.000 ₫",
        inventory : 7,
    },
];
let indexEdit = null;
const products = JSON.parse(localStorage.getItem("products")) || [];
const renderElement = document.querySelector("#tbody");
const addProducts = document.querySelector("#btnSubmit");
const formElement = document.querySelector("#form-body");
const nameInput = document.querySelector("#iName");
const priceInput = document.querySelector("#iPrice");
const inventoryInput = document.querySelector("#iStock");
const renderProducts = ()=>{
    if (Array.isArray(products)) {
        let renderHtml = "";
        products.forEach((element,index)=>{
            renderHtml+=`
            <tr>
                <td>${element.stt}</td>
                <td>${element.name}</td>
                <td>${element.price}</td>
                <td>${element.inventory}</td>
                <td>
                  <div>
                    <button onclick="handleEdit(${index})">✏ Sửa</button>
                    <button onclick="handleDelete(${index})">✕ Xóa</button>
                  </div>
                </td>
              </tr>
            `
        });
        renderElement.innerHTML = renderHtml;
    };
};
renderProducts();
addProducts.addEventListener("click", (event) => {
  // Ngăn chặn hành vi load lại trang
    event.preventDefault();
    if (!nameInput.value) {
        alert("Họ và tên không được để trống");
        return;
    }
    if (!priceInput.value) {
        alert("Gía tiền không được để trống");
        return;
    } else {
    if (priceInput.value < 0) {
        alert("Gía tiền không được bé hơn 0");
        return;
    }
    }
    if (!inventoryInput.value) {
        alert("Số lượng tồn kho không được để trống");
        return;
    } else {
        if (inventoryInput.value < 0) {
            alert("Số lượng tồn kho không được bé hơn 0")
        }
    }
    const productsData = {
        stt:
        indexEdit || indexEdit === 0
        ? products[indexEdit].stt
        : products.length + 1,
        name : nameInput.value,
        price : priceInput.value,
        inventory : inventoryInput.value,
    };
    if (indexEdit || indexEdit === 0) {
        products[indexEdit] = productsData;
    } else {
    products.unshift(productsData);
    }
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();

    nameInput.value = "";
    priceInput.value = "";
    inventoryInput.value = "";
});
    const handleDelete = (index) => {
        const isConfirm = confirm(`Bạn có chắc chắn muốn xóa nhân viên ${products[index].name}?`,
    );
    if (isConfirm) {
        products.splice(index, 1);
        localStorage.setItem("products", JSON.stringify(products));
        renderProducts();
    }
    };
    const handleEdit = (index) => {
    indexEdit = index;
    nameInput.value = products[index].names;
    priceInput.value = products[index].price;
    inventoryInput.value = products[index].inventory;
    addProducts.textContent = "Cập nhật";
};
