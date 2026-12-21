import { PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-white py-6">
      <div className="mx-auto max-w-5xl px-4 text-center text-sm text-[#5B6673] sm:px-6 lg:px-8">
        {PERSONAL_INFO.name} &bull; {CURRENT_YEAR}
      </div>
    </footer>
  );
}
