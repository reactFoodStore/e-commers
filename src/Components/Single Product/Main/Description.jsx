const Description = ({ product, panelRefs }) => {
    if (!product) {
        return <p className="error-message">⚠ Продуктът не е намерен!</p>;
    }

    return (
        <div ref={(el) => (panelRefs.current[0] = el)}>
            {product.description && (
                product.description.map((item, i) => (
                    <p key={i} className="product-description">{item}</p>
                ))
            )}

            <h4>{product.name}</h4>

            {product.descriptionList && (
                <ul className="product-description-list">
                    {product.descriptionList.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Description;

