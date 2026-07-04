// ===============================
// DIGITAL RECEIPT GENERATOR
// Part 3A
// ===============================

// Today's Date
const today = new Date().toISOString().split("T")[0];
document.getElementById("date").value = today;

// Invoice Number
generateInvoice();

function generateInvoice(){

    const random = Math.floor(Math.random()*9000)+1000;

    document.getElementById("invoice").value = "INV-"+random;

}

// HTML Elements
const tableBody = document.getElementById("tableBody");
const addItem = document.getElementById("addItem");
const discountInput = document.getElementById("discount");

// ===========================
// Add Product
// ===========================

addItem.addEventListener("click",function(){

    let row=document.createElement("tr");

    row.innerHTML=`

        <td>

            <input
                type="text"
                class="productName"
                placeholder="Product Name">

        </td>

        <td>

            <input
                type="number"
                class="qty"
                value="1"
                min="1">

        </td>

        <td>

            <input
                type="number"
                class="price"
                value="0"
                min="0">

        </td>

        <td class="rowTotal">

            ₹0

        </td>

        <td>

            <button class="deleteBtn">
                Delete
            </button>

        </td>

    `;

    tableBody.appendChild(row);

    addEvents();

});

// ===========================
// Attach Events
// ===========================

function addEvents(){

    let qty=document.querySelectorAll(".qty");

    let price=document.querySelectorAll(".price");

    let deleteBtn=document.querySelectorAll(".deleteBtn");

    qty.forEach(function(input){

        input.oninput=calculateBill;

    });

    price.forEach(function(input){

        input.oninput=calculateBill;

    });

    deleteBtn.forEach(function(btn){

        btn.onclick=function(){

            if(tableBody.rows.length>1){

                btn.parentElement.parentElement.remove();

                calculateBill();

            }else{

                alert("Minimum one product required.");

            }

        }

    });

}

addEvents();

// ===========================
// Bill Calculation
// ===========================

function calculateBill(){

    let subtotal=0;

    let rows=document.querySelectorAll("#tableBody tr");

    rows.forEach(function(row){

        let qty=Number(row.querySelector(".qty").value);

        let price=Number(row.querySelector(".price").value);

        let total=qty*price;

        row.querySelector(".rowTotal").innerHTML="₹"+total.toFixed(2);

        subtotal+=total;

    });

    // GST

    let gst=subtotal*18/100;

    // Discount %

    let discount=Number(discountInput.value);

    let discountAmount=(subtotal+gst)*discount/100;

    let grandTotal=subtotal+gst-discountAmount;

    document.getElementById("subtotal").innerHTML=subtotal.toFixed(2);

    document.getElementById("gst").innerHTML=gst.toFixed(2);

    document.getElementById("grandTotal").innerHTML=grandTotal.toFixed(2);

}

// Discount Event

discountInput.addEventListener("input",calculateBill);

// First Calculation

calculateBill();
// ===============================
// PART 3B
// Generate Receipt
// ===============================

document.getElementById("generateBtn").addEventListener("click", generateReceipt);

