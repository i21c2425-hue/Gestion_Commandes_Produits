import { useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';
import Modal from '../components/Modal.jsx';

const IconClipboardEmpty = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="6" y="4" width="12" height="17" rx="2" />
    <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
  </svg>
);
const IconCoin = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v10M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1 3 2.2-1.3 1.8-3 2-3 .8-3 2 1.3 2.3 3 2.3 3-1 3-2.3" />
  </svg>
);
const IconClock = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </svg>
);
const IconTruck = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="1" y="6" width="14" height="10" rx="1" />
    <path d="M15 10h4l3 3v3h-7z" />
    <circle cx="5.5" cy="18" r="1.7" />
    <circle cx="17.5" cy="18" r="1.7" />
  </svg>
);
const IconPlus = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const IconMinus = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M5 12h14" />
  </svg>
);
const IconTrash = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6" />
  </svg>
);

const inputClass =
  'w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition';

const STATUT_STYLES = {
  'En attente':
    'bg-slate-100 text-slate-600 ring-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:ring-slate-600',
  Validee:
    'bg-blue-100 text-blue-700 ring-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:ring-blue-700',
  Expediee:
    'bg-amber-100 text-amber-700 ring-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:ring-amber-700',
  Livree:
    'bg-emerald-100 text-emerald-700 ring-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:ring-emerald-700',
  Annulee:
    'bg-red-100 text-red-700 ring-red-300 dark:bg-red-900/40 dark:text-red-300 dark:ring-red-700'
};

export default function Commandes() {
  const [commandes, setCommandes] = useState([]);
  const [clients, setClients] = useState([]);
  const [modeles, setModeles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  // fenetre "Nouvelle vente"
  const [modaleOuverte, setModaleOuverte] = useState(false);
  const [idClient, setIdClient] = useState('');
  const [panier, setPanier] = useState([]); // [{ id_produit, quantite }]

  useEffect(() => {
    chargerCommandes();
    chargerClients();
    chargerModeles();
  }, []);

  async function chargerCommandes() {
    try {
      setChargement(true);
      const res = await axiosClient.get('/commandes');
      setCommandes(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setChargement(false);
    }
  }

  async function chargerClients() {
    try {
      const res = await axiosClient.get('/clients');
      setClients(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  async function chargerModeles() {
    try {
      const res = await axiosClient.get('/produits');
      setModeles(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  async function changerStatut(id, nouveauStatut) {
    try {
      await axiosClient.put(`/commandes/${id}/statut`, { statut: nouveauStatut });
      // on recharge pour etre sur d'avoir la bonne valeur
      chargerCommandes();
    } catch (err) {
      console.log(err);
    }
  }

  // ----- gestion du panier dans la fenetre "Nouvelle vente" -----
  function ouvrirModale() {
    setIdClient('');
    setPanier([]);
    setModaleOuverte(true);
  }

  function fermerModale() {
    if (envoiEnCours) return;
    setModaleOuverte(false);
  }

  function ajouterAuPanier(idProduit) {
    if (!idProduit) return;
    setPanier((actuel) => {
      const existant = actuel.find((l) => l.id_produit === Number(idProduit));
      if (existant) {
        return actuel.map((l) =>
          l.id_produit === Number(idProduit) ? { ...l, quantite: l.quantite + 1 } : l
        );
      }
      return [...actuel, { id_produit: Number(idProduit), quantite: 1 }];
    });
  }

  function changerQuantite(idProduit, delta) {
    setPanier((actuel) =>
      actuel
        .map((l) => (l.id_produit === idProduit ? { ...l, quantite: l.quantite + delta } : l))
        .filter((l) => l.quantite > 0)
    );
  }

  function retirerDuPanier(idProduit) {
    setPanier((actuel) => actuel.filter((l) => l.id_produit !== idProduit));
  }

  const totalPanier = useMemo(() => {
    return panier.reduce((somme, ligne) => {
      const modele = modeles.find((m) => m.id_produit === ligne.id_produit);
      return somme + Number(modele?.prix || 0) * ligne.quantite;
    }, 0);
  }, [panier, modeles]);

  async function handleSubmitVente(e) {
    e.preventDefault();
    if (!idClient || panier.length === 0) return;

    setEnvoiEnCours(true);
    try {
      await axiosClient.post('/commandes', {
        id_client: Number(idClient),
        produits: panier
      });
      setModaleOuverte(false);
      chargerCommandes();
      chargerModeles(); // le stock a change
    } catch (err) {
      alert(err.response?.data?.error || "Erreur lors de la creation de la vente");
      console.log(err);
    } finally {
      setEnvoiEnCours(false);
    }
  }

  // indicateurs rapides, calcules a partir des commandes deja chargees
  const stats = useMemo(() => {
    const total = commandes.length;
    const chiffreAffaires = commandes.reduce((s, c) => s + Number(c.montant_total || 0), 0);
    const enAttente = commandes.filter((c) => c.statut === 'En attente').length;
    const enCours = commandes.filter((c) => c.statut === 'Validee' || c.statut === 'Expediee').length;
    return { total, chiffreAffaires, enAttente, enCours };
  }, [commandes]);

  return (
    <div className="fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Ventes</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Enregistrez une vente et suivez le statut de chaque commande.
          </p>
        </div>

        <button
          type="button"
          onClick={ouvrirModale}
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 active:bg-indigo-800 transition"
        >
          <IconPlus className="w-4 h-4" />
          Nouvelle vente
        </button>
      </div>

      {/* Cartes de statistiques rapides */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <CarteStat
          label="Ventes"
          valeur={stats.total}
          icone={<IconClipboardEmpty className="w-5 h-5" />}
          couleur="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300"
        />
        <CarteStat
          label="Chiffre d'affaires"
          valeur={`${stats.chiffreAffaires.toLocaleString('fr-FR')} Ar`}
          icone={<IconCoin className="w-5 h-5" />}
          couleur="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
        />
        <CarteStat
          label="En attente"
          valeur={stats.enAttente}
          icone={<IconClock className="w-5 h-5" />}
          couleur="bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-200"
        />
        <CarteStat
          label="Validees / Expediees"
          valeur={stats.enCours}
          icone={<IconTruck className="w-5 h-5" />}
          couleur="bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300"
        />
      </div>

      {chargement ? (
        <div className="flex items-center justify-center py-16 text-slate-400 dark:text-slate-500 text-sm gap-2">
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Chargement des commandes...
        </div>
      ) : commandes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
          <IconClipboardEmpty className="w-10 h-10 mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm mb-4">Aucune vente enregistree pour le moment.</p>
          <button
            type="button"
            onClick={ouvrirModale}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <IconPlus className="w-4 h-4" />
            Enregistrer votre premiere vente
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-700/80 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">N°</th>
                  <th className="px-4 py-3 text-left font-semibold">Client</th>
                  <th className="px-4 py-3 text-left font-semibold">Montant</th>
                  <th className="px-4 py-3 text-left font-semibold">Statut</th>
                  <th className="px-4 py-3 text-left font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {commandes.map((c) => (
                  <tr
                    key={c.id_commande}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                      #{c.id_commande}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {c.nom} {c.prenom}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {Number(c.montant_total).toLocaleString('fr-FR')} Ar
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={c.statut}
                        onChange={(e) => changerStatut(c.id_commande, e.target.value)}
                        className={`text-xs font-medium rounded-full px-3 py-1.5 ring-1 ring-inset border-0 focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer transition ${
                          STATUT_STYLES[c.statut] ||
                          'bg-slate-100 text-slate-600 ring-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:ring-slate-600'
                        }`}
                      >
                        <option value="En attente">En attente</option>
                        <option value="Validee">Validee</option>
                        <option value="Expediee">Expediee</option>
                        <option value="Livree">Livree</option>
                        <option value="Annulee">Annulee</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                      {new Date(c.date_commande).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fenetre (modale) "Nouvelle vente" : client + panier de modeles */}
      <Modal
        open={modaleOuverte}
        onClose={fermerModale}
        title="Nouvelle vente"
        subtitle="Choisissez un client puis ajoutez un ou plusieurs telephones."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmitVente}>
          <div className="mb-4">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Client
            </label>
            <select
              value={idClient}
              onChange={(e) => setIdClient(e.target.value)}
              className={inputClass}
              required
            >
              <option value="">Selectionner un client...</option>
              {clients.map((c) => (
                <option key={c.id_client} value={c.id_client}>
                  {c.prenom} {c.nom} ({c.email})
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Ajouter un modele de telephone
            </label>
            <select
              onChange={(e) => {
                ajouterAuPanier(e.target.value);
                e.target.value = '';
              }}
              defaultValue=""
              className={inputClass}
            >
              <option value="" disabled>
                Choisir un modele...
              </option>
              {modeles.map((m) => (
                <option key={m.id_produit} value={m.id_produit} disabled={Number(m.stock) === 0}>
                  {m.nom_produit} — {Number(m.prix).toLocaleString('fr-FR')} Ar
                  {Number(m.stock) === 0 ? ' (rupture)' : ` (${m.stock} en stock)`}
                </option>
              ))}
            </select>
          </div>

          {panier.length > 0 && (
            <div className="border border-slate-200 dark:border-slate-700 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 mb-4 overflow-hidden">
              {panier.map((ligne) => {
                const modele = modeles.find((m) => m.id_produit === ligne.id_produit);
                if (!modele) return null;
                return (
                  <div
                    key={ligne.id_produit}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white dark:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                        {modele.nom_produit}
                      </p>
                      <p className="text-xs text-slate-400">
                        {Number(modele.prix).toLocaleString('fr-FR')} Ar / unite
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => changerQuantite(ligne.id_produit, -1)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <IconMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium text-slate-800 dark:text-slate-100">
                        {ligne.quantite}
                      </span>
                      <button
                        type="button"
                        onClick={() => changerQuantite(ligne.id_produit, 1)}
                        disabled={ligne.quantite >= Number(modele.stock)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <IconPlus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => retirerDuPanier(ligne.id_produit)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                      >
                        <IconTrash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
            <div className="text-sm">
              <span className="text-slate-500 dark:text-slate-400">Total : </span>
              <span className="font-bold text-slate-800 dark:text-slate-100">
                {totalPanier.toLocaleString('fr-FR')} Ar
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={fermerModale}
                className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={envoiEnCours || !idClient || panier.length === 0}
                className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <IconPlus className="w-4 h-4" />
                {envoiEnCours ? 'Enregistrement...' : 'Enregistrer la vente'}
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}

// petite carte reutilisable pour les indicateurs en haut de page
// (identique dans l'esprit a celle de la page Produits, pour garder un style coherent)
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
