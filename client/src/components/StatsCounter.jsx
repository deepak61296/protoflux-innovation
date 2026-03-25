import { useState, useEffect, useRef } from 'react';
import { FiUsers, FiBox, FiNavigation } from 'react-icons/fi';

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

export default function StatsCounter() {
  const stats = [
    { icon: FiUsers, value: 500, suffix: '+', label: 'Students Trust Us' },
    { icon: FiBox, value: 300, suffix: '+', label: 'Projects Delivered' },
    { icon: FiNavigation, value: 80, suffix: '+', label: 'Drone Projects' },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => {
            const { count, ref } = useCountUp(stat.value, 2000);
            const Icon = stat.icon;
            return (
              <div className="stats-card" key={i} ref={ref}>
                <div className="stats-icon">
                  <Icon size={28} />
                </div>
                <div className="stats-number">
                  {count}{stat.suffix}
                </div>
                <div className="stats-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
