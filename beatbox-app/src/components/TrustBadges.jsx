import { ShieldCheck, Users, Zap } from 'lucide-react';
import './TrustBadges.css';

export default function TrustBadges() {
  const badges = [
    {
      icon: <ShieldCheck size={32} />,
      title: "100% Secure Payment",
      description: "Your transactions are protected by industry-leading encryption."
    },
    {
      icon: <Users size={32} />,
      title: "Official Event Partners",
      description: "Direct partnership with promoters guarantees authentic tickets."
    },
    {
      icon: <Zap size={32} />,
      title: "Fast Checkout",
      description: "Seamless booking experience with instant digital delivery."
    }
  ];

  return (
    <section className="trust-badges-section">
      <div className="container">
        <div className="trust-badges-grid">
          {badges.map((badge, index) => (
            <div key={index} className="trust-badge-card glass">
              <div className="badge-icon-wrapper">
                {badge.icon}
              </div>
              <h4 className="badge-title">{badge.title}</h4>
              <p className="badge-description">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
