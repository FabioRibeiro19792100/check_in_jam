import React, { useEffect, useRef, useState } from 'react';

const badgePulse = {
  animation: 'badgePop 700ms ease-out',
  boxShadow: '0 12px 30px rgba(255,255,255,0.35)'
};
import { ChevronRight, ChevronLeft, Check, Users, Gamepad2, Rocket, Code, Upload, CheckCircle } from 'lucide-react';

const StoryboardMock = () => {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [baseHeight, setBaseHeight] = useState(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [explainMode, setExplainMode] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const contentRef = useRef(null);
  const [userFlow, setUserFlow] = useState({
    jamLinkClicked: false,
    userId: '',
    username: '',
    theme: '',
    jamId: '',
    gameId: '',
    groupMembers: []
  });

  const screens = [
    {
      id: 1,
      title: "Descoberta da Jam",
      location: "Link externo",
      stage: "Descoberta",
      action: "Clica no link",
      system: "jam_link_clicked",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 rounded-lg text-white text-center">
            <Rocket className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">🎮 Mastertech Game Jam 2025</h2>
            <p className="text-lg mb-6">Crie seu jogo no Roblox e concorra a prêmios incríveis!</p>
            <button 
              onClick={() => setUserFlow({...userFlow, jamLinkClicked: true})}
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition"
            >
              Participar Agora →
            </button>
          </div>
          {userFlow.jamLinkClicked && (
            <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
              <Check className="inline mr-2" />
              <strong>Evento registrado:</strong> jam_link_clicked
            </div>
          )}
        </div>
      )
    },
    {
      id: 2,
      title: "Entrada no jogo",
      location: "Roblox — Jogo Mastertech",
      stage: "Autenticação",
      action: "Entra no jogo já autenticado (login Roblox)",
      system: "userId/username detectados; age gate",
      component: (
        <div className="space-y-6">
          <div className="bg-gray-900 p-8 rounded-lg text-white">
            <Gamepad2 className="w-12 h-12 mb-4 text-green-400" />
            <h3 className="text-2xl font-bold mb-4">Roblox — Jogo Mastertech</h3>
            <div className="bg-gray-800 p-6 rounded-lg space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <p className="text-sm text-gray-400">Autenticado como</p>
                  <p className="text-xl font-bold">DevMaster2025</p>
                  <p className="text-sm text-gray-400">userId: 12345678</p>
                </div>
              </div>
              <div className="bg-yellow-900/30 border border-yellow-600 p-3 rounded">
                <p className="text-sm">🔒 Age Gate: Usuário validado (13+ anos)</p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-500 p-4 rounded-lg text-sm">
            <strong>Sistema registrou:</strong>
            <ul className="mt-2 space-y-1">
              <li>✓ userId: 12345678</li>
              <li>✓ username: DevMaster2025</li>
              <li>✓ age_gate: verified</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Check-in Expedição Roblox",
      location: "Roblox — Jogo Mastertech",
      stage: "Check-in",
      action: "Inicia a jornada",
      system: "checkin_started",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-lg text-white">
            <h3 className="text-2xl font-bold mb-6">🚀 Expedição Game Jam</h3>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg">
              <p className="text-lg mb-4">Bem-vindo à sua jornada de criação!</p>
              <p className="text-sm mb-6 text-white/80">
                Você está prestes a embarcar em uma aventura épica de desenvolvimento de jogos.
              </p>
              <button className="w-full bg-yellow-400 text-gray-900 py-3 rounded-lg font-bold hover:bg-yellow-300 transition">
                Iniciar Jornada →
              </button>
            </div>
          </div>
          <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
            <Check className="inline mr-2" />
            <strong>Evento:</strong> checkin_started
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Escolha o tema",
      location: "Roblox — Jogo Mastertech",
      stage: "Tema",
      action: "Seleciona tema",
      system: "theme_selected",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Escolha seu Tema</h3>
            <div className="grid grid-cols-2 gap-4">
              {['Aventura Espacial', 'Mundo Medieval', 'Cidade Futurista', 'Natureza Mágica'].map(theme => (
                <button
                  key={theme}
                  onClick={() => setUserFlow({...userFlow, theme})}
                  className={`p-6 rounded-lg border-2 transition ${
                    userFlow.theme === theme 
                      ? 'border-purple-600 bg-purple-50' 
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  <div className="text-4xl mb-2">
                    {theme === 'Aventura Espacial' && '🚀'}
                    {theme === 'Mundo Medieval' && '🏰'}
                    {theme === 'Cidade Futurista' && '🌆'}
                    {theme === 'Natureza Mágica' && '🌳'}
                  </div>
                  <p className="font-bold text-gray-900">{theme}</p>
                </button>
              ))}
            </div>
          </div>
          {userFlow.theme && (
            <div className="bg-blue-50 border-2 border-blue-500 p-4 rounded-lg">
              <strong>Sistema:</strong> theme_selected = "{userFlow.theme}"
            </div>
          )}
        </div>
      )
    },
    {
      id: 5,
      title: "Confirmar participação",
      location: "Roblox — Jogo Mastertech",
      stage: "Confirmação",
      action: "Confirma participação",
      system: "registered (jamId/userId/tema)",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8 rounded-lg text-white">
            <CheckCircle className="w-16 h-16 mb-4 mx-auto" />
            <h3 className="text-2xl font-bold text-center mb-6">Confirme sua Participação</h3>
            <div className="bg-white/10 backdrop-blur p-6 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-white/80">Participante:</span>
                <span className="font-bold">DevMaster2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Tema escolhido:</span>
                <span className="font-bold">Aventura Espacial</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Jam ID:</span>
                <span className="font-bold">JAM2025-001</span>
              </div>
            </div>
            <button className="w-full mt-6 bg-white text-green-600 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
              Confirmar Participação ✓
            </button>
          </div>
          <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
            <strong>Registrado:</strong>
            <pre className="text-sm mt-2 bg-white p-2 rounded">
{`{
  jamId: "JAM2025-001",
  userId: "12345678",
  theme: "Aventura Espacial",
  timestamp: "2025-02-12T14:30:00Z"
}`}
            </pre>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: "Próximo passo",
      location: "Roblox — Jogo Mastertech",
      stage: "Orientação",
      action: "Orienta abrir Studio",
      system: "handoff_to_studio_clicked",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-lg text-white">
            <Code className="w-16 h-16 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Hora de Criar! 🎨</h3>
            <p className="text-lg mb-6">
              Agora você precisa abrir o Roblox Studio para começar a desenvolver seu jogo.
            </p>
            <div className="bg-white/10 backdrop-blur p-4 rounded-lg mb-6">
              <p className="text-sm font-bold mb-2">📝 Instruções:</p>
              <ol className="text-sm space-y-2 list-decimal list-inside">
                <li>Abra o Roblox Studio</li>
                <li>Use o template da Game Jam</li>
                <li>Instale o plugin Mastertech</li>
              </ol>
            </div>
            <button className="w-full bg-white text-orange-600 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
              Abrir Roblox Studio →
            </button>
          </div>
          <div className="bg-orange-50 border-2 border-orange-500 p-4 rounded-lg">
            <strong>Evento:</strong> handoff_to_studio_clicked
          </div>
        </div>
      )
    },
    {
      id: 7,
      title: "Studio (simulação)",
      location: "Roblox Studio",
      stage: "Criação do jogo",
      action: "Cria jogo via template",
      system: "studio_opened",
      component: (
        <div className="space-y-6">
          <div className="bg-gray-900 p-6 rounded-lg">
            <div className="bg-gray-800 border-2 border-gray-700 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-700">
                <div className="w-8 h-8 bg-blue-600 rounded"></div>
                <span className="text-white font-bold">Roblox Studio</span>
              </div>
              <div className="space-y-3 text-white">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-400">Arquivo</span>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-gray-400">Novo</span>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-yellow-400">Game Jam Template</span>
                </div>
                <div className="bg-gray-950 p-4 rounded border border-gray-700">
                  <p className="text-sm mb-2 text-gray-400">Template carregado:</p>
                  <p className="font-mono text-green-400">✓ Mastertech_GameJam_2025.rbxl</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-500 p-4 rounded-lg">
            <strong>Sistema:</strong> studio_opened
          </div>
        </div>
      )
    },
    {
      id: 8,
      title: "Plugin Mastertech (home)",
      location: "Plugin Mastertech",
      stage: "Início do plugin",
      action: 'Abre "Game Jam — Start"',
      system: "plugin_opened, token criado",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-purple-500 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>
              <div>
                <h3 className="font-bold text-lg">Mastertech Plugin</h3>
                <p className="text-sm text-gray-600">Game Jam Tools v1.0</p>
              </div>
            </div>
            <div className="space-y-4">
              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-bold hover:shadow-lg transition">
                🎮 Game Jam — Start
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button className="border-2 border-gray-300 py-3 rounded-lg text-gray-400 cursor-not-allowed">
                  Tutoriais
                </button>
                <button className="border-2 border-gray-300 py-3 rounded-lg text-gray-400 cursor-not-allowed">
                  Ajuda
                </button>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 border-2 border-purple-500 p-4 rounded-lg">
            <strong>Sistema:</strong>
            <ul className="mt-2 text-sm space-y-1">
              <li>✓ plugin_opened</li>
              <li>✓ token criado: "tk_abc123xyz..."</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 9,
      title: "Game Jam — Start (em execução)",
      location: "Plugin Mastertech",
      stage: "Tutorial",
      action: "Checklist + validação",
      system: "game_jam_start_in_progress",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-blue-500 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">🎯 Tutorial Game Jam</h3>
            <div className="space-y-3">
              {[
                { task: 'Configurar cenário básico', done: true },
                { task: 'Adicionar personagem jogável', done: true },
                { task: 'Criar objetivo do jogo', done: true },
                { task: 'Testar jogabilidade', done: false },
                { task: 'Adicionar efeitos visuais', done: false }
              ].map((item, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border-2 ${
                  item.done ? 'bg-green-50 border-green-500' : 'bg-gray-50 border-gray-300'
                }`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    item.done ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {item.done ? '✓' : i + 1}
                  </div>
                  <span className={item.done ? 'line-through text-gray-500' : 'font-medium'}>
                    {item.task}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>Progresso:</strong> 3/5 tarefas concluídas (60%)
              </p>
            </div>
          </div>
          <div className="bg-yellow-50 border-2 border-yellow-500 p-4 rounded-lg">
            <strong>Estado:</strong> game_jam_start_in_progress
          </div>
        </div>
      )
    },
    {
      id: 10,
      title: "Game Jam — Start concluído",
      location: "Roblox Studio",
      stage: "Pós-tutorial",
      action: "Creator verificado",
      system: "creator_verified",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-emerald-600 to-lime-500 p-10 rounded-2xl text-white text-center min-h-[45vh] flex flex-col items-center justify-center" style={badgePulse}>
            <div className="text-xs uppercase tracking-widest text-white/80 mb-3">Selo liberado</div>
            <div className="text-4xl md:text-6xl font-extrabold mb-3">CREATOR JAM VERIFIED</div>
            <div className="text-lg md:text-xl text-white/90">Você passou no Game Jam — Start</div>
            <div className="mt-6 inline-flex items-center gap-3 bg-white/15 border border-white/40 px-6 py-3 rounded-full text-lg font-extrabold">
              🏅 Selo de Creator
            </div>
          </div>
          <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
            <Check className="inline mr-2" />
            <strong>Sistema:</strong> creator_verified ✓
          </div>
        </div>
      )
    },
    {
      id: 11,
      title: "Desenvolvimento da Jam",
      location: "Roblox Studio",
      stage: "Desenvolvimento",
      action: "Cria o jogo para a Jam",
      system: "game_in_development",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-8 rounded-lg text-white">
            <h3 className="text-2xl font-bold mb-4">Desenvolvimento em andamento 🧩</h3>
            <p className="text-lg mb-6">Agora é o período de criação do jogo para a Game Jam.</p>
            <div className="bg-white/10 backdrop-blur p-4 rounded-lg text-sm">
              <ul className="space-y-2 list-disc list-inside">
                <li>Construir mecânicas principais</li>
                <li>Adicionar arte e níveis</li>
                <li>Testar e ajustar a experiência</li>
              </ul>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-500 p-4 rounded-lg">
            <strong>Estado:</strong> game_in_development
          </div>
        </div>
      )
    },

    {
      id: 12,
      title: "Publicação do jogo",
      location: "Roblox Studio",
      stage: "Publicação",
      action: "Publica e gera link/ID",
      system: "game_published",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-6">Publicar Jogo 🚀</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Nome do Jogo</label>
                <input 
                  type="text" 
                  className="w-full border-2 border-gray-300 rounded-lg p-3"
                  placeholder="Aventura Espacial Épica"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Descrição</label>
                <textarea 
                  className="w-full border-2 border-gray-300 rounded-lg p-3"
                  rows="3"
                  placeholder="Um jogo incrível de aventura no espaço..."
                />
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Visibilidade:</strong> Público (Game Jam)
                </p>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                Publicar Jogo →
              </button>
            </div>
          </div>
          <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
            <strong>Publicado:</strong>
            <div className="mt-2 text-sm space-y-1">
              <p>• game_id: <code className="bg-white px-2 py-1 rounded">123456789</code></p>
              <p>• link: <code className="bg-white px-2 py-1 rounded text-xs">roblox.com/games/123456789</code></p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 13,
      title: "Submissão",
      location: "Site Expedição Roblox",
      stage: "Submissão",
      action: "Envia link/ID e escolhe modo",
      system: "submission_started",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-purple-500 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-6">Submeter Jogo 🎮</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Link ou ID do Jogo</label>
                <input 
                  type="text" 
                  className="w-full border-2 border-gray-300 rounded-lg p-3"
                  placeholder="roblox.com/games/123456789 ou 123456789"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Modo de Participação</label>
                <div className="space-y-2">
                  <button className="w-full border-2 border-purple-600 bg-purple-50 p-4 rounded-lg text-left hover:bg-purple-100 transition">
                    <p className="font-bold">👤 Individual</p>
                    <p className="text-sm text-gray-600">Competir sozinho</p>
                  </button>
                  <button className="w-full border-2 border-gray-300 p-4 rounded-lg text-left hover:bg-gray-50 transition">
                    <p className="font-bold">👥 Grupo (2-4 pessoas)</p>
                    <p className="text-sm text-gray-600">Criar em equipe</p>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-500 p-4 rounded-lg">
            <strong>Estado:</strong> submission_started
          </div>
        </div>
      )
    },
    {
      id: 14,
      title: "Submissão em grupo",
      location: "Site Expedição Roblox",
      stage: "Grupo",
      action: "Informa membros",
      system: "group_members_added",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-blue-500 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <Users className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold">Membros do Grupo</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Adicionar membros (2-4 pessoas)</label>
                <input 
                  type="text" 
                  className="w-full border-2 border-gray-300 rounded-lg p-3 mb-2"
                  placeholder="Username do Roblox"
                />
                <button className="text-sm text-blue-600 hover:underline">+ Adicionar outro membro</button>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <p className="text-sm font-bold">Membros adicionados:</p>
                {['DevMaster2025 (você)', 'GameCreator88', 'StudioPro123'].map((member, i) => (
                  <div key={i} className="flex items-center justify-between bg-white p-2 rounded border">
                    <span className="text-sm">{member}</span>
                    {i > 0 && <button className="text-red-500 text-xs hover:underline">Remover</button>}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-500 p-4 rounded-lg">
            <strong>Sistema:</strong> group_members_added (3 membros)
          </div>
        </div>
      )
    },
    {
      id: 15,
      title: "Verificação do grupo",
      location: "Site Expedição Roblox",
      stage: "Verificação",
      action: "Valida membros (2 ok/1 pendente → revalidar)",
      system: "group_validation",
      component: (
        <div className="space-y-6">
          <div className="bg-white border-2 border-yellow-500 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-6">Validando Grupo...</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 border-2 border-green-500 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div className="flex-1">
                  <p className="font-bold">DevMaster2025</p>
                  <p className="text-sm text-gray-600">Verificado ✓</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 border-2 border-green-500 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div className="flex-1">
                  <p className="font-bold">GameCreator88</p>
                  <p className="text-sm text-gray-600">Verificado ✓</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 border-2 border-yellow-500 rounded-lg">
                <div className="w-6 h-6 border-2 border-yellow-600 rounded-full animate-pulse"></div>
                <div className="flex-1">
                  <p className="font-bold">StudioPro123</p>
                  <p className="text-sm text-yellow-700">Pendente — precisa completar Game Jam — Start</p>
                </div>
              </div>
            </div>
            <div className="mt-6 bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-yellow-900">
                ⚠️ <strong>Atenção:</strong> Um membro ainda precisa completar o Game Jam — Start.
                A submissão será concluída quando todos confirmarem.
              </p>
            </div>
          </div>
          <div className="bg-yellow-50 border-2 border-yellow-500 p-4 rounded-lg">
            <strong>Estado:</strong> group_validation (2/3 verificados)
          </div>
        </div>
      )
    },
    {
      id: 16,
      title: "Submissão confirmada",
      location: "Site Expedição Roblox",
      stage: "Confirmação",
      action: "Entrega registrada + resumo",
      system: "submission_confirmed",
      component: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-emerald-600 to-teal-500 p-10 rounded-2xl text-white text-center min-h-[45vh] flex flex-col items-center justify-center" style={badgePulse}>
            <div className="text-xs uppercase tracking-widest text-white/80 mb-3">Badge final</div>
            <div className="text-4xl md:text-6xl font-extrabold mb-3">DEVELOPER JAM</div>
            <div className="text-lg md:text-xl text-white/90">Entrega registrada com sucesso</div>
            <div className="mt-6 inline-flex items-center gap-3 bg-white/15 border border-white/40 px-6 py-3 rounded-full text-lg font-extrabold">
              🏅 Badge de Developer
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur p-6 rounded-lg text-left space-y-4">
            <div>
              <h4 className="font-bold text-lg">Submissão confirmada</h4>
              <h4 className="font-bold text-lg">📋 Resumo da Submissão</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/80">Jogo:</span>
                <span className="font-bold">Aventura Espacial Épica</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">ID:</span>
                <span className="font-mono">123456789</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Tema:</span>
                <span className="font-bold">Aventura Espacial</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Modo:</span>
                <span className="font-bold">Grupo (3 membros)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Data:</span>
                <span>12/02/2025</span>
              </div>
            </div>
            <div className="space-y-2">
              <button className="w-full bg-white text-green-600 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                Ver Meu Jogo
              </button>
              <button className="w-full border-2 border-white text-white py-3 rounded-lg font-bold hover:bg-white/10 transition">
                Compartilhar
              </button>
            </div>
          </div>

          <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
            <strong>✓ Sistema:</strong> submission_confirmed
            <p className="text-sm mt-2">Todos os dados foram registrados com sucesso!</p>
          </div>
        </div>
      )
    }
  ];

  const currentScreenData = screens[currentScreen];
  const progress = ((currentScreen + 1) / screens.length) * 100;
  const flowGuide = {
    1: {
      context: "A jornada começa fora do Roblox, a pessoa descobre a Jam em um link externo.",
      goal: "Gerar o primeiro clique de intenção.",
      next: "Entrar no jogo da Mastertech no Roblox."
    },
    2: {
      context: "Dentro do jogo Roblox da Mastertech, o usuário já está autenticado.",
      goal: "Confirmar identidade e idade (13+).",
      next: "Iniciar o check-in da Expedição."
    },
    3: {
      context: "Check-in da Expedição dentro do jogo.",
      goal: "A pessoa entra oficialmente na jornada.",
      next: "Escolher o tema da Jam."
    },
    4: {
      context: "Ainda no jogo Roblox.",
      goal: "Fixar o tema que guiará o projeto.",
      next: "Confirmar participação na Jam."
    },
    5: {
      context: "Confirmação final dentro do jogo.",
      goal: "Registrar a inscrição com tema + identidade.",
      next: "Levar a pessoa para o Roblox Studio."
    },
    6: {
      context: "Mensagem de handoff dentro do jogo.",
      goal: "Criar a ponte explícita para o Studio.",
      next: "Abrir o Roblox Studio."
    },
    7: {
      context: "Roblox Studio aberto.",
      goal: "Criar o projeto com o template da Jam.",
      next: "Abrir o Plugin Mastertech."
    },
    8: {
      context: "Dentro do Plugin Mastertech.",
      goal: "Iniciar o tutorial obrigatório da Jam.",
      next: "Executar o Game Jam — Start."
    },
    9: {
      context: "Tutorial em execução.",
      goal: "Completar as tarefas que verificam capacidade técnica.",
      next: "Finalizar e receber a verificação de Creator."
    },
    10: {
      context: "Tutorial concluído no Studio.",
      goal: "Conceder o selo de Creator verificado.",
      next: "Criar o jogo da Jam."
    },
    11: {
      context: "Fase de desenvolvimento do jogo.",
      goal: "Construir o jogo com o tema escolhido.",
      next: "Publicar o jogo no Roblox."
    },
    12: {
      context: "Publicação dentro do Roblox Studio.",
      goal: "Gerar o link/ID do jogo publicado.",
      next: "Submeter no Site Expedição Roblox."
    },
    13: {
      context: "Site Expedição Roblox (fora do Roblox).",
      goal: "Informar o link/ID e escolher o modo.",
      next: "Se for grupo, validar membros."
    },
    14: {
      context: "Site Expedição Roblox.",
      goal: "Coletar os membros do grupo.",
      next: "Validar se todos têm Creator verificado."
    },
    15: {
      context: "Site Expedição Roblox.",
      goal: "Verificar Creator de todos os membros.",
      next: "Enviar a submissão final."
    },
    16: {
      context: "Site Expedição Roblox.",
      goal: "Confirmar entrega e registrar badge.",
      next: "Encerrar a jornada."
    }
  };
  const guide = flowGuide[currentScreenData.id];

  useEffect(() => {
    if (!contentRef.current) return;
    const contentEl = contentRef.current;
    const measured = contentEl.scrollHeight;
    if (currentScreenData.id === 6) {
      setBaseHeight(measured);
    }
  }, [currentScreen, currentScreenData.id]);

  useEffect(() => {
    if (explainMode) {
      setIsHelpOpen(true);
    }
  }, [currentScreen, explainMode]);

  let scale = 1;
  if (contentRef.current && baseHeight) {
    const contentHeight = contentRef.current.scrollHeight || baseHeight;
    scale = Math.min(1, baseHeight / contentHeight);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="w-screen max-w-none">
        <div className="bg-transparent p-4 h-[10vh] flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Mastertech Game Jam — Storyboard Interativo
          </h1>
          <div className="flex items-center justify-between">
            <p className="text-gray-600 text-sm">Navegue pelas 16 telas do fluxo completo</p>
            <button
              onClick={() => setExplainMode((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                explainMode
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-purple-700 border-purple-200 hover:bg-purple-50'
              }`}
            >
              {explainMode ? 'Modo explicação: ON' : 'Modo explicação: OFF'}
            </button>
          </div>
        </div>
        <div className="bg-transparent px-6 py-3 border-b border-gray-200">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Tela {currentScreen + 1} de {screens.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-6 px-6 h-[80vh]">
          <div className="bg-transparent p-6 overflow-hidden" style={baseHeight ? { height: baseHeight } : undefined}>
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Tela {currentScreenData.id}</p>
                <h2 className="text-3xl font-bold text-gray-900 mb-1">{currentScreenData.title}</h2>
              </div>
              <div className="text-xl font-extrabold text-purple-900">
                {currentScreenData.location}
              </div>
              <div className="grid gap-3">
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-wide">Etapa</p>
                  <p className="text-lg font-semibold">{currentScreenData.stage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-wide">O que acontece</p>
                  <p className="text-lg">{currentScreenData.action}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-wide">Sistema registra</p>
                  <code className="text-base bg-gray-100 px-3 py-2 rounded inline-block">{currentScreenData.system}</code>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 h-full bg-white border border-gray-200 p-4 rounded-lg">
            <div className="bg-transparent p-1 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl font-extrabold text-purple-900">
                  {currentScreenData.location}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsHelpOpen(true)}
                  className="px-3 py-2 rounded-md text-xs font-bold border border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  Guia do fluxo
                </button>
                <button
                  onClick={() => setCurrentScreen(Math.max(0, currentScreen - 1))}
                  disabled={currentScreen === 0}
                  className={`px-3 py-2 rounded-md text-xs font-bold transition ${
                    currentScreen === 0
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 inline-block mr-1" />
                  Anterior
                </button>
                <button
                  onClick={() => setCurrentScreen(Math.min(screens.length - 1, currentScreen + 1))}
                  disabled={currentScreen === screens.length - 1}
                  className={`px-3 py-2 rounded-md text-xs font-bold transition ${
                    currentScreen === screens.length - 1
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  }`}
                >
                  Próxima
                  <ChevronRight className="w-4 h-4 inline-block ml-1" />
                </button>
              </div>
            </div>
            <div className="bg-transparent p-2 flex-1" style={baseHeight ? { height: baseHeight } : undefined}>
              <div
                ref={contentRef}
                style={{
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                  width: scale < 1 ? `${100 / scale}%` : '100%'
                }}
              >
                {currentScreenData.component}
              </div>
            </div>
          </div>
        </div>

        {isHelpOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-[90vw] max-w-2xl rounded-xl shadow-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Onde a pessoa está</p>
                  <h3 className="text-2xl font-extrabold text-purple-900">{currentScreenData.location}</h3>
                </div>
                <button
                  onClick={() => setIsHelpOpen(false)}
                  className="px-3 py-2 rounded-md text-xs font-bold border border-gray-200 text-gray-700 hover:bg-gray-50"
                >
                  Fechar
                </button>
              </div>

              <div className="grid gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Contexto</p>
                  <p className="text-lg">{guide?.context}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Objetivo da etapa</p>
                  <p className="text-lg font-semibold">{guide?.goal}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Próximo passo</p>
                  <p className="text-lg">{guide?.next}</p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-sm text-purple-900">
                  Este guia explica o fluxo em linguagem humana. Você pode fechar e continuar.
                </div>
              </div>
            </div>
          </div>
        )}

        {showIntro && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-[90vw] max-w-xl rounded-xl shadow-xl p-6 border border-gray-200">
              <div className="mb-4">
                <p className="text-xs uppercase tracking-wider text-gray-500 font-bold">Modo inicial</p>
                <h3 className="text-2xl font-extrabold text-gray-900">Escolha como começar</h3>
              </div>
              <p className="text-gray-600 mb-6">
                No modo explicativo, cada tela abre com o guia do fluxo.
              </p>
              <div className="grid gap-3">
                <button
                  onClick={() => {
                    setExplainMode(true);
                    setIsHelpOpen(true);
                    setShowIntro(false);
                  }}
                  className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition"
                >
                  Modo Explicativo
                </button>
                <button
                  onClick={() => {
                    setExplainMode(false);
                    setIsHelpOpen(false);
                    setShowIntro(false);
                  }}
                  className="w-full border border-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 transition"
                >
                  Eu me viro e entendo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryboardMock;