function generateReceipt() {

    let customer = document.getElementById("customerName").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let invoice = document.getElementById("invoice").value;
    let date = document.getElementById("date").value;
    let payment = document.getElementById("payment").value;

    if (customer === "") {
        alert("Please enter customer name.");
        return;
    }

    let rows = document.querySelectorAll("#tableBody tr");

    let products = "";

    let subtotal = 0;

    rows.forEach(function (row) {

        let product = row.querySelector(".productName").value;

        let qty = Number(row.querySelector(".qty").value);

        let price = Number(row.querySelector(".price").value);

        let total = qty * price;

        subtotal += total;

        products += `
            <tr>

                <td>${product}</td>

                <td>${qty}</td>

                <td>₹${price.toFixed(2)}</td>

                <td>₹${total.toFixed(2)}</td>

            </tr>
        `;

    });

    let gst = subtotal * 18 / 100;

    let discountPercent = Number(document.getElementById("discount").value);

    let discountAmount = (subtotal + gst) * discountPercent / 100;

    let grandTotal = subtotal + gst - discountAmount;

    document.getElementById("receiptContent").innerHTML = `

<div class="shop-name">

    <b>SMART BASKET<b>

</div>

<div class="shop-address">

    Srikakulam, Andhra Pradesh <br>

    Phone : 7032237698

</div>

<hr>

<p>

<b>Invoice :</b> ${invoice}

</p>

<p>

<b>Date :</b> ${date}

</p>

<p>

<b>Customer :</b> ${customer}

</p>

<p>

<b>Phone :</b> ${phone}

</p>

<hr>

<table class="receipt-table">

<tr>

<th>Product</th>

<th>Qty</th>

<th>Price</th>

<th>Total</th>

</tr>

${products}

</table>

<br>

<p>

Subtotal :

<b>₹${subtotal.toFixed(2)}</b>

</p>

<p>

GST (18%) :

<b>₹${gst.toFixed(2)}</b>

</p>

<p>

Discount (${discountPercent}%) :

<b>₹${discountAmount.toFixed(2)}</b>

</p>

<hr>

<h2 class="total">

Grand Total :

₹${grandTotal.toFixed(2)}

</h2>

<hr>

<p>

Payment :

<b>${payment}</b>

</p>

<br>

<center>

<h2>

🙏 THANK YOU 🙏

</h2>

<p>

Visit Again

</p>

</center>

`;

}
// ===============================
// PART 3C
// Print Receipt
// Clear Form
// ===============================

// Print Receipt
document.getElementById("printBtn").addEventListener("click", function () {

    let receipt = document.getElementById("receiptContent").innerHTML;

    if (receipt.includes("Click \"Generate Receipt\"")) {
        alert("Please generate the receipt first.");
        return;
    }

    let printWindow = window.open("", "", "width=900,height=700");

    printWindow.document.write(`
        <html>

        <head>

            <title>Receipt</title>

            <style>

                body{

                    font-family:Arial, sans-serif;
                    padding:20px;

                }

                .shop-name{

                    text-align:center;
                    font-size:28px;
                    font-weight:bold;

                }

                .shop-address{

                    text-align:center;
                    margin-bottom:15px;

                }

                table{

                    width:100%;
                    border-collapse:collapse;

                }

                table,th,td{

                    border:1px solid black;

                }

                th{

                    background:#eeeeee;

                }

                th,td{

                    padding:10px;
                    text-align:center;

                }

                .total{

                    color:green;
                    font-size:22px;

                }

            </style>

        </head>

        <body>

            ${receipt}

        </body>

        </html>
    `);

    printWindow.document.close();

    printWindow.focus();

    printWindow.print();

});

// ===============================
// Clear Form
// ===============================

document.getElementById("clearBtn").addEventListener("click", function () {

    document.getElementById("customerName").value = "";

    document.getElementById("phone").value = "";

    document.getElementById("discount").value = 0;

    document.getElementById("payment").selectedIndex = 0;

    // Today's Date

    document.getElementById("date").value =
        new Date().toISOString().split("T")[0];

    // New Invoice Number

    generateInvoice();

    // Reset Product Table

    tableBody.innerHTML = `

<tr>

<td>

<input
type="text"
class="productName"
placeholder="Product Name">

</td>

<td>

<input
type="number"
class="qty"
value="1"
min="1">

</td>

<td>

<input
type="number"
class="price"
value="0"
min="0">

</td>

<td class="rowTotal">

₹0

</td>

<td>

<button class="deleteBtn">

Delete

</button>

</td>

</tr>

`;

    addEvents();

    calculateBill();

    document.getElementById("receiptContent").innerHTML = `

    <p style="text-align:center;font-size:20px;">

    Receipt Cleared

    <br><br>

    Click <b>Generate Receipt</b>

    </p>

    `;

});