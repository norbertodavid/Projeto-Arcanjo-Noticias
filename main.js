import './style.css'

// News Data
const newsData = {
  featured: {
    id: 1,
    category: 'Esportes',
    title: 'Seleção de Itapetinga é apresentada oficialmente para o Intermunicipal 2026',
    excerpt: 'Comissão técnica monta elenco com jogadores da cidade e região. Equipe busca reconquistar o título após 8 anos.',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '8 de Julho, 2026'
  },
  sidebar: [
    {
      id: 2,
      category: 'Polícia',
      title: 'Operação combate tráfico de drogas em Itapetinga e Itororó',
      date: '7 de Julho, 2026'
    },
    {
      id: 3,
      category: 'Política',
      title: 'Câmara Municipal aprova projeto de incentivo ao esporte',
      date: '6 de Julho, 2026'
    },
    {
      id: 4,
      category: 'Cultura',
      title: 'Biblioteca Municipal realiza II Torneio de Xadrez',
      date: '5 de Julho, 2026'
    }
  ],
  mainNews: [
    {
      id: 5,
      category: 'Esportes',
      title: 'Vila Isabel é campeã do Selebairro 2026 em final histórica',
      excerpt: 'Time do bairro conquistou o título após 12 anos de disputa. Torcida lotou o campo Edir Martins.',
      image: 'https://images.pexels.com/photos/166067/pexels-photo-166067.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '4 de Julho, 2026',
      views: 2340
    },
    {
      id: 6,
      category: 'Educação',
      title: 'UESB Itapetinga recebe laboratório de inovação tecnológica',
      excerpt: 'Espaço vai atender estudantes de engenharia e tecnologia. Investimento de R$ 2 milhões.',
      image: 'https://images.pexels.com/photos/256262/pexels-photo-256262.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '3 de Julho, 2026',
      views: 1856
    },
    {
      id: 7,
      category: 'Economia',
      title: 'Festival de Licor movimenta economia local na 5ª edição',
      excerpt: 'Produtores rurais mostram trabalho artesanal e turistas visitam barracas durante o São João.',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2 de Julho, 2026',
      views: 1543
    },
    {
      id: 8,
      category: 'Saúde',
      title: 'Hospital Regional amplia atendimento com novos equipamentos',
      excerpt: 'Investimento de R$ 1,5 milhão traz tomógrafo e equipamentos de ultrassonografia.',
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '1 de Julho, 2026',
      views: 1287
    },
    {
      id: 9,
      category: 'Política',
      title: 'Tiquinho Nogueira reeleito presidente da Câmara de Itapetinga',
      excerpt: 'Votação foi unânime entre os vereadores. Gestão prioriza transparência e diálogo com população.',
      image: 'https://images.pexels.com/photo-1556761175-4b46a572b786?auto=compress&cs=tinysrgb&w=600',
      date: '30 de Junho, 2026',
      views: 1982
    },
    {
      id: 10,
      category: 'Meio Ambiente',
      title: 'Lei reconhece aves da UESB como patrimônio genético de Itapetinga',
      excerpt: 'Pesquisas do Laboratório de Avicultura ganharam reconhecimento oficial da Câmara.',
      image: 'https://images.pexels.com/photos/1203608/pexels-photo-1203608.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '28 de Junho, 2026',
      views: 987
    }
  ],
  popular: [
    { id: 11, title: 'Morre aos 75 anos Juarez Almeida Rocha, conhecido como Juarez da Cooleite', date: '6 de Julho, 2026', views: 4521 },
    { id: 12, title: 'Acidente na Avenida Júlio José Rodrigues deixa um morto', date: 'Março, 2026', views: 3876 },
    { id: 13, title: 'PM frustra confronto entre facções e apreende armas em Itapetinga', date: 'Agosto, 2025', views: 3654 },
    { id: 14, title: 'Grave acidente com eletricista da Prefeitura é registrado', date: 'Dezembro, 2025', views: 2987 },
    { id: 15, title: 'Prefeitura anuncia obras de pavimentação em bairros', date: '5 de Julho, 2026', views: 2134 }
  ],
  categories: [
    { name: 'Política', count: 156 },
    { name: 'Polícia', count: 89 },
    { name: 'Esportes', count: 72 },
    { name: 'Educação', count: 54 },
    { name: 'Saúde', count: 43 },
    { name: 'Cultura', count: 38 },
    { name: 'Economia', count: 31 }
  ],
  sponsors: [
    { id: 1, name: 'INOVAPEC', img: './assets/patrocinadores/patrocinadores-inova-pec.png', alt: 'InovaPec'},
    { id: 2, name: 'Consórcios DISVEL', img: './assets/patrocinadores/patrocinadores-cons-disvel.png', alt: 'Consórcios DISVEL'},
    { id: 3, name: 'SAAE BA', img: './assets/patrocinadores/patrocinadores-saae.png', alt: 'SAAE Bahia'},
    { id: 4, name: 'Licor Savana', img: './assets/patrocinadores/patrocinadores-licor-savana.png', alt: 'Licor Savana'},
  ]
}

