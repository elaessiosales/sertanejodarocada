import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Code, 
  Smartphone, 
  ShoppingCart, 
  Search, 
  Zap, 
  Shield,
  Star,
  Clock,
  Users,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Phone,
  MessageCircle,
  Instagram,
  Facebook,
  Target,
  Award,
  Lightbulb
} from 'lucide-react'
import heroImage from './assets/hero_image.png'
import servicesImage from './assets/site_master_solutions_services.png'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const services = [
    {
      icon: Code,
      title: "Sites Personalizados",
      description: "Desenvolvimento sob medida que compreende e atende às necessidades específicas do seu negócio."
    },
    {
      icon: Smartphone,
      title: "Design Responsivo",
      description: "Sites otimizados que se adaptam perfeitamente a qualquer dispositivo ou tamanho de tela."
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Avançado",
      description: "Lojas virtuais completas com sistema de pagamento integrado e gestão de estoque."
    },
    {
      icon: Search,
      title: "SEO Otimizado",
      description: "Otimização completa para mecanismos de busca, garantindo maior visibilidade online."
    },
    {
      icon: Zap,
      title: "Performance Rápida",
      description: "Sites com carregamento ultra-rápido, melhorando a experiência do usuário."
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Protocolos de segurança avançados para proteger seus dados e de seus clientes."
    }
  ]

  const stats = [
    { value: "+300%", label: "Aumento em Leads" },
    { value: "<2s", label: "Tempo de Carregamento" },
    { value: "100%", label: "Sites Responsivos" },
    { value: "99.9%", label: "Disponibilidade" }
  ]

  const testimonials = [
    {
      name: "Carlos Silva",
      company: "Silva & Associados",
      rating: 5,
      text: "Implementamos o site da Site Master Solutions há 3 meses e os resultados são impressionantes! Nosso tráfego melhorou 300% e conseguimos capturar 5x mais leads qualificados. A equipe é extremamente profissional.",
      metric: "+250%",
      metricLabel: "Aumento médio em conversões"
    },
    {
      name: "Ana Paula Costa",
      company: "Clínica Bem Estar",
      rating: 5,
      text: "O site profissional da Site Master Solutions revolucionou nossa clínica. Agora os pacientes encontram facilmente nossas informações, horários e serviços. Nossa agenda está sempre lotada!",
      metric: "98%",
      metricLabel: "Taxa de satisfação dos clientes"
    },
    {
      name: "Roberto Mendes",
      company: "Loja Tech Pro",
      rating: 5,
      text: "Nosso e-commerce nunca funcionou tão bem! As vendas online aumentaram 400% e o tempo de carregamento diminuiu drasticamente. Recomendo a Site Master Solutions!",
      metric: "<2s",
      metricLabel: "Tempo médio de carregamento"
    }
  ]

  const segments = [
    { name: "Comércio", icon: ShoppingCart },
    { name: "Restaurantes", icon: Users },
    { name: "Empresas", icon: Target },
    { name: "Saúde", icon: Shield },
    { name: "Advocacia", icon: Award },
    { name: "Clínicas", icon: Users },
    { name: "Outros", icon: Lightbulb }
  ]

  const companyStats = [
    { value: "5+", label: "Anos de Experiência" },
    { value: "200+", label: "Projetos Entregues" },
    { value: "98%", label: "Clientes Satisfeitos" },
    { value: "24h", label: "Suporte Disponível" }
  ]

  const values = [
    {
      icon: Target,
      title: "Foco em Resultados",
      description: "Cada projeto é desenvolvido com o objetivo de gerar resultados reais para o seu negócio."
    },
    {
      icon: Clock,
      title: "Agilidade",
      description: "Entregamos projetos no prazo combinado, sem comprometer a qualidade."
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Utilizamos as melhores práticas de segurança para proteger seus dados e de seus clientes."
    },
    {
      icon: Lightbulb,
      title: "Inovação",
      description: "Sempre atualizados com as tecnologias mais modernas do mercado."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">SM</span>
              </div>
              <span className="text-white font-bold text-xl">Site Master Solutions</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-white hover:text-cyan-400 transition-colors">Início</a>
              <a href="#servicos" className="text-white hover:text-cyan-400 transition-colors">Serviços</a>
              <a href="#sobre" className="text-white hover:text-cyan-400 transition-colors">Sobre</a>
              <a href="#depoimentos" className="text-white hover:text-cyan-400 transition-colors">Depoimentos</a>
              <a href="#contato" className="text-white hover:text-cyan-400 transition-colors">Contato</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
              <Button className="bg-cyan-400 text-black hover:bg-cyan-300">
                Solicitar Orçamento
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/10">
              <nav className="flex flex-col space-y-4 mt-4">
                <a href="#inicio" className="text-white hover:text-cyan-400 transition-colors">Início</a>
                <a href="#servicos" className="text-white hover:text-cyan-400 transition-colors">Serviços</a>
                <a href="#sobre" className="text-white hover:text-cyan-400 transition-colors">Sobre</a>
                <a href="#depoimentos" className="text-white hover:text-cyan-400 transition-colors">Depoimentos</a>
                <a href="#contato" className="text-white hover:text-cyan-400 transition-colors">Contato</a>
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </Button>
                  <Button className="bg-cyan-400 text-black hover:bg-cyan-300">
                    Solicitar Orçamento
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30">
                ✨ Sites profissionais que fazem a diferença
              </Badge>
              
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  Criação de <span className="text-cyan-400">Sites Profissionais</span> que 
                  Transformam Visitantes em Clientes
                </h1>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  Desenvolvemos sites profissionais modernos e responsivos que destacam sua marca, 
                  atraem mais clientes e <em className="text-cyan-400">impulsionam suas vendas</em> com 
                  design otimizado e performance ultra-rápida garantida.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-cyan-400">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-cyan-400 text-black hover:bg-cyan-300 text-lg px-8">
                  Solicitar Orçamento
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black text-lg px-8">
                  Ver Nossos Serviços
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={heroImage} 
                  alt="Site Master Solutions - Profissional" 
                  className="w-full rounded-2xl shadow-2xl"
                />
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Sites Profissionais
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-2xl blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-16 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30 mb-4">
              🌟 Nossos Serviços
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Como Nossos <span className="text-cyan-400">Sites Profissionais</span> Impulsionam seu 
              Negócio Digital
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Desenvolvemos sites modernos e responsivos que destacam sua marca no mercado digital, 
              aumentam sua <em className="text-cyan-400">credibilidade online</em> e convertem visitantes em 
              <strong className="text-white"> clientes fiéis</strong> através de estratégias comprovadas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Design e Desenvolvimento <span className="text-cyan-400">Sob Medida</span> para 
                Maximizar suas Conversões
              </h3>
              <p className="text-lg text-gray-300 mb-8">
                Nossos sites são desenvolvidos especificamente para seu negócio, compreendendo suas 
                necessidades, produtos e processos para oferecer uma <em className="text-cyan-400">experiência única e otimizada</em> que 
                converte visitantes em clientes qualificados.
              </p>
            </div>
            <div className="relative">
              <img 
                src={servicesImage} 
                alt="Site Master Solutions Services" 
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-cyan-400/20 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                  <p className="text-gray-300">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30 mb-4">
              Portfólio & Exemplos
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Projetos Que Transformam <span className="text-cyan-400">Negócios</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Conheça alguns dos nossos trabalhos e veja como criamos soluções digitais 
              personalizadas que geram resultados reais para nossos clientes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-blue-400/20 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <Badge className="bg-blue-400/20 text-blue-400 border-blue-400/30 mb-4">Saúde</Badge>
                <h3 className="text-2xl font-bold text-white mb-4">Clínica Odontológica</h3>
                <p className="text-gray-300 mb-6">
                  Site completo para clínica odontológica com agendamento online, galeria de casos e 
                  informações sobre tratamentos.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline" className="border-blue-400/30 text-blue-400">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Agendamento Online
                  </Badge>
                  <Badge variant="outline" className="border-blue-400/30 text-blue-400">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Galeria de Casos
                  </Badge>
                  <Badge variant="outline" className="border-blue-400/30 text-blue-400">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Blog Profissional
                  </Badge>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-400 text-white">
                  Ver Site ao Vivo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-green-400" />
                </div>
                <Badge className="bg-green-400/20 text-green-400 border-green-400/30 mb-4">Jurídico</Badge>
                <h3 className="text-2xl font-bold text-white mb-4">Escritório de Advocacia</h3>
                <p className="text-gray-300 mb-6">
                  Plataforma profissional para escritório de advocacia com áreas de atuação, equipe e 
                  sistema de consultas.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline" className="border-green-400/30 text-green-400">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Áreas de Atuação
                  </Badge>
                  <Badge variant="outline" className="border-green-400/30 text-green-400">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Equipe Especializada
                  </Badge>
                  <Badge variant="outline" className="border-green-400/30 text-green-400">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Consulta Online
                  </Badge>
                </div>
                <Button className="bg-green-500 hover:bg-green-400 text-white">
                  Ver Site ao Vivo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Segments */}
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Atendemos <span className="text-cyan-400">Qualquer Segmento</span>
            </h3>
            <p className="text-lg text-gray-300 mb-8">
              Não importa o seu ramo de atuação, criamos soluções digitais personalizadas que se 
              adaptam perfeitamente às necessidades do seu negócio.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {segments.map((segment, index) => (
              <div key={index} className="text-center p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300">
                <segment.icon className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <span className="text-white text-sm">{segment.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-16 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30 mb-4">
              ⭐ Depoimentos
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              O que nossos <span className="text-cyan-400">Clientes Falam</span> sobre nós
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto">
              Mais de 500 empresas já transformaram seus resultados com nossos sites. Veja os depoimentos 
              reais de quem já vive essa transformação.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {stats.slice(0, 3).map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  {index === 0 && <Target className="w-8 h-8 text-cyan-400" />}
                  {index === 1 && <Star className="w-8 h-8 text-cyan-400" />}
                  {index === 2 && <Clock className="w-8 h-8 text-cyan-400" />}
                </div>
                <div className="text-3xl font-bold text-cyan-400 mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white">{testimonial.name}</div>
                        <div className="text-sm text-gray-400">{testimonial.company}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-cyan-400">{testimonial.metric}</div>
                        <div className="text-xs text-gray-400">{testimonial.metricLabel}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Card className="bg-white/5 border-white/10 max-w-4xl mx-auto">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-xl text-gray-300 mb-6 italic">
                  "A Site Master Solutions transformou completamente nossa presença digital. Em 6 meses, 
                  saímos de uma empresa local para atender clientes em todo o país. O ROI foi incrível!"
                </p>
                <div className="text-center">
                  <div className="font-bold text-white text-lg">Marina Santos</div>
                  <div className="text-gray-400">CEO, Santos Consultoria</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30 mb-4">
                Sobre Nós
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Conheça a <span className="text-cyan-400">Site Master Solutions</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                Transformamos ideias em soluções digitais inovadoras que impulsionam o crescimento do seu negócio. 
                Com anos de experiência e uma paixão pela excelência, criamos <em className="text-cyan-400">sites que não apenas impressionam</em>, 
                mas geram resultados reais e mensuráveis.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {companyStats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="text-2xl font-bold text-cyan-400">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Nossa História</h3>
                  <p className="text-gray-300">
                    A Site Master Solutions nasceu da percepção de que muitas empresas ainda não exploravam 
                    todo o potencial do mundo digital. Fundada com o propósito de democratizar o acesso a 
                    soluções web de alta qualidade, começamos pequenos mas com grandes ambições.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Nossa Visão</h3>
                  <p className="text-gray-300">
                    Ser a referência em desenvolvimento web, conhecidos não apenas pela qualidade técnica, 
                    mas pelo impacto real que causamos nos negócios dos nossos clientes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Values */}
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Nossos <span className="text-cyan-400">Valores</span>
            </h3>
            <p className="text-lg text-gray-300 mb-8">
              Os princípios que norteiam cada projeto e garantem a excelência em tudo que fazemos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-cyan-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3">{value.title}</h4>
                  <p className="text-gray-300 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Mission */}
          <div className="text-center mt-16">
            <Card className="bg-gradient-to-r from-cyan-400/10 to-blue-400/10 border-cyan-400/30 max-w-4xl mx-auto">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Nossa Missão</h3>
                <p className="text-xl text-gray-300 italic">
                  "Empoderar empresas através de soluções digitais excepcionais, criando experiências web que 
                  não apenas atendem, mas superam as expectativas, gerando crescimento sustentável e sucesso 
                  duradouro para nossos parceiros de negócio."
                </p>
                <Button className="bg-cyan-400 text-black hover:bg-cyan-300 mt-6">
                  Comprometidos com o seu sucesso
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-black/20">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para ter seu <span className="text-cyan-400">Site Personalizado?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Cada projeto é único, assim como o seu negócio. Desenvolvemos soluções sob medida que 
            destacam sua marca e convertem visitantes em clientes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-cyan-400 text-black hover:bg-cyan-300 text-lg px-8">
              ✨ Solicitar Orçamento Gratuito
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black text-lg px-8">
              <Phone className="w-5 h-5 mr-2" />
              Falar com Consultor
            </Button>
          </div>

          <p className="text-gray-400 mb-8">
            Junte-se a mais de 500 empresas que já transformaram seus resultados com a Site Master Solutions.
          </p>

          {/* Social Media */}
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card className="bg-green-500/10 border-green-500/30 hover:bg-green-500/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-8 h-8 text-green-400 mx-auto mb-3" />
                <h4 className="font-bold text-white mb-2">WhatsApp</h4>
                <p className="text-sm text-gray-300 mb-4">Atendimento direto</p>
                <Button className="bg-green-500 hover:bg-green-400 text-white w-full">
                  (35) 9130-9248
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-pink-500/10 border-pink-500/30 hover:bg-pink-500/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Instagram className="w-8 h-8 text-pink-400 mx-auto mb-3" />
                <h4 className="font-bold text-white mb-2">Instagram</h4>
                <p className="text-sm text-gray-300 mb-4">Siga nossos projetos</p>
                <Button className="bg-pink-500 hover:bg-pink-400 text-white w-full">
                  @sitemastersolutions
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Facebook className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <h4 className="font-bold text-white mb-2">Facebook</h4>
                <p className="text-sm text-gray-300 mb-4">Curta nossa página</p>
                <Button className="bg-blue-500 hover:bg-blue-400 text-white w-full">
                  Seguir Página
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-purple-500/10 border-purple-500/30 hover:bg-purple-500/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <h4 className="font-bold text-white mb-2">TikTok</h4>
                <p className="text-sm text-gray-300 mb-4">Conteúdo exclusivo</p>
                <Button className="bg-purple-500 hover:bg-purple-400 text-white w-full">
                  @sitemastersolution
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black/40 border-t border-white/10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
                  <span className="text-black font-bold text-sm">SM</span>
                </div>
                <span className="text-white font-bold text-xl">Site Master Solutions</span>
              </div>
              <p className="text-gray-400 mb-4">
                Criamos sites profissionais e modernos que destacam sua marca e atraem mais 
                clientes e impulsionam suas vendas no mundo digital.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Serviços</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Sites Personalizados</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">E-commerce</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Sites Responsivos</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">SEO Otimizado</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Integração WhatsApp</a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Empresa</h4>
              <div className="space-y-2">
                <a href="#sobre" className="block text-gray-400 hover:text-cyan-400 transition-colors">Sobre Nós</a>
                <a href="#depoimentos" className="block text-gray-400 hover:text-cyan-400 transition-colors">Depoimentos</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Cases de Sucesso</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">FAQ</a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Suporte</h4>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Suporte WhatsApp</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Política de Privacidade</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">Termos de Uso</a>
                <a href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">LGPD</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Site Master Solutions. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                🔒 Dados protegidos por LGPD
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                🔐 SSL Secure
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
