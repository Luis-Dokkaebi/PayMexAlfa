// Single source of truth for the 13 Pay Mex Alfa startups.
// Used as UI fallback when Supabase is not configured and to generate supabase/schema.sql seed.

export type MacroCategory = "Core HFT" | "Quant Alpha" | "Risk & Silicio" | "Spin-Off B2B";
export type IntegrationType = "API Key" | "Bare-Metal SDK" | "Managed Account" | "Joint Spin-Off";
export type PriorityTier = 1 | 2 | 3;

export interface Startup {
  id: number;
  slug: string;
  code_name: string;
  category: MacroCategory;
  sub_category: string;
  priority_tier: PriorityTier;
  tagline: string;
  what_it_is: string;
  physics_math_core: string;
  math_model: string;
  architecture: string[];
  tech_stack: string[];
  problem_solved_for_bitinvestment: string;
  integration_steps: string[];
  design_target: string;
  revenue_model: string;
  arr_year1_est: string;
  arr_year3_est: string;
  arr_year1_low_usd: number;
  arr_year1_high_usd: number;
  arr_year3_low_usd: number;
  arr_year3_high_usd: number;
  integration_type: IntegrationType;
}

export const PRIORITY_TIER_LABELS: Record<PriorityTier, string> = {
  1: "Nivel 1 · Impacto Directo PnL",
  2: "Nivel 2 · Ventaja Cuantitativa",
  3: "Nivel 3 · Infraestructura & Spin-Off",
};

