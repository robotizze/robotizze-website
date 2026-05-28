"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  Cpu, 
  Zap, 
  MessageSquare, 
  Code, 
  ArrowRight, 
  CheckCircle, 
  Sparkles, 
  Mail, 
  Layers, 
  ShieldCheck, 
  Database,
  Terminal,
  Send,
  User,
  Activity,
  QrCode,
  CreditCard,
  Lock,
  Check,
  Loader2,
  Phone,
  ArrowLeft,
  Copy,
  ExternalLink,
  Shield,
  Coins,
  DollarSign,
  ChevronRight,
  ChevronLeft,
  Presentation,
  CheckSquare,
  FileText,
  MousePointerClick
} from "lucide-react";

interface Message {
  sender: "user" | "bot" | "system";
  text: string;
  time: string;
  isCustomButton?: boolean;
}

export default function Home() {
  // Mode Selection: Main Landing vs Presentation Slides
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Navigation & Interactive States for WhatsApp Demo
  const [chatState, setChatState] = useState<"chat" | "checkout" | "uazapi" | "success">("chat");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);
  
  // Credit Card Form State
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // WhatsApp simulation states
  const [messages, setMessages] = useState<Message[]>([
    { 
      sender: "bot", 
      text: "Olá! Bem-vindo à Robotizze. Sou o Agente de IA Cognitivo integrado à nossa API ultrarrápida. Eu posso automatizar o seu atendimento, agendar reuniões, responder FAQs e qualificar seus leads no WhatsApp 24 horas por dia.", 
      time: "09:41" 
    },
    {
      sender: "bot",
      text: "Envie qualquer mensagem abaixo para testar meu raciocínio cognitivo!",
      time: "09:41"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasSentFirstMsg, setHasSentFirstMsg] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Presentation slides definition
  const slides = [
    {
      id: 0,
      title: "A Quinta Onda",
      subtitle: "A Evolução da Tecnologia e a Era dos Agentes de IA Cognitivos",
      topic: "CONCEITO E INTRODUÇÃO"
    },
    {
      id: 1,
      title: "Arquitetura Cognitiva",
      subtitle: "Como funcionam motores autônomos como OpenClaw e Hermes Agent",
      topic: "ENGENHARIA DE AGENTES"
    },
    {
      id: 2,
      title: "Casos Reais de Impacto",
      subtitle: "Finanças (Aquila ERP), Advocacia (LegalTech) e Medicina (HealthTech)",
      topic: "APLICAÇÕES PRÁTICAS"
    },
    {
      id: 3,
      title: "Demonstração Ao Vivo",
      subtitle: "Onboarding de WhatsApp Real, Checkout PIX & Integração com UazAPI",
      topic: "INTERACTIVE DEMO"
    },
    {
      id: 4,
      title: "Traga Sua Empresa para a 5ª Onda",
      subtitle: "Abra os olhos do seu negócio antes que seus concorrentes façam isso",
      topic: "CONTRATAÇÃO & PARCERIA"
    }
  ];

  // Slide navigation keyboard listeners (great for presenters with clickers)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPresentationMode) return;
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentSlide(prev => Math.max(0, prev - 1));
      } else if (e.key === "Escape") {
        setIsPresentationMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPresentationMode, slides.length]);

  // Auto-scroll inside chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    const currentTime = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

    setMessages(prev => [...prev, { sender: "user", text: userText, time: currentTime }]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "Fantástico! Esse é um excelente exemplo de como posso responder de forma instantânea. Em uma integração real, eu me conecto diretamente à base de conhecimento do seu negócio (RAG) para dar respostas extremamente personalizadas e fechar vendas no piloto automático.";
      
      const lowerText = userText.toLowerCase();
      if (lowerText.includes("preço") || lowerText.includes("quanto") || lowerText.includes("custo")) {
        botResponse = "Excelente pergunta! Nosso ecossistema de agentes cognitivos é altamente escalável. A ativação rápida e conexão do seu número via UazAPI custa apenas R$ 97/mês no plano Standard. Podemos iniciar a conexão agora mesmo!";
      } else if (lowerText.includes("whatsapp") || lowerText.includes("uazapi") || lowerText.includes("conectar")) {
        botResponse = "Com a UazAPI, a conexão do seu número do WhatsApp leva menos de 30 segundos! O agente cognitivo assume os atendimentos de forma inteligente e integrada. Deseja iniciar a ativação agora?";
      }

      setMessages(prev => [
        ...prev, 
        { sender: "bot", text: botResponse, time: currentTime }
      ]);
      setIsTyping(false);

      if (!hasSentFirstMsg) {
        setHasSentFirstMsg(true);
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            { 
              sender: "system", 
              text: "⚡ Agente pronto para implantação! Você pode conectar seu próprio número de WhatsApp para testar a IA respondendo seus clientes reais agora mesmo via UazAPI.", 
              time: currentTime,
              isCustomButton: true
            }
          ]);
        }, 1000);
      }
    }, 1500);
  };

  const handleCopyPix = () => {
    setCopiedPix(true);
    navigator.clipboard.writeText("00020126580014BR.GOV.BCB.PIX0136robotizze-uazapi-pix-activation-key520400005303986540597.005802BR5909Robotizze6009Sao Paulo620705031236304CA12");
    setTimeout(() => setCopiedPix(false), 2000);
  };

  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const handleConfirmPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setChatState("uazapi");
      }, 1500);
    }, 2000);
  };

  const [uazApiStep, setUazApiStep] = useState<"generating" | "qrcode" | "authenticating" | "syncing">("generating");
  const [connectionProgress, setConnectionProgress] = useState(0);

  useEffect(() => {
    if (chatState === "uazapi") {
      setUazApiStep("generating");
      const t1 = setTimeout(() => {
        setUazApiStep("qrcode");
      }, 2500);
      return () => clearTimeout(t1);
    }
  }, [chatState]);

  const handleScanQRCode = () => {
    setUazApiStep("authenticating");
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setConnectionProgress(progress);
      if (progress >= 50 && uazApiStep !== "syncing") {
        setUazApiStep("syncing");
      }
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setChatState("success");
        }, 800);
      }
    }, 350);
  };

  // State for Presentation Interactive Tabs
  const [activeWaveTab, setActiveWaveTab] = useState(4); // default Fifth Wave
  const [activeCaseTab, setActiveCaseTab] = useState("finance");

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 selection:bg-purple-500/30 selection:text-purple-200 relative overflow-x-hidden">
      
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />

      {/* HEADER SECTION (HIDDEN IN FULL SCREEN PRESENTATION MODE) */}
      {!isPresentationMode && (
        <header className="sticky top-0 z-50 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg shadow-purple-500/20">
                <Bot className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">
                  Robotizze
                </span>
                <p className="text-[10px] text-purple-400 font-mono tracking-widest uppercase">Automate your business</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
              <a href="#solucoes" className="transition-colors hover:text-white">Soluções</a>
              <a href="#demo-whatsapp" className="transition-colors hover:text-white font-semibold text-purple-400">WhatsApp Live</a>
              <a href="#ecossistema" className="transition-colors hover:text-white">Ecossistema</a>
              <a href="#como-funciona" className="transition-colors hover:text-white">Como Funciona</a>
            </nav>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setIsPresentationMode(true);
                  setCurrentSlide(0);
                }}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 text-sm font-semibold text-purple-300 hover:bg-purple-500 hover:text-white transition-all gap-1.5"
              >
                <Presentation className="h-4.5 w-4.5 animate-pulse" />
                Modo Palestra
              </button>
              <a 
                href="mailto:samir@robotizze.us"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-purple-500/10 transition-all hover:shadow-purple-500/20 hover:scale-[1.02]"
              >
                Falar com Samir
              </a>
            </div>
          </div>
        </header>
      )}

      {/* ========================================================================= */}
      {/* 💻 MAIN WEBSITE VIEW (WHEN NOT IN PRESENTATION DECK MODE) */}
      {/* ========================================================================= */}
      {!isPresentationMode ? (
        <>
          {/* Hero Section */}
          <section className="relative mx-auto max-w-7xl px-6 pt-20 pb-12 text-center md:pt-28 md:pb-16">
            <div className="mx-auto max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-300 mb-8 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ativação Instantânea via UazAPI</span>
              </div>
              
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
                Ative Agentes de IA{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-purple-400 to-indigo-400">
                  no Seu WhatsApp
                </span>
              </h1>
              
              <p className="mt-6 text-lg leading-8 text-slate-400 max-w-2xl mx-auto">
                Chega de chats simulados sem graça. Experimente nossa esteira cognitiva real de onboarding: envie uma mensagem para a IA, faça o checkout rápido e integre a UazAPI no seu número em segundos!
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => {
                    setIsPresentationMode(true);
                    setCurrentSlide(0);
                  }}
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 font-bold text-white shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02] hover:shadow-purple-500/30 gap-2"
                >
                  <Presentation className="h-5 w-5" />
                  Iniciar Apresentação do Evento
                </button>
                <a 
                  href="#demo-whatsapp" 
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-xl border border-emerald-500/30 bg-[#005c4b]/10 px-8 font-bold text-emerald-400 shadow-lg transition-all hover:scale-[1.02] gap-2"
                >
                  <Phone className="h-5 w-5 animate-bounce" />
                  Conectar WhatsApp Live
                </a>
              </div>
            </div>
          </section>

          {/* INTERACTIVE SHOWCASE - THE ULTIMATE WHATSAPP DEMO PANEL */}
          <section id="demo-whatsapp" className="py-12 relative z-10 scroll-mt-24">
            <div className="mx-auto max-w-5xl px-6">
              
              <div className="text-center md:max-w-2xl md:mx-auto mb-10">
                <span className="text-xs font-semibold font-mono uppercase tracking-wider text-emerald-400">Hands-on Experience</span>
                <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
                  Painel de Ativação Robotizze
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Interaja diretamente abaixo. Envie sua primeira mensagem para desbloquear o portal de conexão UazAPI.
                </p>
              </div>

              <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-950/60 shadow-2xl overflow-hidden backdrop-blur-md">
                
                {/* Interactive State Bar / Progress */}
                <div className="bg-slate-900/80 px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${chatState === "success" ? "bg-emerald-500" : "bg-purple-500"} animate-pulse`} />
                    <span className="font-mono text-slate-400">Onboarding Status:</span>
                    <span className="font-semibold text-white uppercase tracking-wider">
                      {chatState === "chat" && "Fase 1: Conversa Cognitiva"}
                      {chatState === "checkout" && "Fase 2: Checkout Seguro"}
                      {chatState === "uazapi" && "Fase 3: Pareamento UazAPI"}
                      {chatState === "success" && "Fase 4: Ativação Completa"}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <span className={`h-1.5 w-6 rounded-full transition-colors ${chatState !== "chat" ? "bg-emerald-500" : "bg-purple-600"}`} />
                    <span className={`h-1.5 w-6 rounded-full transition-colors ${chatState === "chat" ? "bg-slate-800" : (chatState === "checkout" ? "bg-purple-600" : "bg-emerald-500")}`} />
                    <span className={`h-1.5 w-6 rounded-full transition-colors ${chatState === "uazapi" ? "bg-purple-600" : (chatState === "success" ? "bg-emerald-500" : "bg-slate-800")}`} />
                    <span className={`h-1.5 w-6 rounded-full transition-colors ${chatState === "success" ? "bg-emerald-500" : "bg-slate-800"}`} />
                  </div>
                </div>

                {/* Dynamic Interactive Frame */}
                <div className="relative min-h-[500px] flex flex-col bg-slate-950">
                  
                  <AnimatePresence mode="wait">
                    
                    {/* STATE 1: WHATSAPP SIMULATED CHAT */}
                    {chatState === "chat" && (
                      <motion.div 
                        key="chat-state"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col flex-1 h-[500px]"
                      >
                        {/* WhatsApp Mock Header */}
                        <div className="bg-[#0b141a] px-5 py-3 flex items-center justify-between border-b border-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="relative h-10 w-10 flex items-center justify-center rounded-full bg-emerald-600 text-white">
                              <Bot className="h-5 w-5" />
                              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-[#0b141a]" />
                            </div>
                            <div>
                              <h4 className="font-bold text-white text-sm">Robotizze AI (UazAPI)</h4>
                              <span className="text-[10px] text-emerald-400 font-mono">online • Agente Cognitivo</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-slate-400">
                            <Activity className="h-4 w-4 text-emerald-500" />
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-mono border border-emerald-500/20">UAZ-FAST-V2</span>
                          </div>
                        </div>

                        {/* WhatsApp Wallpaper Messages Area */}
                        <div 
                          className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#0b141a] relative"
                          style={{ 
                            backgroundImage: `url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")`,
                            backgroundBlendMode: "overlay",
                            backgroundColor: "rgba(11, 20, 26, 0.95)"
                          }}
                        >
                          {messages.map((msg, index) => (
                            <div 
                              key={index}
                              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                            >
                              {msg.sender === "system" && msg.isCustomButton ? (
                                <motion.div 
                                  initial={{ scale: 0.95, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  className="w-full max-w-md mx-auto text-center my-4 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/30 rounded-2xl p-5 backdrop-blur-md shadow-xl"
                                >
                                  <div className="flex justify-center mb-3">
                                    <div className="h-10 w-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 animate-bounce">
                                      <Zap className="h-5 w-5" />
                                    </div>
                                  </div>
                                  <h5 className="font-bold text-white text-sm">Pronto para conectar seu número?</h5>
                                  <p className="text-xs text-slate-400 mt-1 mb-4 leading-relaxed">
                                    {msg.text}
                                  </p>
                                  <button
                                    onClick={() => setChatState("checkout")}
                                    className="w-full inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-6 font-bold text-slate-950 transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/20"
                                  >
                                    <Phone className="mr-2 h-4 w-4" />
                                    Conectar Meu WhatsApp Agora
                                  </button>
                                </motion.div>
                              ) : (
                                <div className={`relative max-w-[75%] rounded-2xl px-3.5 py-2 text-sm shadow-md ${
                                  msg.sender === "user" 
                                    ? "bg-[#005c4b] text-white rounded-tr-none" 
                                    : "bg-[#202c33] text-slate-200 rounded-tl-none border border-slate-800/20"
                                }`}>
                                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                  <div className="text-[10px] text-slate-400 text-right mt-1.5 font-mono">
                                    {msg.time} {msg.sender === "user" && <span className="text-sky-400 ml-1">✓✓</span>}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}

                          {isTyping && (
                            <div className="flex justify-start">
                              <div className="bg-[#202c33] text-slate-300 rounded-2xl rounded-tl-none px-4 py-2.5 flex items-center gap-1 border border-slate-800/20">
                                <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                              </div>
                            </div>
                          )}
                          <div ref={chatEndRef} />
                        </div>

                        {/* WhatsApp Mock Input */}
                        <form onSubmit={handleSendMessage} className="p-3 bg-[#111b21] flex items-center gap-3 border-t border-slate-900">
                          <input 
                            type="text" 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder={hasSentFirstMsg ? "Agente conectado abaixo! Clique em conectar..." : "Digite uma mensagem para testar a IA..."}
                            className="flex-1 bg-[#2a3942] text-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-400"
                            disabled={chatState !== "chat" && hasSentFirstMsg}
                          />
                          <button 
                            type="submit"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-md disabled:opacity-50"
                            disabled={!inputText.trim()}
                          >
                            <Send className="h-4 w-4" />
                          </button>
                        </form>
                      </motion.div>
                    )}

                    {/* STATE 2: CHECKOUT SCREEN */}
                    {chatState === "checkout" && (
                      <motion.div 
                        key="checkout-state"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col flex-1 p-6 md:p-8"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <button 
                            onClick={() => setChatState("chat")}
                            className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                          <div>
                            <h4 className="font-bold text-white text-lg">Onboarding & Ativação</h4>
                            <p className="text-xs text-slate-400">Onboarding integrado com API UazAPI</p>
                          </div>
                        </div>

                        <div className="grid gap-6 md:grid-cols-12 flex-1">
                          <div className="md:col-span-5 border border-slate-800 bg-slate-900/30 rounded-xl p-5 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">CONEXÃO INSTANTÂNEA</span>
                              <h5 className="font-bold text-white text-base mt-2">Plano Agente Standard</h5>
                              <p className="text-xs text-slate-400 mt-1">Conecte 1 número com respostas inteligentes ilimitadas.</p>
                              
                              <div className="mt-6 space-y-3">
                                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                                  <Check className="h-4 w-4 text-emerald-500" />
                                  <span>Conexão UazAPI em 30 segundos</span>
                                </div>
                                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                                  <Check className="h-4 w-4 text-emerald-500" />
                                  <span>Treinamento da IA com seus arquivos</span>
                                </div>
                                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                                  <Check className="h-4 w-4 text-emerald-500" />
                                  <span>Painel de controle com logs de conversas</span>
                                </div>
                              </div>
                            </div>

                            <div className="pt-6 border-t border-slate-800/80 mt-6">
                              <div className="flex items-baseline justify-between">
                                <span className="text-xs text-slate-400">Mensalidade</span>
                                <div className="text-right">
                                  <span className="text-2xl font-bold text-white">R$ 97</span>
                                  <span className="text-xs text-slate-400">/mês</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="md:col-span-7 flex flex-col justify-between">
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              <button 
                                onClick={() => setPaymentMethod("pix")}
                                className={`flex items-center justify-center gap-2 h-11 rounded-xl border text-xs font-semibold transition-all ${
                                  paymentMethod === "pix" 
                                    ? "border-purple-500 bg-purple-500/10 text-white" 
                                    : "border-slate-800 bg-slate-900/30 text-slate-400 hover:text-white"
                                }`}
                              >
                                <QrCode className="h-4 w-4" />
                                Pagar com PIX
                              </button>
                              <button 
                                onClick={() => setPaymentMethod("card")}
                                className={`flex items-center justify-center gap-2 h-11 rounded-xl border text-xs font-semibold transition-all ${
                                  paymentMethod === "card" 
                                    ? "border-purple-500 bg-purple-500/10 text-white" 
                                    : "border-slate-800 bg-slate-900/30 text-slate-400 hover:text-white"
                                }`}
                              >
                                <CreditCard className="h-4 w-4" />
                                Cartão de Crédito
                              </button>
                            </div>

                            <div className="flex-1 bg-slate-900/20 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden">
                              {paymentSuccess ? (
                                <motion.div 
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-center p-6"
                                >
                                  <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                                    <CheckCircle className="h-8 w-8" />
                                  </div>
                                  <h5 className="text-white font-bold text-lg">Pagamento Aprovado!</h5>
                                  <p className="text-xs text-slate-400 mt-1 max-w-xs">Sua licença foi gerada com sucesso. Redirecionando para o pareamento UazAPI...</p>
                                </motion.div>
                              ) : null}

                              {paymentMethod === "pix" ? (
                                <div className="flex flex-col items-center justify-center text-center py-2">
                                  <div className="relative p-2.5 bg-white rounded-xl mb-4">
                                    <svg className="h-28 w-28 text-slate-950" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <rect width="100" height="100" rx="10" fill="white"/>
                                      <rect x="10" y="10" width="25" height="25" fill="black"/>
                                      <rect x="15" y="15" width="15" height="15" fill="white"/>
                                      <rect x="18" y="18" width="9" height="9" fill="black"/>
                                      <rect x="65" y="10" width="25" height="25" fill="black"/>
                                      <rect x="70" y="15" width="15" height="15" fill="white"/>
                                      <rect x="73" y="18" width="9" height="9" fill="black"/>
                                      <rect x="10" y="65" width="25" height="25" fill="black"/>
                                      <rect x="15" y="70" width="15" height="15" fill="white"/>
                                      <rect x="18" y="73" width="9" height="9" fill="black"/>
                                      <rect x="45" y="15" width="10" height="10" fill="black"/>
                                      <rect x="45" y="35" width="10" height="10" fill="black"/>
                                      <rect x="65" y="45" width="10" height="10" fill="black"/>
                                      <rect x="35" y="55" width="10" height="10" fill="black"/>
                                      <rect x="55" y="65" width="15" height="15" fill="black"/>
                                      <rect x="75" y="75" width="15" height="15" fill="black"/>
                                    </svg>
                                    <div className="absolute inset-0 border-2 border-emerald-500 rounded-xl pointer-events-none animate-pulse" />
                                  </div>
                                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 mb-3">PIX Copia e Cola disponível</span>
                                  
                                  <div className="w-full flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg p-2 mb-4">
                                    <span className="text-[10px] font-mono text-slate-500 truncate text-left flex-1 pl-1">00020126580014BR.GOV.BCB...</span>
                                    <button 
                                      onClick={handleCopyPix}
                                      className="h-8 inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-200 px-3 rounded-md transition-all shrink-0 active:scale-95"
                                    >
                                      <Copy className="h-3.5 w-3.5 text-purple-400" />
                                      {copiedPix ? "Copiado!" : "Copiar"}
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-3.5 py-1 text-left">
                                  <div className="h-28 w-full bg-gradient-to-tr from-indigo-950 via-purple-900 to-indigo-900 border border-purple-500/20 rounded-xl p-4 flex flex-col justify-between shadow-lg relative overflow-hidden">
                                    <div className="absolute top-0 right-0 h-20 w-20 bg-white/5 rounded-full blur-xl pointer-events-none" />
                                    <div className="flex justify-between items-center">
                                      <Cpu className="h-7 w-7 text-yellow-500/80" />
                                      <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase">ROBOTIZZE PRO</span>
                                    </div>
                                    <div className="space-y-1">
                                      <p className="font-mono text-sm tracking-widest text-white">
                                        {cardNumber ? cardNumber : "•••• •••• •••• ••••"}
                                      </p>
                                      <div className="flex justify-between items-center text-[9px] font-mono text-white/60">
                                        <span className="truncate max-w-[120px] uppercase">{cardName ? cardName : "NOME NO CARTÃO"}</span>
                                        <span>{cardExpiry ? cardExpiry : "MM/AA"}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="col-span-2">
                                      <input 
                                        type="text" 
                                        placeholder="Número do Cartão" 
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().substring(0, 19))}
                                        className="w-full bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-500"
                                      />
                                    </div>
                                    <div className="col-span-2">
                                      <input 
                                        type="text" 
                                        placeholder="Nome Impresso no Cartão" 
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value)}
                                        className="w-full bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-500"
                                      />
                                    </div>
                                    <div>
                                      <input 
                                        type="text" 
                                        placeholder="Validade (MM/AA)" 
                                        value={cardExpiry}
                                        onChange={(e) => setCardExpiry(e.target.value.substring(0, 5))}
                                        className="w-full bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-500"
                                      />
                                    </div>
                                    <div>
                                      <input 
                                        type="text" 
                                        placeholder="CVV" 
                                        value={cardCvv}
                                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                                        className="w-full bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-purple-500"
                                      />
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                                <Lock className="h-3 w-3 text-emerald-500" />
                                <span>Ambiente 100% Criptografado</span>
                              </div>
                              <button 
                                onClick={handleConfirmPayment}
                                disabled={isProcessingPayment}
                                className="inline-flex h-10 items-center justify-center rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-6 shadow-lg shadow-purple-500/10 transition-all disabled:opacity-50"
                              >
                                {isProcessingPayment ? (
                                  <>
                                    <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                                    Processando...
                                  </>
                                ) : (
                                  "Confirmar & Ativar UazAPI"
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* STATE 3: UAZAPI CONNECTION */}
                    {chatState === "uazapi" && (
                      <motion.div 
                        key="uazapi-state"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.35 }}
                        className="flex flex-col flex-1 p-6 md:p-8 justify-center items-center h-[500px]"
                      >
                        {uazApiStep === "generating" ? (
                          <div className="text-center space-y-4">
                            <Loader2 className="h-10 w-10 text-purple-500 animate-spin mx-auto" />
                            <div>
                              <h4 className="font-bold text-white text-base">Gerando Instância na UazAPI</h4>
                              <p className="text-xs text-slate-400 mt-1">Alocando recursos de IA e preparando túnel de autenticação rápida...</p>
                            </div>
                            <div className="w-48 h-1.5 bg-slate-900 rounded-full mx-auto overflow-hidden">
                              <div className="h-full bg-purple-600 rounded-full animate-pulse" style={{ width: "65%" }} />
                            </div>
                          </div>
                        ) : uazApiStep === "qrcode" ? (
                          <div className="grid gap-8 md:grid-cols-2 max-w-2xl w-full items-center">
                            <div className="text-left space-y-4">
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-mono">
                                <Activity className="h-3 w-3 text-emerald-400" />
                                <span>UAZAPI TUNNEL ACTIVE</span>
                              </div>
                              <div>
                                <h4 className="font-bold text-white text-lg">Conecte Seu WhatsApp</h4>
                                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                  Vincule o seu número diretamente à nossa IA em segundos sem configurações difíceis:
                                </p>
                              </div>
                              <ol className="space-y-3.5 text-xs text-slate-400">
                                <li className="flex items-start gap-2.5">
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">1</span>
                                  <span>Abra o <strong>WhatsApp</strong> no seu celular principal.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">2</span>
                                  <span>Toque em <strong>Configurações</strong> ou <strong>três pontos</strong>.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">3</span>
                                  <span>Selecione <strong>Aparelhos Conectados</strong> e escaneie o QR Code.</span>
                                </li>
                              </ol>
                            </div>

                            <div className="flex flex-col items-center justify-center">
                              <button 
                                onClick={handleScanQRCode}
                                className="relative p-4 bg-white rounded-2xl hover:scale-[1.01] active:scale-95 transition-all shadow-xl shadow-purple-500/10 group overflow-hidden"
                              >
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/40 animate-pulse" />
                                <svg className="h-36 w-36 text-slate-950" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <rect width="100" height="100" rx="10" fill="white"/>
                                  <rect x="8" y="8" width="28" height="28" fill="black"/>
                                  <rect x="13" y="13" width="18" height="18" fill="white"/>
                                  <rect x="16" y="16" width="12" height="12" fill="black"/>
                                  <rect x="64" y="8" width="28" height="28" fill="black"/>
                                  <rect x="69" y="13" width="18" height="18" fill="white"/>
                                  <rect x="72" y="16" width="12" height="12" fill="black"/>
                                  <rect x="8" y="64" width="28" height="28" fill="black"/>
                                  <rect x="13" y="69" width="18" height="18" fill="white"/>
                                  <rect x="16" y="72" width="12" height="12" fill="black"/>
                                  <rect x="40" y="12" width="10" height="10" fill="black"/>
                                  <rect x="40" y="28" width="14" height="6" fill="black"/>
                                  <rect x="45" y="40" width="10" height="10" fill="black"/>
                                  <rect x="12" y="44" width="12" height="12" fill="black"/>
                                  <rect x="64" y="44" width="28" height="8" fill="black"/>
                                  <rect x="58" y="64" width="16" height="16" fill="black"/>
                                  <rect x="80" y="64" width="12" height="12" fill="black"/>
                                  <rect x="80" y="80" width="12" height="12" fill="black"/>
                                </svg>
                              </button>
                              
                              <button 
                                onClick={handleScanQRCode}
                                className="mt-4 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors animate-pulse"
                              >
                                ⚡ Clique aqui para simular a leitura do QR Code
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center space-y-4 max-w-md">
                            <Loader2 className="h-10 w-10 text-emerald-500 animate-spin mx-auto" />
                            <div>
                              <h4 className="font-bold text-white text-base">
                                {uazApiStep === "authenticating" ? "Autenticando via UazAPI..." : "Sincronizando Mensagens & Contatos..."}
                              </h4>
                              <p className="text-xs text-slate-400 mt-1">
                                {uazApiStep === "authenticating" 
                                  ? "Validando handshake de segurança e token JWT..." 
                                  : "Montando ecossistema cognitivo e configurando webhook de recepção rápida..."
                                }
                              </p>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="w-64 h-2.5 bg-slate-900 border border-slate-800 rounded-full mx-auto overflow-hidden relative">
                                <div 
                                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full" 
                                  style={{ width: `${connectionProgress}%` }}
                                />
                              </div>
                              <span className="text-[10px] font-mono text-slate-500">{connectionProgress}% Concluído</span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* STATE 4: SUCCESS */}
                    {chatState === "success" && (
                      <motion.div 
                        key="success-state"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 100 }}
                        className="flex flex-col flex-1 p-6 md:p-8 items-center justify-center text-center h-[500px]"
                      >
                        <div className="h-20 w-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 shadow-2xl shadow-emerald-500/20">
                          <Check className="h-10 w-10" />
                        </div>

                        <h3 className="text-2xl font-extrabold text-white sm:text-3xl">Agente Ativo no WhatsApp!</h3>
                        <p className="text-sm text-slate-400 mt-2 max-w-md leading-relaxed">
                          Sua conta foi vinculada e integrada com sucesso pela **UazAPI**. A inteligência artificial cognitiva está operando sob demanda e responderá automaticamente todas as suas conversas.
                        </p>

                        <div className="mt-8 border border-slate-800 bg-slate-900/40 p-4 rounded-2xl w-full max-w-sm text-left flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-emerald-500/20 flex items-center justify-center">
                              <Phone className="h-4.5 w-4.5 text-emerald-400" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white">Seu Número do WhatsApp</p>
                              <p className="text-[10px] font-mono text-emerald-400 mt-0.5">CONECTADO E ATIVO</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500">Instância: i-9832</span>
                        </div>

                        <div className="mt-8 flex gap-3">
                          <button 
                            onClick={() => {
                              setChatState("chat");
                              setHasSentFirstMsg(false);
                              setMessages([
                                { sender: "bot", text: "Olá novamente! Painel reiniciado. Deseja realizar um novo teste?", time: "09:41" }
                              ]);
                            }}
                            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50 px-6 text-xs font-semibold text-white hover:bg-slate-900"
                          >
                            Reiniciar Onboarding
                          </button>
                          <a 
                            href="mailto:samir@robotizze.us"
                            className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 text-xs font-semibold text-white hover:scale-[1.01] transition-all shadow-lg shadow-purple-500/10"
                          >
                            Acessar Painel Oficial
                          </a>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>

                </div>

              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="solucoes" className="border-t border-slate-900 bg-slate-950 py-20 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
              <div className="text-center md:max-w-2xl md:mx-auto">
                <h2 className="text-base font-semibold font-mono uppercase tracking-wider text-purple-500">O que fazemos</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Nossas Soluções de Robotização
                </p>
                <p className="mt-4 text-slate-400">
                  Aplicamos engenharia cognitiva avançada para transformar rotinas manuais em pipelines autônomos.
                </p>
              </div>

              <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                <div className="group relative rounded-2xl border border-slate-900 bg-slate-900/20 p-8 transition-all hover:bg-slate-900/40 hover:border-purple-500/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">Agentes de IA Cognitivos</h3>
                  <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                    Desenvolvimento de agentes especialistas com memória de curto/longo prazo capazes de raciocinar, ler bases de dados e tomar ações coordenadas.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs text-slate-500">
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Agentes de Backoffice autônomos</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Integrações com Google Drive e ERPs</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Fluxos robustos com LangGraph</li>
                  </ul>
                </div>

                <div className="group relative rounded-2xl border border-slate-900 bg-slate-900/20 p-8 transition-all hover:bg-slate-900/40 hover:border-purple-500/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">Chatbots Avançados</h3>
                  <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                    Chatbots empáticos integrados em canais como WhatsApp, Slack, Telegram ou na web para qualificação, agendamento de consultas e suporte ao cliente.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs text-slate-500">
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Integração nativa com APIs e WhatsApp</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Tom humanizado, preciso e seguro</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Triagem cognitiva antes do humano</li>
                  </ul>
                </div>

                <div className="group relative rounded-2xl border border-slate-900 bg-slate-900/20 p-8 transition-all hover:bg-slate-900/40 hover:border-purple-500/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                    <Code className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">Aplicações Web Inteligentes</h3>
                  <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                    Criamos aplicações web completas (Next.js, React) com IA acoplada na camada de infraestrutura. Layouts modernos, responsivos e otimizados na Vercel.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-xs text-slate-500">
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Arquiteturas modernas Serverless</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> UI/UX focada em alta conversão</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-purple-500" /> Deploy automatizado de alta performance</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Ecosystem Section */}
          <section id="ecossistema" className="border-t border-slate-900 bg-slate-950/50 py-20 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                  <h2 className="text-base font-semibold font-mono uppercase tracking-wider text-purple-500">Ecossistema Robotizze</h2>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Tecnologias de Ponta Ativas
                  </p>
                  <p className="mt-4 text-slate-400 leading-relaxed">
                    Nossos produtos e projetos são construídos utilizando a pilha tecnológica mais segura e moderna do mercado, garantindo robustez operacional, respostas rápidas e escalabilidade infinita.
                  </p>
                  
                  <div className="mt-10 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                        <Layers className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Aquila Finance ERP Integration</h4>
                        <p className="mt-1 text-sm text-slate-400">Nossa suíte dedicada de IA financeira para conciliação bancária, auditoria de transações e relatórios de prestação de contas automatizados.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                        <Database className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Sistemas RAG & Vetores Avançados</h4>
                        <p className="mt-1 text-sm text-slate-400">Bases de conhecimento conectadas diretamente a grandes modelos de linguagem, proporcionando respostas baseadas nos documentos internos da empresa.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">Hospedagem & Nuvem Líderes</h4>
                        <p className="mt-1 text-sm text-slate-400">Garantia de escalabilidade utilizando as plataformas Vercel para experiências de usuário e Google Cloud Platform (GCP) com Cloud Run para microserviços autônomos.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2 w-full">
                  <div className="relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 md:p-8 backdrop-blur-sm shadow-2xl">
                    <div className="absolute top-0 right-0 p-3 flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 border-b border-slate-800/80 pb-4 mb-4">
                      <Terminal className="h-4 w-4" />
                      <span>samir@robotizze.us ~/aquila-finance/ai-worker</span>
                    </div>
                    <pre className="font-mono text-xs text-slate-300 overflow-x-auto space-y-1.5 leading-relaxed select-none">
                      <code className="text-purple-400"># Inicializando agente de reconciliação de contas</code>{"\n"}
                      <code>$ python -m robotizze.finance.agent --run</code>{"\n"}
                      <code className="text-emerald-400">[INFO] Conectando com Banco de Dados Aquila PostgreSQL... OK</code>{"\n"}
                      <code className="text-emerald-400">[INFO] Inicializando motor de RAG (Vectara Index)... OK</code>{"\n"}
                      <code>[INFO] Analisando 121 novas transações na carteira...</code>{"\n"}
                      <code>[WARN] Inconsistência encontrada na rubrica de custos 03-A</code>{"\n"}
                      <code className="text-purple-400">[AGENT] Gerando relatório de prestação de contas PDF...</code>{"\n"}
                      <code className="text-emerald-400">[SUCCESS] Email com relatório enviado para samir@robotizze.us</code>{"\n"}
                      <code className="text-purple-300">[AGENT] Standby. Aguardando novo fluxo de caixa...</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section id="como-funciona" className="border-t border-slate-900 bg-slate-950/50 py-20 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
              <div className="text-center md:max-w-2xl md:mx-auto mb-20">
                <h2 className="text-base font-semibold font-mono uppercase tracking-wider text-purple-500">Metodologia</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Nossa esteira de entrega
                </p>
                <p className="mt-4 text-slate-400">
                  Desenvolvemos automações e inteligências de alta fidelidade em 4 etapas estruturadas.
                </p>
              </div>

              <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 relative">
                <div className="relative">
                  <span className="text-5xl font-extrabold text-purple-500/10 font-mono absolute -top-8 -left-2 select-none">01</span>
                  <h4 className="font-bold text-white text-lg mt-2">Mapeamento</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">Mapeamos seus processos manuais de negócios, identificando gargalos e definindo os papéis exatos que a IA desempenhará.</p>
                </div>

                <div className="relative">
                  <span className="text-5xl font-extrabold text-purple-500/10 font-mono absolute -top-8 -left-2 select-none">02</span>
                  <h4 className="font-bold text-white text-lg mt-2">Arquitetura</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">Projetamos as personas, prompts e bases vetoriais de conhecimento (RAG), validando fluxos de decisão com LangGraph.</p>
                </div>

                <div className="relative">
                  <span className="text-5xl font-extrabold text-purple-500/10 font-mono absolute -top-8 -left-2 select-none">03</span>
                  <h4 className="font-bold text-white text-lg mt-2">Desenvolvimento</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">Desenvolvemos o código, criamos as APIs necessárias e acoplamos canais como WhatsApp ou plataformas web com Next.js.</p>
                </div>

                <div className="relative">
                  <span className="text-5xl font-extrabold text-purple-500/10 font-mono absolute -top-8 -left-2 select-none">04</span>
                  <h4 className="font-bold text-white text-lg mt-2">Deploy & Refino</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">Implantamos em nuvens escaláveis (Vercel e GCP) e monitoramos os relatórios cognitivos para garantir eficácia total.</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Footer Section */}
          <section className="border-t border-slate-900 bg-gradient-to-b from-slate-950 to-slate-900 py-24 relative overflow-hidden text-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-purple-600/15 blur-[80px] pointer-events-none" />
            
            <div className="mx-auto max-w-4xl px-6 relative">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Pronto para robotizar e decolar sua operação?
              </h2>
              <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
                Nossos agentes cognitivos estão de prontidão para modernizar e potencializar sua eficiência operacional. Fale agora com Samir.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="mailto:samir@robotizze.us"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 text-sm font-semibold text-white shadow-xl shadow-purple-500/20 transition-all hover:scale-[1.02]"
                >
                  Falar pelo E-mail
                  <Mail className="ml-2 h-4 w-4" />
                </a>
                <a 
                  href="https://github.com/robotizze"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50 px-8 text-sm font-semibold text-white transition-all hover:bg-slate-900 hover:border-slate-700"
                >
                  Nosso GitHub
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-900/80 bg-slate-950 py-12 text-center text-sm text-slate-500">
            <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 flex items-center justify-center rounded-md bg-gradient-to-br from-purple-500 to-indigo-600">
                  <Bot className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="font-bold text-white text-sm">Robotizze</span>
              </div>

              <p className="text-xs">Copyright © 2026 Robotizze | Inteligência Artificial e Agentes Autônomos</p>

              <div className="flex gap-6 text-xs font-medium">
                <a href="#" className="hover:text-slate-300">Política de Privacidade</a>
                <a href="#" className="hover:text-slate-300">Termos de Serviço</a>
              </div>
            </div>
          </footer>
        </>
      ) : (
        // =========================================================================
        // 📽️ INTERACTIVE EVENT PRESENTATION MODE (CINEMATIC LECTURE DECK)
        // =========================================================================
        <div className="min-h-screen bg-slate-950 flex flex-col justify-between p-6 relative">
          
          {/* Top Info Bar */}
          <div className="flex justify-between items-center border-b border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500">
                <Bot className="h-4.5 w-4.5 text-white" />
              </div>
              <div>
                <span className="font-bold text-white text-sm">Robotizze</span>
                <span className="text-[10px] text-purple-400 font-mono ml-2 border border-purple-500/20 px-2 py-0.5 rounded">MODO APRESENTAÇÃO</span>
              </div>
            </div>

            {/* Steps tracker / Slide names */}
            <div className="hidden lg:flex items-center gap-6 text-xs text-slate-500 font-medium">
              {slides.map((s, idx) => (
                <button 
                  key={s.id} 
                  onClick={() => setCurrentSlide(idx)}
                  className={`transition-colors ${currentSlide === idx ? "text-purple-400 font-bold" : "hover:text-slate-300"}`}
                >
                  {idx + 1}. {s.title}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setIsPresentationMode(false)}
              className="text-xs border border-slate-800 bg-slate-900/40 hover:bg-slate-800 text-slate-400 hover:text-white px-3 py-1.5 rounded-lg transition-all"
            >
              Sair [Esc]
            </button>
          </div>

          {/* Core Presentation Stage */}
          <div className="flex-1 flex flex-col justify-center py-8">
            <AnimatePresence mode="wait">
              
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-6xl mx-auto grid gap-12 lg:grid-cols-12 items-center"
              >
                
                {/* Left Side: Standard Slide Information */}
                <div className="lg:col-span-5 text-left space-y-4">
                  <span className="text-xs font-mono font-bold tracking-wider text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full uppercase">
                    {slides[currentSlide].topic}
                  </span>
                  <h2 className="text-4xl font-extrabold text-white sm:text-5xl leading-tight">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="text-base text-slate-400">
                    {slides[currentSlide].subtitle}
                  </p>
                  
                  {/* Custom Slide bullet points helper */}
                  <div className="pt-6 border-t border-slate-900 space-y-3 text-sm text-slate-400">
                    {currentSlide === 0 && (
                      <>
                        <p className="flex items-start gap-2.5">
                          <Check className="h-4.5 w-4.5 text-purple-400 shrink-0 mt-0.5" />
                          <span><strong>Ondas Anteriores:</strong> Conexão estática, Mobile, Cloud Computing e IA Conversacional passiva (ChatGPT).</span>
                        </p>
                        <p className="flex items-start gap-2.5">
                          <Zap className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span><strong>A Quinta Onda:</strong> Agentes Inteligentes Cognitivos que agem, usam ferramentas e operam de forma autônoma.</span>
                        </p>
                      </>
                    )}
                    {currentSlide === 1 && (
                      <>
                        <p className="flex items-start gap-2.5">
                          <Check className="h-4.5 w-4.5 text-purple-400 shrink-0 mt-0.5" />
                          <span><strong>Raciocínio & Ferramentas:</strong> Diferente de LLMs puros, agentes utilizam MCP (Model Context Protocol) e APIs para agir.</span>
                        </p>
                        <p className="flex items-start gap-2.5">
                          <Check className="h-4.5 w-4.5 text-purple-400 shrink-0 mt-0.5" />
                          <span><strong>Memória Persistente:</strong> Agentes como OpenClaw lembram do contexto corporativo em várias interações.</span>
                        </p>
                      </>
                    )}
                    {currentSlide === 2 && (
                      <>
                        <p className="text-xs font-mono text-purple-400">SELECIONE O CASO DE USO NO DIAGRAMA AO LADO:</p>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setActiveCaseTab("finance")} 
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeCaseTab === "finance" ? "bg-purple-500/10 border-purple-500 text-white" : "border-slate-800 text-slate-500 hover:text-white"}`}
                          >
                            Finanças
                          </button>
                          <button 
                            onClick={() => setActiveCaseTab("legal")} 
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeCaseTab === "legal" ? "bg-purple-500/10 border-purple-500 text-white" : "border-slate-800 text-slate-500 hover:text-white"}`}
                          >
                            Advocacia
                          </button>
                          <button 
                            onClick={() => setActiveCaseTab("health")} 
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeCaseTab === "health" ? "bg-purple-500/10 border-purple-500 text-white" : "border-slate-800 text-slate-500 hover:text-white"}`}
                          >
                            Medicina
                          </button>
                        </div>
                      </>
                    )}
                    {currentSlide === 3 && (
                      <>
                        <p className="flex items-start gap-2.5">
                          <Zap className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span><strong>Abaixo de Nós:</strong> Experimente o fluxo real de chat, pagamento holográfico e pareamento via QR Code live!</span>
                        </p>
                        <p className="text-xs text-slate-500 font-mono">Esta demonstração roda diretamente no Next.js simulando o ecossistema UazAPI.</p>
                      </>
                    )}
                    {currentSlide === 4 && (
                      <>
                        <p className="flex items-start gap-2.5">
                          <Check className="h-4.5 w-4.5 text-purple-400 shrink-0 mt-0.5" />
                          <span><strong>Diferencial de Mercado:</strong> Criamos robôs customizados que eliminam custos operacionais e multiplicam conversões.</span>
                        </p>
                        <p className="flex items-start gap-2.5">
                          <Check className="h-4.5 w-4.5 text-purple-400 shrink-0 mt-0.5" />
                          <span><strong>Escaneie o QR Code:</strong> Use o celular para acessar <strong>agentes.robotizze.us</strong> e agendar sua mentoria corporativa na hora!</span>
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Right Side: Interactive Slide Graphics */}
                <div className="lg:col-span-7 w-full flex justify-center">
                  
                  {/* SLIDE 0: THE FIVE WAVES INTERACTIVE TIMELINE */}
                  {currentSlide === 0 && (
                    <div className="w-full max-w-lg space-y-4">
                      <div className="relative border-l border-slate-800 pl-6 ml-4 space-y-6 text-left">
                        {[
                          { id: 1, name: "1ª Onda: Web Estática", year: "1995-2005", desc: "Acesso global de informações via navegadores.", tech: "Sites, Portal, HTML", status: "Passiva" },
                          { id: 2, name: "2ª Onda: Mobile & Social", year: "2005-2015", desc: "Conexão constante de redes e aplicativos nativos.", tech: "Apps, iPhone, Instagram", status: "Conectiva" },
                          { id: 3, name: "3ª Onda: Cloud & SaaS", year: "2015-2022", desc: "Processamento distribuído e centralização de softwares.", tech: "Vercel, AWS, ERPs", status: "Sincronizada" },
                          { id: 4, name: "4ª Onda: IA Generativa", year: "2022-2025", desc: "Respostas baseadas em prompt passivo reativo.", tech: "ChatGPT, LLMs, Chatbots", status: "Generativa" },
                          { id: 5, name: "5ª Onda: Agentes Cognitivos", year: "2025-2026", desc: "Sistemas com raciocínio autônomo capazes de agir e usar APIs.", tech: "Hermes, OpenClaw, UazAPI", status: "Autônoma" }
                        ].map(w => (
                          <div 
                            key={w.id}
                            onClick={() => setActiveWaveTab(w.id)}
                            className={`relative cursor-pointer group p-3.5 rounded-xl border transition-all ${
                              activeWaveTab === w.id 
                                ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/5 text-white" 
                                : "border-slate-900 hover:border-slate-800 text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            <span className={`absolute -left-[31px] top-4 h-2.5 w-2.5 rounded-full border border-slate-950 transition-colors ${
                              activeWaveTab === w.id ? "bg-purple-500 shadow-md shadow-purple-500" : "bg-slate-800 group-hover:bg-slate-600"
                            }`} />
                            <div className="flex justify-between items-center text-xs">
                              <h4 className={`font-bold ${activeWaveTab === w.id ? "text-white" : "text-slate-300"}`}>{w.name}</h4>
                              <span className="font-mono text-[10px] text-slate-500">{w.year}</span>
                            </div>
                            
                            {activeWaveTab === w.id && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mt-2 text-xs text-slate-400 space-y-1.5 border-t border-slate-800/80 pt-2"
                              >
                                <p>{w.desc}</p>
                                <div className="flex justify-between items-center text-[10px] font-mono text-purple-400">
                                  <span>Stack: {w.tech}</span>
                                  <span className="bg-purple-500/15 border border-purple-500/20 px-2 py-0.5 rounded uppercase tracking-wider">{w.status}</span>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SLIDE 1: COGNITIVE AGENT ARCHITECTURE */}
                  {currentSlide === 1 && (
                    <div className="relative rounded-2xl border border-slate-800 bg-slate-900/20 p-6 md:p-8 w-full max-w-lg backdrop-blur-sm shadow-2xl text-left">
                      <div className="absolute top-0 right-0 p-3 flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-800" />
                      </div>
                      
                      <h4 className="text-sm font-bold font-mono uppercase tracking-wider text-purple-400 mb-6 flex items-center gap-1.5">
                        <Terminal className="h-4.5 w-4.5" />
                        <span>MOTOR DE RACIOCÍNIO COGNITIVO</span>
                      </h4>

                      {/* Visual Architecture Steps */}
                      <div className="space-y-4 font-mono text-xs">
                        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                          <span className="text-slate-400">1. INPUT DO USUÁRIO</span>
                          <span className="text-purple-400">"Quero conciliar o IDESAM"</span>
                        </div>
                        
                        <div className="flex justify-center">
                          <div className="h-4 w-0.5 bg-slate-800" />
                        </div>

                        <div className="p-4 bg-slate-900 border border-purple-500/30 rounded-xl relative overflow-hidden">
                          <div className="absolute inset-0 bg-purple-500/5 animate-pulse" />
                          <div className="flex justify-between items-center font-bold text-white mb-2">
                            <span>2. AGENTE CORE (REASONING)</span>
                            <span className="text-xs bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded text-purple-300">Hermes/OpenClaw</span>
                          </div>
                          <p className="text-slate-400 leading-relaxed text-[11px]">
                            Recebe a demanda, consulta a <strong>Memória Persistente</strong> para obter chaves e chapa o plano de ação utilizando chamadas de ferramentas.
                          </p>
                        </div>

                        <div className="flex justify-center">
                          <div className="h-4 w-0.5 bg-slate-800" />
                        </div>

                        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                          <span className="text-slate-400">3. MEMÓRIA PERSISTENTE</span>
                          <span className="text-emerald-400">Identificação de Chaves OK</span>
                        </div>

                        <div className="flex justify-center">
                          <div className="h-4 w-0.5 bg-slate-800" />
                        </div>

                        <div className="p-4 bg-[#111b21] border border-slate-800 rounded-xl">
                          <div className="flex justify-between items-center font-bold text-emerald-400 mb-2">
                            <span>4. EXECUÇÃO DE FERRAMENTAS</span>
                            <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-300">UazAPI / ERP</span>
                          </div>
                          <p className="text-slate-400 leading-relaxed text-[11px]">
                            Busca dados via SQL, abre o navegador sem cabeça, varre contratos via OCR ou envia relatórios via email.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SLIDE 2: REAL WORLD CASES INTERACTIVE CODE PANEL */}
                  {currentSlide === 2 && (
                    <div className="relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 w-full max-w-lg backdrop-blur-sm shadow-2xl text-left">
                      <div className="absolute top-0 right-0 p-3 flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-500 border-b border-slate-800 pb-3 mb-4">
                        <Terminal className="h-4 w-4" />
                        <span>samir@robotizze.us ~/5th-wave/case-{activeCaseTab}</span>
                      </div>

                      {activeCaseTab === "finance" && (
                        <pre className="font-mono text-xs text-slate-300 overflow-x-auto space-y-2 leading-relaxed">
                          <code className="text-purple-400"># Agente Financeiro: Conciliando IDESAM</code>{"\n"}
                          <code>$ python -m robotizze.aquila --run-reconciliation</code>{"\n"}
                          <code className="text-emerald-400">[INFO] Extratos carregados do Banco: Belvo API... OK</code>{"\n"}
                          <code className="text-emerald-400">[INFO] Buscando 43 notas fiscais no Idesam Drive... OK</code>{"\n"}
                          <code>[INFO] Comparando transações com banco...</code>{"\n"}
                          <code className="text-purple-400">[AGENT] Inconsistência de R$ 1.250 identificada!</code>{"\n"}
                          <code className="text-purple-400">[AGENT] Ajustando planilha de custos automática... OK</code>{"\n"}
                          <code className="text-emerald-400">[SUCCESS] Conciliação do PPBio finalizada. Relatório enviado!</code>
                        </pre>
                      )}

                      {activeCaseTab === "legal" && (
                        <pre className="font-mono text-xs text-slate-300 overflow-x-auto space-y-2 leading-relaxed">
                          <code className="text-purple-400"># LegalTech: Auditoria de Contratos</code>{"\n"}
                          <code>$ python -m robotizze.legal --audit-nda-file</code>{"\n"}
                          <code className="text-emerald-400">[INFO] Carregando Contrato_NDA_Belvo.pdf... OK</code>{"\n"}
                          <code className="text-emerald-400">[INFO] Extraindo texto com OCR estruturado... OK</code>{"\n"}
                          <code>[INFO] Analisando cláusulas restritivas...</code>{"\n"}
                          <code className="text-purple-400">[AGENT] Cláusula 5.2 (Não-Competição de 5 anos) fora do padrão!</code>{"\n"}
                          <code className="text-purple-300">[AGENT] Sugerindo revisão: prazo padrão de 2 anos.</code>{"\n"}
                          <code className="text-emerald-400">[SUCCESS] Análise jurídica pronta. Documento salvo.</code>
                        </pre>
                      )}

                      {activeCaseTab === "health" && (
                        <pre className="font-mono text-xs text-slate-300 overflow-x-auto space-y-2 leading-relaxed">
                          <code className="text-purple-400"># HealthTech: Scribe Assistido e Triagem</code>{"\n"}
                          <code>$ python -m robotizze.health --scribe-voice-feed</code>{"\n"}
                          <code className="text-emerald-400">[INFO] Escuta ativa de áudio (Médico x Paciente)... OK</code>{"\n"}
                          <code className="text-emerald-400">[INFO] Filtrando termos casuais de conversação... OK</code>{"\n"}
                          <code>[INFO] Estruturando dados clínicos para prontuário...</code>{"\n"}
                          <code className="text-purple-400">[AGENT] Sintomas: cefaleia holocraniana pulsar (CID-10 R51)</code>{"\n"}
                          <code className="text-purple-300">[AGENT] Preenchendo Prontuário de forma assíncrona... OK</code>{"\n"}
                          <code className="text-emerald-400">[SUCCESS] Receita médica digital gerada com sucesso!</code>
                        </pre>
                      )}
                    </div>
                  )}

                  {/* SLIDE 3: INTERACTIVE WHATSAPP DEMO ACCORDION */}
                  {currentSlide === 3 && (
                    <div className="w-full max-w-lg border border-slate-800 bg-slate-950/60 rounded-xl p-3 shadow-2xl relative">
                      <div className="absolute -top-4 -right-4 p-1.5 bg-emerald-500 text-slate-950 text-[10px] font-bold rounded-lg uppercase tracking-wider animate-bounce">
                        LIVE DEMO ABOVE!
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed p-2 text-center">
                        Para a demonstração ao vivo, utilize o painel de chat real localizado acima na página ou clique no botão do Slide 3 para navegar por ele no telão!
                      </p>
                      <button 
                        onClick={() => {
                          const element = document.getElementById("demo-whatsapp");
                          element?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="w-full inline-flex h-9 items-center justify-center rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all"
                      >
                        Navegar para o Telão de Testes
                      </button>
                    </div>
                  )}

                  {/* SLIDE 4: THE SCAN QR-CODE CLOSING ACTION */}
                  {currentSlide === 4 && (
                    <div className="flex flex-col items-center justify-center p-6 border border-slate-800 bg-slate-900/30 rounded-2xl w-full max-w-sm backdrop-blur-sm relative overflow-hidden">
                      {/* Laser scanner active line effect */}
                      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-400 animate-[scan_2s_ease-in-out_infinite]" />
                      
                      {/* Premium QR Code points */}
                      <div className="relative p-4 bg-white rounded-2xl shadow-2xl">
                        <svg className="h-44 w-44 text-slate-950" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="100" height="100" rx="10" fill="white"/>
                          {/* Corner Squares */}
                          <rect x="8" y="8" width="28" height="28" fill="black"/>
                          <rect x="13" y="13" width="18" height="18" fill="white"/>
                          <rect x="16" y="16" width="12" height="12" fill="black"/>
                          
                          <rect x="64" y="8" width="28" height="28" fill="black"/>
                          <rect x="69" y="13" width="18" height="18" fill="white"/>
                          <rect x="72" y="16" width="12" height="12" fill="black"/>
                          
                          <rect x="8" y="64" width="28" height="28" fill="black"/>
                          <rect x="13" y="69" width="18" height="18" fill="white"/>
                          <rect x="16" y="72" width="12" height="12" fill="black"/>

                          {/* Central logo placeholder for robotizze */}
                          <rect x="42" y="42" width="16" height="16" fill="black" rx="4"/>
                          <circle cx="50" cy="50" r="3" fill="white" />
                          
                          {/* Custom Code details */}
                          <rect x="42" y="8" width="14" height="6" fill="black"/>
                          <rect x="42" y="24" width="14" height="6" fill="black"/>
                          <rect x="12" y="42" width="8" height="14" fill="black"/>
                          <rect x="28" y="42" width="6" height="14" fill="black"/>
                          <rect x="64" y="42" width="14" height="6" fill="black"/>
                          <rect x="80" y="42" width="12" height="6" fill="black"/>
                          <rect x="42" y="64" width="6" height="14" fill="black"/>
                          <rect x="42" y="84" width="14" height="8" fill="black"/>
                          <rect x="58" y="78" width="14" height="14" fill="black"/>
                          <rect x="78" y="78" width="14" height="14" fill="black"/>
                        </svg>
                      </div>

                      <div className="mt-4 text-center space-y-1">
                        <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase">agentes.robotizze.us</span>
                        <h4 className="font-bold text-white text-base">Escaneie para Contratar</h4>
                        <p className="text-xs text-slate-400 max-w-xs leading-relaxed">Use seu celular para abrir o site e agendar o onboarding corporativo da sua empresa.</p>
                      </div>
                    </div>
                  )}

                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Presentation Deck Footer Control Bar */}
          <div className="flex justify-between items-center border-t border-slate-900 pt-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-500" />
              <span className="text-xs text-slate-500 font-mono">Lecture: 5th Wave Agent Revolution</span>
            </div>

            {/* Manual Slide Controls */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                disabled={currentSlide === 0}
                className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs font-mono text-slate-400">
                {currentSlide + 1} de {slides.length}
              </span>
              <button 
                onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
                disabled={currentSlide === slides.length - 1}
                className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="text-xs text-slate-500 font-mono hidden sm:block">
              Use as setas do teclado [◀] [▶] para navegar
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
