import { Link } from 'react-router-dom';
import '@/Styles/tips.css'

const CatTips = () => {
    return (
        <div className="cat-tips-container">
            <h1 className="cat-tips-title">🐱 Useful Tips for Your Cat</h1>

            <section className="cat-tips-section">
                <h2 className="cat-tips-heading">How to Choose the Best Food for Your Cat?</h2>
                <p className="cat-tips-text">
                    A cat’s diet plays a crucial role in its health and longevity. Here are some essential tips for choosing the right food:
                </p>
                <ul className="cat-tips-list">
                    <li className="cat-tips-item">
                        <strong>🐟 High-Quality Protein:</strong> Cats are obligate carnivores, meaning they need animal-based proteins like chicken, turkey, fish, or beef.
                    </li>
                    <li className="cat-tips-item">
                        <strong>🥩 Essential Nutrients:</strong> Taurine, an amino acid found in meat, is vital for a cat’s heart, vision, and digestion.
                    </li>
                    <li className="cat-tips-item">
                        <strong>🧀 Low-Carb Diet:</strong> Unlike dogs, cats don’t need many carbohydrates. Avoid foods with excessive grains, corn, or soy.
                    </li>
                    <li className="cat-tips-item">
                        <strong>🛑 Avoid Artificial Additives:</strong> Choose cat food without artificial colors, flavors, or preservatives.
                    </li>
                    <li className="cat-tips-item">
                        <strong>💧 Wet vs. Dry Food:</strong> Wet food helps with hydration, while dry food supports dental health. A combination of both is ideal.
                    </li>
                </ul>
            </section>

            <section className="cat-tips-section">
                <h2 className="cat-tips-heading">🚫 Foods That Cats Should Avoid</h2>
                <p className="cat-tips-text">
                    Some human foods can be toxic to cats and should never be included in their diet:
                </p>
                <ul className="cat-tips-list">
                    <li className="cat-tips-item">❌ <strong>Onions & Garlic:</strong> Can cause anemia and damage red blood cells.</li>
                    <li className="cat-tips-item">❌ <strong>Chocolate & Caffeine:</strong> Contains theobromine, which is highly toxic to cats.</li>
                    <li className="cat-tips-item">❌ <strong>Dairy Products:</strong> Many cats are lactose intolerant and can’t digest milk properly.</li>
                    <li className="cat-tips-item">❌ <strong>Grapes & Raisins:</strong> Can cause kidney failure, even in small amounts.</li>
                    <li className="cat-tips-item">❌ <strong>Raw Fish & Bones:</strong> May contain harmful bacteria and bones that could cause choking.</li>
                </ul>
            </section>

            <section className="cat-tips-section">
                <h2 className="cat-tips-heading">✅ Top 5 Tips for a Healthy Diet</h2>
                <p className="cat-tips-text">
                    A proper diet will keep your cat healthy and happy. Follow these tips to ensure balanced nutrition:
                </p>
                <ul className="cat-tips-list">
                    <li className="cat-tips-item">✔️ <strong>Stick to high-protein, low-carb meals:</strong> Cats need animal protein for energy and muscle maintenance.</li>
                    <li className="cat-tips-item">✔️ <strong>Provide fresh water daily:</strong> Cats often don’t drink enough water, so encourage hydration with a water fountain.</li>
                    <li className="cat-tips-item">✔️ <strong>Feed small, frequent meals:</strong> Cats prefer multiple small meals throughout the day instead of one large portion.</li>
                    <li className="cat-tips-item">✔️ <strong>Avoid overfeeding:</strong> Obesity is a common issue in cats, leading to diabetes and joint problems.</li>
                    <li className="cat-tips-item">✔️ <strong>Consult your vet regularly:</strong> Get professional dietary advice to suit your cat’s age and health condition.</li>
                </ul>
            </section>
        </div>
    );
};

export default CatTips;
