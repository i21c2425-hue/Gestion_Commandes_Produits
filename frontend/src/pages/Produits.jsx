import { useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';
import Modal from '../components/Modal.jsx';

// -----------------------------------------------------------------------
// Icones SVG inline (aucune dependance a installer)
// -----------------------------------------------------------------------
const IconPlus = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const IconTrash = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" />
  </svg>
);
const IconBoxEmpty = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M21 8 12 3 3 8l9 5 9-5Z" />
    <path d="M3 8v8l9 5 9-5V8" />
  </svg>
);
const IconSearch = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const IconStack = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="m12 3 8 4-8 4-8-4 8-4Z" />
    <path d="m4 11 8 4 8-4M4 15l8 4 8-4" />
  </svg>
);
const IconAlert = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M10.3 3.9 1.9 18a1.8 1.8 0 0 0 1.6 2.7h17a1.8 1.8 0 0 0 1.6-2.7L13.7 3.9a1.8 1.8 0 0 0-3.4 0Z" />
    <path d="M12 9v4M12 17h.01" />
  </svg>
);
const IconCoin = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v10M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1 3 2.2-1.3 1.8-3 2-3 .8-3 2 1.3 2.3 3 2.3 3-1 3-2.3" />
  </svg>
);

// formulaire vide par defaut, reutilise a l'ouverture et apres l'ajout
const FORM_VIDE = {
  nom_produit: '',
  marque: '',
  couleur: '',
  stockage_go: '',
  ram_go: '',
  description: '',
  prix: '',
  stock: '',
  id_categorie: ''
};

// style commun pour les champs du formulaire (clair + sombre)
const inputClass =
  'w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition';

