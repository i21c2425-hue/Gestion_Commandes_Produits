import { useEffect, useRef } from 'react';

/**
 * Fenêtre modale generique.
 *
 * Pourquoi ce composant existe :
 * avant, le formulaire "Ajouter un produit" restait affiche en permanence
 * dans la page, ce qui alourdissait l'ecran. Ici on le fait apparaitre
 * dans sa propre fenetre (une modale), separee du reste du contenu.
 *
 * Comportement inclus (standard pour ce genre de fenetre) :
 * - fermeture avec la touche Echap
 * - fermeture en cliquant en dehors de la fenetre (sur le fond assombri)
 * - le contenu de la page derriere ne scroll plus tant que la modale est ouverte
 */
export default function Modal({ open, onClose, title, subtitle, children, maxWidth = 'max-w-xl' }) {
  const panelRef = useRef(null);

  // fermeture au clavier (Echap)
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    // on bloque le scroll de l'arriere-plan pendant que la fenetre est ouverte
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      {/* fond assombri - un clic ici ferme la fenetre */}
      <div
        className="absolute inset-0 bg-slate-900/50 dark:bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* la fenetre elle-meme */}
      <div
        ref={panelRef}
        className={`relative w-full ${maxWidth} bg-white dark:bg-slate-900 rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 animate-scale-in max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 rounded-t-2xl">
          <div>
            <h2 id="modal-title" className="text-lg font-bold text-slate-800 dark:text-slate-100">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
