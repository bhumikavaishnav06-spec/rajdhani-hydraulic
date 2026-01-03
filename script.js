const users = [
    { username: "admin", password: "admin123" },
    { username: "viewer", password: "view123" }
];
    let stockList = [
    {id:"HOS-001", name:"Hydraulic Hose R1 – 1/4 inch", qty:40},
    {id:"HOS-002", name:"Hydraulic Hose R2 – 1/2 inch", qty:18},
    {id:"HOS-003", name:"Hydraulic Hose R2 – 3/4 inch", qty:6},

    {id:"FIT-010", name:"Elbow Fitting 90° – 1/4 inch", qty:25},
    {id:"FIT-011", name:"Tee Adapter – 1/2 inch", qty:9},

    {id:"OIL-020", name:"Hydraulic Oil ISO 46 – 5L", qty:15},
    {id:"OIL-021", name:"Hydraulic Oil ISO 68 – 20L", qty:4},

    {id:"SEAL-030", name:"Hydraulic Seal Kit – Pump", qty:8},

    {id:"HOS-001",name:"Hydraulic Hose R2 – 1/2 inch",qty:18},
    {id:"FIT-010",name:"Elbow Fitting 90° – 1/4 inch",qty:7},
    {id:"OIL-020",name:"Hydraulic Oil ISO 46 – 5L",qty:12}
];

let barChart,lineChart;

/* LOGIN */
function login(){
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;

    const valid = users.find(x => x.username === u && x.password === p);

    if(!valid){
        alert("Invalid credentials");
        return;
    }

    document.getElementById("loginPage").style.display="none";
    document.getElementById("dashboard").style.display="block";

    render();
}

/* LOGOUT */
function logout(){
    document.getElementById("dashboard").style.display="none";
    document.getElementById("loginPage").style.display="flex";
}

/* DASHBOARD */
function render(){
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML="";
    let low=0,ok=0;

    stockList.forEach(i=>{
        i.qty<10?low++:ok++;
        tableBody.innerHTML+=`
        <tr>
            <td>${i.id}</td>
            <td>${i.name}</td>
            <td>${i.qty}</td>
            <td>${i.qty<10?'<span class="badge-low">Low</span>':'<span class="badge-ok">OK</span>'}</td>
        </tr>`;
    });

    document.getElementById("totalCount").textContent=stockList.length;
    document.getElementById("lowCount").textContent=low;
    document.getElementById("okCount").textContent=ok;

    updateCharts();
}

function updateCharts(){
    if(barChart) barChart.destroy();
    if(lineChart) lineChart.destroy();

    barChart=new Chart(document.getElementById("barChart"),{
        type:"bar",
        data:{
            labels:stockList.map(i=>i.id),
            datasets:[{
                data:stockList.map(i=>i.qty),
                backgroundColor:"#6366f1"
            }]
        }
    });

    const ctx=document.getElementById("lineChart").getContext("2d");
    const gradient=ctx.createLinearGradient(0,0,0,200);
    gradient.addColorStop(0,"#6366f1");
    gradient.addColorStop(1,"transparent");

    lineChart=new Chart(ctx,{
        type:"line",
        data:{
            labels:["Jan","Feb","Mar","Apr","May","Jun"],
            datasets:[{
                label:"Monthly Usage",
                data:[5,9,6,12,8,14],
                fill:true,
                backgroundColor:gradient,
                borderColor:"#6366f1",
                tension:.4
            }]
        }
    });
}

function toggleTheme(){
    document.body.classList.toggle("light");
}
function toggleTheme(){
    document.body.classList.toggle("light");
}

/* ================= ADD ITEM FUNCTION ================= */
function addItem(){
    const id = document.getElementById("newID").value.trim();
    const name = document.getElementById("newName").value.trim();
    const qty = Number(document.getElementById("newQty").value);

    if(!id || !name || !qty){
        alert("Please fill all fields");
        return;
    }

    stockList.push({ id, name, qty });

    document.getElementById("newID").value="";
    document.getElementById("newName").value="";
    document.getElementById("newQty").value="";

    render(); // auto update table + charts
}
