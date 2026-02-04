import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, CheckCircle2, UserIcon } from 'lucide-react';
import { userSchema, type UserFormData } from '../validators/userSchema';


const UserForm = () => {
  const [submittedData, setSubmittedData] = useState<UserFormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema)
  });

  const onSubmit = async (data: UserFormData) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    setSubmittedData(data);
    reset();
  };

  return (
    <div className="space-y-6 max-w-125">
      <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 w-full ">
        <h2 className="text-xl font-bold mb-4 text-slate-800 flex items-center justify-center gap-2">
          <UserIcon className="w-5 h-5 text-blue-600" />
          Registrar Usuario
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-500 mb-1 translate-x-2">
              Nombre:
            </label>
            <input
              id="name"
              type="text"
              {...register('name')}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all
                ${errors.name
                  ? 'border-red-300 focus:ring-red-200 focus:border-red-400'
                  : 'border-slate-300 focus:ring-blue-100 focus:border-blue-500'
                }`}
              placeholder="Escribe tu nombre"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-500 mb-1 translate-x-2">
              Email :
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all
                ${errors.email
                  ? 'border-red-300 focus:ring-red-200 focus:border-red-400'
                  : 'border-slate-300 focus:ring-blue-100 focus:border-blue-500'
                }`}
              placeholder="nombre@ejemplo.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm hover:shadow-md cursor-pointer"
          >
            {isSubmitting ? 'Procesando...' : (
              <>
                Enviar <Send size={18} />
              </>
            )}
          </button>
        </form>
      </div>


      {submittedData && (
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 mb-3 text-blue-800">
            <CheckCircle2 className="w-6 h-6" />
            <h3 className="text-lg font-bold">
              Datos :
            </h3>
          </div>
          <div className="bg-white/60 p-4 rounded-lg text-sm space-y-2">
            <p>
              <span className="font-semibold text-slate-600">
                Nombre:
              </span>
              {submittedData.name}
            </p>
            <p>
              <span className="font-semibold text-slate-600">
                Email:
              </span>
              {submittedData.email}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserForm;