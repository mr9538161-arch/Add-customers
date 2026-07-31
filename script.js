let customers = JSON.parse(localStorage.getItem("customers")) || [];

let editIndex = null;

const nameInput = document.getElementById("customerName");
const deliveryInput = document.getElementById("deliveryDate");
const finishInput = document.getElementById("finishDate");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("search");


// إضافة أو تعديل
addBtn.addEventListener("click", function(){

    let name = nameInput.value.trim();
    let delivery = deliveryInput.value;
    let finish = finishInput.value;


    if(name === "" || delivery === "" || finish === ""){
        alert("يرجى تعبئة جميع البيانات");
        return;
    }


    if(new Date(finish) < new Date(delivery)){
        alert("تاريخ الانتهاء لا يمكن أن يكون قبل تاريخ التسليم");
        return;
    }


    let customer = {
        name:name,
        delivery:delivery,
        finish:finish
    };


    if(editIndex === null){

        customers.push(customer);

    }else{

        customers[editIndex] = customer;
        editIndex = null;
        addBtn.innerHTML = '<i class="fa-solid fa-plus"></i> إضافة';

    }


    saveData();
    clearInputs();
    displayData();

});



// عرض البيانات
function displayData(){

    tableBody.innerHTML="";


    let searchValue = searchInput.value.toLowerCase();


    let filtered = customers.filter(item =>
        item.name.toLowerCase().includes(searchValue)
    );


    // ترتيب حسب تاريخ الانتهاء
    filtered.sort((a,b)=>
        new Date(a.finish)-new Date(b.finish)
    );


    filtered.forEach((item,index)=>{


        let days = calculateDays(item.finish);

        let status = getStatus(days);


        tableBody.innerHTML += `

        <tr>

        <td>${index+1}</td>

        <td>${item.name}</td>

        <td>${item.delivery}</td>

        <td>${item.finish}</td>


        <td>
        ${days > 0 ? days : 0}
        يوم
        </td>


        <td>
        <span class="status ${status.class}">
        ${status.text}
        </span>
        </td>


        <td>
        <button class="edit-btn"
        onclick="editCustomer(${customers.indexOf(item)})">
        تعديل
        </button>
        </td>


        <td>
        <button class="delete-btn"
        onclick="deleteCustomer(${customers.indexOf(item)})">
        حذف
        </button>
        </td>


        </tr>

        `;


    });

}



// حساب الأيام
function calculateDays(date){

    let today = new Date();

    let endDate = new Date(date);


    let difference =
    endDate - today;


    return Math.ceil(
        difference/(1000*60*60*24)
    );

}



// الحالة
function getStatus(days){


    if(days < 0){

        return {
            text:"متأخر",
            class:"late"
        };

    }


    else if(days === 0){

        return {
            text:"مكتمل",
            class:"done"
        };

    }


    else{

        return {
            text:"جاري",
            class:"running"
        };

    }

}




// حذف
function deleteCustomer(index){


    if(confirm("هل تريد حذف هذا الزبون؟")){


        customers.splice(index,1);


        saveData();

        displayData();

    }

}




// تعديل
function editCustomer(index){


    let item = customers[index];


    nameInput.value=item.name;

    deliveryInput.value=item.delivery;

    finishInput.value=item.finish;


    editIndex=index;


    addBtn.innerHTML =
    '<i class="fa-solid fa-pen"></i> حفظ التعديل';


    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}



// تنظيف الحقول
function clearInputs(){

    nameInput.value="";
    deliveryInput.value="";
    finishInput.value="";

}



// حفظ
function saveData(){

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

}



// البحث
searchInput.addEventListener(
    "input",
    displayData
);



// تحديث الجدول عند فتح الصفحة
displayData();