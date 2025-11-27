import { useState } from "react";
import { ChevronDown, Award, CheckCircle2 } from "lucide-react";
import "../styles/home.css";

interface Exercise {
  id: number;
  title: string;
  description: string;
  icon: string;
  content: React.ReactNode;
  completed: boolean;
}

export default function Home() {
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  const toggleExercise = (id: number) => {
    setExpandedExercise(expandedExercise === id ? null : id);
  };

  const markAsCompleted = (id: number) => {
    if (!completedExercises.includes(id)) {
      setCompletedExercises([...completedExercises, id]);
    }
  };

  const exercises: Exercise[] = [
    {
      id: 1,
      title: "Identification (Totale ou Partielle)",
      description: "Identifiez si chaque question est une interrogation totale ou partielle",
      icon: "/exercise-icon-1.png",
      content: (
        <div className="exercise-content">
          <div className="exercise-table">
            <div className="table-row header">
              <div className="table-cell">Question</div>
              <div className="table-cell">Type</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Est-ce que tu as fini tes devoirs ?</div>
              <div className="table-cell">Interrogation Totale (IT)</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Où vas-tu en vacances cet été ?</div>
              <div className="table-cell">Interrogation Partielle (IP)</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Avez-vous compris la leçon ?</div>
              <div className="table-cell">Interrogation Totale (IT)</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Qui a pris mon livre ?</div>
              <div className="table-cell">Interrogation Partielle (IP)</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Pourquoi es-tu en retard ?</div>
              <div className="table-cell">Interrogation Partielle (IP)</div>
            </div>
          </div>
        </div>
      ),
      completed: false,
    },
    {
      id: 2,
      title: "Transformation (Question Totale)",
      description: "Transformez les phrases en questions totales",
      icon: "/exercise-icon-2.png",
      content: (
        <div className="exercise-content">
          <p className="exercise-instruction">
            Transformez chaque phrase déclarative en question totale en utilisant les trois formes :
            <strong> intonation</strong>, <strong>"Est-ce que"</strong> et <strong>inversion du sujet</strong>.
          </p>
          <div className="exercise-example">
            <p><strong>Exemple :</strong> "Vous parlez français."</p>
            <ul>
              <li><strong>Intonation :</strong> Vous parlez français ?</li>
              <li><strong>Est-ce que :</strong> Est-ce que vous parlez français ?</li>
              <li><strong>Inversion :</strong> Parlez-vous français ?</li>
            </ul>
          </div>
        </div>
      ),
      completed: false,
    },
    {
      id: 3,
      title: "Transformation (Question Partielle)",
      description: "Transformez les phrases en questions partielles",
      icon: "/exercise-icon-3.png",
      content: (
        <div className="exercise-content">
          <p className="exercise-instruction">
            Transformez les phrases déclaratives suivantes en questions partielles en interrogeant sur l'élément souligné.
          </p>
          <div className="exercise-example">
            <p><strong>Exemples :</strong></p>
            <ul>
              <li>"Le cours commence <u>à huit heures</u>." → <strong>Quand commence le cours ?</strong></li>
              <li>"J'ai rencontré <u>mon ami</u> hier soir." → <strong>Qui as-tu rencontré hier soir ?</strong></li>
              <li>"Elle a mis le vase <u>sur la table</u>." → <strong>Où a-t-elle mis le vase ?</strong></li>
            </ul>
          </div>
        </div>
      ),
      completed: false,
    },
    {
      id: 4,
      title: "Choix du Mot Interrogatif",
      description: "Complétez les questions avec le mot interrogatif approprié",
      icon: "/exercise-icon-1.png",
      content: (
        <div className="exercise-content">
          <p className="exercise-instruction">
            Complétez les questions partielles suivantes avec le mot interrogatif qui convient :
            <strong> Qui, Que, Où, Quand, Comment, Pourquoi, Quel(le)(s)</strong>
          </p>
          <div className="exercise-example">
            <p><strong>Exemples :</strong></p>
            <ul>
              <li><strong>Que</strong> est-ce que tu fais ce week-end ?</li>
              <li><strong>Quelle</strong> est la capitale de la France ?</li>
              <li><strong>Pourquoi</strong> as-tu choisi cette couleur ?</li>
              <li><strong>Quand</strong> est-ce que vous partez en voyage ?</li>
              <li><strong>Comment</strong> vous rendez-vous à la gare ?</li>
            </ul>
          </div>
        </div>
      ),
      completed: false,
    },
    {
      id: 5,
      title: "Réécriture (Forme Soutenue)",
      description: "Réécrivez les questions en forme soutenue",
      icon: "/exercise-icon-2.png",
      content: (
        <div className="exercise-content">
          <p className="exercise-instruction">
            Réécrivez les questions suivantes (en langage courant) en utilisant la <strong>forme soutenue</strong> (inversion du sujet).
          </p>
          <div className="exercise-example">
            <p><strong>Exemples :</strong></p>
            <ul>
              <li>"Qu'est-ce que tu regardes ?" → <strong>Que regardes-tu ?</strong></li>
              <li>"Est-ce qu'il vient avec nous ?" → <strong>Vient-il avec nous ?</strong></li>
              <li>"Où est-ce que vous allez ?" → <strong>Où allez-vous ?</strong></li>
              <li>"Pourquoi est-ce qu'elle rit ?" → <strong>Pourquoi rit-elle ?</strong></li>
              <li>"Tu as quel âge ?" → <strong>Quel âge as-tu ?</strong></li>
            </ul>
          </div>
        </div>
      ),
      completed: false,
    },
  ];

  const completionPercentage = Math.round((completedExercises.length / exercises.length) * 100);

  return (
    <div className="home-container">
      {/* Header avec hero banner */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Exercices d'Interrogation</h1>
            <p className="hero-subtitle">Maîtrisez l'interrogation totale et partielle</p>
            <p className="hero-author">Par Yahya BEN YOUNES</p>
          </div>
          <div className="hero-image">
            <img src="/hero-banner.png" alt="French Questions Learning" />
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <section className="progress-section">
        <div className="progress-container">
          <div className="progress-info">
            <h2>Votre Progression</h2>
            <p>{completedExercises.length} sur {exercises.length} exercices complétés</p>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          <div className="progress-percentage">{completionPercentage}%</div>
        </div>
      </section>

      {/* Exercises Grid */}
      <section className="exercises-section">
        <div className="exercises-grid">
          {exercises.map((exercise) => (
            <div 
              key={exercise.id} 
              className={`exercise-card ${expandedExercise === exercise.id ? 'expanded' : ''} ${completedExercises.includes(exercise.id) ? 'completed' : ''}`}
            >
              <div 
                className="exercise-header"
                onClick={() => toggleExercise(exercise.id)}
              >
                <div className="exercise-header-left">
                  <img src={exercise.icon} alt={exercise.title} className="exercise-icon" />
                  <div className="exercise-info">
                    <h3>Exercice {exercise.id}</h3>
                    <p className="exercise-title">{exercise.title}</p>
                    <p className="exercise-description">{exercise.description}</p>
                  </div>
                </div>
                <div className="exercise-header-right">
                  {completedExercises.includes(exercise.id) && (
                    <CheckCircle2 className="completed-badge" size={24} color="#2ECC71" />
                  )}
                  <ChevronDown 
                    className={`chevron ${expandedExercise === exercise.id ? 'rotated' : ''}`}
                    size={24}
                  />
                </div>
              </div>

              {expandedExercise === exercise.id && (
                <div className="exercise-body">
                  {exercise.content}
                  <button 
                    className="complete-button"
                    onClick={() => markAsCompleted(exercise.id)}
                    disabled={completedExercises.includes(exercise.id)}
                  >
                    {completedExercises.includes(exercise.id) ? (
                      <>
                        <CheckCircle2 size={20} />
                        Exercice Complété
                      </>
                    ) : (
                      <>
                        <Award size={20} />
                        Marquer comme Complété
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      {completedExercises.length > 0 && (
        <section className="achievements-section">
          <div className="achievements-container">
            <h2>🎉 Vos Accomplissements</h2>
            <div className="badges-display">
              {completedExercises.length >= 1 && (
                <div className="badge">
                  <img src="/badge-success.png" alt="Badge" />
                  <p>Débutant</p>
                </div>
              )}
              {completedExercises.length >= 3 && (
                <div className="badge">
                  <img src="/badge-success.png" alt="Badge" />
                  <p>Intermédiaire</p>
                </div>
              )}
              {completedExercises.length === 5 && (
                <div className="badge">
                  <img src="/badge-success.png" alt="Badge" />
                  <p>Expert</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Exercices de Langue Française - Yahya BEN YOUNES</p>
        <p className="footer-tagline">Apprenez l'interrogation avec plaisir ! 🚀</p>
      </footer>
    </div>
  );
}
