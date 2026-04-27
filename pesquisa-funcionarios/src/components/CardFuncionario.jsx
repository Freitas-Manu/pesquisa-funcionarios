import styles from './CardFuncionario.module.css';

function CardFuncionario({ nome, cargo, dataAdmissao, foto }) {
    return (
        <>
            <div className={styles.card}>
                <img className={styles['foto']} src={foto} alt={`Foto de ${nome}`}></img>
                <h3 className={styles[`nome`]}>{nome}</h3>
                <p className={styles[`texto`]}>Cargo: {cargo}</p>
                <p className={styles[`texto`]}>Desde: {dataAdmissao}</p>
            </div>
        </>
    );
}

export default CardFuncionario;
