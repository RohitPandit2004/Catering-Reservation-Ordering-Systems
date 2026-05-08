import { RecommendationForm } from './recommendation-form';

export default function RecommendationsPage() {
  return (
    <div
      className="min-h-[calc(100vh-4rem)] py-8 bg-cover bg-center"
      style={{ backgroundImage: "url('https://i.postimg.cc/pXg9kS5r/774826042-h.jpg')" }}
    >
      <div className="bg-black/50 min-h-[calc(100vh-4rem)] py-8">
        <div className="container">
          <RecommendationForm />
        </div>
      </div>
    </div>
  );
}