export default function Produits() {
  const [produits, setProduits] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [form, setForm] = useState(FORM_VIDE);

  // la fenetre d'ajout est fermee par defaut : le produit s'ajoute
  // maintenant dans sa propre fenetre plutot que directement dans la page
  const [modaleOuverte, setModaleOuverte] = useState(false);

  // simple recherche cote client, ne touche a aucune requete API existante
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    chargerProduits();
  }, []);

  async function chargerProduits() {
    try {
      setChargement(true);
      const res = await axiosClient.get('/produits');
      setProduits(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setChargement(false);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function ouvrirModale() {
    setForm(FORM_VIDE);
    setModaleOuverte(true);
  }

  function fermerModale() {
    if (envoiEnCours) return; // on evite de fermer pendant un envoi
    setModaleOuverte(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEnvoiEnCours(true);

    try {
      await axiosClient.post('/produits', form);
      // on vide le formulaire, on ferme la fenetre et on recharge la liste
      setForm(FORM_VIDE);
      setModaleOuverte(false);
      chargerProduits();
    } catch (err) {
      alert("Erreur lors de l'ajout du produit");
      console.log(err);
    } finally {
      setEnvoiEnCours(false);
    }
  }

  async function handleDelete(id) {
    const confirmation = window.confirm('Supprimer ce produit ?');
    if (!confirmation) return;

    try {
      await axiosClient.delete(`/produits/${id}`);
      chargerProduits();
    } catch (err) {
      console.log(err);
    }
  }

  // ----- indicateurs calcules a partir des donnees deja chargees -----
  const stats = useMemo(() => {
    const total = produits.length;
    const valeurStock = produits.reduce(
      (somme, p) => somme + Number(p.prix || 0) * Number(p.stock || 0),
      0
    );
    const enRupture = produits.filter((p) => Number(p.stock) === 0).length;
    const stockFaible = produits.filter((p) => Number(p.stock) > 0 && Number(p.stock) < 5).length;
    return { total, valeurStock, enRupture, stockFaible };
  }, [produits]);

  const produitsFiltres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return produits;
    return produits.filter(
      (p) =>
        p.nom_produit?.toLowerCase().includes(q) ||
        p.marque?.toLowerCase().includes(q) ||
        p.nom_categorie?.toLowerCase().includes(q)
    );
  }, [produits, recherche]);

  return (
    <div className="fade-in">
      {/* En-tete de page */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Modeles de telephones</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Gerez votre catalogue de telephones et leur stock.
          </p>
        </div>

        <button
          type="button"
          onClick={ouvrirModale}
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 active:bg-indigo-800 transition"
        >
          <IconPlus className="w-4 h-4" />
          Nouveau modele
        </button>
      </div>

      {/* Cartes de statistiques rapides */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <CarteStat
          label="Produits au catalogue"
          valeur={stats.total}
          icone={<IconStack className="w-5 h-5" />}
          couleur="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300"
        />
        <CarteStat
          label="Valeur du stock"
          valeur={`${stats.valeurStock.toLocaleString('fr-FR')} Ar`}
          icone={<IconCoin className="w-5 h-5" />}
          couleur="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
        />
        <CarteStat
          label="Stock faible (< 5)"
          valeur={stats.stockFaible}
          icone={<IconAlert className="w-5 h-5" />}
          couleur="bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300"
        />
        <CarteStat
          label="En rupture"
          valeur={stats.enRupture}
          icone={<IconAlert className="w-5 h-5" />}
          couleur="bg-red-50 text-red-600 dark:bg-red-900/40 dark:text-red-300"
        />
      </div>

      {/* Barre de recherche */}
      <div className="relative max-w-sm mb-5">
        <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher un modele ou une marque..."
          className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
        />
      </div>

      {/* Liste des produits */}
      {chargement ? (
        <div className="flex items-center justify-center py-16 text-slate-400 dark:text-slate-500 text-sm gap-2">
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Chargement des produits...
        </div>
      ) : produits.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
          <IconBoxEmpty className="w-10 h-10 mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm mb-4">Aucun modele pour le moment.</p>
          <button
            type="button"
            onClick={ouvrirModale}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <IconPlus className="w-4 h-4" />
            Ajouter votre premier modele
          </button>
        </div>
      ) : produitsFiltres.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
          <IconSearch className="w-8 h-8 mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm">Aucun resultat pour « {recherche} ».</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-700/80 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Modele</th>
                  <th className="px-4 py-3 text-left font-semibold">Marque</th>
                  <th className="px-4 py-3 text-left font-semibold">Fiche technique</th>
                  <th className="px-4 py-3 text-left font-semibold">Prix</th>
                  <th className="px-4 py-3 text-left font-semibold">Stock</th>
                  <th className="px-4 py-3 text-left font-semibold">Categorie</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {produitsFiltres.map((p) => (
                  <tr key={p.id_produit} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                      {p.nom_produit}
                      {p.couleur && (
                        <span className="block text-xs font-normal text-slate-400">{p.couleur}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{p.marque || '—'}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {p.stockage_go ? `${p.stockage_go} Go` : ''}
                      {p.stockage_go && p.ram_go ? ' · ' : ''}
                      {p.ram_go ? `${p.ram_go} Go RAM` : ''}
                      {!p.stockage_go && !p.ram_go ? '—' : ''}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {Number(p.prix).toLocaleString('fr-FR')} Ar
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          Number(p.stock) === 0
                            ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                            : Number(p.stock) < 5
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{p.nom_categorie || '—'}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleDelete(p.id_produit)}
                        className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/30 px-2 py-1 rounded-lg text-xs font-medium transition"
                      >
                        <IconTrash className="w-3.5 h-3.5" />
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fenetre (modale) d'ajout de produit : separee du reste de la page */}
      <Modal
        open={modaleOuverte}
        onClose={fermerModale}
        title="Ajouter un modele"
        subtitle="Renseignez les informations du nouveau telephone."
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Nom du modele
              </label>
              <input
                name="nom_produit"
                value={form.nom_produit}
                onChange={handleChange}
                placeholder="Ex : Galaxy A15"
                autoFocus
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Marque
              </label>
              <input
                name="marque"
                value={form.marque}
                onChange={handleChange}
                placeholder="Ex : Samsung"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Couleur
              </label>
              <input
                name="couleur"
                value={form.couleur}
                onChange={handleChange}
                placeholder="Ex : Noir"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Prix (Ar)
              </label>
              <input
                name="prix"
                value={form.prix}
                onChange={handleChange}
                placeholder="0.00"
                type="number"
                step="0.01"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Stockage (Go)
              </label>
              <input
                name="stockage_go"
                value={form.stockage_go}
                onChange={handleChange}
                placeholder="Ex : 128"
                type="number"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                RAM (Go)
              </label>
              <input
                name="ram_go"
                value={form.ram_go}
                onChange={handleChange}
                placeholder="Ex : 6"
                type="number"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Stock
              </label>
              <input
                name="stock"
                value={form.stock}
                onChange={handleChange}
                placeholder="0"
                type="number"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                ID categorie
              </label>
              <input
                name="id_categorie"
                value={form.id_categorie}
                onChange={handleChange}
                placeholder="Optionnel"
                type="number"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Description
              </label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Courte description du telephone"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={fermerModale}
              className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={envoiEnCours}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <IconPlus className="w-4 h-4" />
              {envoiEnCours ? 'Ajout en cours...' : 'Ajouter le modele'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

// petite carte reutilisable pour les indicateurs en haut de page
function CarteStat({ label, valeur, icone, couleur }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${couleur}`}>
        {icone}
      </div>
      <div className="min-w-0">
        <p className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight truncate">
          {valeur}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{label}</p>
      </div>
    </div>
  );
}
