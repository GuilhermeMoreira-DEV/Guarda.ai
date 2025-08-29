import { Chart } from "@/components/ui/chart"
// Dados fictícios
const salesData = [
  { month: "Jan", atual: 85000, anterior: 72000, yoy: 18.1 },
  { month: "Fev", atual: 92000, anterior: 78000, yoy: 17.9 },
  { month: "Mar", atual: 88000, anterior: 75000, yoy: 17.3 },
  { month: "Abr", atual: 95000, anterior: 82000, yoy: 15.9 },
  { month: "Mai", atual: 102000, anterior: 88000, yoy: 15.9 },
  { month: "Jun", atual: 98000, anterior: 85000, yoy: 15.3 },
  { month: "Jul", atual: 105000, anterior: 89000, yoy: 18.0 },
  { month: "Ago", atual: 110000, anterior: 92000, yoy: 19.6 },
  { month: "Set", atual: 108000, anterior: 95000, yoy: 13.7 },
  { month: "Out", atual: 115000, anterior: 98000, yoy: 17.3 },
  { month: "Nov", atual: 120000, anterior: 102000, yoy: 17.6 },
  { month: "Dez", atual: 125000, anterior: 105000, yoy: 19.0 },
]

const categoryData = [
  { categoria: "Churros Doces", atual: 245000, anterior: 198000 },
  { categoria: "Churros Salgados", atual: 189000, anterior: 156000 },
  { categoria: "Bebidas", atual: 156000, anterior: 134000 },
  { categoria: "Sobremesas", atual: 98000, anterior: 87000 },
  { categoria: "Combos", atual: 145000, anterior: 123000 },
  { categoria: "Especiais", atual: 87000, anterior: 76000 },
]

const salesTableData = [
  {
    id: "#001",
    cliente: "Maria Silva",
    produtos: "Churros Doce + Bebida",
    valor: 25.9,
    status: "completed",
    data: "2024-01-15",
  },
  {
    id: "#002",
    cliente: "João Santos",
    produtos: "Combo Especial",
    valor: 35.5,
    status: "pending",
    data: "2024-01-15",
  },
  {
    id: "#003",
    cliente: "Ana Costa",
    produtos: "Churros Salgado",
    valor: 18.9,
    status: "completed",
    data: "2024-01-14",
  },
  {
    id: "#004",
    cliente: "Pedro Lima",
    produtos: "Sobremesa + Bebida",
    valor: 22.5,
    status: "cancelled",
    data: "2024-01-14",
  },
  {
    id: "#005",
    cliente: "Carla Mendes",
    produtos: "Churros Doce",
    valor: 15.9,
    status: "completed",
    data: "2024-01-13",
  },
]

const productsData = [
  {
    nome: "Churros Doce",
    preco: 15.9,
    descricao: "Churros tradicional com açúcar e canela",
    vendas: 1250,
    estoque: 50,
  },
  { nome: "Churros Salgado", preco: 18.9, descricao: "Churros recheado com queijo", vendas: 890, estoque: 30 },
  { nome: "Combo Especial", preco: 35.5, descricao: "Churros + Bebida + Sobremesa", vendas: 456, estoque: 25 },
  { nome: "Bebida Gelada", preco: 8.5, descricao: "Refrigerante ou suco natural", vendas: 2100, estoque: 100 },
  { nome: "Sobremesa", preco: 12.9, descricao: "Pudim ou brigadeiro gourmet", vendas: 678, estoque: 40 },
  { nome: "Churros Premium", preco: 22.9, descricao: "Churros com recheio especial", vendas: 234, estoque: 15 },
]

const clientsData = [
  {
    nome: "Maria Silva",
    email: "maria@email.com",
    telefone: "(11) 99999-1111",
    vendas: 15,
    valor: 387.5,
    status: "VIP",
  },
  {
    nome: "João Santos",
    email: "joao@email.com",
    telefone: "(11) 99999-2222",
    vendas: 8,
    valor: 284.0,
    status: "Ativo",
  },
  { nome: "Ana Costa", email: "ana@email.com", telefone: "(11) 99999-3333", vendas: 12, valor: 226.8, status: "Ativo" },
  {
    nome: "Pedro Lima",
    email: "pedro@email.com",
    telefone: "(11) 99999-4444",
    vendas: 3,
    valor: 67.5,
    status: "Inativo",
  },
  {
    nome: "Carla Mendes",
    email: "carla@email.com",
    telefone: "(11) 99999-5555",
    vendas: 20,
    valor: 318.0,
    status: "VIP",
  },
]

// Tema escuro/claro
function initTheme() {
  const themeToggle = document.getElementById("themeToggle")
  const darkModeToggle = document.getElementById("darkModeToggle")

  // Verificar tema salvo
  const savedTheme = localStorage.getItem("theme") || "light"
  document.documentElement.setAttribute("data-theme", savedTheme)

  // Atualizar ícone do botão
  updateThemeIcon(savedTheme)

  // Atualizar toggle nas configurações
  if (darkModeToggle) {
    darkModeToggle.checked = savedTheme === "dark"
  }

  // Event listener para o botão do header
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme)
  }

  // Event listener para o toggle das configurações
  if (darkModeToggle) {
    darkModeToggle.addEventListener("change", toggleTheme)
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeIcon(newTheme)

  // Atualizar toggle nas configurações
  const darkModeToggle = document.getElementById("darkModeToggle")
  if (darkModeToggle) {
    darkModeToggle.checked = newTheme === "dark"
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    const icon = themeToggle.querySelector("i")
    if (icon) {
      icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon"
    }
  }
}

