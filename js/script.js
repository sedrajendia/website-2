// SIDEBAR TOGGLE
var sidebarOpen = false;
var sidebar = document.getElementById("sidebar");

function openSidebar() {
    if(!sidebarOpen) {
        sidebar.classList.add("sidebar-responsive");
        sidebarOpen = true;
    }
}

function closeSidebar() {
    if(sidebarOpen) {
        sidebar.classList.remove("sidebar-responsive");
        sidebarOpen = false;
    }
}

// ----------------------
// BAR CHART - Top 5 Products
// ----------------------
var barChartOptions = {
    series: [{ data: [10, 8, 6, 4, 2], name: "Products" }],
    chart: { type: "bar", height: 350, toolbar: { show: false }, background: "transparent" },
    colors: ["#00bfff","#ffbf00","#2e7d32","#ff8c00","#583cb3"],
    plotOptions: { bar: { distributed: true, borderRadius: 4, horizontal: false, columnWidth: "40%" } },
    dataLabels: { enabled: false },
    grid: { borderColor: "#55596e", yaxis: { lines: { show: true } }, xaxis: { lines: { show: true } } },
    xaxis: { categories: ["Laptop","Phone","Monitor","Headphones","Camera"], labels: { style: { colors: "#fff" } } },
    yaxis: { labels: { style: { colors: "#fff" } } }
};
var barChart = new ApexCharts(document.querySelector("#bar-chart"), barChartOptions);
barChart.render();

// ----------------------
// AREA CHART - Purchase and Sales Orders
// ----------------------
var areaChartOptions = {
    series: [
        { name: "Purchase Orders", data: [30, 40, 35, 50, 49, 60, 70] },
        { name: "Sales Orders", data: [20, 50, 45, 60, 70, 80, 90] }
    ],
    chart: { type: "area", height: 350, toolbar: { show: false }, background: "transparent" },
    colors: ["#2e7d32","#ff8c00"],
    stroke: { curve: "smooth" },
    xaxis: { categories: ["Jan","Feb","Mar","Apr","May","Jun","Jul"], labels: { style: { colors: "#fff" } } },
    yaxis: [{ labels: { style: { colors: "#fff" } } }],
    tooltip: { theme: "dark" }
};
var areaChart = new ApexCharts(document.querySelector("#area-chart"), areaChartOptions);
areaChart.render();