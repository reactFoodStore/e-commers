import { Link } from 'react-router-dom';
import '@/Styles/tips.css'

const DogTips = () => {
  return (
    <div className="dog-tips-container">
      <h1 className="dog-tips-title">🐶 Useful Tips for Your Dog</h1>

      <section className="dog-tips-section">
        <h2 className="dog-tips-heading">How to Choose the Best Food for Your Dog?</h2>
        <p className="dog-tips-text">
          Choosing the right food for your dog is essential for its overall health and well-being. Here are some key factors to consider when selecting dog food:
        </p>
        <ul className="dog-tips-list">
          <li className="dog-tips-item">
            <strong>🐾 Age & Size:</strong> Puppies, adults, and senior dogs have different nutritional needs. Small breeds require different food than large breeds.
          </li>
          <li className="dog-tips-item">
            <strong>🥩 Quality Ingredients:</strong> Choose food that contains real meat (chicken, beef, lamb, or fish) as the primary protein source. Avoid artificial additives, by-products, and preservatives.
          </li>
          <li className="dog-tips-item">
            <strong>🍃 Nutritional Balance:</strong> A good dog diet should include proteins, healthy fats, fiber, vitamins, and minerals. Look for omega-3 and omega-6 fatty acids for a shiny coat.
          </li>
          <li className="dog-tips-item">
            <strong>⚖️ Special Dietary Needs:</strong> If your dog has allergies, a sensitive stomach, or other health concerns, consult a veterinarian for recommendations on hypoallergenic or grain-free diets.
          </li>
          <li className="dog-tips-item">
            <strong>🥘 Wet vs. Dry Food:</strong> Dry kibble is good for dental health, while wet food provides hydration and is easier to digest. A mix of both can be beneficial.
          </li>
        </ul>
      </section>

      <section className="dog-tips-section">
        <h2 className="dog-tips-heading">🚫 Foods That Dogs Should Avoid</h2>
        <p className="dog-tips-text">
          Some human foods can be extremely harmful or even toxic to dogs. Always keep these foods out of reach:
        </p>
        <ul className="dog-tips-list">
          <li className="dog-tips-item">❌ <strong>Chocolate & Caffeine:</strong> Contains theobromine, which is toxic to dogs and can cause heart issues.</li>
          <li className="dog-tips-item">❌ <strong>Grapes & Raisins:</strong> Can lead to kidney failure, even in small amounts.</li>
          <li className="dog-tips-item">❌ <strong>Onions & Garlic:</strong> Damage red blood cells and can cause anemia.</li>
          <li className="dog-tips-item">❌ <strong>Xylitol (Artificial Sweetener):</strong> Found in gum, candies, and baked goods. Causes low blood sugar and liver failure.</li>
          <li className="dog-tips-item">❌ <strong>Cooked Bones:</strong> Can splinter and cause choking or internal injuries.</li>
        </ul>
      </section>

      <section className="dog-tips-section">
        <h2 className="dog-tips-heading">✅ Top 5 Tips for a Healthy Diet</h2>
        <p className="dog-tips-text">
          Ensuring a balanced diet is key to your dog's health. Here are some essential tips to follow:
        </p>
        <ul className="dog-tips-list">
          <li className="dog-tips-item">✔️ <strong>Stick to a consistent feeding schedule:</strong> Feed your dog at the same times every day to regulate digestion.</li>
          <li className="dog-tips-item">✔️ <strong>Provide fresh water:</strong> Hydration is crucial, so always keep a bowl of clean water available.</li>
          <li className="dog-tips-item">✔️ <strong>Monitor portion sizes:</strong> Overfeeding leads to obesity, which can cause joint problems and heart disease.</li>
          <li className="dog-tips-item">✔️ <strong>Choose healthy treats:</strong> Opt for natural treats like carrots, apples, or peanut butter (without xylitol).</li>
          <li className="dog-tips-item">✔️ <strong>Regular vet check-ups:</strong> Consult your vet for personalized diet recommendations and health monitoring.</li>
        </ul>
      </section>
    </div>
  );
};

export default DogTips;


