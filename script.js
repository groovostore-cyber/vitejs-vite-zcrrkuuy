let leads = JSON.parse(localStorage.getItem("leads")) || [];
let properties = JSON.parse(localStorage.getItem("properties")) || [];

function addLead(){

let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;
let property=document.getElementById("property").value;
let budget=document.getElementById("budget").value;
let followup=document.getElementById("followup").value;

leads.push({
name,
phone,
property,
budget,
followup,
status:"New",
revenue:0,
source:"Manual"
});

save();
render();

}

function render(){

renderTable();
renderPipeline();
renderProperties();
updateStats();

}

function renderTable(){

let table=document.getElementById("leadTable");
table.innerHTML="";

leads.forEach((lead,index)=>{

let row=document.createElement("tr");

row.innerHTML=`

<td>${lead.name}</td>
<td>${lead.phone}</td>
<td>${lead.property}</td>
<td>${lead.budget}</td>
<td>${lead.followup||"-"}</td>

<td>
<select onchange="updateStatus(${index},this.value)">
<option ${lead.status==="New"?"selected":""}>New</option>
<option ${lead.status==="Contacted"?"selected":""}>Contacted</option>
<option ${lead.status==="Site Visit"?"selected":""}>Site Visit</option>
<option ${lead.status==="Closed"?"selected":""}>Closed</option>
</select>
</td>

<td>${lead.source}</td>

<td>
<a href="https://wa.me/${lead.phone}?text=Hi ${lead.name}, thanks for your inquiry." target="_blank">
<button>WhatsApp</button>
</a>
</td>

`;

table.appendChild(row);

});

}

function renderPipeline(){

document.getElementById("newColumn").innerHTML="";
document.getElementById("contactedColumn").innerHTML="";
document.getElementById("visitColumn").innerHTML="";
document.getElementById("closedColumn").innerHTML="";

leads.forEach(l=>{

let card=document.createElement("div");
card.className="leadCard";
card.innerText=l.name+" - "+l.property;

if(l.status==="New") document.getElementById("newColumn").appendChild(card);
if(l.status==="Contacted") document.getElementById("contactedColumn").appendChild(card);
if(l.status==="Site Visit") document.getElementById("visitColumn").appendChild(card);
if(l.status==="Closed") document.getElementById("closedColumn").appendChild(card);

});

}

function updateStatus(index,value){

leads[index].status=value;

if(value==="Closed"){
let rev=prompt("Enter commission");
leads[index].revenue=rev||0;
}

save();
render();

}

function updateStats(){

let revenue=0;
let closed=0;

leads.forEach(l=>{
if(l.status==="Closed"){
closed++;
revenue+=Number(l.revenue||0);
}
});

document.getElementById("totalLeads").innerText=leads.length;
document.getElementById("closedDeals").innerText=closed;
document.getElementById("totalRevenue").innerText=revenue;

}

function searchLead(){

let s=document.getElementById("search").value.toLowerCase();

document.querySelectorAll("#leadTable tr").forEach(r=>{
r.style.display=r.innerText.toLowerCase().includes(s)?"":"none";
});

}

function addProperty(){

let name=document.getElementById("pname").value;
let location=document.getElementById("plocation").value;
let price=document.getElementById("pprice").value;

properties.push({name,location,price});

save();
render();

}

function renderProperties(){

let table=document.getElementById("propertyTable");
table.innerHTML="";

properties.forEach(p=>{
let row=document.createElement("tr");
row.innerHTML=`<td>${p.name}</td><td>${p.location}</td><td>${p.price}</td>`;
table.appendChild(row);
});

}

function save(){
localStorage.setItem("leads",JSON.stringify(leads));
localStorage.setItem("properties",JSON.stringify(properties));
}

render();