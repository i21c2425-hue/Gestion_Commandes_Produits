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
const IconUsersEmpty = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconSearch = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const IconUsers = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconCoin = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v10M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1 3 2.2-1.3 1.8-3 2-3 .8-3 2 1.3 2.3 3 2.3 3-1 3-2.3" />
  </svg>
);
const IconStar = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1L12 2Z" />
  </svg>
);

// formulaire vide par defaut, reutilise a l'ouverture et apres l'ajout
const FORM_VIDE = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  adresse: ''
};

// style commun pour les champs du formulaire (clair + sombre)
const inputClass =
  'w-full border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [form, setForm] = useState(FORM_VIDE);
  const [modaleOuverte, setModaleOuverte] = useState(false);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    chargerClients();
  }, []);

  async function chargerClients() {
    try {
      setChargement(true);
      const res = await axiosClient.get('/clients');
      setClients(res.data);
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
    if (envoiEnCours) return;
    setModaleOuverte(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEnvoiEnCours(true);

    try {
      await axiosClient.post('/clients', form);
      setForm(FORM_VIDE);
      setModaleOuverte(false);
      chargerClients();
    } catch (err) {
      alert("Erreur lors de l'ajout du client");
      console.log(err);
    } finally {
      setEnvoiEnCours(false);
    }
  }

  async function handleDelete(id) {
    const confirmation = window.confirm('Supprimer ce client ?');
    if (!confirmation) return;

    try {
      await axiosClient.delete(`/clients/${id}`);
      chargerClients();
    } catch (err) {
      console.log(err);
    }
  }

  const stats = useMemo(() => {
    const total = clients.length;
    const totalAchats = clients.reduce((s, c) => s + Number(c.total_achats || 0), 0);
    const clientsActifs = clients.filter((c) => Number(c.nb_commandes) > 0).length;
    const meilleurClient = [...clients].sort(
      (a, b) => Number(b.total_achats || 0) - Number(a.total_achats || 0)
    )[0];
    return { total, totalAchats, clientsActifs, meilleurClient };
  }, [clients]);

  const clientsFiltres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.nom?.toLowerCase().includes(q) ||
        c.prenom?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.telephone?.toLowerCase().includes(q)
    );
  }, [clients, recherche]);

  return (
    <div className="fade-in">
      {/* En-tete de page */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Clients</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Gerez votre fichier clients et suivez leurs achats.
          </p>
        </div>

        <button
          type="button"
          onClick={ouvrirModale}
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 hover:bg-indigo-700 active:bg-indigo-800 transition"
        >
          <IconPlus className="w-4 h-4" />
          Nouveau client
        </button>
      </div>

      {/* Cartes de statistiques rapides */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <CarteStat
          label="Clients enregistres"
          valeur={stats.total}
          icone={<IconUsers className="w-5 h-5" />}
          couleur="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300"
        />
        <CarteStat
          label="Total des achats"
          valeur={`${stats.totalAchats.toLocaleString('fr-FR')} Ar`}
          icone={<IconCoin className="w-5 h-5" />}
          couleur="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
        />
        <CarteStat
          label="Clients avec au moins 1 vente"
          valeur={stats.clientsActifs}
          icone={<IconUsers className="w-5 h-5" />}
          couleur="bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300"
        />
        <CarteStat
          label="Meilleur client"
          valeur={
            stats.meilleurClient && Number(stats.meilleurClient.total_achats) > 0
              ? `${stats.meilleurClient.prenom} ${stats.meilleurClient.nom}`
              : '—'
          }
          icone={<IconStar className="w-5 h-5" />}
          couleur="bg-rose-50 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300"
        />
      </div>

      {/* Barre de recherche */}
      <div className="relative max-w-sm mb-5">
        <IconSearch className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher un client, un email, un numero..."
          className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
        />
      </div>

      {/* Liste des clients */}
      {chargement ? (
        <div className="flex items-center justify-center py-16 text-slate-400 dark:text-slate-500 text-sm gap-2">
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Chargement des clients...
        </div>
      ) : clients.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
          <IconUsersEmpty className="w-10 h-10 mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm mb-4">Aucun client pour le moment.</p>
          <button
            type="button"
            onClick={ouvrirModale}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <IconPlus className="w-4 h-4" />
            Ajouter votre premier client
          </button>
        </div>
      ) : clientsFiltres.length === 0 ? (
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
                  <th className="px-4 py-3 text-left font-semibold">Client</th>
                  <th className="px-4 py-3 text-left font-semibold">Contact</th>
                  <th className="px-4 py-3 text-left font-semibold">Adresse</th>
                  <th className="px-4 py-3 text-left font-semibold">Commandes</th>
                  <th className="px-4 py-3 text-left font-semibold">Total achats</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {clientsFiltres.map((c) => (
                  <tr key={c.id_client} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                      {c.prenom} {c.nom}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      <span className="block">{c.email}</span>
                      <span className="block text-xs text-slate-400">{c.telephone || '—'}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.adresse || '—'}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                        {c.nb_commandes || 0}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {Number(c.total_achats || 0).toLocaleString('fr-FR')} Ar
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleDelete(c.id_client)}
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

      {/* Fenetre (modale) d'ajout de client */}
      <Modal
        open={modaleOuverte}
        onClose={fermerModale}
        title="Ajouter un client"
        subtitle="Renseignez les informations du nouveau client."
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Nom
              </label>
              <input
                name="nom"
                value={form.nom}
                onChange={handleChange}
                placeholder="Ex : Rakoto"
                autoFocus
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Prenom
              </label>
              <input
                name="prenom"
                value={form.prenom}
                onChange={handleChange}
                placeholder="Ex : Jean"
                className={inputClass}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Email
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jean.rakoto@mail.com"
                type="email"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Telephone
              </label>
              <input
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
                placeholder="034 12 345 67"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Adresse
              </label>
              <input
                name="adresse"
                value={form.adresse}
                onChange={handleChange}
                placeholder="Ex : Antananarivo"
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
              {envoiEnCours ? 'Ajout en cours...' : 'Ajouter le client'}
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
