
const Ingredients = ({ product, panelRefs }) => {
    return (
        <div ref={(el) => (panelRefs.current[1] = el)}>
            {product.ingredients
                ? product.ingredients.map((item, i) => (
                    <section key={i}>
                        <h4>{Object.keys(item)[0]}:</h4>
                        <p>{Object.values(item)[0]}</p>
                        <h4>{Object.keys(item)[1]} per kg:</h4>
                        <p>{Object.values(item)[1]}</p>
                    </section>
                ))
                : null
            }

            {product.constituents ? (
                <table>
                    <tbody>
                        {product.constituents.map((item, i) => (
                            <tr key={i}>
                                <td>{item.name}</td>
                                <td>{item.value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )
                : null
            }
        </div>
    );
}

export default Ingredients;
