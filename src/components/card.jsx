// export const Card = (props) => {
//     return(
//         <>   
//             <img src={item.image} alt={item.name} />
//                 <div>
//                     <h2>props.nome</h2>
//                     <p>{props.descricao}</p>
//                     <h3>${(props.valor).toFixed(2)}</h3>
//                 </div>
//         </>
//     )
// }

import s from './card.module.css'

export const Card = ({imagem, nome, descricao, valor}) => {
    return(
        <>
            <img className={s.cardImage} src={imagem} alt={nome} />
            <div className={s.wrapText}>
                <h2>{nome}</h2>
                <p>{descricao}</p>
                <h3>${valor.toFixed(2)}</h3>
             </div>
         </>
     )

}