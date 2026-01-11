const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const transactionform = document.getElementById("transactionform");
const transactionlist = document.getElementById("transaction-list");
const totalsaved = document.getElementById("totalsaved");
const totalexpense = document.getElementById("totalexpense");
const total = document.getElementById("total");
let transactioncount=0;
let incomeTotal=0;
let expenseTotal=0;

transactionform.addEventListener("submit",function(e){
    e.preventDefault();
    const desc = description.value;
    const amt = Number(amount.value);
    const tType = type.value;
   
    if (!desc || isNaN(amt) || amt<=0){
        alert("Please enter a valid description and positive amount");

        return;

    }

if (tType === "income"){
    incomeTotal+=amt;
}
else{
    expenseTotal+=amt;
}

totalsaved.textContent=incomeTotal;
totalexpense.textContent=expenseTotal;
total.textContent=incomeTotal-expenseTotal;

transactioncount=transactioncount+1;

const row=document.createElement("tr");
row.innerHTML = `
    <td>${transactioncount}</td>
    <td>${desc}</td>
    <td>${amt}</td>
    <td>${tType}</td>
    <td><button>Delete</button></td>
`;

transactionlist.appendChild(row);
description.value="";
amount.value="";
type.value="income";

});



transactionlist.addEventListener("click",function(e){
    if (e.target.tagName === "BUTTON"){
        const row = e.target.parentElement.parentElement;
        const amt = Number(row.children[2].textContent);
        const tType = row.children[3].textContent;

        if (tType === "income"){
            incomeTotal-=amt;
        }
        else{
            expenseTotal-=amt;
        }

        totalsaved.textContent = incomeTotal;
        totalexpense.textContent = expenseTotal;
        total.textContent = incomeTotal - expenseTotal;

        row.remove();
    }
})

const removeAllBtn = document.getElementById("remove");

removeAllBtn.addEventListener("click",function(){
    transactionlist.innerHTML="";

    incomeTotal=0;
    expenseTotal=0;
    totalsaved.textContent = incomeTotal;
    totalexpense.textContent = expenseTotal;
    total.textContent = incomeTotal - expenseTotal;
    transactioncount=0;

  
});
