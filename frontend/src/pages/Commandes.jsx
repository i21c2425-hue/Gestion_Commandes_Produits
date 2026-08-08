<<<<<<< HEAD
import { useEffect, useMemo, useState } from 'react';
=======
import { useEffect, useState } from 'react';
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
import axiosClient from '../api/axiosClient';

const IconClipboardEmpty = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="6" y="4" width="12" height="17" rx="2" />
    <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
  </svg>
);
<<<<<<< HEAD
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
=======

const STATUT_STYLES = {
  'En attente': 'bg-slate-100 text-slate-600 ring-slate-300',
  Validee: 'bg-blue-100 text-blue-700 ring-blue-300',
  Expediee: 'bg-amber-100 text-amber-700 ring-amber-300',
  Livree: 'bg-emerald-100 text-emerald-700 ring-emerald-300',
  Annulee: 'bg-red-100 text-red-700 ring-red-300'
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
};

export default function Commandes() {
  const [commandes, setCommandes] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    chargerCommandes();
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

  async function changerStatut(id, nouveauStatut) {
    try {
      await axiosClient.put(`/commandes/${id}/statut`, { statut: nouveauStatut });
<<<<<<< HEAD
      // on recharge pour etre sur d'avoir la bonne valeur
      chargerCommandes();
=======
      chargerCommandes(); // on recharge pour etre sur d'avoir la bonne valeur
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
    } catch (err) {
      console.log(err);
    }
  }

<<<<<<< HEAD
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
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Commandes</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Suivez et mettez a jour le statut de chaque commande.
        </p>
      </div>

      {/* Cartes de statistiques rapides */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <CarteStat
          label="Commandes"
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
=======
  return (
    <div className="fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Commandes</h1>
        <p className="text-sm text-slate-500 mt-1">Suivez et mettez a jour le statut de chaque commande.</p>
      </div>

      {chargement ? (
        <div className="flex items-center justify-center py-16 text-slate-400 text-sm gap-2">
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Chargement des commandes...
        </div>
      ) : commandes.length === 0 ? (
<<<<<<< HEAD
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
          <IconClipboardEmpty className="w-10 h-10 mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm">Aucune commande enregistree pour le moment.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-700/80 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">
=======
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 bg-white border border-dashed border-slate-300 rounded-2xl">
          <IconClipboardEmpty className="w-10 h-10 mb-3 text-slate-300" />
          <p className="text-sm">Aucune commande enregistree pour le moment.</p>
        </div>
      ) : (
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">N°</th>
                  <th className="px-4 py-3 text-left font-semibold">Client</th>
                  <th className="px-4 py-3 text-left font-semibold">Montant</th>
                  <th className="px-4 py-3 text-left font-semibold">Statut</th>
                  <th className="px-4 py-3 text-left font-semibold">Date</th>
                </tr>
              </thead>
<<<<<<< HEAD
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
=======
              <tbody className="divide-y divide-slate-100">
                {commandes.map((c) => (
                  <tr key={c.id_commande} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800">#{c.id_commande}</td>
                    <td className="px-4 py-3 text-slate-600">{c.nom} {c.prenom}</td>
                    <td className="px-4 py-3 text-slate-600">{c.montant_total} Ar</td>
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
                    <td className="px-4 py-3">
                      <select
                        value={c.statut}
                        onChange={(e) => changerStatut(c.id_commande, e.target.value)}
                        className={`text-xs font-medium rounded-full px-3 py-1.5 ring-1 ring-inset border-0 focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer transition ${
<<<<<<< HEAD
                          STATUT_STYLES[c.statut] ||
                          'bg-slate-100 text-slate-600 ring-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:ring-slate-600'
=======
                          STATUT_STYLES[c.statut] || 'bg-slate-100 text-slate-600 ring-slate-300'
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
                        }`}
                      >
                        <option value="En attente">En attente</option>
                        <option value="Validee">Validee</option>
                        <option value="Expediee">Expediee</option>
                        <option value="Livree">Livree</option>
                        <option value="Annulee">Annulee</option>
                      </select>
                    </td>
<<<<<<< HEAD
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
=======
                    <td className="px-4 py-3 text-slate-500">
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
                      {new Date(c.date_commande).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
<<<<<<< HEAD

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
=======
>>>>>>> e81233fd24eff4860a486f23304f1342dac8ce76