export const STARTUPS: readonly Startup[] = [
  {
    id: 1,
    slug: "daq-chain",
    code_name: "DAQ-Chain",
    category: "Risk & Silicio",
    sub_category: "Silicio & Latencia",
    priority_tier: 3,
    tagline: "Ves la transacción pendiente antes que el resto del mercado.",
    what_it_is:
      "Pipeline de adquisición de datos de mempools y libros de órdenes L3 con latencia sub-milisegundo sin garbage collection.",
    physics_math_core:
      "Arquitectura de adquisición de datos heredada de física experimental de altas energías: triggers en cascada, buffers lock-free y cero copias entre etapas.",
    math_model:
      "t_total = t_nic + t_decode + t_normalize + t_dispatch\nLittle: L = λ · W  →  W_max = L_buffer / λ_peak\nRing buffer SPSC: sin locks, sin malloc en hot path",
    architecture: [
      "Ingesta kernel-bypass (AF_XDP / io_uring) desde nodos propios y relays de mempool.",
      "Decodificación zero-copy de transacciones y deltas L3 sobre buffers pre-asignados.",
      "Ring buffers SPSC lock-free entre etapas; cero asignaciones de memoria en el hot path.",
      "Publicación por shared memory local o gRPC streaming binario hacia la mesa.",
    ],
    tech_stack: ["C++20", "Rust", "Zero-Copy Memory", "io_uring", "SIMD"],
    problem_solved_for_bitinvestment:
      "Ver las transacciones pendientes antes que el resto del mercado. Cada milisegundo de visibilidad adicional sobre el mempool es información que hoy capturan otros.",
    integration_steps: [
      "Emisión de API key institucional y whitelisting de IPs.",
      "Suscripción a feeds (mempool EVM, L3 de CEX seleccionados) vía gRPC streaming.",
      "Opción co-location: SDK local con shared memory para latencia mínima.",
    ],
    design_target: "Objetivo de diseño: p99 ingesta-a-publicación < 250 µs",
    revenue_model: "Suscripción API institucional por feed y por nivel de latencia.",
    arr_year1_est: "$360K–$720K",
    arr_year3_est: "$2.4M–$4.8M",
    arr_year1_low_usd: 360000,
    arr_year1_high_usd: 720000,
    arr_year3_low_usd: 2400000,
    arr_year3_high_usd: 4800000,
    integration_type: "API Key",
  },
  {
    id: 2,
    slug: "bellmanflow",
    code_name: "BellmanFlow",
    category: "Core HFT",
    sub_category: "Core HFT & Grafos",
    priority_tier: 1,
    tagline: "Alfa puro sin riesgo direccional, capturado en microsegundos.",
    what_it_is:
      "Enrutador atómico multi-DEX que detecta ciclos de arbitraje rentable descontando el costo exacto de gas y slippage antes de emitir la transacción.",
    physics_math_core:
      "Teoría de grafos dinámicos: el mercado es un grafo dirigido ponderado donde un ciclo negativo en espacio logarítmico es una ganancia libre de riesgo direccional.",
    math_model:
      "w(i,j) = −ln( r_ij · (1 − f_ij) ) + c_gas / V\nArbitraje ⇔ ∃ ciclo C : Σ_{(i,j)∈C} w(i,j) < 0\nSlippage AMM: Δy = (y · Δx · (1−f)) / (x + Δx · (1−f))",
    architecture: [
      "Grafo de liquidez actualizado incrementalmente con cada bloque y cada evento de pool.",
      "Bellman-Ford modificado con relajación acotada por profundidad y poda por liquidez mínima.",
      "Simulación exacta de slippage por curva AMM y costo de gas antes de firmar.",
      "Emisión atómica (todo o nada) vía bundles privados para eliminar riesgo de ejecución parcial.",
    ],
    tech_stack: ["Rust", "Grafos Dinámicos", "Bellman-Ford Modificado", "Bundles privados"],
    problem_solved_for_bitinvestment:
      "Alfa puro sin riesgo direccional. Cada ciclo detectado ya descuenta gas y slippage: si no es rentable neto, no se emite.",
    integration_steps: [
      "Conexión vía API key de solo trading o wallet de ejecución dedicada con límites.",
      "Definición de universo de DEX, pares y tamaño máximo por ciclo.",
      "Liquidación periódica de revenue share sobre PnL neto realizado.",
    ],
    design_target: "Objetivo de diseño: detección-a-emisión < 100 µs",
    revenue_model: "Revenue share 15%–25% sobre PnL neto + componente por volumen.",
    arr_year1_est: "$800K–$1.8M",
    arr_year3_est: "$5.5M–$12M",
    arr_year1_low_usd: 800000,
    arr_year1_high_usd: 1800000,
    arr_year3_low_usd: 5500000,
    arr_year3_high_usd: 12000000,
    integration_type: "API Key",
  },
  {
    id: 3,
    slug: "muonshield-mev",
    code_name: "MuonShield (MEV)",
    category: "Core HFT",
    sub_category: "Protección de Ejecución",
    priority_tier: 1,
    tagline: "5 a 30 bps de vuelta en cada bloque grande ejecutado.",
    what_it_is:
      "Escudo institucional que fragmenta y oculta órdenes grandes antes de tocar el mempool público para neutralizar ataques sandwich y front-running.",
    physics_math_core:
      "Como un blindaje de muones: la orden atraviesa el mercado sin dejar traza explotable. Teoría de ejecución óptima + enrutamiento privado.",
    math_model:
      "Orden X → n hijos {x_k}, Σ x_k = X\nRestricción anti-sandwich: x_k ≤ θ · L_pool(t_k)\nmin E[costo] = Σ_k [ η · x_k² / τ + MEV(x_k, canal_k) ]",
    architecture: [
      "Fragmentación de órdenes grandes en hijos de tamaño no explotable según profundidad del pool.",
      "Enrutamiento por canales privados (relays / builders) sin exposición al mempool público.",
      "Aleatorización temporal y de ruta para impedir reconstrucción de la orden madre.",
      "Reporte post-trade de bps ahorrados vs. ejecución pública simulada.",
    ],
    tech_stack: ["Rust", "Enrutamiento Privado", "Criptografía", "Bundles"],
    problem_solved_for_bitinvestment:
      "Ahorro inmediato de 5 a 30 bps en cada bloque grande ejecutado. El sandwich es un impuesto invisible: MuonShield lo elimina y lo mide.",
    integration_steps: [
      "Endpoint de ejecución protegida: misma orden, nueva ruta.",
      "Política por tamaño: órdenes sobre umbral se enrutan automáticamente.",
      "Reporte de ahorro por orden para auditoría de la mesa.",
    ],
    design_target: "Objetivo de diseño: 0 sandwiches detectables en órdenes protegidas",
    revenue_model: "2–5 bps sobre volumen protegido.",
    arr_year1_est: "$500K–$1.2M",
    arr_year3_est: "$4.0M–$9.0M",
    arr_year1_low_usd: 500000,
    arr_year1_high_usd: 1200000,
    arr_year3_low_usd: 4000000,
    arr_year3_high_usd: 9000000,
    integration_type: "API Key",
  },
  {
    id: 4,
    slug: "fattail-riskos",
    code_name: "FatTail RiskOS",
    category: "Risk & Silicio",
    sub_category: "Riesgo & Física Estadística",
    priority_tier: 1,
    tagline: "Corta exposición antes de la cascada, no después.",
    what_it_is:
      "Motor de cálculo de VaR y Expected Shortfall calibrado para distribuciones de colas pesadas (fat tails) y cisnes negros en mercados 24/7.",
    physics_math_core:
      "Física estadística y teoría de valores extremos: las colas de cripto son leyes de potencia, no campanas de Gauss.",
    math_model:
      "ES_α = E[ L | L > VaR_α ]\nCola GPD: F(x) = 1 − (1 + ξ · x / β)^(−1/ξ)\nHill: ξ̂ = (1/k) · Σ_{i=1..k} ln( X_(i) / X_(k+1) )",
    architecture: [
      "Ajuste continuo de colas por Peaks-Over-Threshold y estimador de Hill por activo.",
      "Expected Shortfall de portafolio con cópulas de cola para dependencia extrema.",
      "Reglas de corte automático de exposición cuando ES supera el presupuesto de riesgo.",
      "Histogramación y análisis estadístico con ROOT para auditoría reproducible.",
    ],
    tech_stack: ["ROOT", "C++", "Rust", "EVT"],
    problem_solved_for_bitinvestment:
      "Corta exposición automáticamente antes de cascadas de liquidación, donde los modelos gaussianos fallan.",
    integration_steps: [
      "Lectura de posiciones vía API key de solo lectura.",
      "Definición de presupuesto de riesgo (ES 97.5%) por libro y por estrategia.",
      "Webhooks de alerta o corte automático vía API de trading.",
    ],
    design_target: "Objetivo de diseño: recálculo de ES de portafolio < 5 ms",
    revenue_model: "Licencia empresarial anual.",
    arr_year1_est: "$450K–$900K",
    arr_year3_est: "$3.0M–$6.0M",
    arr_year1_low_usd: 450000,
    arr_year1_high_usd: 900000,
    arr_year3_low_usd: 3000000,
    arr_year3_high_usd: 6000000,
    integration_type: "Bare-Metal SDK",
  },
  {
    id: 5,
    slug: "ou-statarb",
    code_name: "OU-StatArb",
    category: "Quant Alpha",
    sub_category: "Quant Alpha (Managed API)",
    priority_tier: 1,
    tagline: "Retorno delta-neutral, conectado directo a sus cuentas. Sin custodia.",
    what_it_is:
      "Motor de pairs trading estadístico que separa fluctuaciones térmicas normales de rupturas estructurales de correlación.",
    physics_math_core:
      "Proceso de Ornstein-Uhlenbeck: el spread de un par cointegrado se comporta como una partícula en un potencial armónico con ruido térmico.",
    math_model:
      "dX_t = θ · (μ − X_t) dt + σ dW_t\nVida media: t½ = ln 2 / θ    σ_eq = σ / √(2θ)\nSeñal: z = (X_t − μ) / σ_eq  →  entra |z| > z_in, sale |z| < z_out",
    architecture: [
      "Selección de pares por cointegración (Engle-Granger / Johansen) con re-test rodante.",
      "Estimación de θ, μ, σ por máxima verosimilitud en ventana móvil.",
      "Detector de ruptura estructural: si la vida media explota, el par se desactiva.",
      "Ejecución delta-neutral vía API keys sin permiso de retiro.",
    ],
    tech_stack: ["Rust", "Procesos Ornstein-Uhlenbeck", "Cointegración"],
    problem_solved_for_bitinvestment:
      "Conectable directo a sus cuentas vía API keys sin permiso de retiro para generar retorno delta-neutral.",
    integration_steps: [
      "BitInvestment crea API keys con trading habilitado, retiros deshabilitados y whitelist de IPs.",
      "Definición de capital asignado, drawdown máximo y universo de pares.",
      "Performance fee sobre High-Water Mark, liquidado mensual o trimestralmente.",
    ],
    design_target: "Objetivo de diseño: correlación con BTC |ρ| < 0.15",
    revenue_model: "Esquema institucional 2/20 (Performance Fee sobre High-Water Mark).",
    arr_year1_est: "$600K–$1.5M",
    arr_year3_est: "$4.5M–$10M",
    arr_year1_low_usd: 600000,
    arr_year1_high_usd: 1500000,
    arr_year3_low_usd: 4500000,
    arr_year3_high_usd: 10000000,
    integration_type: "Managed Account",
  },
  {
    id: 6,
    slug: "kellysilicon",
    code_name: "KellySilicon",
    category: "Risk & Silicio",
    sub_category: "Silicio & Optimización",
    priority_tier: 2,
    tagline: "Tamaño de posición óptimo recalculado en cada tick.",
    what_it_is:
      "Coprocesador matemático que recalcula matrices de covarianza y el Criterio de Kelly fraccional en microsegundos tras cada tick.",
    physics_math_core:
      "Teoría de la información aplicada al crecimiento del capital: maximizar E[ln W] sin cruzar la frontera de ruina.",
    math_model:
      "Σ_t = λ · Σ_{t−1} + (1 − λ) · r_t r_tᵀ   (EWMA)\nf* = Σ⁻¹ (μ − r_f · 1)\nf_aplicado = c · f*,  c ∈ [0.25, 0.5]",
    architecture: [
      "Actualización rank-1 de covarianza por tick, vectorizada con AVX-512.",
      "Inversión incremental (Sherman-Morrison) en lugar de inversión completa.",
      "Shrinkage de Ledoit-Wolf para estabilidad numérica con muchos activos.",
      "SDK embebible en el proceso de la estrategia: sin saltos de red.",
    ],
    tech_stack: ["Rust", "SIMD", "AVX-512"],
    problem_solved_for_bitinvestment:
      "Maximiza el interés compuesto del portafolio sin sobreapalancarse en picos de volatilidad.",
    integration_steps: [
      "SDK nativo (Rust / C ABI) enlazado en el motor de la mesa.",
      "Feed de retornos por tick; salida: fracción óptima por activo.",
      "Licencia por nodo de cómputo.",
    ],
    design_target: "Objetivo de diseño: actualización 100×100 < 20 µs",
    revenue_model: "Licencia SDK por nodo.",
    arr_year1_est: "$300K–$600K",
    arr_year3_est: "$1.8M–$3.6M",
    arr_year1_low_usd: 300000,
    arr_year1_high_usd: 600000,
    arr_year3_low_usd: 1800000,
    arr_year3_high_usd: 3600000,
    integration_type: "Bare-Metal SDK",
  },
  {
    id: 7,
    slug: "regimenet",
    code_name: "RegimeNet",
    category: "Quant Alpha",
    sub_category: "Detección de Fase",
    priority_tier: 2,
    tagline: "Apaga la estrategia equivocada antes de que cueste el trimestre.",
    what_it_is:
      "Clasificador en tiempo real de transiciones de fase en la volatilidad que apaga o muta estrategias según la \"temperatura\" del mercado.",
    physics_math_core:
      "Transiciones de fase: el mercado cambia de estado (tendencia, lateral, crisis) como la materia cambia de fase. La volatilidad es la temperatura.",
    math_model:
      "GARCH(1,1): σ²_t = ω + α · ε²_{t−1} + β · σ²_{t−1}\nRégimen: P(s_t = k | F_t) vía HMM + red ligera\nAcción: estrategia_j activa ⇔ P(s_t ∈ S_j) > p_min",
    architecture: [
      "Features: volatilidad GARCH, volatilidad realizada, microestructura y funding.",
      "Red neuronal ligera (inferencia < 1 ms en CPU) sobre posterior de HMM.",
      "Motor de reglas que activa, desactiva o re-parametriza estrategias por régimen.",
      "Histórico de régimen para atribución de PnL.",
    ],
    tech_stack: ["C++", "GARCH", "Redes Neuronales Ligeras", "HMM"],
    problem_solved_for_bitinvestment:
      "Evita drawdowns al desactivar bots de tendencia cuando el mercado entra en régimen lateral turbulento.",
    integration_steps: [
      "API REST/WebSocket de régimen en tiempo real.",
      "Mapa estrategia → régimen permitido, definido por la mesa.",
      "Webhooks de cambio de fase hacia el orquestador de bots.",
    ],
    design_target: "Objetivo de diseño: señal de cambio de régimen < 1 ms tras cierre de barra",
    revenue_model: "SaaS institucional.",
    arr_year1_est: "$350K–$750K",
    arr_year3_est: "$2.2M–$4.5M",
    arr_year1_low_usd: 350000,
    arr_year1_high_usd: 750000,
    arr_year3_low_usd: 2200000,
    arr_year3_high_usd: 4500000,
    integration_type: "API Key",
  },
  {
    id: 8,
    slug: "crossborder-atomic",
    code_name: "CrossBorder Atomic",
    category: "Quant Alpha",
    sub_category: "Liquidez Institucional B2B",
    priority_tier: 1,
    tagline: "Spread cambiario limpio en flujo corporativo LatAm, sin riesgo direccional.",
    what_it_is:
      "Mesa algorítmica de compensación instantánea que captura diferenciales cambiarios (USD/MXN/USDT) en flujos corporativos de alto volumen.",
    physics_math_core:
      "Arbitraje triangular entre rieles fiat y stablecoin con cobertura delta-neutral instantánea.",
    math_model:
      "S_impl(USD/MXN) = P(USDT/MXN) / P(USDT/USD)\nbase = S_impl − S_spot\nOpera ⇔ |base| > c_rieles + c_cobertura + c_riesgo\nΔ_neto = 0 en cada liquidación",
    architecture: [
      "Cotización continua USD/MXN/USDT en rieles bancarios, OTC y exchanges.",
      "Compensación de flujos corporativos opuestos antes de tocar el mercado.",
      "Cobertura delta-neutral inmediata del remanente.",
      "Liquidación sobre stablecoins con conciliación automática.",
    ],
    tech_stack: ["Rust", "Rieles Stablecoins", "Cobertura Delta-Neutral"],
    problem_solved_for_bitinvestment:
      "Expansión inmediata hacia liquidez institucional en Latinoamérica sin riesgo direccional.",
    integration_steps: [
      "Cuenta gestionada con capital de liquidez asignado por BitInvestment.",
      "Límites de inventario por par y por contraparte.",
      "Reparto del spread capturado según estructura acordada.",
    ],
    design_target: "Objetivo de diseño: 15–40 bps de spread limpio por operación",
    revenue_model: "Captura de 15–40 bps de spread limpio.",
    arr_year1_est: "$1.2M–$2.5M",
    arr_year3_est: "$8.0M–$18M",
    arr_year1_low_usd: 1200000,
    arr_year1_high_usd: 2500000,
    arr_year3_low_usd: 8000000,
    arr_year3_high_usd: 18000000,
    integration_type: "Managed Account",
  },
  {
    id: 9,
    slug: "volsurface-engine",
    code_name: "VolSurface Engine",
    category: "Quant Alpha",
    sub_category: "Derivados & Opciones",
    priority_tier: 2,
    tagline: "La distorsión entre vencimientos, detectada antes que el resto de la mesa.",
    what_it_is:
      "Generador en tiempo real de superficies de volatilidad implícita para opciones cripto (Deribit y on-chain) detectando distorsiones entre vencimientos.",
    physics_math_core:
      "Cálculo estocástico y parametrización libre de arbitraje de la superficie de volatilidad.",
    math_model:
      "SVI: w(k) = a + b · ( ρ(k − m) + √((k − m)² + σ²) )\nCalendario sin arbitraje: ∂w/∂T ≥ 0\nMariposa: g(k) ≥ 0  (densidad no negativa)",
    architecture: [
      "Ingesta de cadenas de opciones de Deribit y venues on-chain.",
      "Calibración SVI / SSVI por vencimiento en tiempo real.",
      "Detector de violaciones de calendario y mariposa con score de distorsión.",
      "Exportación de superficie y señales por API.",
    ],
    tech_stack: ["C++", "Rust", "Cálculo Estocástico", "SVI"],
    problem_solved_for_bitinvestment: "Arbitraje milimétrico de volatilidad en mesas de derivados.",
    integration_steps: [
      "API key de suscripción por mesa de opciones.",
      "Streaming de superficie + alertas de distorsión.",
      "Opcional: ejecución vía API de Deribit con keys sin retiro.",
    ],
    design_target: "Objetivo de diseño: recalibración completa de superficie < 10 ms",
    revenue_model: "Suscripción para mesas de opciones.",
    arr_year1_est: "$400K–$850K",
    arr_year3_est: "$2.5M–$5.0M",
    arr_year1_low_usd: 400000,
    arr_year1_high_usd: 850000,
    arr_year3_low_usd: 2500000,
    arr_year3_high_usd: 5000000,
    integration_type: "API Key",
  },
  {
    id: 10,
    slug: "antioverfit-lab",
    code_name: "AntiOverfit Lab",
    category: "Quant Alpha",
    sub_category: "Validación Experimental",
    priority_tier: 2,
    tagline: "Si no sobrevive fuera de muestra, no toca capital real.",
    what_it_is:
      "Entorno de backtesting de grado científico que audita estrategias bajo escepticismo experimental para eliminar el sobreajuste antes de poner capital real.",
    physics_math_core:
      "Escepticismo experimental: cada backtest es un experimento con riesgo de sesgo de selección. Se corrige como en un laboratorio de física.",
    math_model:
      "CPCV: N grupos, k de prueba → φ = (k / N) · C(N, k) trayectorias\nDSR = Φ( (SR − SR₀) · √(T − 1) / √(1 − γ₃ · SR + ((γ₄ − 1)/4) · SR²) )\nPurga + embargo para evitar fuga de información",
    architecture: [
      "Validación cruzada combinatoria purgada (CPCV) con embargo temporal.",
      "Deflated Sharpe Ratio y Probability of Backtest Overfitting por estrategia.",
      "Análisis y reporte reproducible con ROOT.",
      "Dictamen go / no-go antes de asignar capital.",
    ],
    tech_stack: ["ROOT", "C++", "Validación Cruzada Purgada (CPCV)"],
    problem_solved_for_bitinvestment:
      "Garantiza que las estrategias desplegadas sobrevivan fuera de muestra (out-of-sample).",
    integration_steps: [
      "Carga de señales o código de estrategia en entorno aislado.",
      "Ejecución CPCV + DSR + PBO.",
      "Reporte de auditoría firmado con dictamen.",
    ],
    design_target: "Objetivo de diseño: PBO reportado para el 100% de estrategias auditadas",
    revenue_model: "Auditorías y licenciamiento de entorno.",
    arr_year1_est: "$250K–$550K",
    arr_year3_est: "$1.5M–$3.2M",
    arr_year1_low_usd: 250000,
    arr_year1_high_usd: 550000,
    arr_year3_low_usd: 1500000,
    arr_year3_high_usd: 3200000,
    integration_type: "Bare-Metal SDK",
  },
  {
    id: 11,
    slug: "defi-stress-twin",
    code_name: "DeFi Stress-Twin",
    category: "Risk & Silicio",
    sub_category: "Simulación de Sistemas Complejos",
    priority_tier: 2,
    tagline: "La cascada de liquidaciones, simulada antes de que ocurra en cadena.",
    what_it_is:
      "Gemelo digital que simula cascadas de liquidación en protocolos de crédito (Aave, Compound) antes de que ocurran en la blockchain.",
    physics_math_core:
      "Sistemas complejos y modelado basado en agentes: cada posición apalancada es un agente; la cascada es una reacción en cadena.",
    math_model:
      "HF_i = Σ_j ( C_ij · P_j · LT_j ) / D_i\nLiquidación ⇔ HF_i < 1\nImpacto: ΔP_j = −λ_j · Σ_i Q_liq,ij  →  re-evalúa HF hasta punto fijo",
    architecture: [
      "Espejo del estado on-chain de posiciones en protocolos de crédito.",
      "Simulación de shocks de precio y propagación por agentes hasta punto fijo.",
      "Mapa de liquidaciones esperadas por nivel de precio.",
      "Alertas de liquidez extrema y oportunidades de liquidación institucional.",
    ],
    tech_stack: ["Rust", "Modelado Basado en Agentes"],
    problem_solved_for_bitinvestment:
      "Anticipación a eventos de liquidez extrema y oportunidades de liquidación institucional.",
    integration_steps: [
      "API de mapa de liquidaciones y escenarios de estrés.",
      "Alertas por umbral de volumen en riesgo.",
      "Contrato de monitoreo continuo.",
    ],
    design_target: "Objetivo de diseño: escenario completo de estrés < 1 s por bloque",
    revenue_model: "Contratos de monitoreo continuo.",
    arr_year1_est: "$300K–$700K",
    arr_year3_est: "$2.0M–$4.5M",
    arr_year1_low_usd: 300000,
    arr_year1_high_usd: 700000,
    arr_year3_low_usd: 2000000,
    arr_year3_high_usd: 4500000,
    integration_type: "API Key",
  },
  {
    id: 12,
    slug: "hardwarealpha-fpga",
    code_name: "HardwareAlpha FPGA",
    category: "Core HFT",
    sub_category: "Cómputo Bare-Metal",
    priority_tier: 3,
    tagline: "Cotizar contra los market makers más rápidos del mundo.",
    what_it_is:
      "Aceleración crítica para mesas de market making que necesitan cotizar spreads milimétricos sin penalización por inventario.",
    physics_math_core:
      "Control óptimo estocástico de inventario implementado directamente en lógica de hardware.",
    math_model:
      "Avellaneda-Stoikov:\nr = s − q · γ · σ² · (T − t)\nδ_total = γ · σ² · (T − t) + (2/γ) · ln(1 + γ/κ)",
    architecture: [
      "Parsing de feeds y lógica de cotización en FPGA (tick-to-trade en hardware).",
      "Control de inventario Avellaneda-Stoikov con parámetros actualizados desde CPU.",
      "Integración en co-location con el venue.",
      "Kill-switch en hardware por límites de inventario y pérdida.",
    ],
    tech_stack: ["C++", "Rust", "Integración FPGA / Colocation"],
    problem_solved_for_bitinvestment:
      "Competitividad directa contra los market makers más rápidos del mundo.",
    integration_steps: [
      "Evaluación de venues y co-location disponibles.",
      "Despliegue de infraestructura dedicada.",
      "Licencia de infraestructura + soporte de operación.",
    ],
    design_target: "Objetivo de diseño: tick-to-trade sub-microsegundo en hardware",
    revenue_model: "Licencias de infraestructura dedicada.",
    arr_year1_est: "$500K–$1.1M",
    arr_year3_est: "$3.5M–$7.5M",
    arr_year1_low_usd: 500000,
    arr_year1_high_usd: 1100000,
    arr_year3_low_usd: 3500000,
    arr_year3_high_usd: 7500000,
    integration_type: "Bare-Metal SDK",
  },
  {
    id: 13,
    slug: "evoalpha-foundry",
    code_name: "EvoAlpha Foundry",
    category: "Spin-Off B2B",
    sub_category: "Spin-Off B2B & Alpha Mining",
    priority_tier: 3,
    tagline: "El vehículo del Spin-Off: toda la infraestructura, empaquetada y vendible.",
    what_it_is:
      "Fábrica autónoma de factores alfa y vehículo principal del Spin-Off para vender toda esta infraestructura empaquetada a fondos medianos sin físicos ni desarrolladores bare-metal.",
    physics_math_core:
      "Algoritmos genéticos evolutivos: los factores alfa compiten, mutan y se recombinan; solo sobreviven los que resisten validación fuera de muestra.",
    math_model:
      "IC_t = corr( α_t, r_{t+1} )    IR_IC = mean(IC) / std(IC)\nFitness = IR_IC − λ · complejidad − μ · turnover\nSupervivencia ⇔ DSR > umbral (vía AntiOverfit Lab)",
    architecture: [
      "Gramática de factores y motor evolutivo distribuido.",
      "Filtro de supervivencia con CPCV y Deflated Sharpe (AntiOverfit Lab).",
      "Empaquetado multi-tenant de los 13 motores como SaaS/IaaS.",
      "Panel de cliente para fondos medianos y family offices.",
    ],
    tech_stack: ["Rust", "C++", "Algoritmos Genéticos Evolutivos"],
    problem_solved_for_bitinvestment:
      "Creación de un activo SaaS/IaaS de alta valuación compartido entre BitInvestment y Pay Mex.",
    integration_steps: [
      "Term sheet de Joint Venture / Spin-Off.",
      "Aportación: BitInvestment (distribución, capital, marca) + Pay Mex (IP, ingeniería).",
      "Reparto del ARR recurrente según participación.",
    ],
    design_target: "Objetivo de diseño: cientos de fondos medianos como clientes recurrentes",
    revenue_model: "Licenciamiento B2B recurrente.",
    arr_year1_est: "$700K–$1.6M",
    arr_year3_est: "$6.0M–$14M",
    arr_year1_low_usd: 700000,
    arr_year1_high_usd: 1600000,
    arr_year3_low_usd: 6000000,
    arr_year3_high_usd: 14000000,
    integration_type: "Joint Spin-Off",
  },
];
