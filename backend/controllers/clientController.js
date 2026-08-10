const db = require('../config/db');

// GET /api/clients
exports.getAllClients = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT c.*,
              COUNT(co.id_commande) AS nb_commandes,
              COALESCE(SUM(co.montant_total), 0) AS total_achats
       FROM clients c
       LEFT JOIN commandes co ON co.id_client = c.id_client
       GROUP BY c.id_client
       ORDER BY c.date_inscription DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/clients/:id
exports.getClientById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM clients WHERE id_client = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Client non trouve' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/clients
exports.createClient = async (req, res) => {
  const { nom, prenom, email, telephone, adresse } = req.body;

  if (!nom || !prenom || !email) {
    return res.status(400).json({ message: 'Le nom, prenom et email sont obligatoires' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO clients (nom, prenom, email, telephone, adresse) VALUES (?, ?, ?, ?, ?)',
      [nom, prenom, email, telephone, adresse]
    );
    res.status(201).json({ id_client: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/clients/:id
exports.updateClient = async (req, res) => {
  const { nom, prenom, email, telephone, adresse } = req.body;

  try {
    await db.query(
      'UPDATE clients SET nom=?, prenom=?, email=?, telephone=?, adresse=? WHERE id_client=?',
      [nom, prenom, email, telephone, adresse, req.params.id]
    );
    res.json({ message: 'Client mis a jour' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/clients/:id
exports.deleteClient = async (req, res) => {
  try {
    await db.query('DELETE FROM clients WHERE id_client = ?', [req.params.id]);
    res.json({ message: 'Client supprime' });
  } catch (err) {
    // peut planter si le client a deja des commandes (cle etrangere)
    res.status(500).json({ error: err.message });
  }
};