// Get current date
function getCurrentDate() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  const date = new Date('2026-07-08')
  return date.toLocaleDateString('pt-BR', options)
}

// Get random image placeholder icon
function getCategoryIcon(category) {
  const icons = {
    'Esportes': '⚽',
    'Polícia': '🚔',
    'Política': '🏛️',
    'Cultura': '🎭',
    'Educação': '📚',
    'Saúde': '🏥',
    'Economia': '💼',
    'Meio Ambiente': '🌿',
    'default': '📰'
  }
  return icons[category] || icons['default']
}

// Render the app
function renderApp() {
  const root = document.querySelector('#app')

  root.innerHTML = `
    <!-- Breaking News Bar -->
    <div class="breaking-bar">
      <span class="breaking-label">Últimas</span>
      <span class="breaking-text">📰 Prefeitura convoca concurso público para 150 vagas em diversas secretarias</span>
    </div>

    <!-- Header -->
    <header class="header">
      <div class="header-top">
        <div class="header-date">
          📅 ${getCurrentDate()}
        </div>
        <span class="header-seguir-texto">Nos siga nas redes >> </span>
        <div class="header-social">
          <a href="#" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
          <a href="#" title="YouTube"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div class="header-main">
        <div class="logo">
          <div class="logo-icon">
            <img src="https://blogger.googleusercontent.com/img/a/AVvXsEjl07LMZib6pZJS3XtTpkqAR5KjI3dKgU81ae5ttPCjRddegKG2vb3yDQUvoR-4SoXu4PGjP5Faw2Wp9pcf6g96b8Ho-QDcQczf6xrNgWmb1NmQGX5cwXjyL1d38L4Mf2m75ApLiLWMqiAj-EOQ_1Dbhnk_vm_jHXRL-ZuMORD-IvDR_I9TjsIcUhMOc6E=s651" alt="Arcanjo Notícias Logo" class="logo-image">
          </div>
          <div class="logo-text">
            <div class="logo-tagline">Informação que <br>une a cidade</div>
          </div>
        </div>
        <nav class="nav">
          <a href="#" class="active">Início</a>
          <a href="#">Política</a>
          <a href="#">Polícia</a>
          <a href="#">Esportes</a>
          <a href="#">Cultura</a>
          <a href="#">Contato</a>
        </nav>
        <button class="mobile-menu-btn" onclick="toggleMobileMenu()">☰</button>
      </div>
    </header>

    <!-- Mobile Nav -->
    <div class="mobile-nav" id="mobileNav">
      <button class="mobile-nav-close" onclick="toggleMobileMenu()">✕</button>
      <a href="#" onclick="toggleMobileMenu()">Início</a>
      <a href="#" onclick="toggleMobileMenu()">Política</a>
      <a href="#" onclick="toggleMobileMenu()">Polícia</a>
      <a href="#" onclick="toggleMobileMenu()">Esportes</a>
      <a href="#" onclick="toggleMobileMenu()">Cultura</a>
      <a href="#" onclick="toggleMobileMenu()">Contato</a>
    </div>

    <!-- Main Content -->
    <main class="main-content">
      <!-- Featured Section -->
      <section class="featured-section">
        <div class="featured-main">
          ${newsData.featured.image ?
            `<img src="${newsData.featured.image}" alt="${newsData.featured.title}" class="featured-image">` :
            `<div class="featured-image-placeholder">${getCategoryIcon(newsData.featured.category)}</div>`
          }
          <div class="featured-overlay">
            <span class="featured-category">${newsData.featured.category}</span>
            <h2 class="featured-title">${newsData.featured.title}</h2>
            <p class="featured-excerpt">${newsData.featured.excerpt}</p>
          </div>
        </div>
        <div class="featured-sidebar">
          ${newsData.sidebar.map(item => `
            <article class="featured-card">
              <div class="featured-card-image-placeholder">${getCategoryIcon(item.category)}</div>
              <div class="featured-card-content">
                <span class="featured-card-category">${item.category}</span>
                <h3 class="featured-card-title">${item.title}</h3>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- Sponsors Section -->
      <section class="sponsors-section">
        <h3 class="sponsors-title">Apoio</h3>
        <div class="sponsors-track">
          ${[...newsData.sponsors, ...newsData.sponsors].map(sponsor => `
            <div class="sponsor-item">
              ${sponsor.img ?
                `<img src="${sponsor.img}" alt="${sponsor.alt}" class="sponsor-logo">` :
                `<div class="sponsor-placeholder">${sponsor.name}</div>`
              }
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Two Column Layout -->
      <div class="two-column">
        <div class="news-column">
          <!-- Main News Section -->
          <section class="news-section">
            <div class="section-header">
              <h2 class="section-title">Notícias Recentes</h2>
              <a href="#" class="section-link">Ver todas →</a>
            </div>
            <div class="news-grid">
              ${newsData.mainNews.map(news => `
                <article class="news-card">
                  ${news.image ?
                    `<img src="${news.image}" alt="${news.title}" class="news-card-image">` :
                    `<div class="news-card-image-placeholder">${getCategoryIcon(news.category)}</div>`
                  }
                  <div class="news-card-content">
                    <span class="news-card-category">${news.category}</span>
                    <h3 class="news-card-title">${news.title}</h3>
                    <p class="news-card-excerpt">${news.excerpt}</p>
                    <div class="news-card-meta">
                      <span>${news.date}</span>
                      <span>👁 ${news.views.toLocaleString()}</span>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        </div>

        <!-- Sidebar -->
        <aside class="sidebar">
          <!-- Popular Widget -->
          <div class="sidebar-widget">
            <h3 class="sidebar-title">Mais Lidas</h3>
            ${newsData.popular.map((item, index) => `
              <div class="popular-item">
                <span class="popular-number">${index + 1}</span>
                <div class="popular-content">
                  <div class="popular-title">${item.title}</div>
                  <div class="popular-meta">${item.date} • ${item.views.toLocaleString()} views</div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Categories Widget -->
          <div class="sidebar-widget">
            <h3 class="sidebar-title">Categorias</h3>
            ${newsData.categories.map(cat => `
              <div class="category-item">
                <span class="category-name">${cat.name}</span>
                <span class="category-count">${cat.count}</span>
              </div>
            `).join('')}
          </div>
        </aside>
      </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4>Sobre Nós</h4>
          <p>O Arcanjo Notícias é o portal de notícias mais completo da cidade. Cobrimos política, esportes, cultura e tudo que acontece em nossa comunidade com um jornalismo responsável e comprometido com a verdade.</p>
        </div>
        <div class="footer-section">
          <h4>Categorias</h4>
          <a href="#">Política</a>
          <a href="#">Polícia</a>
          <a href="#">Esportes</a>
          <a href="#">Cultura</a>
          <a href="#">Educação</a>
          <a href="#">Saúde</a>
        </div>
        <div class="footer-section">
          <h4>Redes Sociais</h4>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">WhatsApp</a>
        </div>
        <div class="footer-section">
          <h4>Contato</h4>
          <p>📧 contato@itapetinganoticias.com.br</p>
          <p>📞 (77) 3261-2000</p>
          <p>📍 Av. Luís Viana, Centro</p>
          <p>Itapetinga - BA, 45600-000</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Itapetinga Notícias. Todos os direitos reservados.</span>
        <span>Desenvolvido com ❤️ por AgencyJF e Associados</span>
      </div>
    </footer>
  `
}

// Initialize
renderApp()

// Mobile menu toggle
window.toggleMobileMenu = function() {
  const nav = document.getElementById('mobileNav')
  nav.classList.toggle('active')
}
