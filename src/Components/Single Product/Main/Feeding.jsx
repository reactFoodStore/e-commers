const Feeding = ({ product, panelRefs }) => {
    return (
        <div ref={(el) => (panelRefs.current[2] = el)}>
            <h3>Feeding recommendation:</h3><hr className="hr" />
            <p>{product.feedingTitle}</p>
            {product.feeding ? (
                <table>
                    <thead>
                        <tr>
                            <th>Dog's weight</th>
                            <th>Serving in g/day</th>
                        </tr>
                    </thead>
                    <tbody>
                        {product.feeding.map((item, i) => (
                            <tr key={i}>
                                <td>{item[0]}</td>
                                <td>{item[1]}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )
                :
                null
            }
        </div>
    );
}

export default Feeding;