// Sidebar
function initSidebar() {
  const sidebarToggle = document.getElementById("sidebarToggle")
  const sidebar = document.getElementById("sidebar")

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed")
    })
  }
}

// Gráficos
function initCharts() {
  // Gráfico de vendas principal
  const salesChart = document.getElementById("salesChart")
  if (salesChart) {
    new Chart(salesChart, {
      type: "bar",
      data: {
        labels: salesData.map((item) => item.month),
        datasets: [
          {
            label: "2024",
            data: salesData.map((item) => item.atual),
            backgroundColor: "#2563eb",
            borderRadius: 4,
          },
          {
            label: "2023",
            data: salesData.map((item) => item.anterior),
            backgroundColor: "#64748b",
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => "R$ " + value / 1000 + "K",
            },
          },
        },
      },
    })
  }

  // Gráfico YoY
  const yoyChart = document.getElementById("yoyChart")
  if (yoyChart) {
    new Chart(yoyChart, {
      type: "bar",
      data: {
        labels: salesData.map((item) => item.month),
        datasets: [
          {
            label: "Crescimento YoY (%)",
            data: salesData.map((item) => item.yoy),
            backgroundColor: "#06b6d4",
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => value + "%",
            },
          },
        },
      },
    })
  }

  // Gráfico de período (relatórios)
  const periodChart = document.getElementById("periodChart")
  if (periodChart) {
    new Chart(periodChart, {
      type: "line",
      data: {
        labels: salesData.map((item) => item.month),
        datasets: [
          {
            label: "Vendas 2024",
            data: salesData.map((item) => item.atual),
            borderColor: "#2563eb",
            backgroundColor: "rgba(37, 99, 235, 0.1)",
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    })
  }

  // Gráfico de produtos (relatórios)
  const productsChart = document.getElementById("productsChart")
  if (productsChart) {
    new Chart(productsChart, {
      type: "doughnut",
      data: {
        labels: categoryData.map((item) => item.categoria),
        datasets: [
          {
            data: categoryData.map((item) => item.atual),
            backgroundColor: ["#2563eb", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          },
        },
      },
    })
  }
}

// Preencher dados das páginas
function populateData() {
  // Lista de categorias (Dashboard)
  const categoryList = document.getElementById("categoryList")
  if (categoryList) {
    categoryList.innerHTML = categoryData
      .map((item) => {
        const crescimento = ((item.atual - item.anterior) / item.anterior) * 100
        const isPositive = crescimento > 0

        return `
                <div class="category-item">
                    <div class="category-info">
                        <h4>${item.categoria}</h4>
                        <p>R$ ${item.atual.toLocaleString()} | R$ ${item.anterior.toLocaleString()}</p>
                    </div>
                    <div class="category-stats">
                        <span class="stat-change ${isPositive ? "positive" : "negative"}">
                            ${isPositive ? "+" : ""}${crescimento.toFixed(1)}%
                        </span>
                        <i class="fas fa-trending-${isPositive ? "up" : "down"}"></i>
                    </div>
                </div>
            `
      })
      .join("")
  }

  // Tabela de vendas
  const salesTableBody = document.getElementById("salesTableBody")
  if (salesTableBody) {
    salesTableBody.innerHTML = salesTableData
      .map((item) => {
        const statusClass =
          item.status === "completed" ? "completed" : item.status === "pending" ? "pending" : "cancelled"
        const statusText =
          item.status === "completed" ? "Concluído" : item.status === "pending" ? "Pendente" : "Cancelado"

        return `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.cliente}</td>
                    <td>${item.produtos}</td>
                    <td>R$ ${item.valor.toFixed(2)}</td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td>${new Date(item.data).toLocaleDateString("pt-BR")}</td>
                    <td>
                        <button class="btn-secondary">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `
      })
      .join("")
  }

  // Grid de produtos
  const productsGrid = document.getElementById("productsGrid")
  if (productsGrid) {
    productsGrid.innerHTML = productsData
      .map(
        (item) => `
            <div class="product-card">
                <div class="product-image">
                    <i class="fas fa-cookie-bite"></i>
                </div>
                <div class="product-info">
                    <h3>${item.nome}</h3>
                    <div class="product-price">R$ ${item.preco.toFixed(2)}</div>
                    <p class="product-description">${item.descricao}</p>
                    <div class="product-stats">
                        <span>Vendas: ${item.vendas}</span>
                        <span>Estoque: ${item.estoque}</span>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")
  }

  // Lista de clientes
  const clientsList = document.getElementById("clientsList")
  if (clientsList) {
    clientsList.innerHTML = clientsData
      .map((item) => {
        const statusClass = item.status === "VIP" ? "positive" : item.status === "Ativo" ? "neutral" : "negative"

        return `
                <div class="client-item">
                    <div class="client-avatar">
                        ${item.nome.charAt(0)}
                    </div>
                    <div class="client-info">
                        <h4>${item.nome}</h4>
                        <p>${item.email} • ${item.telefone}</p>
                    </div>
                    <div class="client-stats">
                        <div class="stat-value">R$ ${item.valor.toFixed(2)}</div>
                        <div class="stat-label">${item.vendas} pedidos</div>
                        <span class="stat-change ${statusClass}">${item.status}</span>
                    </div>
                </div>
            `
      })
      .join("")
  }
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  initTheme()
  initSidebar()
  initCharts()
  populateData()
})
