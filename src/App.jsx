import s from './App.module.css'
import produtos from './constants/produtos.json'
import { Card } from './components/card'

function App() {
//funcionalidades js

  return (
    <>
      <h1 className={s.titulo}>Página de produtos</h1>
      <main className={s.principal}>
        {produtos.map((item) => {
          return(
            <div key={item.id} className={s.card}>
              <Card imagem={item.image} nome={item.name} descricao={item.desc} valor={item.value}/>
            </div>
          )
        })}
      </main>
    </>
  )
}

export default App
