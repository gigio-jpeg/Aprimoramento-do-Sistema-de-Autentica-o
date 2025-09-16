export default function Home(){
  return (
    <div className="space-y-8">
      <section className="p-6 bg-white dark:bg-slate-800 rounded shadow">
        <h2 className="text-xl font-bold mb-2">Seção 1 — Apresentação</h2>
        <p>Bem-vindo ao sistema de autenticação aprimorado. Esta é a seção de apresentação.</p>
      </section>

      <section className="p-6 bg-white dark:bg-slate-800 rounded shadow">
        <h2 className="text-xl font-bold mb-2">Seção 2 — Funcionalidades</h2>
        <ul className="list-disc pl-5">
          <li>Validação de credenciais</li>
          <li>Sistema de temas</li>
          <li>Persistência de login</li>
        </ul>
      </section>

      <section className="p-6 bg-white dark:bg-slate-800 rounded shadow">
        <h2 className="text-xl font-bold mb-2">Seção 3 — Contato / Info</h2>
        <p>Decisões técnicas e instruções estão no README.</p>
      </section>
    </div>
  )
}
