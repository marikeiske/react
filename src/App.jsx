import React, { useState, useEffect } from 'react';

// Componente de ícone para os campos do formulário
const InputIcon = ({ children }) => (
  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    {children}
  </div>
);

// Componente principal da aplicação
export default function App() {
  // Gerenciamento de estado para os campos do formulário
  const [name, setName] = useState('Seu Nome');
  const [title, setTitle] = useState('Seu Cargo ou Título');
  const [bio, setBio] = useState('Escreva uma breve biografia sobre você. Destaque suas paixões e habilidades principais em poucas linhas.');
  const [profileImage, setProfileImage] = useState('https://placehold.co/200x200/E6E6FA/4169E1?text=Perfil');
  
  // URL da imagem de fundo da página
  const pageBgImageUrl = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop';
  // URL da imagem de banner para o cartão
  const cardBannerUrl = 'https://www.transparentpng.com/thumb/technology/5-reasons-why-information-technology-is-important-for-your-business-1.png';

  // Efeito para carregar os dados do localStorage quando o componente é montado
  useEffect(() => {
    const savedData = localStorage.getItem('profileCardData');
    if (savedData) {
      const { name, title, bio, profileImage } = JSON.parse(savedData);
      setName(name);
      setTitle(title);
      setBio(bio);
      setProfileImage(profileImage);
    }
  }, []); // O array vazio garante que isso rode apenas uma vez

  // Função para salvar os dados no localStorage
  const handleSave = () => {
    const profileData = {
      name,
      title,
      bio,
      profileImage,
    };
    localStorage.setItem('profileCardData', JSON.stringify(profileData));
    alert('Dados salvos com sucesso!'); // Feedback para o usuário
  };

  return (
    <>
      {/* Importação das fontes do Google Fonts e animação CSS */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Roboto:wght@400;500&display=swap');
          body {
            font-family: 'Roboto', sans-serif;
          }
          .font-montserrat {
            font-family: 'Montserrat', sans-serif;
          }
          @keyframes spin-coin {
            0% {
              transform: rotateY(0deg);
            }
            100% {
              transform: rotateY(360deg);
            }
          }
          .animate-spin-coin {
            animation: spin-coin 5s linear infinite;
          }
        `}
      </style>

      {/* Container principal da aplicação */}
      <main 
        className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${pageBgImageUrl})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

            {/* Seção do Formulário (Esquerda) */}
            <div className="bg-black bg-opacity-40 backdrop-blur-sm p-8 rounded-2xl border border-purple-400/30 shadow-2xl">
              <h1 className="font-montserrat text-3xl font-bold text-white mb-2">Personalize seu Cartão</h1>
              <p className="text-purple-200 mb-6">Preencha os campos abaixo para ver as alterações em tempo real.</p>
              
              <form className="space-y-5">
                {/* Campo Nome */}
                <div className="relative">
                  <InputIcon>
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#90EE90" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  </InputIcon>
                  <input
                    type="text"
                    placeholder="Ex: Maria da Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-purple-900/20 text-white border border-purple-400/50 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all duration-300"
                  />
                </div>

                {/* Campo Cargo */}
                <div className="relative">
                  <InputIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#90EE90" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12.58A4.5 4.5 0 0 0 15.42 8H8.58A4.5 4.5 0 0 0 4 12.58V16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.42z"></path><line x1="12" y1="8" x2="12" y2="2"></line><line x1="8" y1="2" x2="16" y2="2"></line></svg>
                  </InputIcon>
                  <input
                    type="text"
                    placeholder="Ex: Desenvolvedora Web"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-purple-900/20 text-white border border-purple-400/50 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all duration-300"
                  />
                </div>

                {/* Campo Biografia */}
                <div className="relative">
                   <textarea
                    placeholder="Fale um pouco sobre você..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows="4"
                    className="w-full bg-purple-900/20 text-white border border-purple-400/50 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Campo URL da Imagem */}
                <div className="relative">
                  <InputIcon>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#90EE90" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"></path></svg>
                  </InputIcon>
                  <input
                    type="text"
                    placeholder="URL da sua imagem de perfil"
                    value={profileImage}
                    onChange={(e) => setProfileImage(e.target.value)}
                    className="w-full bg-purple-900/20 text-white border border-purple-400/50 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all duration-300"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSave}
                  className="w-full bg-green-400 text-gray-900 font-bold py-3 rounded-lg hover:bg-green-300 transition-colors duration-300 shadow-lg hover:shadow-green-400/50"
                >
                  Salvar Alterações
                </button>
              </form>
            </div>

            {/* Seção do Cartão (Direita) */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-sm bg-gradient-to-br from-purple-500/30 to-blue-500/30 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-purple-400/30 transition-all duration-500 hover:shadow-purple-400/40">
                {/* Banner do Cartão */}
                <div className="h-28 bg-cover bg-center relative" style={{ backgroundImage: `url(${cardBannerUrl})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundColor: 'rgba(65, 105, 225, 0.5)' }}>
                </div>
                
                {/* Conteúdo do Cartão */}
                <div className="p-6 text-center -mt-16">
                  <img
                    src={profileImage || 'https://placehold.co/200x200/E6E6FA/4169E1?text=Perfil'}
                    alt="Imagem de Perfil"
                    onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/200x200/E6E6FA/4169E1?text=Erro!'; }}
                    className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-green-300 shadow-lg animate-spin-coin"
                  />
                  <h2 className="font-montserrat text-2xl font-bold text-white mt-4">{name}</h2>
                  <h3 className="text-lg text-green-200 font-medium">{title}</h3>
                  <p className="text-purple-100 text-sm mt-3 leading-relaxed">
                    {bio}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}
