const Description = ({ choiceToView, currentBrand }) => {
    const descriptions = {
        cat: {
            "ROYAL CANIN": "ROYAL CANIN is scientifically formulated cat food designed to meet the specific nutritional needs of cats based on their breed, age, and health requirements. Each recipe provides balanced nutrition for optimal well-being.",
            "EUCANUBA": "EUCANUBA is advanced nutrition for cats, crafted with high animal protein content and vital nutrients to support lean muscles, a healthy urinary tract, and an active lifestyle.",
            "PURINA": "PURINA is high-quality cat food developed with veterinarians and nutritionists to support a cat’s overall health, including strong immunity, a shiny coat, and digestive wellness.",
            "IAMS": "Premium cat food enriched with essential nutrients and high-quality protein to promote healthy muscles, a strong heart, and a vibrant coat. Tailored formulas for every life stage."
        },
        dog: {
            "ROYAL CANIN": "ROYAL CANIN is specialized dog food developed through scientific research to provide precisely balanced nutrition tailored to your dog's age, size, breed, and specific health needs. Each formula contains optimal nutrients to support overall health, energy levels, and well-being.",
            "EUCANUBA": "EUCANUBA is high-protein dog food enriched with quality animal proteins to promote lean muscle development and an active lifestyle. Scientifically formulated, Eukanuba ensures complete nutrition for healthy teeth, skin, coat, and optimal digestion.",
            "BOSCH": "BOSCH is premium German-made dog food crafted with high-quality, natural ingredients and free from artificial additives. Its balanced formulas support joint health, a shiny coat, and a strong digestive system, making it suitable for dogs of all ages.",
            "WOLF OF WILDERNESS": "WOLF OF WILDERNESS is grain-free dog food inspired by the natural diet of wolves. With a high meat content and a blend of wild herbs, this formula provides nutrients close to a dog’s ancestral diet, supporting strength, endurance, and overall health."
        }
    };

    const description = descriptions[choiceToView]?.[currentBrand] || null;

    return description &&
        <div className="description-section">
            <p>{description}</p>
        </div>;
};

export default Description;

