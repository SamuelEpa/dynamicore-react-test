import { useNavigate } from "react-router-dom";

const App = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-linear-to-br from-blue-100 to-white">
      <div className="w-full max-w-2xl text-center">

        <div>
          <img src="/dynamicoreLogo.jpg" alt="Logo" className="w-52 h-52  mx-auto rounded-2xl mb-8" />
          <div className="text-6xl font-bold text-[#0B6BDC] mb-16">
          Welcome!
        </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            onClick={() => navigate("/users")}
            className="px-6 py-4 rounded-2xl shadow-lg bg-white hover:shadow-xl transition flex items-center justify-center gap-3 border border-gray-100 cursor-pointer"
            aria-label="Ver lista de usuarios"
          >
            <span className="text-lg font-medium"> Ver Lista de Usuarios</span>
          </button>

          <button
            onClick={() => navigate("/form")}
            className="px-6 py-4 rounded-2xl shadow-lg bg-linear-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600 transition flex items-center justify-center gap-3 cursor-pointer"
            aria-label="Ir al formulario"
          >
            <span className="text-lg font-medium">Ir al Formulario</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
