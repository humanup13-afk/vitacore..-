import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2" size={20} />
          Voltar
        </Button>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
          <h1 className="text-3xl font-bold mb-6">Política de Privacidade</h1>

          <div className="space-y-6 text-slate-600 dark:text-slate-300">
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">1. Informações Coletadas</h2>
              <p>
                Coletamos informações que você nos fornece diretamente, como nome, email,
                dados de perfil e informações de uso do aplicativo (metas, tarefas, treinos, etc.).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">2. Como Usamos Suas Informações</h2>
              <p>
                Usamos suas informações para:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Fornecer e melhorar nossos serviços</li>
                <li>Personalizar sua experiência</li>
                <li>Processar pagamentos</li>
                <li>Enviar notificações importantes</li>
                <li>Analisar o uso do aplicativo</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">3. Armazenamento de Dados</h2>
              <p>
                Seus dados são armazenados de forma segura no Supabase, uma plataforma de banco de dados
                com criptografia e medidas de segurança robustas. Utilizamos conexões HTTPS para
                todas as transmissões de dados.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">4. Compartilhamento de Informações</h2>
              <p>
                Não vendemos suas informações pessoais. Compartilhamos dados apenas com:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Processadores de pagamento (Mercado Pago)</li>
                <li>Provedores de infraestrutura (Supabase)</li>
                <li>Quando exigido por lei</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">5. Seus Direitos</h2>
              <p>
                Você tem o direito de:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Acessar seus dados pessoais</li>
                <li>Corrigir informações incorretas</li>
                <li>Solicitar a exclusão de seus dados</li>
                <li>Exportar seus dados</li>
                <li>Cancelar sua conta a qualquer momento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">6. Cookies e Tecnologias Similares</h2>
              <p>
                Usamos cookies para melhorar sua experiência, manter sua sessão ativa e
                analisar o uso do aplicativo. Você pode desabilitar cookies nas configurações
                do seu navegador.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">7. Segurança</h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais para proteger
                seus dados contra acesso não autorizado, perda ou destruição.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">8. Alterações na Política</h2>
              <p>
                Podemos atualizar esta política periodicamente. Notificaremos você sobre
                mudanças significativas por email ou através do aplicativo.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">9. Contato</h2>
              <p>
                Para questões sobre privacidade ou para exercer seus direitos, entre em contato:
                contato@vitacore.app
              </p>
            </section>

            <p className="text-sm text-slate-500 mt-8">
              Última atualização: Janeiro de 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
